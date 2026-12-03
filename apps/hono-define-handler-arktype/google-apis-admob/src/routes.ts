import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AdSourceSchema = type({
  'adSourceId?': type('string').describe('ID of this ad source.'),
  'name?': type('string').describe(
    'Resource name of this ad source. Format is: accounts/{publisher_id}/adSources/{ad_source_id}',
  ),
  'title?': type('string').describe('Display name of this ad source.'),
}).describe('Definition of a mediation ad source.')

export type AdSource = typeof AdSourceSchema.infer

export const AdUnitSchema = type({
  'adFormat?': type('string').describe(
    'AdFormat of the ad unit. Possible values are as follows: "APP_OPEN" - App Open ad format. "BANNER" - Banner ad format. "BANNER_INTERSTITIAL" - Legacy format that can be used as either banner or interstitial. This format can no longer be created but can be targeted by mediation groups. "INTERSTITIAL" - A full screen ad. Supported ad types are "RICH_MEDIA" and "VIDEO". "NATIVE" - Native ad format. "REWARDED" - An ad that, once viewed, gets a callback verifying the view so that a reward can be given to the user. Supported ad types are "RICH_MEDIA" (interactive) and video where video can not be excluded. "REWARDED_INTERSTITIAL" - Rewarded Interstitial ad format. Only supports video ad type. See https://support.google.com/admob/answer/9884467.',
  ),
  'adTypes?': type('string[]').describe(
    'Ad media type supported by this ad unit. Possible values as follows: "RICH_MEDIA" - Text, image, and other non-video media. "VIDEO" - Video media.',
  ),
  'adUnitId?': type('string').describe(
    'The externally visible ID of the ad unit which can be used to integrate with the AdMob SDK. This is a read only property. Example: ca-app-pub-9876543210987654/0123456789',
  ),
  'appId?': type('string').describe(
    'The externally visible ID of the app this ad unit is associated with. Example: ca-app-pub-9876543210987654~0123456789',
  ),
  'displayName?': type('string').describe(
    'The display name of the ad unit as shown in the AdMob UI, which is provided by the user. The maximum length allowed is 80 characters.',
  ),
  'name?': type('string').describe(
    'Resource name for this ad unit. Format is accounts/{publisher_id}/adUnits/{ad_unit_id_fragment} Example: accounts/pub-9876543210987654/adUnits/0123456789',
  ),
}).describe('Describes an AdMob ad unit.')

export type AdUnit = typeof AdUnitSchema.infer

export const AppLinkedAppInfoSchema = type({
  'appStoreId?': type('string').describe(
    'The app store ID of the app; present if and only if the app is linked to an app store. If the app is added to the Google Play store, it will be the application ID of the app. For example: "com.example.myapp". See https://developer.android.com/studio/build/application-id. If the app is added to the Apple App Store, it will be app store ID. For example "105169111". Note that setting the app store id is considered an irreversible action. Once an app is linked, it cannot be unlinked.',
  ),
  'displayName?': type('string').describe(
    'Output only. Display name of the app as it appears in the app store. This is an output-only field, and may be empty if the app cannot be found in the store.',
  ),
}).describe('Information from the app store if the app is linked to an app store.')

export type AppLinkedAppInfo = typeof AppLinkedAppInfoSchema.infer

export const AppManualAppInfoSchema = type({
  'displayName?': type('string').describe(
    'The display name of the app as shown in the AdMob UI, which is provided by the user. The maximum length allowed is 80 characters.',
  ),
}).describe(
  'Information provided for manual apps which are not linked to an application store (Example: Google Play, App Store).',
)

export type AppManualAppInfo = typeof AppManualAppInfoSchema.infer

export const AppSchema = type({
  'appApprovalState?': type(
    "'APP_APPROVAL_STATE_UNSPECIFIED' | 'ACTION_REQUIRED' | 'IN_REVIEW' | 'APPROVED'",
  ).describe('Output only. The approval state for the app.'),
  'appId?': type('string').describe(
    'The externally visible ID of the app which can be used to integrate with the AdMob SDK. This is a read only property. Example: ca-app-pub-9876543210987654~0123456789',
  ),
  'linkedAppInfo?': AppLinkedAppInfoSchema.describe(
    'Immutable. The information for an app that is linked to an app store. This field is present if and only if the app is linked to an app store.',
  ),
  'manualAppInfo?': AppManualAppInfoSchema.describe(
    'The information for an app that is not linked to any app store. After an app is linked, this information is still retrivable. If no name is provided for the app upon creation, a placeholder name will be used.',
  ),
  'name?': type('string').describe(
    'Resource name for this app. Format is accounts/{publisher_id}/apps/{app_id_fragment} Example: accounts/pub-9876543210987654/apps/0123456789',
  ),
  'platform?': type('string').describe(
    'Describes the platform of the app. Limited to "IOS" and "ANDROID".',
  ),
}).describe('Describes an AdMob app for a specific platform (For example: Android or iOS).')

export type App = typeof AppSchema.infer

export const DateSchema = type({
  'day?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
  ),
  'month?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
  ),
  'year?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
  ),
}).describe(
  'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
)

export type Date = typeof DateSchema.infer

export const DateRangeSchema = type({
  'endDate?': DateSchema.describe(
    'End date of the date range, inclusive. Must be greater than or equal to the start date.',
  ),
  'startDate?': DateSchema.describe(
    'Start date of the date range, inclusive. Must be less than or equal to the end date.',
  ),
}).describe('Specification of a single date range. Both dates are inclusive.')

export type DateRange = typeof DateRangeSchema.infer

export const StringListSchema = type({
  'values?': type('string[]').describe('The string values.'),
}).describe('List of string values.')

export type StringList = typeof StringListSchema.infer

export const MediationReportSpecDimensionFilterSchema = type({
  'dimension?': type(
    "'DIMENSION_UNSPECIFIED' | 'DATE' | 'MONTH' | 'WEEK' | 'AD_SOURCE' | 'AD_SOURCE_INSTANCE' | 'AD_UNIT' | 'APP' | 'MEDIATION_GROUP' | 'COUNTRY' | 'FORMAT' | 'PLATFORM' | 'MOBILE_OS_VERSION' | 'GMA_SDK_VERSION' | 'APP_VERSION_NAME' | 'SERVING_RESTRICTION'",
  ).describe('Applies the filter criterion to the specified dimension.'),
  'matchesAny?': StringListSchema.describe(
    'Matches a row if its value for the specified dimension is in one of the values specified in this condition.',
  ),
}).describe('Describes which report rows to match based on their dimension values.')

export type MediationReportSpecDimensionFilter =
  typeof MediationReportSpecDimensionFilterSchema.infer

export const LocalizationSettingsSchema = type({
  'currencyCode?': type('string').describe(
    'Currency code of the earning related metrics, which is the 3-letter code defined in ISO 4217. The daily average rate is used for the currency conversion. Defaults to the account currency code if unspecified.',
  ),
  'languageCode?': type('string').describe(
    "Language used for any localized text, such as some dimension value display labels. The language tag defined in the IETF BCP47. Defaults to 'en-US' if unspecified.",
  ),
}).describe(
  'Localization settings for reports, such as currency and language. It affects how metrics are calculated.',
)

export type LocalizationSettings = typeof LocalizationSettingsSchema.infer

export const MediationReportSpecSortConditionSchema = type({
  'dimension?': type(
    "'DIMENSION_UNSPECIFIED' | 'DATE' | 'MONTH' | 'WEEK' | 'AD_SOURCE' | 'AD_SOURCE_INSTANCE' | 'AD_UNIT' | 'APP' | 'MEDIATION_GROUP' | 'COUNTRY' | 'FORMAT' | 'PLATFORM' | 'MOBILE_OS_VERSION' | 'GMA_SDK_VERSION' | 'APP_VERSION_NAME' | 'SERVING_RESTRICTION'",
  ).describe('Sort by the specified dimension.'),
  'metric?': type(
    "'METRIC_UNSPECIFIED' | 'AD_REQUESTS' | 'CLICKS' | 'ESTIMATED_EARNINGS' | 'IMPRESSIONS' | 'IMPRESSION_CTR' | 'MATCHED_REQUESTS' | 'MATCH_RATE' | 'OBSERVED_ECPM'",
  ).describe('Sort by the specified metric.'),
  'order?': type("'SORT_ORDER_UNSPECIFIED' | 'ASCENDING' | 'DESCENDING'").describe(
    'Sorting order of the dimension or metric.',
  ),
}).describe('Sorting direction to be applied on a dimension or a metric.')

export type MediationReportSpecSortCondition = typeof MediationReportSpecSortConditionSchema.infer

export const MediationReportSpecSchema = type({
  'dateRange?': DateRangeSchema.describe('The date range for which the report is generated.'),
  'dimensionFilters?': type(MediationReportSpecDimensionFilterSchema)
    .array()
    .describe('Describes which report rows to match based on their dimension values.'),
  'dimensions?': type(
    "'DIMENSION_UNSPECIFIED' | 'DATE' | 'MONTH' | 'WEEK' | 'AD_SOURCE' | 'AD_SOURCE_INSTANCE' | 'AD_UNIT' | 'APP' | 'MEDIATION_GROUP' | 'COUNTRY' | 'FORMAT' | 'PLATFORM' | 'MOBILE_OS_VERSION' | 'GMA_SDK_VERSION' | 'APP_VERSION_NAME' | 'SERVING_RESTRICTION'",
  )
    .array()
    .describe(
      'List of dimensions of the report. The value combination of these dimensions determines the row of the report. If no dimensions are specified, the report returns a single row of requested metrics for the entire account.',
    ),
  'localizationSettings?': LocalizationSettingsSchema.describe(
    'Localization settings of the report.',
  ),
  'maxReportRows?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Maximum number of report data rows to return. If the value is not set, the API returns as many rows as possible, up to 100000. Acceptable values are 1-100000, inclusive. Values larger than 100000 return an error.',
  ),
  'metrics?': type(
    "'METRIC_UNSPECIFIED' | 'AD_REQUESTS' | 'CLICKS' | 'ESTIMATED_EARNINGS' | 'IMPRESSIONS' | 'IMPRESSION_CTR' | 'MATCHED_REQUESTS' | 'MATCH_RATE' | 'OBSERVED_ECPM'",
  )
    .array()
    .describe('List of metrics of the report. A report must specify at least one metric.'),
  'sortConditions?': type(MediationReportSpecSortConditionSchema)
    .array()
    .describe(
      'Describes the sorting of report rows. The order of the condition in the list defines its precedence; the earlier the condition, the higher its precedence. If no sort conditions are specified, the row ordering is undefined.',
    ),
  'timeZone?': type('string').describe(
    'A report time zone. Accepts an IANA TZ name values, such as "America/Los_Angeles." If no time zone is defined, the account default takes effect. Check default value by the get account action. **Warning:** The "America/Los_Angeles" is the only supported value at the moment.',
  ),
}).describe(
  'The specification for generating an AdMob Mediation report. For example, the specification to get observed ECPM sliced by ad source and app for the \'US\' and \'CN\' countries can look like the following example: { "date_range": { "start_date": {"year": 2021, "month": 9, "day": 1}, "end_date": {"year": 2021, "month": 9, "day": 30} }, "dimensions": ["AD_SOURCE", "APP", "COUNTRY"], "metrics": ["OBSERVED_ECPM"], "dimension_filters": [ { "dimension": "COUNTRY", "matches_any": {"values": [{"value": "US", "value": "CN"}]} } ], "sort_conditions": [ {"dimension":"APP", order: "ASCENDING"} ], "localization_settings": { "currency_code": "USD", "language_code": "en-US" } } For a better understanding, you can treat the preceding specification like the following pseudo SQL: SELECT AD_SOURCE, APP, COUNTRY, OBSERVED_ECPM FROM MEDIATION_REPORT WHERE DATE >= \'2021-09-01\' AND DATE <= \'2021-09-30\' AND COUNTRY IN (\'US\', \'CN\') GROUP BY AD_SOURCE, APP, COUNTRY ORDER BY APP ASC;',
)

export type MediationReportSpec = typeof MediationReportSpecSchema.infer

export const GenerateMediationReportRequestSchema = type({
  'reportSpec?': MediationReportSpecSchema.describe('Network report specification.'),
}).describe('Request to generate an AdMob mediation report.')

export type GenerateMediationReportRequest = typeof GenerateMediationReportRequestSchema.infer

export const ReportWarningSchema = type({
  'description?': type('string').describe(
    'Describes the details of the warning message, in English.',
  ),
  'type?': type(
    "'TYPE_UNSPECIFIED' | 'DATA_BEFORE_ACCOUNT_TIMEZONE_CHANGE' | 'DATA_DELAYED' | 'OTHER' | 'REPORT_CURRENCY_NOT_ACCOUNT_CURRENCY'",
  ).describe('Type of the warning.'),
}).describe('Warnings associated with generation of the report.')

export type ReportWarning = typeof ReportWarningSchema.infer

export const ReportFooterSchema = type({
  'matchingRowCount?': type('string').describe(
    'Total number of rows that matched the request. Warning: This count does NOT always match the number of rows in the response. Do not make that assumption when processing the response.',
  ),
  'warnings?': type(ReportWarningSchema)
    .array()
    .describe('Warnings associated with generation of the report.'),
}).describe(
  'Groups data available after report generation, for example, warnings and row counts. Always sent as the last message in the stream response.',
)

export type ReportFooter = typeof ReportFooterSchema.infer

export const ReportHeaderSchema = type({
  'dateRange?': DateRangeSchema.describe(
    'The date range for which the report is generated. This is identical to the range specified in the report request.',
  ),
  'localizationSettings?': LocalizationSettingsSchema.describe(
    'Localization settings of the report. This is identical to the settings in the report request.',
  ),
  'reportingTimeZone?': type('string').describe(
    'The report time zone. The value is a time-zone ID as specified by the CLDR project, for example, "America/Los_Angeles".',
  ),
}).describe(
  'Groups data helps to treat the generated report. Always sent as a first message in the stream response.',
)

export type ReportHeader = typeof ReportHeaderSchema.infer

export const ReportRowDimensionValueSchema = type({
  'displayLabel?': type('string').describe(
    'The localized string representation of the value. If unspecified, the display label should be derived from the value.',
  ),
  'value?': type('string').describe(
    "Dimension value in the format specified in the report's spec Dimension enum.",
  ),
}).describe('Representation of a dimension value.')

export type ReportRowDimensionValue = typeof ReportRowDimensionValueSchema.infer

export const ReportRowMetricValueSchema = type({
  'doubleValue?': type('number').describe(
    'Double precision (approximate) decimal values. Rates are from 0 to 1.',
  ),
  'integerValue?': type('string').describe('Metric integer value.'),
  'microsValue?': type('string').describe(
    'Amount in micros. One million is equivalent to one unit. Currency value is in the unit (USD, EUR or other) specified by the request. For example, $6.50 whould be represented as 6500000 micros.',
  ),
}).describe('Representation of a metric value.')

export type ReportRowMetricValue = typeof ReportRowMetricValueSchema.infer

export const ReportRowSchema = type({
  'dimensionValues?': type({ '[string]': ReportRowDimensionValueSchema }).describe(
    'Map of dimension values in a row, with keys as enum name of the dimensions.',
  ),
  'metricValues?': type({ '[string]': ReportRowMetricValueSchema }).describe(
    'Map of metric values in a row, with keys as enum name of the metrics. If a metric being requested has no value returned, the map will not include it.',
  ),
}).describe('A row of the returning report.')

export type ReportRow = typeof ReportRowSchema.infer

export const GenerateMediationReportResponseSchema = type({
  'footer?': ReportFooterSchema.describe(
    'Additional information about the generated report, such as warnings about the data.',
  ),
  'header?': ReportHeaderSchema.describe(
    'Report generation settings that describes the report contents, such as the report date range and localization settings.',
  ),
  'row?': ReportRowSchema.describe('Actual report data.'),
}).describe(
  'The streaming response for the AdMob mediation report where the first response contains the report header, then a stream of row responses, and finally a footer as the last response message. For example: [{ "header": { "date_range": { "start_date": {"year": 2018, "month": 9, "day": 1}, "end_date": {"year": 2018, "month": 9, "day": 1} }, "localization_settings": { "currency_code": "USD", "language_code": "en-US" } } }, { "row": { "dimension_values": { "DATE": {"value": "20180918"}, "APP": { "value": "ca-app-pub-8123415297019784~1001342552", "display_label": "My app name!" } }, "metric_values": { "ESTIMATED_EARNINGS": {"decimal_value": "1324746"} } } }, { "footer": {"matching_row_count": 1} }]',
)

export type GenerateMediationReportResponse = typeof GenerateMediationReportResponseSchema.infer

export const NetworkReportSpecDimensionFilterSchema = type({
  'dimension?': type(
    "'DIMENSION_UNSPECIFIED' | 'DATE' | 'MONTH' | 'WEEK' | 'AD_UNIT' | 'APP' | 'AD_TYPE' | 'COUNTRY' | 'FORMAT' | 'PLATFORM' | 'MOBILE_OS_VERSION' | 'GMA_SDK_VERSION' | 'APP_VERSION_NAME' | 'SERVING_RESTRICTION'",
  ).describe('Applies the filter criterion to the specified dimension.'),
  'matchesAny?': StringListSchema.describe(
    'Matches a row if its value for the specified dimension is in one of the values specified in this condition.',
  ),
}).describe('Describes which report rows to match based on their dimension values.')

export type NetworkReportSpecDimensionFilter = typeof NetworkReportSpecDimensionFilterSchema.infer

export const NetworkReportSpecSortConditionSchema = type({
  'dimension?': type(
    "'DIMENSION_UNSPECIFIED' | 'DATE' | 'MONTH' | 'WEEK' | 'AD_UNIT' | 'APP' | 'AD_TYPE' | 'COUNTRY' | 'FORMAT' | 'PLATFORM' | 'MOBILE_OS_VERSION' | 'GMA_SDK_VERSION' | 'APP_VERSION_NAME' | 'SERVING_RESTRICTION'",
  ).describe('Sort by the specified dimension.'),
  'metric?': type(
    "'METRIC_UNSPECIFIED' | 'AD_REQUESTS' | 'CLICKS' | 'ESTIMATED_EARNINGS' | 'IMPRESSIONS' | 'IMPRESSION_CTR' | 'IMPRESSION_RPM' | 'MATCHED_REQUESTS' | 'MATCH_RATE' | 'SHOW_RATE'",
  ).describe('Sort by the specified metric.'),
  'order?': type("'SORT_ORDER_UNSPECIFIED' | 'ASCENDING' | 'DESCENDING'").describe(
    'Sorting order of the dimension or metric.',
  ),
}).describe('Sorting direction to be applied on a dimension or a metric.')

export type NetworkReportSpecSortCondition = typeof NetworkReportSpecSortConditionSchema.infer

export const NetworkReportSpecSchema = type({
  'dateRange?': DateRangeSchema.describe('The date range for which the report is generated.'),
  'dimensionFilters?': type(NetworkReportSpecDimensionFilterSchema)
    .array()
    .describe('Describes which report rows to match based on their dimension values.'),
  'dimensions?': type(
    "'DIMENSION_UNSPECIFIED' | 'DATE' | 'MONTH' | 'WEEK' | 'AD_UNIT' | 'APP' | 'AD_TYPE' | 'COUNTRY' | 'FORMAT' | 'PLATFORM' | 'MOBILE_OS_VERSION' | 'GMA_SDK_VERSION' | 'APP_VERSION_NAME' | 'SERVING_RESTRICTION'",
  )
    .array()
    .describe(
      'List of dimensions of the report. The value combination of these dimensions determines the row of the report. If no dimensions are specified, the report returns a single row of requested metrics for the entire account.',
    ),
  'localizationSettings?': LocalizationSettingsSchema.describe(
    'Localization settings of the report.',
  ),
  'maxReportRows?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Maximum number of report data rows to return. If the value is not set, the API returns as many rows as possible, up to 100000. Acceptable values are 1-100000, inclusive. Values larger than 100000 return an error.',
  ),
  'metrics?': type(
    "'METRIC_UNSPECIFIED' | 'AD_REQUESTS' | 'CLICKS' | 'ESTIMATED_EARNINGS' | 'IMPRESSIONS' | 'IMPRESSION_CTR' | 'IMPRESSION_RPM' | 'MATCHED_REQUESTS' | 'MATCH_RATE' | 'SHOW_RATE'",
  )
    .array()
    .describe('List of metrics of the report. A report must specify at least one metric.'),
  'sortConditions?': type(NetworkReportSpecSortConditionSchema)
    .array()
    .describe(
      'Describes the sorting of report rows. The order of the condition in the list defines its precedence; the earlier the condition, the higher its precedence. If no sort conditions are specified, the row ordering is undefined.',
    ),
  'timeZone?': type('string').describe(
    'A report time zone. Accepts an IANA TZ name values, such as "America/Los_Angeles." If no time zone is defined, the account default takes effect. Check default value by the get account action. **Warning:** The "America/Los_Angeles" is the only supported value at the moment.',
  ),
}).describe(
  "The specification for generating an AdMob Network report. For example, the specification to get clicks and estimated earnings for only the 'US' and 'CN' countries can look like the following example: { 'date_range': { 'start_date': {'year': 2021, 'month': 9, 'day': 1}, 'end_date': {'year': 2021, 'month': 9, 'day': 30} }, 'dimensions': ['DATE', 'APP', 'COUNTRY'], 'metrics': ['CLICKS', 'ESTIMATED_EARNINGS'], 'dimension_filters': [ { 'dimension': 'COUNTRY', 'matches_any': {'values': [{'value': 'US', 'value': 'CN'}]} } ], 'sort_conditions': [ {'dimension':'APP', order: 'ASCENDING'}, {'metric':'CLICKS', order: 'DESCENDING'} ], 'localization_settings': { 'currency_code': 'USD', 'language_code': 'en-US' } } For a better understanding, you can treat the preceding specification like the following pseudo SQL: SELECT DATE, APP, COUNTRY, CLICKS, ESTIMATED_EARNINGS FROM NETWORK_REPORT WHERE DATE >= '2021-09-01' AND DATE <= '2021-09-30' AND COUNTRY IN ('US', 'CN') GROUP BY DATE, APP, COUNTRY ORDER BY APP ASC, CLICKS DESC;",
)

export type NetworkReportSpec = typeof NetworkReportSpecSchema.infer

export const GenerateNetworkReportRequestSchema = type({
  'reportSpec?': NetworkReportSpecSchema.describe('Network report specification.'),
}).describe('Request to generate an AdMob Network report.')

export type GenerateNetworkReportRequest = typeof GenerateNetworkReportRequestSchema.infer

export const GenerateNetworkReportResponseSchema = type({
  'footer?': ReportFooterSchema.describe(
    'Additional information about the generated report, such as warnings about the data.',
  ),
  'header?': ReportHeaderSchema.describe(
    'Report generation settings that describes the report contents, such as the report date range and localization settings.',
  ),
  'row?': ReportRowSchema.describe('Actual report data.'),
}).describe(
  'The streaming response for the AdMob Network report where the first response contains the report header, then a stream of row responses, and finally a footer as the last response message. For example: [{ "header": { "dateRange": { "startDate": {"year": 2018, "month": 9, "day": 1}, "endDate": {"year": 2018, "month": 9, "day": 1} }, "localizationSettings": { "currencyCode": "USD", "languageCode": "en-US" } } }, { "row": { "dimensionValues": { "DATE": {"value": "20180918"}, "APP": { "value": "ca-app-pub-8123415297019784~1001342552", displayLabel: "My app name!" } }, "metricValues": { "ESTIMATED_EARNINGS": {"microsValue": 6500000} } } }, { "footer": {"matchingRowCount": 1} }]',
)

export type GenerateNetworkReportResponse = typeof GenerateNetworkReportResponseSchema.infer

export const ListAdSourcesResponseSchema = type({
  'adSources?': type(AdSourceSchema).array().describe('The ad sources.'),
  'nextPageToken?': type('string').describe(
    'Used to set the `page_token` in the `ListAdSourcesRequest` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
}).describe('Response for the ListAdSourcesRequest.')

export type ListAdSourcesResponse = typeof ListAdSourcesResponseSchema.infer

export const ListAdUnitsResponseSchema = type({
  'adUnits?': type(AdUnitSchema)
    .array()
    .describe('The resulting ad units for the requested account.'),
  'nextPageToken?': type('string').describe(
    'If not empty, indicates that there may be more ad units for the request; this value should be passed in a new `ListAdUnitsRequest`.',
  ),
}).describe('Response for the ad units list request.')

export type ListAdUnitsResponse = typeof ListAdUnitsResponseSchema.infer

export const ListAppsResponseSchema = type({
  'apps?': type(AppSchema).array().describe('The resulting apps for the requested account.'),
  'nextPageToken?': type('string').describe(
    'If not empty, indicates that there may be more apps for the request; this value should be passed in a new `ListAppsRequest`.',
  ),
}).describe('Response for the apps list request.')

export type ListAppsResponse = typeof ListAppsResponseSchema.infer

export const PublisherAccountSchema = type({
  'currencyCode?': type('string').describe(
    'Currency code of the earning-related metrics, which is the 3-letter code defined in ISO 4217. The daily average rate is used for the currency conversion.',
  ),
  'name?': type('string').describe(
    'Resource name of this account. Format is accounts/{publisher_id}.',
  ),
  'publisherId?': type('string').describe(
    'The unique ID by which this publisher account can be identified in the API requests (for example, pub-1234567890).',
  ),
  'reportingTimeZone?': type('string').describe(
    'The time zone that is used in reports that are generated for this account. The value is a time-zone ID as specified by the CLDR project, for example, "America/Los_Angeles".',
  ),
}).describe(
  'A publisher account contains information relevant to the use of this API, such as the time zone used for the reports.',
)

export type PublisherAccount = typeof PublisherAccountSchema.infer

export const ListPublisherAccountsResponseSchema = type({
  'account?': type(PublisherAccountSchema)
    .array()
    .describe('Publisher that the client credentials can access.'),
  'nextPageToken?': type('string').describe(
    'If not empty, indicates that there might be more accounts for the request; you must pass this value in a new `ListPublisherAccountsRequest`.',
  ),
}).describe('Response for the publisher account list request.')

export type ListPublisherAccountsResponse = typeof ListPublisherAccountsResponseSchema.infer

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
  response: { '~standard': ListPublisherAccountsResponseSchema['~standard'] },
})

export const getV1betaNameHandler = defineHandler({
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
  response: { '~standard': PublisherAccountSchema['~standard'] },
})

export const getV1betaParentAdSourcesHandler = defineHandler({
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
  response: { '~standard': ListAdSourcesResponseSchema['~standard'] },
})

export const getV1betaParentAdUnitsHandler = defineHandler({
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
  response: { '~standard': ListAdUnitsResponseSchema['~standard'] },
})

export const getV1betaParentAppsHandler = defineHandler({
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
  response: { '~standard': ListAppsResponseSchema['~standard'] },
})

export const postV1betaParentMediationReportGenerateHandler = defineHandler({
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
  json: { '~standard': GenerateMediationReportRequestSchema['~standard'] },
  response: { '~standard': GenerateMediationReportResponseSchema['~standard'] },
})

export const postV1betaParentNetworkReportGenerateHandler = defineHandler({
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
  json: { '~standard': GenerateNetworkReportRequestSchema['~standard'] },
  response: { '~standard': GenerateNetworkReportResponseSchema['~standard'] },
})
