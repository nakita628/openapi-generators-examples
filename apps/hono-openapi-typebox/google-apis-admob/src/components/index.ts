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

export const AdSourceSchema = Type.Object(
  {
    adSourceId: Type.Optional(Type.String({ description: 'ID of this ad source.' })),
    name: Type.Optional(
      Type.String({
        description:
          'Resource name of this ad source. Format is: accounts/{publisher_id}/adSources/{ad_source_id}',
      }),
    ),
    title: Type.Optional(Type.String({ description: 'Display name of this ad source.' })),
  },
  { ref: 'AdSource', description: 'Definition of a mediation ad source.' },
)

export type AdSource = Static<typeof AdSourceSchema>

export const AdUnitSchema = Type.Object(
  {
    adFormat: Type.Optional(
      Type.String({
        description:
          'AdFormat of the ad unit. Possible values are as follows: "APP_OPEN" - App Open ad format. "BANNER" - Banner ad format. "BANNER_INTERSTITIAL" - Legacy format that can be used as either banner or interstitial. This format can no longer be created but can be targeted by mediation groups. "INTERSTITIAL" - A full screen ad. Supported ad types are "RICH_MEDIA" and "VIDEO". "NATIVE" - Native ad format. "REWARDED" - An ad that, once viewed, gets a callback verifying the view so that a reward can be given to the user. Supported ad types are "RICH_MEDIA" (interactive) and video where video can not be excluded. "REWARDED_INTERSTITIAL" - Rewarded Interstitial ad format. Only supports video ad type. See https://support.google.com/admob/answer/9884467.',
      }),
    ),
    adTypes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Ad media type supported by this ad unit. Possible values as follows: "RICH_MEDIA" - Text, image, and other non-video media. "VIDEO" - Video media.',
      }),
    ),
    adUnitId: Type.Optional(
      Type.String({
        description:
          'The externally visible ID of the ad unit which can be used to integrate with the AdMob SDK. This is a read only property. Example: ca-app-pub-9876543210987654/0123456789',
      }),
    ),
    appId: Type.Optional(
      Type.String({
        description:
          'The externally visible ID of the app this ad unit is associated with. Example: ca-app-pub-9876543210987654~0123456789',
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description:
          'The display name of the ad unit as shown in the AdMob UI, which is provided by the user. The maximum length allowed is 80 characters.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Resource name for this ad unit. Format is accounts/{publisher_id}/adUnits/{ad_unit_id_fragment} Example: accounts/pub-9876543210987654/adUnits/0123456789',
      }),
    ),
  },
  { ref: 'AdUnit', description: 'Describes an AdMob ad unit.' },
)

export type AdUnit = Static<typeof AdUnitSchema>

export const AppLinkedAppInfoSchema = Type.Object(
  {
    appStoreId: Type.Optional(
      Type.String({
        description:
          'The app store ID of the app; present if and only if the app is linked to an app store. If the app is added to the Google Play store, it will be the application ID of the app. For example: "com.example.myapp". See https://developer.android.com/studio/build/application-id. If the app is added to the Apple App Store, it will be app store ID. For example "105169111". Note that setting the app store id is considered an irreversible action. Once an app is linked, it cannot be unlinked.',
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description:
          'Output only. Display name of the app as it appears in the app store. This is an output-only field, and may be empty if the app cannot be found in the store.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'AppLinkedAppInfo',
    description: 'Information from the app store if the app is linked to an app store.',
  },
)

export type AppLinkedAppInfo = Static<typeof AppLinkedAppInfoSchema>

export const AppManualAppInfoSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({
        description:
          'The display name of the app as shown in the AdMob UI, which is provided by the user. The maximum length allowed is 80 characters.',
      }),
    ),
  },
  {
    ref: 'AppManualAppInfo',
    description:
      'Information provided for manual apps which are not linked to an application store (Example: Google Play, App Store).',
  },
)

export type AppManualAppInfo = Static<typeof AppManualAppInfoSchema>

export const AppSchema = Type.Object(
  {
    appApprovalState: Type.Optional(
      Type.Union(
        [
          Type.Literal('APP_APPROVAL_STATE_UNSPECIFIED'),
          Type.Literal('ACTION_REQUIRED'),
          Type.Literal('IN_REVIEW'),
          Type.Literal('APPROVED'),
        ],
        { description: 'Output only. The approval state for the app.', readOnly: true },
      ),
    ),
    appId: Type.Optional(
      Type.String({
        description:
          'The externally visible ID of the app which can be used to integrate with the AdMob SDK. This is a read only property. Example: ca-app-pub-9876543210987654~0123456789',
      }),
    ),
    linkedAppInfo: Type.Optional(AppLinkedAppInfoSchema),
    manualAppInfo: Type.Optional(AppManualAppInfoSchema),
    name: Type.Optional(
      Type.String({
        description:
          'Resource name for this app. Format is accounts/{publisher_id}/apps/{app_id_fragment} Example: accounts/pub-9876543210987654/apps/0123456789',
      }),
    ),
    platform: Type.Optional(
      Type.String({
        description: 'Describes the platform of the app. Limited to "IOS" and "ANDROID".',
      }),
    ),
  },
  {
    ref: 'App',
    description: 'Describes an AdMob app for a specific platform (For example: Android or iOS).',
  },
)

export type App = Static<typeof AppSchema>

export const DateSchema = Type.Object(
  {
    day: Type.Optional(
      Type.Integer({
        description:
          "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
      }),
    ),
    month: Type.Optional(
      Type.Integer({
        description:
          'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
      }),
    ),
    year: Type.Optional(
      Type.Integer({
        description:
          'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
      }),
    ),
  },
  {
    ref: 'Date',
    description:
      'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
  },
)

export type Date = Static<typeof DateSchema>

export const DateRangeSchema = Type.Object(
  { endDate: Type.Optional(DateSchema), startDate: Type.Optional(DateSchema) },
  {
    ref: 'DateRange',
    description: 'Specification of a single date range. Both dates are inclusive.',
  },
)

export type DateRange = Static<typeof DateRangeSchema>

export const StringListSchema = Type.Object(
  { values: Type.Optional(Type.Array(Type.String(), { description: 'The string values.' })) },
  { ref: 'StringList', description: 'List of string values.' },
)

export type StringList = Static<typeof StringListSchema>

export const MediationReportSpecDimensionFilterSchema = Type.Object(
  {
    dimension: Type.Optional(
      Type.Union(
        [
          Type.Literal('DIMENSION_UNSPECIFIED'),
          Type.Literal('DATE'),
          Type.Literal('MONTH'),
          Type.Literal('WEEK'),
          Type.Literal('AD_SOURCE'),
          Type.Literal('AD_SOURCE_INSTANCE'),
          Type.Literal('AD_UNIT'),
          Type.Literal('APP'),
          Type.Literal('MEDIATION_GROUP'),
          Type.Literal('COUNTRY'),
          Type.Literal('FORMAT'),
          Type.Literal('PLATFORM'),
          Type.Literal('MOBILE_OS_VERSION'),
          Type.Literal('GMA_SDK_VERSION'),
          Type.Literal('APP_VERSION_NAME'),
          Type.Literal('SERVING_RESTRICTION'),
        ],
        { description: 'Applies the filter criterion to the specified dimension.' },
      ),
    ),
    matchesAny: Type.Optional(StringListSchema),
  },
  {
    ref: 'MediationReportSpecDimensionFilter',
    description: 'Describes which report rows to match based on their dimension values.',
  },
)

export type MediationReportSpecDimensionFilter = Static<
  typeof MediationReportSpecDimensionFilterSchema
>

export const LocalizationSettingsSchema = Type.Object(
  {
    currencyCode: Type.Optional(
      Type.String({
        description:
          'Currency code of the earning related metrics, which is the 3-letter code defined in ISO 4217. The daily average rate is used for the currency conversion. Defaults to the account currency code if unspecified.',
      }),
    ),
    languageCode: Type.Optional(
      Type.String({
        description:
          "Language used for any localized text, such as some dimension value display labels. The language tag defined in the IETF BCP47. Defaults to 'en-US' if unspecified.",
      }),
    ),
  },
  {
    ref: 'LocalizationSettings',
    description:
      'Localization settings for reports, such as currency and language. It affects how metrics are calculated.',
  },
)

export type LocalizationSettings = Static<typeof LocalizationSettingsSchema>

export const MediationReportSpecSortConditionSchema = Type.Object(
  {
    dimension: Type.Optional(
      Type.Union(
        [
          Type.Literal('DIMENSION_UNSPECIFIED'),
          Type.Literal('DATE'),
          Type.Literal('MONTH'),
          Type.Literal('WEEK'),
          Type.Literal('AD_SOURCE'),
          Type.Literal('AD_SOURCE_INSTANCE'),
          Type.Literal('AD_UNIT'),
          Type.Literal('APP'),
          Type.Literal('MEDIATION_GROUP'),
          Type.Literal('COUNTRY'),
          Type.Literal('FORMAT'),
          Type.Literal('PLATFORM'),
          Type.Literal('MOBILE_OS_VERSION'),
          Type.Literal('GMA_SDK_VERSION'),
          Type.Literal('APP_VERSION_NAME'),
          Type.Literal('SERVING_RESTRICTION'),
        ],
        { description: 'Sort by the specified dimension.' },
      ),
    ),
    metric: Type.Optional(
      Type.Union(
        [
          Type.Literal('METRIC_UNSPECIFIED'),
          Type.Literal('AD_REQUESTS'),
          Type.Literal('CLICKS'),
          Type.Literal('ESTIMATED_EARNINGS'),
          Type.Literal('IMPRESSIONS'),
          Type.Literal('IMPRESSION_CTR'),
          Type.Literal('MATCHED_REQUESTS'),
          Type.Literal('MATCH_RATE'),
          Type.Literal('OBSERVED_ECPM'),
        ],
        { description: 'Sort by the specified metric.' },
      ),
    ),
    order: Type.Optional(
      Type.Union(
        [
          Type.Literal('SORT_ORDER_UNSPECIFIED'),
          Type.Literal('ASCENDING'),
          Type.Literal('DESCENDING'),
        ],
        { description: 'Sorting order of the dimension or metric.' },
      ),
    ),
  },
  {
    ref: 'MediationReportSpecSortCondition',
    description: 'Sorting direction to be applied on a dimension or a metric.',
  },
)

export type MediationReportSpecSortCondition = Static<typeof MediationReportSpecSortConditionSchema>

export const MediationReportSpecSchema = Type.Object(
  {
    dateRange: Type.Optional(DateRangeSchema),
    dimensionFilters: Type.Optional(
      Type.Array(MediationReportSpecDimensionFilterSchema, {
        description: 'Describes which report rows to match based on their dimension values.',
      }),
    ),
    dimensions: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('DIMENSION_UNSPECIFIED'),
          Type.Literal('DATE'),
          Type.Literal('MONTH'),
          Type.Literal('WEEK'),
          Type.Literal('AD_SOURCE'),
          Type.Literal('AD_SOURCE_INSTANCE'),
          Type.Literal('AD_UNIT'),
          Type.Literal('APP'),
          Type.Literal('MEDIATION_GROUP'),
          Type.Literal('COUNTRY'),
          Type.Literal('FORMAT'),
          Type.Literal('PLATFORM'),
          Type.Literal('MOBILE_OS_VERSION'),
          Type.Literal('GMA_SDK_VERSION'),
          Type.Literal('APP_VERSION_NAME'),
          Type.Literal('SERVING_RESTRICTION'),
        ]),
        {
          description:
            'List of dimensions of the report. The value combination of these dimensions determines the row of the report. If no dimensions are specified, the report returns a single row of requested metrics for the entire account.',
        },
      ),
    ),
    localizationSettings: Type.Optional(LocalizationSettingsSchema),
    maxReportRows: Type.Optional(
      Type.Integer({
        description:
          'Maximum number of report data rows to return. If the value is not set, the API returns as many rows as possible, up to 100000. Acceptable values are 1-100000, inclusive. Values larger than 100000 return an error.',
      }),
    ),
    metrics: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('METRIC_UNSPECIFIED'),
          Type.Literal('AD_REQUESTS'),
          Type.Literal('CLICKS'),
          Type.Literal('ESTIMATED_EARNINGS'),
          Type.Literal('IMPRESSIONS'),
          Type.Literal('IMPRESSION_CTR'),
          Type.Literal('MATCHED_REQUESTS'),
          Type.Literal('MATCH_RATE'),
          Type.Literal('OBSERVED_ECPM'),
        ]),
        {
          description: 'List of metrics of the report. A report must specify at least one metric.',
        },
      ),
    ),
    sortConditions: Type.Optional(
      Type.Array(MediationReportSpecSortConditionSchema, {
        description:
          'Describes the sorting of report rows. The order of the condition in the list defines its precedence; the earlier the condition, the higher its precedence. If no sort conditions are specified, the row ordering is undefined.',
      }),
    ),
    timeZone: Type.Optional(
      Type.String({
        description:
          'A report time zone. Accepts an IANA TZ name values, such as "America/Los_Angeles." If no time zone is defined, the account default takes effect. Check default value by the get account action. **Warning:** The "America/Los_Angeles" is the only supported value at the moment.',
      }),
    ),
  },
  {
    ref: 'MediationReportSpec',
    description:
      'The specification for generating an AdMob Mediation report. For example, the specification to get observed ECPM sliced by ad source and app for the \'US\' and \'CN\' countries can look like the following example: { "date_range": { "start_date": {"year": 2021, "month": 9, "day": 1}, "end_date": {"year": 2021, "month": 9, "day": 30} }, "dimensions": ["AD_SOURCE", "APP", "COUNTRY"], "metrics": ["OBSERVED_ECPM"], "dimension_filters": [ { "dimension": "COUNTRY", "matches_any": {"values": [{"value": "US", "value": "CN"}]} } ], "sort_conditions": [ {"dimension":"APP", order: "ASCENDING"} ], "localization_settings": { "currency_code": "USD", "language_code": "en-US" } } For a better understanding, you can treat the preceding specification like the following pseudo SQL: SELECT AD_SOURCE, APP, COUNTRY, OBSERVED_ECPM FROM MEDIATION_REPORT WHERE DATE >= \'2021-09-01\' AND DATE <= \'2021-09-30\' AND COUNTRY IN (\'US\', \'CN\') GROUP BY AD_SOURCE, APP, COUNTRY ORDER BY APP ASC;',
  },
)

export type MediationReportSpec = Static<typeof MediationReportSpecSchema>

export const GenerateMediationReportRequestSchema = Type.Object(
  { reportSpec: Type.Optional(MediationReportSpecSchema) },
  {
    ref: 'GenerateMediationReportRequest',
    description: 'Request to generate an AdMob mediation report.',
  },
)

export type GenerateMediationReportRequest = Static<typeof GenerateMediationReportRequestSchema>

export const ReportWarningSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'Describes the details of the warning message, in English.' }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('TYPE_UNSPECIFIED'),
          Type.Literal('DATA_BEFORE_ACCOUNT_TIMEZONE_CHANGE'),
          Type.Literal('DATA_DELAYED'),
          Type.Literal('OTHER'),
          Type.Literal('REPORT_CURRENCY_NOT_ACCOUNT_CURRENCY'),
        ],
        { description: 'Type of the warning.' },
      ),
    ),
  },
  { ref: 'ReportWarning', description: 'Warnings associated with generation of the report.' },
)

export type ReportWarning = Static<typeof ReportWarningSchema>

export const ReportFooterSchema = Type.Object(
  {
    matchingRowCount: Type.Optional(
      Type.String({
        description:
          'Total number of rows that matched the request. Warning: This count does NOT always match the number of rows in the response. Do not make that assumption when processing the response.',
      }),
    ),
    warnings: Type.Optional(
      Type.Array(ReportWarningSchema, {
        description: 'Warnings associated with generation of the report.',
      }),
    ),
  },
  {
    ref: 'ReportFooter',
    description:
      'Groups data available after report generation, for example, warnings and row counts. Always sent as the last message in the stream response.',
  },
)

export type ReportFooter = Static<typeof ReportFooterSchema>

export const ReportHeaderSchema = Type.Object(
  {
    dateRange: Type.Optional(DateRangeSchema),
    localizationSettings: Type.Optional(LocalizationSettingsSchema),
    reportingTimeZone: Type.Optional(
      Type.String({
        description:
          'The report time zone. The value is a time-zone ID as specified by the CLDR project, for example, "America/Los_Angeles".',
      }),
    ),
  },
  {
    ref: 'ReportHeader',
    description:
      'Groups data helps to treat the generated report. Always sent as a first message in the stream response.',
  },
)

export type ReportHeader = Static<typeof ReportHeaderSchema>

export const ReportRowDimensionValueSchema = Type.Object(
  {
    displayLabel: Type.Optional(
      Type.String({
        description:
          'The localized string representation of the value. If unspecified, the display label should be derived from the value.',
      }),
    ),
    value: Type.Optional(
      Type.String({
        description: "Dimension value in the format specified in the report's spec Dimension enum.",
      }),
    ),
  },
  { ref: 'ReportRowDimensionValue', description: 'Representation of a dimension value.' },
)

export type ReportRowDimensionValue = Static<typeof ReportRowDimensionValueSchema>

export const ReportRowMetricValueSchema = Type.Object(
  {
    doubleValue: Type.Optional(
      Type.Number({
        description: 'Double precision (approximate) decimal values. Rates are from 0 to 1.',
      }),
    ),
    integerValue: Type.Optional(Type.String({ description: 'Metric integer value.' })),
    microsValue: Type.Optional(
      Type.String({
        description:
          'Amount in micros. One million is equivalent to one unit. Currency value is in the unit (USD, EUR or other) specified by the request. For example, $6.50 whould be represented as 6500000 micros.',
      }),
    ),
  },
  { ref: 'ReportRowMetricValue', description: 'Representation of a metric value.' },
)

export type ReportRowMetricValue = Static<typeof ReportRowMetricValueSchema>

export const ReportRowSchema = Type.Object(
  {
    dimensionValues: Type.Optional(
      Type.Record(Type.String(), ReportRowDimensionValueSchema, {
        description: 'Map of dimension values in a row, with keys as enum name of the dimensions.',
      }),
    ),
    metricValues: Type.Optional(
      Type.Record(Type.String(), ReportRowMetricValueSchema, {
        description:
          'Map of metric values in a row, with keys as enum name of the metrics. If a metric being requested has no value returned, the map will not include it.',
      }),
    ),
  },
  { ref: 'ReportRow', description: 'A row of the returning report.' },
)

export type ReportRow = Static<typeof ReportRowSchema>

export const GenerateMediationReportResponseSchema = Type.Object(
  {
    footer: Type.Optional(ReportFooterSchema),
    header: Type.Optional(ReportHeaderSchema),
    row: Type.Optional(ReportRowSchema),
  },
  {
    ref: 'GenerateMediationReportResponse',
    description:
      'The streaming response for the AdMob mediation report where the first response contains the report header, then a stream of row responses, and finally a footer as the last response message. For example: [{ "header": { "date_range": { "start_date": {"year": 2018, "month": 9, "day": 1}, "end_date": {"year": 2018, "month": 9, "day": 1} }, "localization_settings": { "currency_code": "USD", "language_code": "en-US" } } }, { "row": { "dimension_values": { "DATE": {"value": "20180918"}, "APP": { "value": "ca-app-pub-8123415297019784~1001342552", "display_label": "My app name!" } }, "metric_values": { "ESTIMATED_EARNINGS": {"decimal_value": "1324746"} } } }, { "footer": {"matching_row_count": 1} }]',
  },
)

export type GenerateMediationReportResponse = Static<typeof GenerateMediationReportResponseSchema>

export const NetworkReportSpecDimensionFilterSchema = Type.Object(
  {
    dimension: Type.Optional(
      Type.Union(
        [
          Type.Literal('DIMENSION_UNSPECIFIED'),
          Type.Literal('DATE'),
          Type.Literal('MONTH'),
          Type.Literal('WEEK'),
          Type.Literal('AD_UNIT'),
          Type.Literal('APP'),
          Type.Literal('AD_TYPE'),
          Type.Literal('COUNTRY'),
          Type.Literal('FORMAT'),
          Type.Literal('PLATFORM'),
          Type.Literal('MOBILE_OS_VERSION'),
          Type.Literal('GMA_SDK_VERSION'),
          Type.Literal('APP_VERSION_NAME'),
          Type.Literal('SERVING_RESTRICTION'),
        ],
        { description: 'Applies the filter criterion to the specified dimension.' },
      ),
    ),
    matchesAny: Type.Optional(StringListSchema),
  },
  {
    ref: 'NetworkReportSpecDimensionFilter',
    description: 'Describes which report rows to match based on their dimension values.',
  },
)

export type NetworkReportSpecDimensionFilter = Static<typeof NetworkReportSpecDimensionFilterSchema>

export const NetworkReportSpecSortConditionSchema = Type.Object(
  {
    dimension: Type.Optional(
      Type.Union(
        [
          Type.Literal('DIMENSION_UNSPECIFIED'),
          Type.Literal('DATE'),
          Type.Literal('MONTH'),
          Type.Literal('WEEK'),
          Type.Literal('AD_UNIT'),
          Type.Literal('APP'),
          Type.Literal('AD_TYPE'),
          Type.Literal('COUNTRY'),
          Type.Literal('FORMAT'),
          Type.Literal('PLATFORM'),
          Type.Literal('MOBILE_OS_VERSION'),
          Type.Literal('GMA_SDK_VERSION'),
          Type.Literal('APP_VERSION_NAME'),
          Type.Literal('SERVING_RESTRICTION'),
        ],
        { description: 'Sort by the specified dimension.' },
      ),
    ),
    metric: Type.Optional(
      Type.Union(
        [
          Type.Literal('METRIC_UNSPECIFIED'),
          Type.Literal('AD_REQUESTS'),
          Type.Literal('CLICKS'),
          Type.Literal('ESTIMATED_EARNINGS'),
          Type.Literal('IMPRESSIONS'),
          Type.Literal('IMPRESSION_CTR'),
          Type.Literal('IMPRESSION_RPM'),
          Type.Literal('MATCHED_REQUESTS'),
          Type.Literal('MATCH_RATE'),
          Type.Literal('SHOW_RATE'),
        ],
        { description: 'Sort by the specified metric.' },
      ),
    ),
    order: Type.Optional(
      Type.Union(
        [
          Type.Literal('SORT_ORDER_UNSPECIFIED'),
          Type.Literal('ASCENDING'),
          Type.Literal('DESCENDING'),
        ],
        { description: 'Sorting order of the dimension or metric.' },
      ),
    ),
  },
  {
    ref: 'NetworkReportSpecSortCondition',
    description: 'Sorting direction to be applied on a dimension or a metric.',
  },
)

export type NetworkReportSpecSortCondition = Static<typeof NetworkReportSpecSortConditionSchema>

export const NetworkReportSpecSchema = Type.Object(
  {
    dateRange: Type.Optional(DateRangeSchema),
    dimensionFilters: Type.Optional(
      Type.Array(NetworkReportSpecDimensionFilterSchema, {
        description: 'Describes which report rows to match based on their dimension values.',
      }),
    ),
    dimensions: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('DIMENSION_UNSPECIFIED'),
          Type.Literal('DATE'),
          Type.Literal('MONTH'),
          Type.Literal('WEEK'),
          Type.Literal('AD_UNIT'),
          Type.Literal('APP'),
          Type.Literal('AD_TYPE'),
          Type.Literal('COUNTRY'),
          Type.Literal('FORMAT'),
          Type.Literal('PLATFORM'),
          Type.Literal('MOBILE_OS_VERSION'),
          Type.Literal('GMA_SDK_VERSION'),
          Type.Literal('APP_VERSION_NAME'),
          Type.Literal('SERVING_RESTRICTION'),
        ]),
        {
          description:
            'List of dimensions of the report. The value combination of these dimensions determines the row of the report. If no dimensions are specified, the report returns a single row of requested metrics for the entire account.',
        },
      ),
    ),
    localizationSettings: Type.Optional(LocalizationSettingsSchema),
    maxReportRows: Type.Optional(
      Type.Integer({
        description:
          'Maximum number of report data rows to return. If the value is not set, the API returns as many rows as possible, up to 100000. Acceptable values are 1-100000, inclusive. Values larger than 100000 return an error.',
      }),
    ),
    metrics: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('METRIC_UNSPECIFIED'),
          Type.Literal('AD_REQUESTS'),
          Type.Literal('CLICKS'),
          Type.Literal('ESTIMATED_EARNINGS'),
          Type.Literal('IMPRESSIONS'),
          Type.Literal('IMPRESSION_CTR'),
          Type.Literal('IMPRESSION_RPM'),
          Type.Literal('MATCHED_REQUESTS'),
          Type.Literal('MATCH_RATE'),
          Type.Literal('SHOW_RATE'),
        ]),
        {
          description: 'List of metrics of the report. A report must specify at least one metric.',
        },
      ),
    ),
    sortConditions: Type.Optional(
      Type.Array(NetworkReportSpecSortConditionSchema, {
        description:
          'Describes the sorting of report rows. The order of the condition in the list defines its precedence; the earlier the condition, the higher its precedence. If no sort conditions are specified, the row ordering is undefined.',
      }),
    ),
    timeZone: Type.Optional(
      Type.String({
        description:
          'A report time zone. Accepts an IANA TZ name values, such as "America/Los_Angeles." If no time zone is defined, the account default takes effect. Check default value by the get account action. **Warning:** The "America/Los_Angeles" is the only supported value at the moment.',
      }),
    ),
  },
  {
    ref: 'NetworkReportSpec',
    description:
      "The specification for generating an AdMob Network report. For example, the specification to get clicks and estimated earnings for only the 'US' and 'CN' countries can look like the following example: { 'date_range': { 'start_date': {'year': 2021, 'month': 9, 'day': 1}, 'end_date': {'year': 2021, 'month': 9, 'day': 30} }, 'dimensions': ['DATE', 'APP', 'COUNTRY'], 'metrics': ['CLICKS', 'ESTIMATED_EARNINGS'], 'dimension_filters': [ { 'dimension': 'COUNTRY', 'matches_any': {'values': [{'value': 'US', 'value': 'CN'}]} } ], 'sort_conditions': [ {'dimension':'APP', order: 'ASCENDING'}, {'metric':'CLICKS', order: 'DESCENDING'} ], 'localization_settings': { 'currency_code': 'USD', 'language_code': 'en-US' } } For a better understanding, you can treat the preceding specification like the following pseudo SQL: SELECT DATE, APP, COUNTRY, CLICKS, ESTIMATED_EARNINGS FROM NETWORK_REPORT WHERE DATE >= '2021-09-01' AND DATE <= '2021-09-30' AND COUNTRY IN ('US', 'CN') GROUP BY DATE, APP, COUNTRY ORDER BY APP ASC, CLICKS DESC;",
  },
)

export type NetworkReportSpec = Static<typeof NetworkReportSpecSchema>

export const GenerateNetworkReportRequestSchema = Type.Object(
  { reportSpec: Type.Optional(NetworkReportSpecSchema) },
  {
    ref: 'GenerateNetworkReportRequest',
    description: 'Request to generate an AdMob Network report.',
  },
)

export type GenerateNetworkReportRequest = Static<typeof GenerateNetworkReportRequestSchema>

export const GenerateNetworkReportResponseSchema = Type.Object(
  {
    footer: Type.Optional(ReportFooterSchema),
    header: Type.Optional(ReportHeaderSchema),
    row: Type.Optional(ReportRowSchema),
  },
  {
    ref: 'GenerateNetworkReportResponse',
    description:
      'The streaming response for the AdMob Network report where the first response contains the report header, then a stream of row responses, and finally a footer as the last response message. For example: [{ "header": { "dateRange": { "startDate": {"year": 2018, "month": 9, "day": 1}, "endDate": {"year": 2018, "month": 9, "day": 1} }, "localizationSettings": { "currencyCode": "USD", "languageCode": "en-US" } } }, { "row": { "dimensionValues": { "DATE": {"value": "20180918"}, "APP": { "value": "ca-app-pub-8123415297019784~1001342552", displayLabel: "My app name!" } }, "metricValues": { "ESTIMATED_EARNINGS": {"microsValue": 6500000} } } }, { "footer": {"matchingRowCount": 1} }]',
  },
)

export type GenerateNetworkReportResponse = Static<typeof GenerateNetworkReportResponseSchema>

export const ListAdSourcesResponseSchema = Type.Object(
  {
    adSources: Type.Optional(Type.Array(AdSourceSchema, { description: 'The ad sources.' })),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Used to set the `page_token` in the `ListAdSourcesRequest` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
  },
  { ref: 'ListAdSourcesResponse', description: 'Response for the ListAdSourcesRequest.' },
)

export type ListAdSourcesResponse = Static<typeof ListAdSourcesResponseSchema>

export const ListAdUnitsResponseSchema = Type.Object(
  {
    adUnits: Type.Optional(
      Type.Array(AdUnitSchema, {
        description: 'The resulting ad units for the requested account.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'If not empty, indicates that there may be more ad units for the request; this value should be passed in a new `ListAdUnitsRequest`.',
      }),
    ),
  },
  { ref: 'ListAdUnitsResponse', description: 'Response for the ad units list request.' },
)

export type ListAdUnitsResponse = Static<typeof ListAdUnitsResponseSchema>

export const ListAppsResponseSchema = Type.Object(
  {
    apps: Type.Optional(
      Type.Array(AppSchema, { description: 'The resulting apps for the requested account.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'If not empty, indicates that there may be more apps for the request; this value should be passed in a new `ListAppsRequest`.',
      }),
    ),
  },
  { ref: 'ListAppsResponse', description: 'Response for the apps list request.' },
)

export type ListAppsResponse = Static<typeof ListAppsResponseSchema>

export const PublisherAccountSchema = Type.Object(
  {
    currencyCode: Type.Optional(
      Type.String({
        description:
          'Currency code of the earning-related metrics, which is the 3-letter code defined in ISO 4217. The daily average rate is used for the currency conversion.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'Resource name of this account. Format is accounts/{publisher_id}.',
      }),
    ),
    publisherId: Type.Optional(
      Type.String({
        description:
          'The unique ID by which this publisher account can be identified in the API requests (for example, pub-1234567890).',
      }),
    ),
    reportingTimeZone: Type.Optional(
      Type.String({
        description:
          'The time zone that is used in reports that are generated for this account. The value is a time-zone ID as specified by the CLDR project, for example, "America/Los_Angeles".',
      }),
    ),
  },
  {
    ref: 'PublisherAccount',
    description:
      'A publisher account contains information relevant to the use of this API, such as the time zone used for the reports.',
  },
)

export type PublisherAccount = Static<typeof PublisherAccountSchema>

export const ListPublisherAccountsResponseSchema = Type.Object(
  {
    account: Type.Optional(
      Type.Array(PublisherAccountSchema, {
        description: 'Publisher that the client credentials can access.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'If not empty, indicates that there might be more accounts for the request; you must pass this value in a new `ListPublisherAccountsRequest`.',
      }),
    ),
  },
  {
    ref: 'ListPublisherAccountsResponse',
    description: 'Response for the publisher account list request.',
  },
)

export type ListPublisherAccountsResponse = Static<typeof ListPublisherAccountsResponseSchema>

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
