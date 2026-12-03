import { t } from 'elysia'

export const AdSourceSchema = t.Object(
  {
    adSourceId: t.Optional(t.String({ description: 'ID of this ad source.' })),
    name: t.Optional(
      t.String({
        description:
          'Resource name of this ad source. Format is: accounts/{publisher_id}/adSources/{ad_source_id}',
      }),
    ),
    title: t.Optional(t.String({ description: 'Display name of this ad source.' })),
  },
  { description: 'Definition of a mediation ad source.' },
)

export const AdUnitSchema = t.Object(
  {
    adFormat: t.Optional(
      t.String({
        description:
          'AdFormat of the ad unit. Possible values are as follows: "APP_OPEN" - App Open ad format. "BANNER" - Banner ad format. "BANNER_INTERSTITIAL" - Legacy format that can be used as either banner or interstitial. This format can no longer be created but can be targeted by mediation groups. "INTERSTITIAL" - A full screen ad. Supported ad types are "RICH_MEDIA" and "VIDEO". "NATIVE" - Native ad format. "REWARDED" - An ad that, once viewed, gets a callback verifying the view so that a reward can be given to the user. Supported ad types are "RICH_MEDIA" (interactive) and video where video can not be excluded. "REWARDED_INTERSTITIAL" - Rewarded Interstitial ad format. Only supports video ad type. See https://support.google.com/admob/answer/9884467.',
      }),
    ),
    adTypes: t.Optional(
      t.Array(t.String(), {
        description:
          'Ad media type supported by this ad unit. Possible values as follows: "RICH_MEDIA" - Text, image, and other non-video media. "VIDEO" - Video media.',
      }),
    ),
    adUnitId: t.Optional(
      t.String({
        description:
          'The externally visible ID of the ad unit which can be used to integrate with the AdMob SDK. This is a read only property. Example: ca-app-pub-9876543210987654/0123456789',
      }),
    ),
    appId: t.Optional(
      t.String({
        description:
          'The externally visible ID of the app this ad unit is associated with. Example: ca-app-pub-9876543210987654~0123456789',
      }),
    ),
    displayName: t.Optional(
      t.String({
        description:
          'The display name of the ad unit as shown in the AdMob UI, which is provided by the user. The maximum length allowed is 80 characters.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Resource name for this ad unit. Format is accounts/{publisher_id}/adUnits/{ad_unit_id_fragment} Example: accounts/pub-9876543210987654/adUnits/0123456789',
      }),
    ),
  },
  { description: 'Describes an AdMob ad unit.' },
)

export const AppLinkedAppInfoSchema = t.Object(
  {
    appStoreId: t.Optional(
      t.String({
        description:
          'The app store ID of the app; present if and only if the app is linked to an app store. If the app is added to the Google Play store, it will be the application ID of the app. For example: "com.example.myapp". See https://developer.android.com/studio/build/application-id. If the app is added to the Apple App Store, it will be app store ID. For example "105169111". Note that setting the app store id is considered an irreversible action. Once an app is linked, it cannot be unlinked.',
      }),
    ),
    displayName: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Display name of the app as it appears in the app store. This is an output-only field, and may be empty if the app cannot be found in the store.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Information from the app store if the app is linked to an app store.' },
)

export const AppManualAppInfoSchema = t.Object(
  {
    displayName: t.Optional(
      t.String({
        description:
          'The display name of the app as shown in the AdMob UI, which is provided by the user. The maximum length allowed is 80 characters.',
      }),
    ),
  },
  {
    description:
      'Information provided for manual apps which are not linked to an application store (Example: Google Play, App Store).',
  },
)

export const AppSchema = t.Object(
  {
    appApprovalState: t.ReadonlyOptional(
      t.UnionEnum(['APP_APPROVAL_STATE_UNSPECIFIED', 'ACTION_REQUIRED', 'IN_REVIEW', 'APPROVED'], {
        description: 'Output only. The approval state for the app.',
        readOnly: true,
        default: undefined,
      }),
    ),
    appId: t.Optional(
      t.String({
        description:
          'The externally visible ID of the app which can be used to integrate with the AdMob SDK. This is a read only property. Example: ca-app-pub-9876543210987654~0123456789',
      }),
    ),
    linkedAppInfo: t.Optional(AppLinkedAppInfoSchema),
    manualAppInfo: t.Optional(AppManualAppInfoSchema),
    name: t.Optional(
      t.String({
        description:
          'Resource name for this app. Format is accounts/{publisher_id}/apps/{app_id_fragment} Example: accounts/pub-9876543210987654/apps/0123456789',
      }),
    ),
    platform: t.Optional(
      t.String({
        description: 'Describes the platform of the app. Limited to "IOS" and "ANDROID".',
      }),
    ),
  },
  { description: 'Describes an AdMob app for a specific platform (For example: Android or iOS).' },
)

export const DateSchema = t.Object(
  {
    day: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
      }),
    ),
    month: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
      }),
    ),
    year: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
      }),
    ),
  },
  {
    description:
      'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
  },
)

export const DateRangeSchema = t.Object(
  { endDate: t.Optional(DateSchema), startDate: t.Optional(DateSchema) },
  { description: 'Specification of a single date range. Both dates are inclusive.' },
)

export const StringListSchema = t.Object(
  { values: t.Optional(t.Array(t.String(), { description: 'The string values.' })) },
  { description: 'List of string values.' },
)

export const MediationReportSpecDimensionFilterSchema = t.Object(
  {
    dimension: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description: 'Applies the filter criterion to the specified dimension.',
          default: undefined,
        },
      ),
    ),
    matchesAny: t.Optional(StringListSchema),
  },
  { description: 'Describes which report rows to match based on their dimension values.' },
)

export const LocalizationSettingsSchema = t.Object(
  {
    currencyCode: t.Optional(
      t.String({
        description:
          'Currency code of the earning related metrics, which is the 3-letter code defined in ISO 4217. The daily average rate is used for the currency conversion. Defaults to the account currency code if unspecified.',
      }),
    ),
    languageCode: t.Optional(
      t.String({
        description:
          "Language used for any localized text, such as some dimension value display labels. The language tag defined in the IETF BCP47. Defaults to 'en-US' if unspecified.",
      }),
    ),
  },
  {
    description:
      'Localization settings for reports, such as currency and language. It affects how metrics are calculated.',
  },
)

export const MediationReportSpecSortConditionSchema = t.Object(
  {
    dimension: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'Sort by the specified dimension.', default: undefined },
      ),
    ),
    metric: t.Optional(
      t.UnionEnum(
        [
          'METRIC_UNSPECIFIED',
          'AD_REQUESTS',
          'CLICKS',
          'ESTIMATED_EARNINGS',
          'IMPRESSIONS',
          'IMPRESSION_CTR',
          'MATCHED_REQUESTS',
          'MATCH_RATE',
          'OBSERVED_ECPM',
        ],
        { description: 'Sort by the specified metric.', default: undefined },
      ),
    ),
    order: t.Optional(
      t.UnionEnum(['SORT_ORDER_UNSPECIFIED', 'ASCENDING', 'DESCENDING'], {
        description: 'Sorting order of the dimension or metric.',
        default: undefined,
      }),
    ),
  },
  { description: 'Sorting direction to be applied on a dimension or a metric.' },
)

export const MediationReportSpecSchema = t.Object(
  {
    dateRange: t.Optional(DateRangeSchema),
    dimensionFilters: t.Optional(
      t.Array(MediationReportSpecDimensionFilterSchema, {
        description: 'Describes which report rows to match based on their dimension values.',
      }),
    ),
    dimensions: t.Optional(
      t.Array(
        t.UnionEnum(
          [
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
          ],
          { default: undefined },
        ),
        {
          description:
            'List of dimensions of the report. The value combination of these dimensions determines the row of the report. If no dimensions are specified, the report returns a single row of requested metrics for the entire account.',
        },
      ),
    ),
    localizationSettings: t.Optional(LocalizationSettingsSchema),
    maxReportRows: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Maximum number of report data rows to return. If the value is not set, the API returns as many rows as possible, up to 100000. Acceptable values are 1-100000, inclusive. Values larger than 100000 return an error.',
      }),
    ),
    metrics: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'METRIC_UNSPECIFIED',
            'AD_REQUESTS',
            'CLICKS',
            'ESTIMATED_EARNINGS',
            'IMPRESSIONS',
            'IMPRESSION_CTR',
            'MATCHED_REQUESTS',
            'MATCH_RATE',
            'OBSERVED_ECPM',
          ],
          { default: undefined },
        ),
        {
          description: 'List of metrics of the report. A report must specify at least one metric.',
        },
      ),
    ),
    sortConditions: t.Optional(
      t.Array(MediationReportSpecSortConditionSchema, {
        description:
          'Describes the sorting of report rows. The order of the condition in the list defines its precedence; the earlier the condition, the higher its precedence. If no sort conditions are specified, the row ordering is undefined.',
      }),
    ),
    timeZone: t.Optional(
      t.String({
        description:
          'A report time zone. Accepts an IANA TZ name values, such as "America/Los_Angeles." If no time zone is defined, the account default takes effect. Check default value by the get account action. **Warning:** The "America/Los_Angeles" is the only supported value at the moment.',
      }),
    ),
  },
  {
    description:
      'The specification for generating an AdMob Mediation report. For example, the specification to get observed ECPM sliced by ad source and app for the \'US\' and \'CN\' countries can look like the following example: { "date_range": { "start_date": {"year": 2021, "month": 9, "day": 1}, "end_date": {"year": 2021, "month": 9, "day": 30} }, "dimensions": ["AD_SOURCE", "APP", "COUNTRY"], "metrics": ["OBSERVED_ECPM"], "dimension_filters": [ { "dimension": "COUNTRY", "matches_any": {"values": [{"value": "US", "value": "CN"}]} } ], "sort_conditions": [ {"dimension":"APP", order: "ASCENDING"} ], "localization_settings": { "currency_code": "USD", "language_code": "en-US" } } For a better understanding, you can treat the preceding specification like the following pseudo SQL: SELECT AD_SOURCE, APP, COUNTRY, OBSERVED_ECPM FROM MEDIATION_REPORT WHERE DATE >= \'2021-09-01\' AND DATE <= \'2021-09-30\' AND COUNTRY IN (\'US\', \'CN\') GROUP BY AD_SOURCE, APP, COUNTRY ORDER BY APP ASC;',
  },
)

export const GenerateMediationReportRequestSchema = t.Object(
  { reportSpec: t.Optional(MediationReportSpecSchema) },
  { description: 'Request to generate an AdMob mediation report.' },
)

export const ReportWarningSchema = t.Object(
  {
    description: t.Optional(
      t.String({ description: 'Describes the details of the warning message, in English.' }),
    ),
    type: t.Optional(
      t.UnionEnum(
        [
          'TYPE_UNSPECIFIED',
          'DATA_BEFORE_ACCOUNT_TIMEZONE_CHANGE',
          'DATA_DELAYED',
          'OTHER',
          'REPORT_CURRENCY_NOT_ACCOUNT_CURRENCY',
        ],
        { description: 'Type of the warning.', default: undefined },
      ),
    ),
  },
  { description: 'Warnings associated with generation of the report.' },
)

export const ReportFooterSchema = t.Object(
  {
    matchingRowCount: t.Optional(
      t.String({
        description:
          'Total number of rows that matched the request. Warning: This count does NOT always match the number of rows in the response. Do not make that assumption when processing the response.',
      }),
    ),
    warnings: t.Optional(
      t.Array(ReportWarningSchema, {
        description: 'Warnings associated with generation of the report.',
      }),
    ),
  },
  {
    description:
      'Groups data available after report generation, for example, warnings and row counts. Always sent as the last message in the stream response.',
  },
)

export const ReportHeaderSchema = t.Object(
  {
    dateRange: t.Optional(DateRangeSchema),
    localizationSettings: t.Optional(LocalizationSettingsSchema),
    reportingTimeZone: t.Optional(
      t.String({
        description:
          'The report time zone. The value is a time-zone ID as specified by the CLDR project, for example, "America/Los_Angeles".',
      }),
    ),
  },
  {
    description:
      'Groups data helps to treat the generated report. Always sent as a first message in the stream response.',
  },
)

export const ReportRowDimensionValueSchema = t.Object(
  {
    displayLabel: t.Optional(
      t.String({
        description:
          'The localized string representation of the value. If unspecified, the display label should be derived from the value.',
      }),
    ),
    value: t.Optional(
      t.String({
        description: "Dimension value in the format specified in the report's spec Dimension enum.",
      }),
    ),
  },
  { description: 'Representation of a dimension value.' },
)

export const ReportRowMetricValueSchema = t.Object(
  {
    doubleValue: t.Optional(
      t.Number({
        format: 'double',
        description: 'Double precision (approximate) decimal values. Rates are from 0 to 1.',
      }),
    ),
    integerValue: t.Optional(t.String({ description: 'Metric integer value.' })),
    microsValue: t.Optional(
      t.String({
        description:
          'Amount in micros. One million is equivalent to one unit. Currency value is in the unit (USD, EUR or other) specified by the request. For example, $6.50 whould be represented as 6500000 micros.',
      }),
    ),
  },
  { description: 'Representation of a metric value.' },
)

export const ReportRowSchema = t.Object(
  {
    dimensionValues: t.Optional(
      t.Record(t.String(), ReportRowDimensionValueSchema, {
        description: 'Map of dimension values in a row, with keys as enum name of the dimensions.',
      }),
    ),
    metricValues: t.Optional(
      t.Record(t.String(), ReportRowMetricValueSchema, {
        description:
          'Map of metric values in a row, with keys as enum name of the metrics. If a metric being requested has no value returned, the map will not include it.',
      }),
    ),
  },
  { description: 'A row of the returning report.' },
)

export const GenerateMediationReportResponseSchema = t.Object(
  {
    footer: t.Optional(ReportFooterSchema),
    header: t.Optional(ReportHeaderSchema),
    row: t.Optional(ReportRowSchema),
  },
  {
    description:
      'The streaming response for the AdMob mediation report where the first response contains the report header, then a stream of row responses, and finally a footer as the last response message. For example: [{ "header": { "date_range": { "start_date": {"year": 2018, "month": 9, "day": 1}, "end_date": {"year": 2018, "month": 9, "day": 1} }, "localization_settings": { "currency_code": "USD", "language_code": "en-US" } } }, { "row": { "dimension_values": { "DATE": {"value": "20180918"}, "APP": { "value": "ca-app-pub-8123415297019784~1001342552", "display_label": "My app name!" } }, "metric_values": { "ESTIMATED_EARNINGS": {"decimal_value": "1324746"} } } }, { "footer": {"matching_row_count": 1} }]',
  },
)

export const NetworkReportSpecDimensionFilterSchema = t.Object(
  {
    dimension: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description: 'Applies the filter criterion to the specified dimension.',
          default: undefined,
        },
      ),
    ),
    matchesAny: t.Optional(StringListSchema),
  },
  { description: 'Describes which report rows to match based on their dimension values.' },
)

export const NetworkReportSpecSortConditionSchema = t.Object(
  {
    dimension: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'Sort by the specified dimension.', default: undefined },
      ),
    ),
    metric: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'Sort by the specified metric.', default: undefined },
      ),
    ),
    order: t.Optional(
      t.UnionEnum(['SORT_ORDER_UNSPECIFIED', 'ASCENDING', 'DESCENDING'], {
        description: 'Sorting order of the dimension or metric.',
        default: undefined,
      }),
    ),
  },
  { description: 'Sorting direction to be applied on a dimension or a metric.' },
)

export const NetworkReportSpecSchema = t.Object(
  {
    dateRange: t.Optional(DateRangeSchema),
    dimensionFilters: t.Optional(
      t.Array(NetworkReportSpecDimensionFilterSchema, {
        description: 'Describes which report rows to match based on their dimension values.',
      }),
    ),
    dimensions: t.Optional(
      t.Array(
        t.UnionEnum(
          [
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
          ],
          { default: undefined },
        ),
        {
          description:
            'List of dimensions of the report. The value combination of these dimensions determines the row of the report. If no dimensions are specified, the report returns a single row of requested metrics for the entire account.',
        },
      ),
    ),
    localizationSettings: t.Optional(LocalizationSettingsSchema),
    maxReportRows: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Maximum number of report data rows to return. If the value is not set, the API returns as many rows as possible, up to 100000. Acceptable values are 1-100000, inclusive. Values larger than 100000 return an error.',
      }),
    ),
    metrics: t.Optional(
      t.Array(
        t.UnionEnum(
          [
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
          ],
          { default: undefined },
        ),
        {
          description: 'List of metrics of the report. A report must specify at least one metric.',
        },
      ),
    ),
    sortConditions: t.Optional(
      t.Array(NetworkReportSpecSortConditionSchema, {
        description:
          'Describes the sorting of report rows. The order of the condition in the list defines its precedence; the earlier the condition, the higher its precedence. If no sort conditions are specified, the row ordering is undefined.',
      }),
    ),
    timeZone: t.Optional(
      t.String({
        description:
          'A report time zone. Accepts an IANA TZ name values, such as "America/Los_Angeles." If no time zone is defined, the account default takes effect. Check default value by the get account action. **Warning:** The "America/Los_Angeles" is the only supported value at the moment.',
      }),
    ),
  },
  {
    description:
      "The specification for generating an AdMob Network report. For example, the specification to get clicks and estimated earnings for only the 'US' and 'CN' countries can look like the following example: { 'date_range': { 'start_date': {'year': 2021, 'month': 9, 'day': 1}, 'end_date': {'year': 2021, 'month': 9, 'day': 30} }, 'dimensions': ['DATE', 'APP', 'COUNTRY'], 'metrics': ['CLICKS', 'ESTIMATED_EARNINGS'], 'dimension_filters': [ { 'dimension': 'COUNTRY', 'matches_any': {'values': [{'value': 'US', 'value': 'CN'}]} } ], 'sort_conditions': [ {'dimension':'APP', order: 'ASCENDING'}, {'metric':'CLICKS', order: 'DESCENDING'} ], 'localization_settings': { 'currency_code': 'USD', 'language_code': 'en-US' } } For a better understanding, you can treat the preceding specification like the following pseudo SQL: SELECT DATE, APP, COUNTRY, CLICKS, ESTIMATED_EARNINGS FROM NETWORK_REPORT WHERE DATE >= '2021-09-01' AND DATE <= '2021-09-30' AND COUNTRY IN ('US', 'CN') GROUP BY DATE, APP, COUNTRY ORDER BY APP ASC, CLICKS DESC;",
  },
)

export const GenerateNetworkReportRequestSchema = t.Object(
  { reportSpec: t.Optional(NetworkReportSpecSchema) },
  { description: 'Request to generate an AdMob Network report.' },
)

export const GenerateNetworkReportResponseSchema = t.Object(
  {
    footer: t.Optional(ReportFooterSchema),
    header: t.Optional(ReportHeaderSchema),
    row: t.Optional(ReportRowSchema),
  },
  {
    description:
      'The streaming response for the AdMob Network report where the first response contains the report header, then a stream of row responses, and finally a footer as the last response message. For example: [{ "header": { "dateRange": { "startDate": {"year": 2018, "month": 9, "day": 1}, "endDate": {"year": 2018, "month": 9, "day": 1} }, "localizationSettings": { "currencyCode": "USD", "languageCode": "en-US" } } }, { "row": { "dimensionValues": { "DATE": {"value": "20180918"}, "APP": { "value": "ca-app-pub-8123415297019784~1001342552", displayLabel: "My app name!" } }, "metricValues": { "ESTIMATED_EARNINGS": {"microsValue": 6500000} } } }, { "footer": {"matchingRowCount": 1} }]',
  },
)

export const ListAdSourcesResponseSchema = t.Object(
  {
    adSources: t.Optional(t.Array(AdSourceSchema, { description: 'The ad sources.' })),
    nextPageToken: t.Optional(
      t.String({
        description:
          'Used to set the `page_token` in the `ListAdSourcesRequest` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
  },
  { description: 'Response for the ListAdSourcesRequest.' },
)

export const ListAdUnitsResponseSchema = t.Object(
  {
    adUnits: t.Optional(
      t.Array(AdUnitSchema, { description: 'The resulting ad units for the requested account.' }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'If not empty, indicates that there may be more ad units for the request; this value should be passed in a new `ListAdUnitsRequest`.',
      }),
    ),
  },
  { description: 'Response for the ad units list request.' },
)

export const ListAppsResponseSchema = t.Object(
  {
    apps: t.Optional(
      t.Array(AppSchema, { description: 'The resulting apps for the requested account.' }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'If not empty, indicates that there may be more apps for the request; this value should be passed in a new `ListAppsRequest`.',
      }),
    ),
  },
  { description: 'Response for the apps list request.' },
)

export const PublisherAccountSchema = t.Object(
  {
    currencyCode: t.Optional(
      t.String({
        description:
          'Currency code of the earning-related metrics, which is the 3-letter code defined in ISO 4217. The daily average rate is used for the currency conversion.',
      }),
    ),
    name: t.Optional(
      t.String({
        description: 'Resource name of this account. Format is accounts/{publisher_id}.',
      }),
    ),
    publisherId: t.Optional(
      t.String({
        description:
          'The unique ID by which this publisher account can be identified in the API requests (for example, pub-1234567890).',
      }),
    ),
    reportingTimeZone: t.Optional(
      t.String({
        description:
          'The time zone that is used in reports that are generated for this account. The value is a time-zone ID as specified by the CLDR project, for example, "America/Los_Angeles".',
      }),
    ),
  },
  {
    description:
      'A publisher account contains information relevant to the use of this API, such as the time zone used for the reports.',
  },
)

export const ListPublisherAccountsResponseSchema = t.Object(
  {
    account: t.Optional(
      t.Array(PublisherAccountSchema, {
        description: 'Publisher that the client credentials can access.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'If not empty, indicates that there might be more accounts for the request; you must pass this value in a new `ListPublisherAccountsRequest`.',
      }),
    ),
  },
  { description: 'Response for the publisher account list request.' },
)
