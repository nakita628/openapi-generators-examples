import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const GoogleAnalyticsAdminV1betaNumericValueSchema = type({
  'doubleValue?': type('number').describe('Double value'),
  'int64Value?': type('string').describe('Integer value'),
}).describe('To represent a number.')

export type GoogleAnalyticsAdminV1betaNumericValue =
  typeof GoogleAnalyticsAdminV1betaNumericValueSchema.infer

export const GoogleAnalyticsAdminV1betaAccessBetweenFilterSchema = type({
  'fromValue?': GoogleAnalyticsAdminV1betaNumericValueSchema.describe('Begins with this number.'),
  'toValue?': GoogleAnalyticsAdminV1betaNumericValueSchema.describe('Ends with this number.'),
}).describe('To express that the result needs to be between two numbers (inclusive).')

export type GoogleAnalyticsAdminV1betaAccessBetweenFilter =
  typeof GoogleAnalyticsAdminV1betaAccessBetweenFilterSchema.infer

export const GoogleAnalyticsAdminV1betaAccessDateRangeSchema = type({
  'endDate?': type('string').describe(
    "The inclusive end date for the query in the format `YYYY-MM-DD`. Cannot be before `startDate`. The format `NdaysAgo`, `yesterday`, or `today` is also accepted, and in that case, the date is inferred based on the current time in the request's time zone.",
  ),
  'startDate?': type('string').describe(
    "The inclusive start date for the query in the format `YYYY-MM-DD`. Cannot be after `endDate`. The format `NdaysAgo`, `yesterday`, or `today` is also accepted, and in that case, the date is inferred based on the current time in the request's time zone.",
  ),
}).describe('A contiguous range of days: startDate, startDate + 1, ..., endDate.')

export type GoogleAnalyticsAdminV1betaAccessDateRange =
  typeof GoogleAnalyticsAdminV1betaAccessDateRangeSchema.infer

export const GoogleAnalyticsAdminV1betaAccessDimensionSchema = type({
  'dimensionName?': type('string').describe(
    'The API name of the dimension. See [Data Access Schema](https://developers.google.com/analytics/devguides/config/admin/v1/access-api-schema) for the list of dimensions supported in this API. Dimensions are referenced by name in `dimensionFilter` and `orderBys`.',
  ),
}).describe(
  'Dimensions are attributes of your data. For example, the dimension `userEmail` indicates the email of the user that accessed reporting data. Dimension values in report responses are strings.',
)

export type GoogleAnalyticsAdminV1betaAccessDimension =
  typeof GoogleAnalyticsAdminV1betaAccessDimensionSchema.infer

export const GoogleAnalyticsAdminV1betaAccessDimensionHeaderSchema = type({
  'dimensionName?': type('string').describe("The dimension's name; for example 'userEmail'."),
}).describe(
  'Describes a dimension column in the report. Dimensions requested in a report produce column entries within rows and DimensionHeaders. However, dimensions used exclusively within filters or expressions do not produce columns in a report; correspondingly, those dimensions do not produce headers.',
)

export type GoogleAnalyticsAdminV1betaAccessDimensionHeader =
  typeof GoogleAnalyticsAdminV1betaAccessDimensionHeaderSchema.infer

export const GoogleAnalyticsAdminV1betaAccessDimensionValueSchema = type({
  'value?': type('string').describe(
    "The dimension value. For example, this value may be 'France' for the 'country' dimension.",
  ),
}).describe('The value of a dimension.')

export type GoogleAnalyticsAdminV1betaAccessDimensionValue =
  typeof GoogleAnalyticsAdminV1betaAccessDimensionValueSchema.infer

export const GoogleAnalyticsAdminV1betaAccessInListFilterSchema = type({
  'caseSensitive?': type('boolean').describe('If true, the string value is case sensitive.'),
  'values?': type('string[]').describe('The list of string values. Must be non-empty.'),
}).describe('The result needs to be in a list of string values.')

export type GoogleAnalyticsAdminV1betaAccessInListFilter =
  typeof GoogleAnalyticsAdminV1betaAccessInListFilterSchema.infer

export const GoogleAnalyticsAdminV1betaAccessNumericFilterSchema = type({
  'operation?': type(
    "'OPERATION_UNSPECIFIED' | 'EQUAL' | 'LESS_THAN' | 'LESS_THAN_OR_EQUAL' | 'GREATER_THAN' | 'GREATER_THAN_OR_EQUAL'",
  ).describe('The operation type for this filter.'),
  'value?': GoogleAnalyticsAdminV1betaNumericValueSchema.describe(
    'A numeric value or a date value.',
  ),
}).describe('Filters for numeric or date values.')

export type GoogleAnalyticsAdminV1betaAccessNumericFilter =
  typeof GoogleAnalyticsAdminV1betaAccessNumericFilterSchema.infer

export const GoogleAnalyticsAdminV1betaAccessStringFilterSchema = type({
  'caseSensitive?': type('boolean').describe('If true, the string value is case sensitive.'),
  'matchType?': type(
    "'MATCH_TYPE_UNSPECIFIED' | 'EXACT' | 'BEGINS_WITH' | 'ENDS_WITH' | 'CONTAINS' | 'FULL_REGEXP' | 'PARTIAL_REGEXP'",
  ).describe('The match type for this filter.'),
  'value?': type('string').describe('The string value used for the matching.'),
}).describe('The filter for strings.')

export type GoogleAnalyticsAdminV1betaAccessStringFilter =
  typeof GoogleAnalyticsAdminV1betaAccessStringFilterSchema.infer

export const GoogleAnalyticsAdminV1betaAccessFilterSchema = type({
  'betweenFilter?': GoogleAnalyticsAdminV1betaAccessBetweenFilterSchema.describe(
    'A filter for two values.',
  ),
  'fieldName?': type('string').describe('The dimension name or metric name.'),
  'inListFilter?': GoogleAnalyticsAdminV1betaAccessInListFilterSchema.describe(
    'A filter for in list values.',
  ),
  'numericFilter?': GoogleAnalyticsAdminV1betaAccessNumericFilterSchema.describe(
    'A filter for numeric or date values.',
  ),
  'stringFilter?':
    GoogleAnalyticsAdminV1betaAccessStringFilterSchema.describe('Strings related filter.'),
}).describe('An expression to filter dimension or metric values.')

export type GoogleAnalyticsAdminV1betaAccessFilter =
  typeof GoogleAnalyticsAdminV1betaAccessFilterSchema.infer

export const GoogleAnalyticsAdminV1betaAccessFilterExpressionSchema = scope({
  GoogleAnalyticsAdminV1betaAccessFilterSchema: GoogleAnalyticsAdminV1betaAccessFilterSchema,
  GoogleAnalyticsAdminV1betaAccessFilterExpressionSchema: [
    {
      'accessFilter?': [
        'GoogleAnalyticsAdminV1betaAccessFilterSchema',
        '@',
        "A primitive filter. In the same FilterExpression, all of the filter's field names need to be either all dimensions or all metrics.",
      ],
      'andGroup?': [
        'GoogleAnalyticsAdminV1betaAccessFilterExpressionListSchema',
        '@',
        'Each of the FilterExpressions in the and_group has an AND relationship.',
      ],
      'notExpression?': [
        'GoogleAnalyticsAdminV1betaAccessFilterExpressionSchema',
        '@',
        'The FilterExpression is NOT of not_expression.',
      ],
      'orGroup?': [
        'GoogleAnalyticsAdminV1betaAccessFilterExpressionListSchema',
        '@',
        'Each of the FilterExpressions in the or_group has an OR relationship.',
      ],
    },
    '@',
    'Expresses dimension or metric filters. The fields in the same expression need to be either all dimensions or all metrics.',
  ],
  GoogleAnalyticsAdminV1betaAccessFilterExpressionListSchema: [
    {
      'expressions?': [
        'GoogleAnalyticsAdminV1betaAccessFilterExpressionSchema[]',
        '@',
        'A list of filter expressions.',
      ],
    },
    '@',
    'A list of filter expressions.',
  ],
}).export().GoogleAnalyticsAdminV1betaAccessFilterExpressionSchema

export type GoogleAnalyticsAdminV1betaAccessFilterExpression =
  typeof GoogleAnalyticsAdminV1betaAccessFilterExpressionSchema.infer

export const GoogleAnalyticsAdminV1betaAccessFilterExpressionListSchema = scope({
  GoogleAnalyticsAdminV1betaAccessFilterSchema: GoogleAnalyticsAdminV1betaAccessFilterSchema,
  GoogleAnalyticsAdminV1betaAccessFilterExpressionSchema: [
    {
      'accessFilter?': [
        'GoogleAnalyticsAdminV1betaAccessFilterSchema',
        '@',
        "A primitive filter. In the same FilterExpression, all of the filter's field names need to be either all dimensions or all metrics.",
      ],
      'andGroup?': [
        'GoogleAnalyticsAdminV1betaAccessFilterExpressionListSchema',
        '@',
        'Each of the FilterExpressions in the and_group has an AND relationship.',
      ],
      'notExpression?': [
        'GoogleAnalyticsAdminV1betaAccessFilterExpressionSchema',
        '@',
        'The FilterExpression is NOT of not_expression.',
      ],
      'orGroup?': [
        'GoogleAnalyticsAdminV1betaAccessFilterExpressionListSchema',
        '@',
        'Each of the FilterExpressions in the or_group has an OR relationship.',
      ],
    },
    '@',
    'Expresses dimension or metric filters. The fields in the same expression need to be either all dimensions or all metrics.',
  ],
  GoogleAnalyticsAdminV1betaAccessFilterExpressionListSchema: [
    {
      'expressions?': [
        'GoogleAnalyticsAdminV1betaAccessFilterExpressionSchema[]',
        '@',
        'A list of filter expressions.',
      ],
    },
    '@',
    'A list of filter expressions.',
  ],
}).export().GoogleAnalyticsAdminV1betaAccessFilterExpressionListSchema

export type GoogleAnalyticsAdminV1betaAccessFilterExpressionList =
  typeof GoogleAnalyticsAdminV1betaAccessFilterExpressionListSchema.infer

export const GoogleAnalyticsAdminV1betaAccessMetricSchema = type({
  'metricName?': type('string').describe(
    'The API name of the metric. See [Data Access Schema](https://developers.google.com/analytics/devguides/config/admin/v1/access-api-schema) for the list of metrics supported in this API. Metrics are referenced by name in `metricFilter` & `orderBys`.',
  ),
}).describe(
  'The quantitative measurements of a report. For example, the metric `accessCount` is the total number of data access records.',
)

export type GoogleAnalyticsAdminV1betaAccessMetric =
  typeof GoogleAnalyticsAdminV1betaAccessMetricSchema.infer

export const GoogleAnalyticsAdminV1betaAccessMetricHeaderSchema = type({
  'metricName?': type('string').describe("The metric's name; for example 'accessCount'."),
}).describe(
  'Describes a metric column in the report. Visible metrics requested in a report produce column entries within rows and MetricHeaders. However, metrics used exclusively within filters or expressions do not produce columns in a report; correspondingly, those metrics do not produce headers.',
)

export type GoogleAnalyticsAdminV1betaAccessMetricHeader =
  typeof GoogleAnalyticsAdminV1betaAccessMetricHeaderSchema.infer

export const GoogleAnalyticsAdminV1betaAccessMetricValueSchema = type({
  'value?': type('string').describe("The measurement value. For example, this value may be '13'."),
}).describe('The value of a metric.')

export type GoogleAnalyticsAdminV1betaAccessMetricValue =
  typeof GoogleAnalyticsAdminV1betaAccessMetricValueSchema.infer

export const GoogleAnalyticsAdminV1betaAccessOrderByDimensionOrderBySchema = type({
  'dimensionName?': type('string').describe('A dimension name in the request to order by.'),
  'orderType?': type(
    "'ORDER_TYPE_UNSPECIFIED' | 'ALPHANUMERIC' | 'CASE_INSENSITIVE_ALPHANUMERIC' | 'NUMERIC'",
  ).describe('Controls the rule for dimension value ordering.'),
}).describe('Sorts by dimension values.')

export type GoogleAnalyticsAdminV1betaAccessOrderByDimensionOrderBy =
  typeof GoogleAnalyticsAdminV1betaAccessOrderByDimensionOrderBySchema.infer

export const GoogleAnalyticsAdminV1betaAccessOrderByMetricOrderBySchema = type({
  'metricName?': type('string').describe('A metric name in the request to order by.'),
}).describe('Sorts by metric values.')

export type GoogleAnalyticsAdminV1betaAccessOrderByMetricOrderBy =
  typeof GoogleAnalyticsAdminV1betaAccessOrderByMetricOrderBySchema.infer

export const GoogleAnalyticsAdminV1betaAccessOrderBySchema = type({
  'desc?': type('boolean').describe(
    'If true, sorts by descending order. If false or unspecified, sorts in ascending order.',
  ),
  'dimension?': GoogleAnalyticsAdminV1betaAccessOrderByDimensionOrderBySchema.describe(
    "Sorts results by a dimension's values.",
  ),
  'metric?': GoogleAnalyticsAdminV1betaAccessOrderByMetricOrderBySchema.describe(
    "Sorts results by a metric's values.",
  ),
}).describe(
  'Order bys define how rows will be sorted in the response. For example, ordering rows by descending access count is one ordering, and ordering rows by the country string is a different ordering.',
)

export type GoogleAnalyticsAdminV1betaAccessOrderBy =
  typeof GoogleAnalyticsAdminV1betaAccessOrderBySchema.infer

export const GoogleAnalyticsAdminV1betaAccessQuotaStatusSchema = type({
  'consumed?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Quota consumed by this request.',
  ),
  'remaining?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Quota remaining after this request.',
  ),
}).describe('Current state for a particular quota group.')

export type GoogleAnalyticsAdminV1betaAccessQuotaStatus =
  typeof GoogleAnalyticsAdminV1betaAccessQuotaStatusSchema.infer

export const GoogleAnalyticsAdminV1betaAccessQuotaSchema = type({
  'concurrentRequests?': GoogleAnalyticsAdminV1betaAccessQuotaStatusSchema.describe(
    'Properties can use up to 50 concurrent requests.',
  ),
  'serverErrorsPerProjectPerHour?': GoogleAnalyticsAdminV1betaAccessQuotaStatusSchema.describe(
    'Properties and cloud project pairs can have up to 50 server errors per hour.',
  ),
  'tokensPerDay?': GoogleAnalyticsAdminV1betaAccessQuotaStatusSchema.describe(
    'Properties can use 250,000 tokens per day. Most requests consume fewer than 10 tokens.',
  ),
  'tokensPerHour?': GoogleAnalyticsAdminV1betaAccessQuotaStatusSchema.describe(
    'Properties can use 50,000 tokens per hour. An API request consumes a single number of tokens, and that number is deducted from all of the hourly, daily, and per project hourly quotas.',
  ),
  'tokensPerProjectPerHour?': GoogleAnalyticsAdminV1betaAccessQuotaStatusSchema.describe(
    'Properties can use up to 25% of their tokens per project per hour. This amounts to Analytics 360 Properties can use 12,500 tokens per project per hour. An API request consumes a single number of tokens, and that number is deducted from all of the hourly, daily, and per project hourly quotas.',
  ),
}).describe(
  'Current state of all quotas for this Analytics property. If any quota for a property is exhausted, all requests to that property will return Resource Exhausted errors.',
)

export type GoogleAnalyticsAdminV1betaAccessQuota =
  typeof GoogleAnalyticsAdminV1betaAccessQuotaSchema.infer

export const GoogleAnalyticsAdminV1betaAccessRowSchema = type({
  'dimensionValues?': type(GoogleAnalyticsAdminV1betaAccessDimensionValueSchema)
    .array()
    .describe(
      'List of dimension values. These values are in the same order as specified in the request.',
    ),
  'metricValues?': type(GoogleAnalyticsAdminV1betaAccessMetricValueSchema)
    .array()
    .describe(
      'List of metric values. These values are in the same order as specified in the request.',
    ),
}).describe('Access report data for each row.')

export type GoogleAnalyticsAdminV1betaAccessRow =
  typeof GoogleAnalyticsAdminV1betaAccessRowSchema.infer

export const GoogleAnalyticsAdminV1betaAccountSchema = type({
  'createTime?': type('string').describe(
    'Output only. Time when this account was originally created.',
  ),
  'deleted?': type('boolean').describe(
    'Output only. Indicates whether this Account is soft-deleted or not. Deleted accounts are excluded from List results unless specifically requested.',
  ),
  'displayName?': type('string').describe(
    'Required. Human-readable display name for this account.',
  ),
  'name?': type('string').describe(
    'Output only. Resource name of this account. Format: accounts/{account} Example: "accounts/100"',
  ),
  'regionCode?': type('string').describe(
    'Country of business. Must be a Unicode CLDR region code.',
  ),
  'updateTime?': type('string').describe(
    'Output only. Time when account payload fields were last updated.',
  ),
}).describe('A resource message representing a Google Analytics account.')

export type GoogleAnalyticsAdminV1betaAccount = typeof GoogleAnalyticsAdminV1betaAccountSchema.infer

export const GoogleAnalyticsAdminV1betaPropertySummarySchema = type({
  'displayName?': type('string').describe(
    'Display name for the property referred to in this property summary.',
  ),
  'parent?': type('string').describe(
    'Resource name of this property\'s logical parent. Note: The Property-Moving UI can be used to change the parent. Format: accounts/{account}, properties/{property} Example: "accounts/100", "properties/200"',
  ),
  'property?': type('string').describe(
    'Resource name of property referred to by this property summary Format: properties/{property_id} Example: "properties/1000"',
  ),
  'propertyType?': type(
    "'PROPERTY_TYPE_UNSPECIFIED' | 'PROPERTY_TYPE_ORDINARY' | 'PROPERTY_TYPE_SUBPROPERTY' | 'PROPERTY_TYPE_ROLLUP'",
  ).describe("The property's property type."),
}).describe('A virtual resource representing metadata for a GA4 property.')

export type GoogleAnalyticsAdminV1betaPropertySummary =
  typeof GoogleAnalyticsAdminV1betaPropertySummarySchema.infer

export const GoogleAnalyticsAdminV1betaAccountSummarySchema = type({
  'account?': type('string').describe(
    'Resource name of account referred to by this account summary Format: accounts/{account_id} Example: "accounts/1000"',
  ),
  'displayName?': type('string').describe(
    'Display name for the account referred to in this account summary.',
  ),
  'name?': type('string').describe(
    'Resource name for this account summary. Format: accountSummaries/{account_id} Example: "accountSummaries/1000"',
  ),
  'propertySummaries?': type(GoogleAnalyticsAdminV1betaPropertySummarySchema)
    .array()
    .describe('List of summaries for child accounts of this account.'),
}).describe(
  'A virtual resource representing an overview of an account and all its child GA4 properties.',
)

export type GoogleAnalyticsAdminV1betaAccountSummary =
  typeof GoogleAnalyticsAdminV1betaAccountSummarySchema.infer

export const GoogleAnalyticsAdminV1betaAcknowledgeUserDataCollectionRequestSchema = type({
  'acknowledgement?': type('string').describe(
    'Required. An acknowledgement that the caller of this method understands the terms of user data collection. This field must contain the exact value: "I acknowledge that I have the necessary privacy disclosures and rights from my end users for the collection and processing of their data, including the association of such data with the visitation information Google Analytics collects from my site and/or app property."',
  ),
}).describe('Request message for AcknowledgeUserDataCollection RPC.')

export type GoogleAnalyticsAdminV1betaAcknowledgeUserDataCollectionRequest =
  typeof GoogleAnalyticsAdminV1betaAcknowledgeUserDataCollectionRequestSchema.infer

export const GoogleAnalyticsAdminV1betaAcknowledgeUserDataCollectionResponseSchema = type(
  {},
).describe('Response message for AcknowledgeUserDataCollection RPC.')

export type GoogleAnalyticsAdminV1betaAcknowledgeUserDataCollectionResponse =
  typeof GoogleAnalyticsAdminV1betaAcknowledgeUserDataCollectionResponseSchema.infer

export const GoogleAnalyticsAdminV1betaArchiveCustomDimensionRequestSchema = type({}).describe(
  'Request message for ArchiveCustomDimension RPC.',
)

export type GoogleAnalyticsAdminV1betaArchiveCustomDimensionRequest =
  typeof GoogleAnalyticsAdminV1betaArchiveCustomDimensionRequestSchema.infer

export const GoogleAnalyticsAdminV1betaArchiveCustomMetricRequestSchema = type({}).describe(
  'Request message for ArchiveCustomMetric RPC.',
)

export type GoogleAnalyticsAdminV1betaArchiveCustomMetricRequest =
  typeof GoogleAnalyticsAdminV1betaArchiveCustomMetricRequestSchema.infer

export const GoogleAnalyticsAdminV1betaConversionEventSchema = type({
  'createTime?': type('string').describe(
    'Output only. Time when this conversion event was created in the property.',
  ),
  'custom?': type('boolean').describe(
    'Output only. If set to true, this conversion event refers to a custom event. If set to false, this conversion event refers to a default event in GA. Default events typically have special meaning in GA. Default events are usually created for you by the GA system, but in some cases can be created by property admins. Custom events count towards the maximum number of custom conversion events that may be created per property.',
  ),
  'deletable?': type('boolean').describe(
    'Output only. If set, this event can currently be deleted with DeleteConversionEvent.',
  ),
  'eventName?': type('string').describe(
    "Immutable. The event name for this conversion event. Examples: 'click', 'purchase'",
  ),
  'name?': type('string').describe(
    'Output only. Resource name of this conversion event. Format: properties/{property}/conversionEvents/{conversion_event}',
  ),
}).describe('A conversion event in a Google Analytics property.')

export type GoogleAnalyticsAdminV1betaConversionEvent =
  typeof GoogleAnalyticsAdminV1betaConversionEventSchema.infer

export const GoogleAnalyticsAdminV1betaDataRetentionSettingsSchema = type({
  'eventDataRetention?': type(
    "'RETENTION_DURATION_UNSPECIFIED' | 'TWO_MONTHS' | 'FOURTEEN_MONTHS' | 'TWENTY_SIX_MONTHS' | 'THIRTY_EIGHT_MONTHS' | 'FIFTY_MONTHS'",
  ).describe('The length of time that event-level data is retained.'),
  'name?': type('string').describe(
    'Output only. Resource name for this DataRetentionSetting resource. Format: properties/{property}/dataRetentionSettings',
  ),
  'resetUserDataOnNewActivity?': type('boolean').describe(
    'If true, reset the retention period for the user identifier with every event from that user.',
  ),
}).describe('Settings values for data retention. This is a singleton resource.')

export type GoogleAnalyticsAdminV1betaDataRetentionSettings =
  typeof GoogleAnalyticsAdminV1betaDataRetentionSettingsSchema.infer

export const GoogleAnalyticsAdminV1betaDataStreamAndroidAppStreamDataSchema = type({
  'firebaseAppId?': type('string').describe(
    'Output only. ID of the corresponding Android app in Firebase, if any. This ID can change if the Android app is deleted and recreated.',
  ),
  'packageName?': type('string').describe(
    'Immutable. The package name for the app being measured. Example: "com.example.myandroidapp"',
  ),
}).describe('Data specific to Android app streams.')

export type GoogleAnalyticsAdminV1betaDataStreamAndroidAppStreamData =
  typeof GoogleAnalyticsAdminV1betaDataStreamAndroidAppStreamDataSchema.infer

export const GoogleAnalyticsAdminV1betaDataStreamIosAppStreamDataSchema = type({
  'bundleId?': type('string').describe(
    'Required. Immutable. The Apple App Store Bundle ID for the app Example: "com.example.myiosapp"',
  ),
  'firebaseAppId?': type('string').describe(
    'Output only. ID of the corresponding iOS app in Firebase, if any. This ID can change if the iOS app is deleted and recreated.',
  ),
}).describe('Data specific to iOS app streams.')

export type GoogleAnalyticsAdminV1betaDataStreamIosAppStreamData =
  typeof GoogleAnalyticsAdminV1betaDataStreamIosAppStreamDataSchema.infer

export const GoogleAnalyticsAdminV1betaDataStreamWebStreamDataSchema = type({
  'defaultUri?': type('string').describe(
    'Immutable. Domain name of the web app being measured, or empty. Example: "http://www.google.com", "https://www.google.com"',
  ),
  'firebaseAppId?': type('string').describe(
    'Output only. ID of the corresponding web app in Firebase, if any. This ID can change if the web app is deleted and recreated.',
  ),
  'measurementId?': type('string').describe(
    'Output only. Analytics "Measurement ID", without the "G-" prefix. Example: "G-1A2BCD345E" would just be "1A2BCD345E"',
  ),
}).describe('Data specific to web streams.')

export type GoogleAnalyticsAdminV1betaDataStreamWebStreamData =
  typeof GoogleAnalyticsAdminV1betaDataStreamWebStreamDataSchema.infer

export const GoogleAnalyticsAdminV1betaDataStreamSchema = type({
  'androidAppStreamData?': GoogleAnalyticsAdminV1betaDataStreamAndroidAppStreamDataSchema.describe(
    'Data specific to Android app streams. Must be populated if type is ANDROID_APP_DATA_STREAM.',
  ),
  'createTime?': type('string').describe(
    'Output only. Time when this stream was originally created.',
  ),
  'displayName?': type('string').describe(
    'Human-readable display name for the Data Stream. Required for web data streams. The max allowed display name length is 255 UTF-16 code units.',
  ),
  'iosAppStreamData?': GoogleAnalyticsAdminV1betaDataStreamIosAppStreamDataSchema.describe(
    'Data specific to iOS app streams. Must be populated if type is IOS_APP_DATA_STREAM.',
  ),
  'name?': type('string').describe(
    'Output only. Resource name of this Data Stream. Format: properties/{property_id}/dataStreams/{stream_id} Example: "properties/1000/dataStreams/2000"',
  ),
  'type?': type(
    "'DATA_STREAM_TYPE_UNSPECIFIED' | 'WEB_DATA_STREAM' | 'ANDROID_APP_DATA_STREAM' | 'IOS_APP_DATA_STREAM'",
  ).describe('Required. Immutable. The type of this DataStream resource.'),
  'updateTime?': type('string').describe(
    'Output only. Time when stream payload fields were last updated.',
  ),
  'webStreamData?': GoogleAnalyticsAdminV1betaDataStreamWebStreamDataSchema.describe(
    'Data specific to web streams. Must be populated if type is WEB_DATA_STREAM.',
  ),
}).describe('A resource message representing a data stream.')

export type GoogleAnalyticsAdminV1betaDataStream =
  typeof GoogleAnalyticsAdminV1betaDataStreamSchema.infer

export const GoogleAnalyticsAdminV1betaFirebaseLinkSchema = type({
  'createTime?': type('string').describe(
    'Output only. Time when this FirebaseLink was originally created.',
  ),
  'name?': type('string').describe(
    'Output only. Example format: properties/1234/firebaseLinks/5678',
  ),
  'project?': type('string').describe(
    "Immutable. Firebase project resource name. When creating a FirebaseLink, you may provide this resource name using either a project number or project ID. Once this resource has been created, returned FirebaseLinks will always have a project_name that contains a project number. Format: 'projects/{project number}' Example: 'projects/1234'",
  ),
}).describe('A link between a GA4 property and a Firebase project.')

export type GoogleAnalyticsAdminV1betaFirebaseLink =
  typeof GoogleAnalyticsAdminV1betaFirebaseLinkSchema.infer

export const GoogleAnalyticsAdminV1betaGoogleAdsLinkSchema = type({
  'adsPersonalizationEnabled?': type('boolean').describe(
    'Enable personalized advertising features with this integration. Automatically publish my Google Analytics audience lists and Google Analytics remarketing events/parameters to the linked Google Ads account. If this field is not set on create/update, it will be defaulted to true.',
  ),
  'canManageClients?': type('boolean').describe(
    'Output only. If true, this link is for a Google Ads manager account.',
  ),
  'createTime?': type('string').describe(
    'Output only. Time when this link was originally created.',
  ),
  'creatorEmailAddress?': type('string').describe(
    "Output only. Email address of the user that created the link. An empty string will be returned if the email address can't be retrieved.",
  ),
  'customerId?': type('string').describe('Immutable. Google Ads customer ID.'),
  'name?': type('string').describe(
    'Output only. Format: properties/{propertyId}/googleAdsLinks/{googleAdsLinkId} Note: googleAdsLinkId is not the Google Ads customer ID.',
  ),
  'updateTime?': type('string').describe('Output only. Time when this link was last updated.'),
}).describe('A link between a GA4 property and a Google Ads account.')

export type GoogleAnalyticsAdminV1betaGoogleAdsLink =
  typeof GoogleAnalyticsAdminV1betaGoogleAdsLinkSchema.infer

export const GoogleAnalyticsAdminV1betaMeasurementProtocolSecretSchema = type({
  'displayName?': type('string').describe('Required. Human-readable display name for this secret.'),
  'name?': type('string').describe(
    'Output only. Resource name of this secret. This secret may be a child of any type of stream. Format: properties/{property}/dataStreams/{dataStream}/measurementProtocolSecrets/{measurementProtocolSecret}',
  ),
  'secretValue?': type('string').describe(
    "Output only. The measurement protocol secret value. Pass this value to the api_secret field of the Measurement Protocol API when sending hits to this secret's parent property.",
  ),
}).describe('A secret value used for sending hits to Measurement Protocol.')

export type GoogleAnalyticsAdminV1betaMeasurementProtocolSecret =
  typeof GoogleAnalyticsAdminV1betaMeasurementProtocolSecretSchema.infer

export const GoogleAnalyticsAdminV1betaPropertySchema = type({
  'account?': type('string').describe(
    'Immutable. The resource name of the parent account Format: accounts/{account_id} Example: "accounts/123"',
  ),
  'createTime?': type('string').describe(
    'Output only. Time when the entity was originally created.',
  ),
  'currencyCode?': type('string').describe(
    'The currency type used in reports involving monetary values. Format: https://en.wikipedia.org/wiki/ISO_4217 Examples: "USD", "EUR", "JPY"',
  ),
  'deleteTime?': type('string').describe(
    'Output only. If set, the time at which this property was trashed. If not set, then this property is not currently in the trash can.',
  ),
  'displayName?': type('string').describe(
    'Required. Human-readable display name for this property. The max allowed display name length is 100 UTF-16 code units.',
  ),
  'expireTime?': type('string').describe(
    'Output only. If set, the time at which this trashed property will be permanently deleted. If not set, then this property is not currently in the trash can and is not slated to be deleted.',
  ),
  'industryCategory?': type
    .enumerated(
      'INDUSTRY_CATEGORY_UNSPECIFIED',
      'AUTOMOTIVE',
      'BUSINESS_AND_INDUSTRIAL_MARKETS',
      'FINANCE',
      'HEALTHCARE',
      'TECHNOLOGY',
      'TRAVEL',
      'OTHER',
      'ARTS_AND_ENTERTAINMENT',
      'BEAUTY_AND_FITNESS',
      'BOOKS_AND_LITERATURE',
      'FOOD_AND_DRINK',
      'GAMES',
      'HOBBIES_AND_LEISURE',
      'HOME_AND_GARDEN',
      'INTERNET_AND_TELECOM',
      'LAW_AND_GOVERNMENT',
      'NEWS',
      'ONLINE_COMMUNITIES',
      'PEOPLE_AND_SOCIETY',
      'PETS_AND_ANIMALS',
      'REAL_ESTATE',
      'REFERENCE',
      'SCIENCE',
      'SPORTS',
      'JOBS_AND_EDUCATION',
      'SHOPPING',
    )
    .describe('Industry associated with this property Example: AUTOMOTIVE, FOOD_AND_DRINK'),
  'name?': type('string').describe(
    'Output only. Resource name of this property. Format: properties/{property_id} Example: "properties/1000"',
  ),
  'parent?': type('string').describe(
    'Immutable. Resource name of this property\'s logical parent. Note: The Property-Moving UI can be used to change the parent. Format: accounts/{account}, properties/{property} Example: "accounts/100", "properties/101"',
  ),
  'propertyType?': type(
    "'PROPERTY_TYPE_UNSPECIFIED' | 'PROPERTY_TYPE_ORDINARY' | 'PROPERTY_TYPE_SUBPROPERTY' | 'PROPERTY_TYPE_ROLLUP'",
  ).describe(
    'Immutable. The property type for this Property resource. When creating a property, if the type is "PROPERTY_TYPE_UNSPECIFIED", then "ORDINARY_PROPERTY" will be implied. "SUBPROPERTY" and "ROLLUP_PROPERTY" types cannot yet be created with the Google Analytics Admin API.',
  ),
  'serviceLevel?': type(
    "'SERVICE_LEVEL_UNSPECIFIED' | 'GOOGLE_ANALYTICS_STANDARD' | 'GOOGLE_ANALYTICS_360'",
  ).describe('Output only. The Google Analytics service level that applies to this property.'),
  'timeZone?': type('string').describe(
    'Required. Reporting Time Zone, used as the day boundary for reports, regardless of where the data originates. If the time zone honors DST, Analytics will automatically adjust for the changes. NOTE: Changing the time zone only affects data going forward, and is not applied retroactively. Format: https://www.iana.org/time-zones Example: "America/Los_Angeles"',
  ),
  'updateTime?': type('string').describe(
    'Output only. Time when entity payload fields were last updated.',
  ),
}).describe('A resource message representing a Google Analytics GA4 property.')

export type GoogleAnalyticsAdminV1betaProperty =
  typeof GoogleAnalyticsAdminV1betaPropertySchema.infer

export const GoogleAnalyticsAdminV1betaChangeHistoryChangeChangeHistoryResourceSchema = type({
  'account?': GoogleAnalyticsAdminV1betaAccountSchema.describe(
    'A snapshot of an Account resource in change history.',
  ),
  'conversionEvent?': GoogleAnalyticsAdminV1betaConversionEventSchema.describe(
    'A snapshot of a ConversionEvent resource in change history.',
  ),
  'dataRetentionSettings?': GoogleAnalyticsAdminV1betaDataRetentionSettingsSchema.describe(
    'A snapshot of a data retention settings resource in change history.',
  ),
  'dataStream?': GoogleAnalyticsAdminV1betaDataStreamSchema.describe(
    'A snapshot of a DataStream resource in change history.',
  ),
  'firebaseLink?': GoogleAnalyticsAdminV1betaFirebaseLinkSchema.describe(
    'A snapshot of a FirebaseLink resource in change history.',
  ),
  'googleAdsLink?': GoogleAnalyticsAdminV1betaGoogleAdsLinkSchema.describe(
    'A snapshot of a GoogleAdsLink resource in change history.',
  ),
  'measurementProtocolSecret?': GoogleAnalyticsAdminV1betaMeasurementProtocolSecretSchema.describe(
    'A snapshot of a MeasurementProtocolSecret resource in change history.',
  ),
  'property?': GoogleAnalyticsAdminV1betaPropertySchema.describe(
    'A snapshot of a Property resource in change history.',
  ),
}).describe('A snapshot of a resource as before or after the result of a change in change history.')

export type GoogleAnalyticsAdminV1betaChangeHistoryChangeChangeHistoryResource =
  typeof GoogleAnalyticsAdminV1betaChangeHistoryChangeChangeHistoryResourceSchema.infer

export const GoogleAnalyticsAdminV1betaChangeHistoryChangeSchema = type({
  'action?': type("'ACTION_TYPE_UNSPECIFIED' | 'CREATED' | 'UPDATED' | 'DELETED'").describe(
    'The type of action that changed this resource.',
  ),
  'resource?': type('string').describe(
    'Resource name of the resource whose changes are described by this entry.',
  ),
  'resourceAfterChange?':
    GoogleAnalyticsAdminV1betaChangeHistoryChangeChangeHistoryResourceSchema.describe(
      'Resource contents from after the change was made. If this resource was deleted in this change, this field will be missing.',
    ),
  'resourceBeforeChange?':
    GoogleAnalyticsAdminV1betaChangeHistoryChangeChangeHistoryResourceSchema.describe(
      'Resource contents from before the change was made. If this resource was created in this change, this field will be missing.',
    ),
}).describe('A description of a change to a single Google Analytics resource.')

export type GoogleAnalyticsAdminV1betaChangeHistoryChange =
  typeof GoogleAnalyticsAdminV1betaChangeHistoryChangeSchema.infer

export const GoogleAnalyticsAdminV1betaChangeHistoryEventSchema = type({
  'actorType?': type("'ACTOR_TYPE_UNSPECIFIED' | 'USER' | 'SYSTEM' | 'SUPPORT'").describe(
    'The type of actor that made this change.',
  ),
  'changeTime?': type('string').describe('Time when change was made.'),
  'changes?': type(GoogleAnalyticsAdminV1betaChangeHistoryChangeSchema)
    .array()
    .describe(
      'A list of changes made in this change history event that fit the filters specified in SearchChangeHistoryEventsRequest.',
    ),
  'changesFiltered?': type('boolean').describe(
    'If true, then the list of changes returned was filtered, and does not represent all changes that occurred in this event.',
  ),
  'id?': type('string').describe(
    'ID of this change history event. This ID is unique across Google Analytics.',
  ),
  'userActorEmail?': type('string').describe(
    'Email address of the Google account that made the change. This will be a valid email address if the actor field is set to USER, and empty otherwise. Google accounts that have been deleted will cause an error.',
  ),
}).describe(
  'A set of changes within a Google Analytics account or its child properties that resulted from the same cause. Common causes would be updates made in the Google Analytics UI, changes from customer support, or automatic Google Analytics system changes.',
)

export type GoogleAnalyticsAdminV1betaChangeHistoryEvent =
  typeof GoogleAnalyticsAdminV1betaChangeHistoryEventSchema.infer

export const GoogleAnalyticsAdminV1betaCustomDimensionSchema = type({
  'description?': type('string').describe(
    'Optional. Description for this custom dimension. Max length of 150 characters.',
  ),
  'disallowAdsPersonalization?': type('boolean').describe(
    'Optional. If set to true, sets this dimension as NPA and excludes it from ads personalization. This is currently only supported by user-scoped custom dimensions.',
  ),
  'displayName?': type('string').describe(
    'Required. Display name for this custom dimension as shown in the Analytics UI. Max length of 82 characters, alphanumeric plus space and underscore starting with a letter. Legacy system-generated display names may contain square brackets, but updates to this field will never permit square brackets.',
  ),
  'name?': type('string').describe(
    'Output only. Resource name for this CustomDimension resource. Format: properties/{property}/customDimensions/{customDimension}',
  ),
  'parameterName?': type('string').describe(
    'Required. Immutable. Tagging parameter name for this custom dimension. If this is a user-scoped dimension, then this is the user property name. If this is an event-scoped dimension, then this is the event parameter name. If this is an item-scoped dimension, then this is the parameter name found in the eCommerce items array. May only contain alphanumeric and underscore characters, starting with a letter. Max length of 24 characters for user-scoped dimensions, 40 characters for event-scoped dimensions.',
  ),
  'scope?': type("'DIMENSION_SCOPE_UNSPECIFIED' | 'EVENT' | 'USER' | 'ITEM'").describe(
    'Required. Immutable. The scope of this dimension.',
  ),
}).describe('A definition for a CustomDimension.')

export type GoogleAnalyticsAdminV1betaCustomDimension =
  typeof GoogleAnalyticsAdminV1betaCustomDimensionSchema.infer

export const GoogleAnalyticsAdminV1betaCustomMetricSchema = type({
  'description?': type('string').describe(
    'Optional. Description for this custom dimension. Max length of 150 characters.',
  ),
  'displayName?': type('string').describe(
    'Required. Display name for this custom metric as shown in the Analytics UI. Max length of 82 characters, alphanumeric plus space and underscore starting with a letter. Legacy system-generated display names may contain square brackets, but updates to this field will never permit square brackets.',
  ),
  'measurementUnit?': type(
    "'MEASUREMENT_UNIT_UNSPECIFIED' | 'STANDARD' | 'CURRENCY' | 'FEET' | 'METERS' | 'KILOMETERS' | 'MILES' | 'MILLISECONDS' | 'SECONDS' | 'MINUTES' | 'HOURS'",
  ).describe("Required. The type for the custom metric's value."),
  'name?': type('string').describe(
    'Output only. Resource name for this CustomMetric resource. Format: properties/{property}/customMetrics/{customMetric}',
  ),
  'parameterName?': type('string').describe(
    'Required. Immutable. Tagging name for this custom metric. If this is an event-scoped metric, then this is the event parameter name. May only contain alphanumeric and underscore charactes, starting with a letter. Max length of 40 characters for event-scoped metrics.',
  ),
  'restrictedMetricType?': type(
    "'RESTRICTED_METRIC_TYPE_UNSPECIFIED' | 'COST_DATA' | 'REVENUE_DATA'",
  )
    .array()
    .describe(
      'Optional. Types of restricted data that this metric may contain. Required for metrics with CURRENCY measurement unit. Must be empty for metrics with a non-CURRENCY measurement unit.',
    ),
  'scope?': type("'METRIC_SCOPE_UNSPECIFIED' | 'EVENT'").describe(
    'Required. Immutable. The scope of this custom metric.',
  ),
}).describe('A definition for a custom metric.')

export type GoogleAnalyticsAdminV1betaCustomMetric =
  typeof GoogleAnalyticsAdminV1betaCustomMetricSchema.infer

export const GoogleAnalyticsAdminV1betaDataSharingSettingsSchema = type({
  'name?': type('string').describe(
    'Output only. Resource name. Format: accounts/{account}/dataSharingSettings Example: "accounts/1000/dataSharingSettings"',
  ),
  'sharingWithGoogleAnySalesEnabled?': type('boolean').describe(
    'Allows any of Google sales to access the data in order to suggest configuration changes to improve results.',
  ),
  'sharingWithGoogleAssignedSalesEnabled?': type('boolean').describe(
    'Allows Google sales teams that are assigned to the customer to access the data in order to suggest configuration changes to improve results. Sales team restrictions still apply when enabled.',
  ),
  'sharingWithGoogleProductsEnabled?': type('boolean').describe(
    'Allows Google to use the data to improve other Google products or services.',
  ),
  'sharingWithGoogleSupportEnabled?': type('boolean').describe(
    'Allows Google support to access the data in order to help troubleshoot issues.',
  ),
  'sharingWithOthersEnabled?': type('boolean').describe(
    'Allows Google to share the data anonymously in aggregate form with others.',
  ),
}).describe('A resource message representing data sharing settings of a Google Analytics account.')

export type GoogleAnalyticsAdminV1betaDataSharingSettings =
  typeof GoogleAnalyticsAdminV1betaDataSharingSettingsSchema.infer

export const GoogleAnalyticsAdminV1betaListAccountSummariesResponseSchema = type({
  'accountSummaries?': type(GoogleAnalyticsAdminV1betaAccountSummarySchema)
    .array()
    .describe('Account summaries of all accounts the caller has access to.'),
  'nextPageToken?': type('string').describe(
    'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
}).describe('Response message for ListAccountSummaries RPC.')

export type GoogleAnalyticsAdminV1betaListAccountSummariesResponse =
  typeof GoogleAnalyticsAdminV1betaListAccountSummariesResponseSchema.infer

export const GoogleAnalyticsAdminV1betaListAccountsResponseSchema = type({
  'accounts?': type(GoogleAnalyticsAdminV1betaAccountSchema)
    .array()
    .describe('Results that were accessible to the caller.'),
  'nextPageToken?': type('string').describe(
    'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
}).describe('Request message for ListAccounts RPC.')

export type GoogleAnalyticsAdminV1betaListAccountsResponse =
  typeof GoogleAnalyticsAdminV1betaListAccountsResponseSchema.infer

export const GoogleAnalyticsAdminV1betaListConversionEventsResponseSchema = type({
  'conversionEvents?': type(GoogleAnalyticsAdminV1betaConversionEventSchema)
    .array()
    .describe('The requested conversion events'),
  'nextPageToken?': type('string').describe(
    'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
}).describe('Response message for ListConversionEvents RPC.')

export type GoogleAnalyticsAdminV1betaListConversionEventsResponse =
  typeof GoogleAnalyticsAdminV1betaListConversionEventsResponseSchema.infer

export const GoogleAnalyticsAdminV1betaListCustomDimensionsResponseSchema = type({
  'customDimensions?': type(GoogleAnalyticsAdminV1betaCustomDimensionSchema)
    .array()
    .describe('List of CustomDimensions.'),
  'nextPageToken?': type('string').describe(
    'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
}).describe('Response message for ListCustomDimensions RPC.')

export type GoogleAnalyticsAdminV1betaListCustomDimensionsResponse =
  typeof GoogleAnalyticsAdminV1betaListCustomDimensionsResponseSchema.infer

export const GoogleAnalyticsAdminV1betaListCustomMetricsResponseSchema = type({
  'customMetrics?': type(GoogleAnalyticsAdminV1betaCustomMetricSchema)
    .array()
    .describe('List of CustomMetrics.'),
  'nextPageToken?': type('string').describe(
    'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
}).describe('Response message for ListCustomMetrics RPC.')

export type GoogleAnalyticsAdminV1betaListCustomMetricsResponse =
  typeof GoogleAnalyticsAdminV1betaListCustomMetricsResponseSchema.infer

export const GoogleAnalyticsAdminV1betaListDataStreamsResponseSchema = type({
  'dataStreams?': type(GoogleAnalyticsAdminV1betaDataStreamSchema)
    .array()
    .describe('List of DataStreams.'),
  'nextPageToken?': type('string').describe(
    'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
}).describe('Response message for ListDataStreams RPC.')

export type GoogleAnalyticsAdminV1betaListDataStreamsResponse =
  typeof GoogleAnalyticsAdminV1betaListDataStreamsResponseSchema.infer

export const GoogleAnalyticsAdminV1betaListFirebaseLinksResponseSchema = type({
  'firebaseLinks?': type(GoogleAnalyticsAdminV1betaFirebaseLinkSchema)
    .array()
    .describe('List of FirebaseLinks. This will have at most one value.'),
  'nextPageToken?': type('string').describe(
    'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages. Currently, Google Analytics supports only one FirebaseLink per property, so this will never be populated.',
  ),
}).describe('Response message for ListFirebaseLinks RPC')

export type GoogleAnalyticsAdminV1betaListFirebaseLinksResponse =
  typeof GoogleAnalyticsAdminV1betaListFirebaseLinksResponseSchema.infer

export const GoogleAnalyticsAdminV1betaListGoogleAdsLinksResponseSchema = type({
  'googleAdsLinks?': type(GoogleAnalyticsAdminV1betaGoogleAdsLinkSchema)
    .array()
    .describe('List of GoogleAdsLinks.'),
  'nextPageToken?': type('string').describe(
    'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
}).describe('Response message for ListGoogleAdsLinks RPC.')

export type GoogleAnalyticsAdminV1betaListGoogleAdsLinksResponse =
  typeof GoogleAnalyticsAdminV1betaListGoogleAdsLinksResponseSchema.infer

export const GoogleAnalyticsAdminV1betaListMeasurementProtocolSecretsResponseSchema = type({
  'measurementProtocolSecrets?': type(GoogleAnalyticsAdminV1betaMeasurementProtocolSecretSchema)
    .array()
    .describe('A list of secrets for the parent stream specified in the request.'),
  'nextPageToken?': type('string').describe(
    'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
}).describe('Response message for ListMeasurementProtocolSecret RPC')

export type GoogleAnalyticsAdminV1betaListMeasurementProtocolSecretsResponse =
  typeof GoogleAnalyticsAdminV1betaListMeasurementProtocolSecretsResponseSchema.infer

export const GoogleAnalyticsAdminV1betaListPropertiesResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
  'properties?': type(GoogleAnalyticsAdminV1betaPropertySchema)
    .array()
    .describe('Results that matched the filter criteria and were accessible to the caller.'),
}).describe('Response message for ListProperties RPC.')

export type GoogleAnalyticsAdminV1betaListPropertiesResponse =
  typeof GoogleAnalyticsAdminV1betaListPropertiesResponseSchema.infer

export const GoogleAnalyticsAdminV1betaProvisionAccountTicketRequestSchema = type({
  'account?': GoogleAnalyticsAdminV1betaAccountSchema.describe('The account to create.'),
  'redirectUri?': type('string').describe(
    'Redirect URI where the user will be sent after accepting Terms of Service. Must be configured in Cloud Console as a Redirect URI.',
  ),
}).describe('Request message for ProvisionAccountTicket RPC.')

export type GoogleAnalyticsAdminV1betaProvisionAccountTicketRequest =
  typeof GoogleAnalyticsAdminV1betaProvisionAccountTicketRequestSchema.infer

export const GoogleAnalyticsAdminV1betaProvisionAccountTicketResponseSchema = type({
  'accountTicketId?': type('string').describe('The param to be passed in the ToS link.'),
}).describe('Response message for ProvisionAccountTicket RPC.')

export type GoogleAnalyticsAdminV1betaProvisionAccountTicketResponse =
  typeof GoogleAnalyticsAdminV1betaProvisionAccountTicketResponseSchema.infer

export const GoogleAnalyticsAdminV1betaRunAccessReportRequestSchema = type({
  'dateRanges?': type(GoogleAnalyticsAdminV1betaAccessDateRangeSchema)
    .array()
    .describe(
      'Date ranges of access records to read. If multiple date ranges are requested, each response row will contain a zero based date range index. If two date ranges overlap, the access records for the overlapping days is included in the response rows for both date ranges. Requests are allowed up to 2 date ranges.',
    ),
  'dimensionFilter?': GoogleAnalyticsAdminV1betaAccessFilterExpressionSchema.describe(
    'Dimension filters let you restrict report response to specific dimension values which match the filter. For example, filtering on access records of a single user. To learn more, see [Fundamentals of Dimension Filters](https://developers.google.com/analytics/devguides/reporting/data/v1/basics#dimension_filters) for examples. Metrics cannot be used in this filter.',
  ),
  'dimensions?': type(GoogleAnalyticsAdminV1betaAccessDimensionSchema)
    .array()
    .describe(
      'The dimensions requested and displayed in the response. Requests are allowed up to 9 dimensions.',
    ),
  'limit?': type('string').describe(
    "The number of rows to return. If unspecified, 10,000 rows are returned. The API returns a maximum of 100,000 rows per request, no matter how many you ask for. `limit` must be positive. The API may return fewer rows than the requested `limit`, if there aren't as many remaining rows as the `limit`. For instance, there are fewer than 300 possible values for the dimension `country`, so when reporting on only `country`, you can't get more than 300 rows, even if you set `limit` to a higher value. To learn more about this pagination parameter, see [Pagination](https://developers.google.com/analytics/devguides/reporting/data/v1/basics#pagination).",
  ),
  'metricFilter?': GoogleAnalyticsAdminV1betaAccessFilterExpressionSchema.describe(
    "Metric filters allow you to restrict report response to specific metric values which match the filter. Metric filters are applied after aggregating the report's rows, similar to SQL having-clause. Dimensions cannot be used in this filter.",
  ),
  'metrics?': type(GoogleAnalyticsAdminV1betaAccessMetricSchema)
    .array()
    .describe(
      'The metrics requested and displayed in the response. Requests are allowed up to 10 metrics.',
    ),
  'offset?': type('string').describe(
    'The row count of the start row. The first row is counted as row 0. If offset is unspecified, it is treated as 0. If offset is zero, then this method will return the first page of results with `limit` entries. To learn more about this pagination parameter, see [Pagination](https://developers.google.com/analytics/devguides/reporting/data/v1/basics#pagination).',
  ),
  'orderBys?': type(GoogleAnalyticsAdminV1betaAccessOrderBySchema)
    .array()
    .describe('Specifies how rows are ordered in the response.'),
  'returnEntityQuota?': type('boolean').describe(
    "Toggles whether to return the current state of this Analytics Property's quota. Quota is returned in [AccessQuota](#AccessQuota). For account-level requests, this field must be false.",
  ),
  'timeZone?': type('string').describe(
    'This request\'s time zone if specified. If unspecified, the property\'s time zone is used. The request\'s time zone is used to interpret the start & end dates of the report. Formatted as strings from the IANA Time Zone database (https://www.iana.org/time-zones); for example "America/New_York" or "Asia/Tokyo".',
  ),
}).describe('The request for a Data Access Record Report.')

export type GoogleAnalyticsAdminV1betaRunAccessReportRequest =
  typeof GoogleAnalyticsAdminV1betaRunAccessReportRequestSchema.infer

export const GoogleAnalyticsAdminV1betaRunAccessReportResponseSchema = type({
  'dimensionHeaders?': type(GoogleAnalyticsAdminV1betaAccessDimensionHeaderSchema)
    .array()
    .describe(
      'The header for a column in the report that corresponds to a specific dimension. The number of DimensionHeaders and ordering of DimensionHeaders matches the dimensions present in rows.',
    ),
  'metricHeaders?': type(GoogleAnalyticsAdminV1betaAccessMetricHeaderSchema)
    .array()
    .describe(
      'The header for a column in the report that corresponds to a specific metric. The number of MetricHeaders and ordering of MetricHeaders matches the metrics present in rows.',
    ),
  'quota?': GoogleAnalyticsAdminV1betaAccessQuotaSchema.describe(
    "The quota state for this Analytics property including this request. This field doesn't work with account-level requests.",
  ),
  'rowCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of rows in the query result. `rowCount` is independent of the number of rows returned in the response, the `limit` request parameter, and the `offset` request parameter. For example if a query returns 175 rows and includes `limit` of 50 in the API request, the response will contain `rowCount` of 175 but only 50 rows. To learn more about this pagination parameter, see [Pagination](https://developers.google.com/analytics/devguides/reporting/data/v1/basics#pagination).',
  ),
  'rows?': type(GoogleAnalyticsAdminV1betaAccessRowSchema)
    .array()
    .describe('Rows of dimension value combinations and metric values in the report.'),
}).describe('The customized Data Access Record Report response.')

export type GoogleAnalyticsAdminV1betaRunAccessReportResponse =
  typeof GoogleAnalyticsAdminV1betaRunAccessReportResponseSchema.infer

export const GoogleAnalyticsAdminV1betaSearchChangeHistoryEventsRequestSchema = type({
  'action?': type("'ACTION_TYPE_UNSPECIFIED' | 'CREATED' | 'UPDATED' | 'DELETED'")
    .array()
    .describe(
      'Optional. If set, only return changes that match one or more of these types of actions.',
    ),
  'actorEmail?': type('string[]').describe(
    'Optional. If set, only return changes if they are made by a user in this list.',
  ),
  'earliestChangeTime?': type('string').describe(
    'Optional. If set, only return changes made after this time (inclusive).',
  ),
  'latestChangeTime?': type('string').describe(
    'Optional. If set, only return changes made before this time (inclusive).',
  ),
  'pageSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Optional. The maximum number of ChangeHistoryEvent items to return. The service may return fewer than this value, even if there are additional pages. If unspecified, at most 50 items will be returned. The maximum value is 200 (higher values will be coerced to the maximum).',
  ),
  'pageToken?': type('string').describe(
    'Optional. A page token, received from a previous `SearchChangeHistoryEvents` call. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to `SearchChangeHistoryEvents` must match the call that provided the page token.',
  ),
  'property?': type('string').describe(
    'Optional. Resource name for a child property. If set, only return changes made to this property or its child resources.',
  ),
  'resourceType?': type(
    "'CHANGE_HISTORY_RESOURCE_TYPE_UNSPECIFIED' | 'ACCOUNT' | 'PROPERTY' | 'FIREBASE_LINK' | 'GOOGLE_ADS_LINK' | 'GOOGLE_SIGNALS_SETTINGS' | 'CONVERSION_EVENT' | 'MEASUREMENT_PROTOCOL_SECRET' | 'DATA_RETENTION_SETTINGS' | 'DISPLAY_VIDEO_360_ADVERTISER_LINK' | 'DISPLAY_VIDEO_360_ADVERTISER_LINK_PROPOSAL' | 'DATA_STREAM' | 'ATTRIBUTION_SETTINGS'",
  )
    .array()
    .describe(
      'Optional. If set, only return changes if they are for a resource that matches at least one of these types.',
    ),
}).describe('Request message for SearchChangeHistoryEvents RPC.')

export type GoogleAnalyticsAdminV1betaSearchChangeHistoryEventsRequest =
  typeof GoogleAnalyticsAdminV1betaSearchChangeHistoryEventsRequestSchema.infer

export const GoogleAnalyticsAdminV1betaSearchChangeHistoryEventsResponseSchema = type({
  'changeHistoryEvents?': type(GoogleAnalyticsAdminV1betaChangeHistoryEventSchema)
    .array()
    .describe('Results that were accessible to the caller.'),
  'nextPageToken?': type('string').describe(
    'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
}).describe('Response message for SearchAccounts RPC.')

export type GoogleAnalyticsAdminV1betaSearchChangeHistoryEventsResponse =
  typeof GoogleAnalyticsAdminV1betaSearchChangeHistoryEventsResponseSchema.infer

export const GoogleProtobufEmptySchema = type({}).describe(
  'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
)

export type GoogleProtobufEmpty = typeof GoogleProtobufEmptySchema.infer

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
        'https://www.googleapis.com/auth/analytics.edit':
          'Edit Google Analytics management entities',
        'https://www.googleapis.com/auth/analytics.readonly':
          'See and download your Google Analytics data',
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
        'https://www.googleapis.com/auth/analytics.edit':
          'Edit Google Analytics management entities',
        'https://www.googleapis.com/auth/analytics.readonly':
          'See and download your Google Analytics data',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const getV1betaAccountSummariesHandler = defineHandler({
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
  response: {
    '~standard': GoogleAnalyticsAdminV1betaListAccountSummariesResponseSchema['~standard'],
  },
})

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
      'showDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GoogleAnalyticsAdminV1betaListAccountsResponseSchema['~standard'] },
})

export const postV1betaAccountsProvisionAccountTicketHandler = defineHandler({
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
  json: { '~standard': GoogleAnalyticsAdminV1betaProvisionAccountTicketRequestSchema['~standard'] },
  response: {
    '~standard': GoogleAnalyticsAdminV1betaProvisionAccountTicketResponseSchema['~standard'],
  },
})

export const getV1betaPropertiesHandler = defineHandler({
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
      'showDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GoogleAnalyticsAdminV1betaListPropertiesResponseSchema['~standard'] },
})

export const postV1betaPropertiesHandler = defineHandler({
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
  json: { '~standard': GoogleAnalyticsAdminV1betaPropertySchema['~standard'] },
  response: { '~standard': GoogleAnalyticsAdminV1betaPropertySchema['~standard'] },
})

export const postV1betaAccountSearchChangeHistoryEventsHandler = defineHandler({
  param: { '~standard': type({ account: 'string' })['~standard'] },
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
  json: {
    '~standard': GoogleAnalyticsAdminV1betaSearchChangeHistoryEventsRequestSchema['~standard'],
  },
  response: {
    '~standard': GoogleAnalyticsAdminV1betaSearchChangeHistoryEventsResponseSchema['~standard'],
  },
})

export const postV1betaEntityRunAccessReportHandler = defineHandler({
  param: { '~standard': type({ entity: 'string' })['~standard'] },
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
  json: { '~standard': GoogleAnalyticsAdminV1betaRunAccessReportRequestSchema['~standard'] },
  response: { '~standard': GoogleAnalyticsAdminV1betaRunAccessReportResponseSchema['~standard'] },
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
  response: { '~standard': GoogleAnalyticsAdminV1betaMeasurementProtocolSecretSchema['~standard'] },
})

export const deleteV1betaNameHandler = defineHandler({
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
  response: { '~standard': GoogleProtobufEmptySchema['~standard'] },
})

export const patchV1betaNameHandler = defineHandler({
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
      'updateMask?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleAnalyticsAdminV1betaGoogleAdsLinkSchema['~standard'] },
  response: { '~standard': GoogleAnalyticsAdminV1betaGoogleAdsLinkSchema['~standard'] },
})

export const postV1betaNameArchiveHandler = defineHandler({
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
  json: { '~standard': GoogleAnalyticsAdminV1betaArchiveCustomMetricRequestSchema['~standard'] },
  response: { '~standard': GoogleProtobufEmptySchema['~standard'] },
})

export const getV1betaParentConversionEventsHandler = defineHandler({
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
  response: {
    '~standard': GoogleAnalyticsAdminV1betaListConversionEventsResponseSchema['~standard'],
  },
})

export const postV1betaParentConversionEventsHandler = defineHandler({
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
  json: { '~standard': GoogleAnalyticsAdminV1betaConversionEventSchema['~standard'] },
  response: { '~standard': GoogleAnalyticsAdminV1betaConversionEventSchema['~standard'] },
})

export const getV1betaParentCustomDimensionsHandler = defineHandler({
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
  response: {
    '~standard': GoogleAnalyticsAdminV1betaListCustomDimensionsResponseSchema['~standard'],
  },
})

export const postV1betaParentCustomDimensionsHandler = defineHandler({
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
  json: { '~standard': GoogleAnalyticsAdminV1betaCustomDimensionSchema['~standard'] },
  response: { '~standard': GoogleAnalyticsAdminV1betaCustomDimensionSchema['~standard'] },
})

export const getV1betaParentCustomMetricsHandler = defineHandler({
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
  response: { '~standard': GoogleAnalyticsAdminV1betaListCustomMetricsResponseSchema['~standard'] },
})

export const postV1betaParentCustomMetricsHandler = defineHandler({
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
  json: { '~standard': GoogleAnalyticsAdminV1betaCustomMetricSchema['~standard'] },
  response: { '~standard': GoogleAnalyticsAdminV1betaCustomMetricSchema['~standard'] },
})

export const getV1betaParentDataStreamsHandler = defineHandler({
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
  response: { '~standard': GoogleAnalyticsAdminV1betaListDataStreamsResponseSchema['~standard'] },
})

export const postV1betaParentDataStreamsHandler = defineHandler({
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
  json: { '~standard': GoogleAnalyticsAdminV1betaDataStreamSchema['~standard'] },
  response: { '~standard': GoogleAnalyticsAdminV1betaDataStreamSchema['~standard'] },
})

export const getV1betaParentFirebaseLinksHandler = defineHandler({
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
  response: { '~standard': GoogleAnalyticsAdminV1betaListFirebaseLinksResponseSchema['~standard'] },
})

export const postV1betaParentFirebaseLinksHandler = defineHandler({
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
  json: { '~standard': GoogleAnalyticsAdminV1betaFirebaseLinkSchema['~standard'] },
  response: { '~standard': GoogleAnalyticsAdminV1betaFirebaseLinkSchema['~standard'] },
})

export const getV1betaParentGoogleAdsLinksHandler = defineHandler({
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
  response: {
    '~standard': GoogleAnalyticsAdminV1betaListGoogleAdsLinksResponseSchema['~standard'],
  },
})

export const postV1betaParentGoogleAdsLinksHandler = defineHandler({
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
  json: { '~standard': GoogleAnalyticsAdminV1betaGoogleAdsLinkSchema['~standard'] },
  response: { '~standard': GoogleAnalyticsAdminV1betaGoogleAdsLinkSchema['~standard'] },
})

export const getV1betaParentMeasurementProtocolSecretsHandler = defineHandler({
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
  response: {
    '~standard':
      GoogleAnalyticsAdminV1betaListMeasurementProtocolSecretsResponseSchema['~standard'],
  },
})

export const postV1betaParentMeasurementProtocolSecretsHandler = defineHandler({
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
  json: { '~standard': GoogleAnalyticsAdminV1betaMeasurementProtocolSecretSchema['~standard'] },
  response: { '~standard': GoogleAnalyticsAdminV1betaMeasurementProtocolSecretSchema['~standard'] },
})

export const postV1betaPropertyAcknowledgeUserDataCollectionHandler = defineHandler({
  param: { '~standard': type({ property: 'string' })['~standard'] },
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
  json: {
    '~standard': GoogleAnalyticsAdminV1betaAcknowledgeUserDataCollectionRequestSchema['~standard'],
  },
  response: {
    '~standard': GoogleAnalyticsAdminV1betaAcknowledgeUserDataCollectionResponseSchema['~standard'],
  },
})
