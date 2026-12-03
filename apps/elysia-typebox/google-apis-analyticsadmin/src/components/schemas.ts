import { t } from 'elysia'

export const GoogleAnalyticsAdminV1betaNumericValueSchema = t.Object(
  {
    doubleValue: t.Optional(t.Number({ format: 'double', description: 'Double value' })),
    int64Value: t.Optional(t.String({ description: 'Integer value' })),
  },
  { description: 'To represent a number.' },
)

export const GoogleAnalyticsAdminV1betaAccessBetweenFilterSchema = t.Object(
  {
    fromValue: t.Optional(GoogleAnalyticsAdminV1betaNumericValueSchema),
    toValue: t.Optional(GoogleAnalyticsAdminV1betaNumericValueSchema),
  },
  { description: 'To express that the result needs to be between two numbers (inclusive).' },
)

export const GoogleAnalyticsAdminV1betaAccessDateRangeSchema = t.Object(
  {
    endDate: t.Optional(
      t.String({
        description:
          "The inclusive end date for the query in the format `YYYY-MM-DD`. Cannot be before `startDate`. The format `NdaysAgo`, `yesterday`, or `today` is also accepted, and in that case, the date is inferred based on the current time in the request's time zone.",
      }),
    ),
    startDate: t.Optional(
      t.String({
        description:
          "The inclusive start date for the query in the format `YYYY-MM-DD`. Cannot be after `endDate`. The format `NdaysAgo`, `yesterday`, or `today` is also accepted, and in that case, the date is inferred based on the current time in the request's time zone.",
      }),
    ),
  },
  { description: 'A contiguous range of days: startDate, startDate + 1, ..., endDate.' },
)

export const GoogleAnalyticsAdminV1betaAccessDimensionSchema = t.Object(
  {
    dimensionName: t.Optional(
      t.String({
        description:
          'The API name of the dimension. See [Data Access Schema](https://developers.google.com/analytics/devguides/config/admin/v1/access-api-schema) for the list of dimensions supported in this API. Dimensions are referenced by name in `dimensionFilter` and `orderBys`.',
      }),
    ),
  },
  {
    description:
      'Dimensions are attributes of your data. For example, the dimension `userEmail` indicates the email of the user that accessed reporting data. Dimension values in report responses are strings.',
  },
)

export const GoogleAnalyticsAdminV1betaAccessDimensionHeaderSchema = t.Object(
  {
    dimensionName: t.Optional(
      t.String({ description: "The dimension's name; for example 'userEmail'." }),
    ),
  },
  {
    description:
      'Describes a dimension column in the report. Dimensions requested in a report produce column entries within rows and DimensionHeaders. However, dimensions used exclusively within filters or expressions do not produce columns in a report; correspondingly, those dimensions do not produce headers.',
  },
)

export const GoogleAnalyticsAdminV1betaAccessDimensionValueSchema = t.Object(
  {
    value: t.Optional(
      t.String({
        description:
          "The dimension value. For example, this value may be 'France' for the 'country' dimension.",
      }),
    ),
  },
  { description: 'The value of a dimension.' },
)

export const GoogleAnalyticsAdminV1betaAccessInListFilterSchema = t.Object(
  {
    caseSensitive: t.Optional(
      t.Boolean({ description: 'If true, the string value is case sensitive.' }),
    ),
    values: t.Optional(
      t.Array(t.String(), { description: 'The list of string values. Must be non-empty.' }),
    ),
  },
  { description: 'The result needs to be in a list of string values.' },
)

export const GoogleAnalyticsAdminV1betaAccessNumericFilterSchema = t.Object(
  {
    operation: t.Optional(
      t.UnionEnum(
        [
          'OPERATION_UNSPECIFIED',
          'EQUAL',
          'LESS_THAN',
          'LESS_THAN_OR_EQUAL',
          'GREATER_THAN',
          'GREATER_THAN_OR_EQUAL',
        ],
        { description: 'The operation type for this filter.', default: undefined },
      ),
    ),
    value: t.Optional(GoogleAnalyticsAdminV1betaNumericValueSchema),
  },
  { description: 'Filters for numeric or date values.' },
)

export const GoogleAnalyticsAdminV1betaAccessStringFilterSchema = t.Object(
  {
    caseSensitive: t.Optional(
      t.Boolean({ description: 'If true, the string value is case sensitive.' }),
    ),
    matchType: t.Optional(
      t.UnionEnum(
        [
          'MATCH_TYPE_UNSPECIFIED',
          'EXACT',
          'BEGINS_WITH',
          'ENDS_WITH',
          'CONTAINS',
          'FULL_REGEXP',
          'PARTIAL_REGEXP',
        ],
        { description: 'The match type for this filter.', default: undefined },
      ),
    ),
    value: t.Optional(t.String({ description: 'The string value used for the matching.' })),
  },
  { description: 'The filter for strings.' },
)

export const GoogleAnalyticsAdminV1betaAccessFilterSchema = t.Object(
  {
    betweenFilter: t.Optional(GoogleAnalyticsAdminV1betaAccessBetweenFilterSchema),
    fieldName: t.Optional(t.String({ description: 'The dimension name or metric name.' })),
    inListFilter: t.Optional(GoogleAnalyticsAdminV1betaAccessInListFilterSchema),
    numericFilter: t.Optional(GoogleAnalyticsAdminV1betaAccessNumericFilterSchema),
    stringFilter: t.Optional(GoogleAnalyticsAdminV1betaAccessStringFilterSchema),
  },
  { description: 'An expression to filter dimension or metric values.' },
)

export const GoogleAnalyticsAdminV1betaAccessFilterExpressionSchema = t.Recursive((Self) =>
  t.Object(
    {
      accessFilter: t.Optional(GoogleAnalyticsAdminV1betaAccessFilterSchema),
      andGroup: t.Optional(
        t.Object(
          {
            expressions: t.Optional(
              t.Array(Self, { description: 'A list of filter expressions.' }),
            ),
          },
          { description: 'A list of filter expressions.' },
        ),
      ),
      notExpression: t.Optional(Self),
      orGroup: t.Optional(
        t.Object(
          {
            expressions: t.Optional(
              t.Array(Self, { description: 'A list of filter expressions.' }),
            ),
          },
          { description: 'A list of filter expressions.' },
        ),
      ),
    },
    {
      description:
        'Expresses dimension or metric filters. The fields in the same expression need to be either all dimensions or all metrics.',
    },
  ),
)

export const GoogleAnalyticsAdminV1betaAccessFilterExpressionListSchema = t.Object(
  {
    expressions: t.Optional(
      t.Array(GoogleAnalyticsAdminV1betaAccessFilterExpressionSchema, {
        description: 'A list of filter expressions.',
      }),
    ),
  },
  { description: 'A list of filter expressions.' },
)

export const GoogleAnalyticsAdminV1betaAccessMetricSchema = t.Object(
  {
    metricName: t.Optional(
      t.String({
        description:
          'The API name of the metric. See [Data Access Schema](https://developers.google.com/analytics/devguides/config/admin/v1/access-api-schema) for the list of metrics supported in this API. Metrics are referenced by name in `metricFilter` & `orderBys`.',
      }),
    ),
  },
  {
    description:
      'The quantitative measurements of a report. For example, the metric `accessCount` is the total number of data access records.',
  },
)

export const GoogleAnalyticsAdminV1betaAccessMetricHeaderSchema = t.Object(
  {
    metricName: t.Optional(
      t.String({ description: "The metric's name; for example 'accessCount'." }),
    ),
  },
  {
    description:
      'Describes a metric column in the report. Visible metrics requested in a report produce column entries within rows and MetricHeaders. However, metrics used exclusively within filters or expressions do not produce columns in a report; correspondingly, those metrics do not produce headers.',
  },
)

export const GoogleAnalyticsAdminV1betaAccessMetricValueSchema = t.Object(
  {
    value: t.Optional(
      t.String({ description: "The measurement value. For example, this value may be '13'." }),
    ),
  },
  { description: 'The value of a metric.' },
)

export const GoogleAnalyticsAdminV1betaAccessOrderByDimensionOrderBySchema = t.Object(
  {
    dimensionName: t.Optional(
      t.String({ description: 'A dimension name in the request to order by.' }),
    ),
    orderType: t.Optional(
      t.UnionEnum(
        ['ORDER_TYPE_UNSPECIFIED', 'ALPHANUMERIC', 'CASE_INSENSITIVE_ALPHANUMERIC', 'NUMERIC'],
        { description: 'Controls the rule for dimension value ordering.', default: undefined },
      ),
    ),
  },
  { description: 'Sorts by dimension values.' },
)

export const GoogleAnalyticsAdminV1betaAccessOrderByMetricOrderBySchema = t.Object(
  {
    metricName: t.Optional(t.String({ description: 'A metric name in the request to order by.' })),
  },
  { description: 'Sorts by metric values.' },
)

export const GoogleAnalyticsAdminV1betaAccessOrderBySchema = t.Object(
  {
    desc: t.Optional(
      t.Boolean({
        description:
          'If true, sorts by descending order. If false or unspecified, sorts in ascending order.',
      }),
    ),
    dimension: t.Optional(GoogleAnalyticsAdminV1betaAccessOrderByDimensionOrderBySchema),
    metric: t.Optional(GoogleAnalyticsAdminV1betaAccessOrderByMetricOrderBySchema),
  },
  {
    description:
      'Order bys define how rows will be sorted in the response. For example, ordering rows by descending access count is one ordering, and ordering rows by the country string is a different ordering.',
  },
)

export const GoogleAnalyticsAdminV1betaAccessQuotaStatusSchema = t.Object(
  {
    consumed: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Quota consumed by this request.',
      }),
    ),
    remaining: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Quota remaining after this request.',
      }),
    ),
  },
  { description: 'Current state for a particular quota group.' },
)

export const GoogleAnalyticsAdminV1betaAccessQuotaSchema = t.Object(
  {
    concurrentRequests: t.Optional(GoogleAnalyticsAdminV1betaAccessQuotaStatusSchema),
    serverErrorsPerProjectPerHour: t.Optional(GoogleAnalyticsAdminV1betaAccessQuotaStatusSchema),
    tokensPerDay: t.Optional(GoogleAnalyticsAdminV1betaAccessQuotaStatusSchema),
    tokensPerHour: t.Optional(GoogleAnalyticsAdminV1betaAccessQuotaStatusSchema),
    tokensPerProjectPerHour: t.Optional(GoogleAnalyticsAdminV1betaAccessQuotaStatusSchema),
  },
  {
    description:
      'Current state of all quotas for this Analytics property. If any quota for a property is exhausted, all requests to that property will return Resource Exhausted errors.',
  },
)

export const GoogleAnalyticsAdminV1betaAccessRowSchema = t.Object(
  {
    dimensionValues: t.Optional(
      t.Array(GoogleAnalyticsAdminV1betaAccessDimensionValueSchema, {
        description:
          'List of dimension values. These values are in the same order as specified in the request.',
      }),
    ),
    metricValues: t.Optional(
      t.Array(GoogleAnalyticsAdminV1betaAccessMetricValueSchema, {
        description:
          'List of metric values. These values are in the same order as specified in the request.',
      }),
    ),
  },
  { description: 'Access report data for each row.' },
)

export const GoogleAnalyticsAdminV1betaAccountSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Time when this account was originally created.',
        readOnly: true,
      }),
    ),
    deleted: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Output only. Indicates whether this Account is soft-deleted or not. Deleted accounts are excluded from List results unless specifically requested.',
        readOnly: true,
      }),
    ),
    displayName: t.Optional(
      t.String({ description: 'Required. Human-readable display name for this account.' }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Resource name of this account. Format: accounts/{account} Example: "accounts/100"',
        readOnly: true,
      }),
    ),
    regionCode: t.Optional(
      t.String({ description: 'Country of business. Must be a Unicode CLDR region code.' }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Time when account payload fields were last updated.',
        readOnly: true,
      }),
    ),
  },
  { description: 'A resource message representing a Google Analytics account.' },
)

export const GoogleAnalyticsAdminV1betaPropertySummarySchema = t.Object(
  {
    displayName: t.Optional(
      t.String({
        description: 'Display name for the property referred to in this property summary.',
      }),
    ),
    parent: t.Optional(
      t.String({
        description:
          'Resource name of this property\'s logical parent. Note: The Property-Moving UI can be used to change the parent. Format: accounts/{account}, properties/{property} Example: "accounts/100", "properties/200"',
      }),
    ),
    property: t.Optional(
      t.String({
        description:
          'Resource name of property referred to by this property summary Format: properties/{property_id} Example: "properties/1000"',
      }),
    ),
    propertyType: t.Optional(
      t.UnionEnum(
        [
          'PROPERTY_TYPE_UNSPECIFIED',
          'PROPERTY_TYPE_ORDINARY',
          'PROPERTY_TYPE_SUBPROPERTY',
          'PROPERTY_TYPE_ROLLUP',
        ],
        { description: "The property's property type.", default: undefined },
      ),
    ),
  },
  { description: 'A virtual resource representing metadata for a GA4 property.' },
)

export const GoogleAnalyticsAdminV1betaAccountSummarySchema = t.Object(
  {
    account: t.Optional(
      t.String({
        description:
          'Resource name of account referred to by this account summary Format: accounts/{account_id} Example: "accounts/1000"',
      }),
    ),
    displayName: t.Optional(
      t.String({
        description: 'Display name for the account referred to in this account summary.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Resource name for this account summary. Format: accountSummaries/{account_id} Example: "accountSummaries/1000"',
      }),
    ),
    propertySummaries: t.Optional(
      t.Array(GoogleAnalyticsAdminV1betaPropertySummarySchema, {
        description: 'List of summaries for child accounts of this account.',
      }),
    ),
  },
  {
    description:
      'A virtual resource representing an overview of an account and all its child GA4 properties.',
  },
)

export const GoogleAnalyticsAdminV1betaAcknowledgeUserDataCollectionRequestSchema = t.Object(
  {
    acknowledgement: t.Optional(
      t.String({
        description:
          'Required. An acknowledgement that the caller of this method understands the terms of user data collection. This field must contain the exact value: "I acknowledge that I have the necessary privacy disclosures and rights from my end users for the collection and processing of their data, including the association of such data with the visitation information Google Analytics collects from my site and/or app property."',
      }),
    ),
  },
  { description: 'Request message for AcknowledgeUserDataCollection RPC.' },
)

export const GoogleAnalyticsAdminV1betaAcknowledgeUserDataCollectionResponseSchema = t.Object(
  {},
  { description: 'Response message for AcknowledgeUserDataCollection RPC.' },
)

export const GoogleAnalyticsAdminV1betaArchiveCustomDimensionRequestSchema = t.Object(
  {},
  { description: 'Request message for ArchiveCustomDimension RPC.' },
)

export const GoogleAnalyticsAdminV1betaArchiveCustomMetricRequestSchema = t.Object(
  {},
  { description: 'Request message for ArchiveCustomMetric RPC.' },
)

export const GoogleAnalyticsAdminV1betaConversionEventSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Time when this conversion event was created in the property.',
        readOnly: true,
      }),
    ),
    custom: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Output only. If set to true, this conversion event refers to a custom event. If set to false, this conversion event refers to a default event in GA. Default events typically have special meaning in GA. Default events are usually created for you by the GA system, but in some cases can be created by property admins. Custom events count towards the maximum number of custom conversion events that may be created per property.',
        readOnly: true,
      }),
    ),
    deletable: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Output only. If set, this event can currently be deleted with DeleteConversionEvent.',
        readOnly: true,
      }),
    ),
    eventName: t.Optional(
      t.String({
        description:
          "Immutable. The event name for this conversion event. Examples: 'click', 'purchase'",
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Resource name of this conversion event. Format: properties/{property}/conversionEvents/{conversion_event}',
        readOnly: true,
      }),
    ),
  },
  { description: 'A conversion event in a Google Analytics property.' },
)

export const GoogleAnalyticsAdminV1betaDataRetentionSettingsSchema = t.Object(
  {
    eventDataRetention: t.Optional(
      t.UnionEnum(
        [
          'RETENTION_DURATION_UNSPECIFIED',
          'TWO_MONTHS',
          'FOURTEEN_MONTHS',
          'TWENTY_SIX_MONTHS',
          'THIRTY_EIGHT_MONTHS',
          'FIFTY_MONTHS',
        ],
        {
          description: 'The length of time that event-level data is retained.',
          default: undefined,
        },
      ),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Resource name for this DataRetentionSetting resource. Format: properties/{property}/dataRetentionSettings',
        readOnly: true,
      }),
    ),
    resetUserDataOnNewActivity: t.Optional(
      t.Boolean({
        description:
          'If true, reset the retention period for the user identifier with every event from that user.',
      }),
    ),
  },
  { description: 'Settings values for data retention. This is a singleton resource.' },
)

export const GoogleAnalyticsAdminV1betaDataStreamAndroidAppStreamDataSchema = t.Object(
  {
    firebaseAppId: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. ID of the corresponding Android app in Firebase, if any. This ID can change if the Android app is deleted and recreated.',
        readOnly: true,
      }),
    ),
    packageName: t.Optional(
      t.String({
        description:
          'Immutable. The package name for the app being measured. Example: "com.example.myandroidapp"',
      }),
    ),
  },
  { description: 'Data specific to Android app streams.' },
)

export const GoogleAnalyticsAdminV1betaDataStreamIosAppStreamDataSchema = t.Object(
  {
    bundleId: t.Optional(
      t.String({
        description:
          'Required. Immutable. The Apple App Store Bundle ID for the app Example: "com.example.myiosapp"',
      }),
    ),
    firebaseAppId: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. ID of the corresponding iOS app in Firebase, if any. This ID can change if the iOS app is deleted and recreated.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Data specific to iOS app streams.' },
)

export const GoogleAnalyticsAdminV1betaDataStreamWebStreamDataSchema = t.Object(
  {
    defaultUri: t.Optional(
      t.String({
        description:
          'Immutable. Domain name of the web app being measured, or empty. Example: "http://www.google.com", "https://www.google.com"',
      }),
    ),
    firebaseAppId: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. ID of the corresponding web app in Firebase, if any. This ID can change if the web app is deleted and recreated.',
        readOnly: true,
      }),
    ),
    measurementId: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Analytics "Measurement ID", without the "G-" prefix. Example: "G-1A2BCD345E" would just be "1A2BCD345E"',
        readOnly: true,
      }),
    ),
  },
  { description: 'Data specific to web streams.' },
)

export const GoogleAnalyticsAdminV1betaDataStreamSchema = t.Object(
  {
    androidAppStreamData: t.Optional(
      GoogleAnalyticsAdminV1betaDataStreamAndroidAppStreamDataSchema,
    ),
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Time when this stream was originally created.',
        readOnly: true,
      }),
    ),
    displayName: t.Optional(
      t.String({
        description:
          'Human-readable display name for the Data Stream. Required for web data streams. The max allowed display name length is 255 UTF-16 code units.',
      }),
    ),
    iosAppStreamData: t.Optional(GoogleAnalyticsAdminV1betaDataStreamIosAppStreamDataSchema),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Resource name of this Data Stream. Format: properties/{property_id}/dataStreams/{stream_id} Example: "properties/1000/dataStreams/2000"',
        readOnly: true,
      }),
    ),
    type: t.Optional(
      t.UnionEnum(
        [
          'DATA_STREAM_TYPE_UNSPECIFIED',
          'WEB_DATA_STREAM',
          'ANDROID_APP_DATA_STREAM',
          'IOS_APP_DATA_STREAM',
        ],
        {
          description: 'Required. Immutable. The type of this DataStream resource.',
          default: undefined,
        },
      ),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Time when stream payload fields were last updated.',
        readOnly: true,
      }),
    ),
    webStreamData: t.Optional(GoogleAnalyticsAdminV1betaDataStreamWebStreamDataSchema),
  },
  { description: 'A resource message representing a data stream.' },
)

export const GoogleAnalyticsAdminV1betaFirebaseLinkSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Time when this FirebaseLink was originally created.',
        readOnly: true,
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Example format: properties/1234/firebaseLinks/5678',
        readOnly: true,
      }),
    ),
    project: t.Optional(
      t.String({
        description:
          "Immutable. Firebase project resource name. When creating a FirebaseLink, you may provide this resource name using either a project number or project ID. Once this resource has been created, returned FirebaseLinks will always have a project_name that contains a project number. Format: 'projects/{project number}' Example: 'projects/1234'",
      }),
    ),
  },
  { description: 'A link between a GA4 property and a Firebase project.' },
)

export const GoogleAnalyticsAdminV1betaGoogleAdsLinkSchema = t.Object(
  {
    adsPersonalizationEnabled: t.Optional(
      t.Boolean({
        description:
          'Enable personalized advertising features with this integration. Automatically publish my Google Analytics audience lists and Google Analytics remarketing events/parameters to the linked Google Ads account. If this field is not set on create/update, it will be defaulted to true.',
      }),
    ),
    canManageClients: t.ReadonlyOptional(
      t.Boolean({
        description: 'Output only. If true, this link is for a Google Ads manager account.',
        readOnly: true,
      }),
    ),
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Time when this link was originally created.',
        readOnly: true,
      }),
    ),
    creatorEmailAddress: t.ReadonlyOptional(
      t.String({
        description:
          "Output only. Email address of the user that created the link. An empty string will be returned if the email address can't be retrieved.",
        readOnly: true,
      }),
    ),
    customerId: t.Optional(t.String({ description: 'Immutable. Google Ads customer ID.' })),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Format: properties/{propertyId}/googleAdsLinks/{googleAdsLinkId} Note: googleAdsLinkId is not the Google Ads customer ID.',
        readOnly: true,
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Time when this link was last updated.',
        readOnly: true,
      }),
    ),
  },
  { description: 'A link between a GA4 property and a Google Ads account.' },
)

export const GoogleAnalyticsAdminV1betaMeasurementProtocolSecretSchema = t.Object(
  {
    displayName: t.Optional(
      t.String({ description: 'Required. Human-readable display name for this secret.' }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Resource name of this secret. This secret may be a child of any type of stream. Format: properties/{property}/dataStreams/{dataStream}/measurementProtocolSecrets/{measurementProtocolSecret}',
        readOnly: true,
      }),
    ),
    secretValue: t.ReadonlyOptional(
      t.String({
        description:
          "Output only. The measurement protocol secret value. Pass this value to the api_secret field of the Measurement Protocol API when sending hits to this secret's parent property.",
        readOnly: true,
      }),
    ),
  },
  { description: 'A secret value used for sending hits to Measurement Protocol.' },
)

export const GoogleAnalyticsAdminV1betaPropertySchema = t.Object(
  {
    account: t.Optional(
      t.String({
        description:
          'Immutable. The resource name of the parent account Format: accounts/{account_id} Example: "accounts/123"',
      }),
    ),
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Time when the entity was originally created.',
        readOnly: true,
      }),
    ),
    currencyCode: t.Optional(
      t.String({
        description:
          'The currency type used in reports involving monetary values. Format: https://en.wikipedia.org/wiki/ISO_4217 Examples: "USD", "EUR", "JPY"',
      }),
    ),
    deleteTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. If set, the time at which this property was trashed. If not set, then this property is not currently in the trash can.',
        readOnly: true,
      }),
    ),
    displayName: t.Optional(
      t.String({
        description:
          'Required. Human-readable display name for this property. The max allowed display name length is 100 UTF-16 code units.',
      }),
    ),
    expireTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. If set, the time at which this trashed property will be permanently deleted. If not set, then this property is not currently in the trash can and is not slated to be deleted.',
        readOnly: true,
      }),
    ),
    industryCategory: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description: 'Industry associated with this property Example: AUTOMOTIVE, FOOD_AND_DRINK',
          default: undefined,
        },
      ),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Resource name of this property. Format: properties/{property_id} Example: "properties/1000"',
        readOnly: true,
      }),
    ),
    parent: t.Optional(
      t.String({
        description:
          'Immutable. Resource name of this property\'s logical parent. Note: The Property-Moving UI can be used to change the parent. Format: accounts/{account}, properties/{property} Example: "accounts/100", "properties/101"',
      }),
    ),
    propertyType: t.Optional(
      t.UnionEnum(
        [
          'PROPERTY_TYPE_UNSPECIFIED',
          'PROPERTY_TYPE_ORDINARY',
          'PROPERTY_TYPE_SUBPROPERTY',
          'PROPERTY_TYPE_ROLLUP',
        ],
        {
          description:
            'Immutable. The property type for this Property resource. When creating a property, if the type is "PROPERTY_TYPE_UNSPECIFIED", then "ORDINARY_PROPERTY" will be implied. "SUBPROPERTY" and "ROLLUP_PROPERTY" types cannot yet be created with the Google Analytics Admin API.',
          default: undefined,
        },
      ),
    ),
    serviceLevel: t.ReadonlyOptional(
      t.UnionEnum(
        ['SERVICE_LEVEL_UNSPECIFIED', 'GOOGLE_ANALYTICS_STANDARD', 'GOOGLE_ANALYTICS_360'],
        {
          description:
            'Output only. The Google Analytics service level that applies to this property.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    timeZone: t.Optional(
      t.String({
        description:
          'Required. Reporting Time Zone, used as the day boundary for reports, regardless of where the data originates. If the time zone honors DST, Analytics will automatically adjust for the changes. NOTE: Changing the time zone only affects data going forward, and is not applied retroactively. Format: https://www.iana.org/time-zones Example: "America/Los_Angeles"',
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Time when entity payload fields were last updated.',
        readOnly: true,
      }),
    ),
  },
  { description: 'A resource message representing a Google Analytics GA4 property.' },
)

export const GoogleAnalyticsAdminV1betaChangeHistoryChangeChangeHistoryResourceSchema = t.Object(
  {
    account: t.Optional(GoogleAnalyticsAdminV1betaAccountSchema),
    conversionEvent: t.Optional(GoogleAnalyticsAdminV1betaConversionEventSchema),
    dataRetentionSettings: t.Optional(GoogleAnalyticsAdminV1betaDataRetentionSettingsSchema),
    dataStream: t.Optional(GoogleAnalyticsAdminV1betaDataStreamSchema),
    firebaseLink: t.Optional(GoogleAnalyticsAdminV1betaFirebaseLinkSchema),
    googleAdsLink: t.Optional(GoogleAnalyticsAdminV1betaGoogleAdsLinkSchema),
    measurementProtocolSecret: t.Optional(
      GoogleAnalyticsAdminV1betaMeasurementProtocolSecretSchema,
    ),
    property: t.Optional(GoogleAnalyticsAdminV1betaPropertySchema),
  },
  {
    description:
      'A snapshot of a resource as before or after the result of a change in change history.',
  },
)

export const GoogleAnalyticsAdminV1betaChangeHistoryChangeSchema = t.Object(
  {
    action: t.Optional(
      t.UnionEnum(['ACTION_TYPE_UNSPECIFIED', 'CREATED', 'UPDATED', 'DELETED'], {
        description: 'The type of action that changed this resource.',
        default: undefined,
      }),
    ),
    resource: t.Optional(
      t.String({
        description: 'Resource name of the resource whose changes are described by this entry.',
      }),
    ),
    resourceAfterChange: t.Optional(
      GoogleAnalyticsAdminV1betaChangeHistoryChangeChangeHistoryResourceSchema,
    ),
    resourceBeforeChange: t.Optional(
      GoogleAnalyticsAdminV1betaChangeHistoryChangeChangeHistoryResourceSchema,
    ),
  },
  { description: 'A description of a change to a single Google Analytics resource.' },
)

export const GoogleAnalyticsAdminV1betaChangeHistoryEventSchema = t.Object(
  {
    actorType: t.Optional(
      t.UnionEnum(['ACTOR_TYPE_UNSPECIFIED', 'USER', 'SYSTEM', 'SUPPORT'], {
        description: 'The type of actor that made this change.',
        default: undefined,
      }),
    ),
    changeTime: t.Optional(t.String({ description: 'Time when change was made.' })),
    changes: t.Optional(
      t.Array(GoogleAnalyticsAdminV1betaChangeHistoryChangeSchema, {
        description:
          'A list of changes made in this change history event that fit the filters specified in SearchChangeHistoryEventsRequest.',
      }),
    ),
    changesFiltered: t.Optional(
      t.Boolean({
        description:
          'If true, then the list of changes returned was filtered, and does not represent all changes that occurred in this event.',
      }),
    ),
    id: t.Optional(
      t.String({
        description: 'ID of this change history event. This ID is unique across Google Analytics.',
      }),
    ),
    userActorEmail: t.Optional(
      t.String({
        description:
          'Email address of the Google account that made the change. This will be a valid email address if the actor field is set to USER, and empty otherwise. Google accounts that have been deleted will cause an error.',
      }),
    ),
  },
  {
    description:
      'A set of changes within a Google Analytics account or its child properties that resulted from the same cause. Common causes would be updates made in the Google Analytics UI, changes from customer support, or automatic Google Analytics system changes.',
  },
)

export const GoogleAnalyticsAdminV1betaCustomDimensionSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        description:
          'Optional. Description for this custom dimension. Max length of 150 characters.',
      }),
    ),
    disallowAdsPersonalization: t.Optional(
      t.Boolean({
        description:
          'Optional. If set to true, sets this dimension as NPA and excludes it from ads personalization. This is currently only supported by user-scoped custom dimensions.',
      }),
    ),
    displayName: t.Optional(
      t.String({
        description:
          'Required. Display name for this custom dimension as shown in the Analytics UI. Max length of 82 characters, alphanumeric plus space and underscore starting with a letter. Legacy system-generated display names may contain square brackets, but updates to this field will never permit square brackets.',
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Resource name for this CustomDimension resource. Format: properties/{property}/customDimensions/{customDimension}',
        readOnly: true,
      }),
    ),
    parameterName: t.Optional(
      t.String({
        description:
          'Required. Immutable. Tagging parameter name for this custom dimension. If this is a user-scoped dimension, then this is the user property name. If this is an event-scoped dimension, then this is the event parameter name. If this is an item-scoped dimension, then this is the parameter name found in the eCommerce items array. May only contain alphanumeric and underscore characters, starting with a letter. Max length of 24 characters for user-scoped dimensions, 40 characters for event-scoped dimensions.',
      }),
    ),
    scope: t.Optional(
      t.UnionEnum(['DIMENSION_SCOPE_UNSPECIFIED', 'EVENT', 'USER', 'ITEM'], {
        description: 'Required. Immutable. The scope of this dimension.',
        default: undefined,
      }),
    ),
  },
  { description: 'A definition for a CustomDimension.' },
)

export const GoogleAnalyticsAdminV1betaCustomMetricSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        description:
          'Optional. Description for this custom dimension. Max length of 150 characters.',
      }),
    ),
    displayName: t.Optional(
      t.String({
        description:
          'Required. Display name for this custom metric as shown in the Analytics UI. Max length of 82 characters, alphanumeric plus space and underscore starting with a letter. Legacy system-generated display names may contain square brackets, but updates to this field will never permit square brackets.',
      }),
    ),
    measurementUnit: t.Optional(
      t.UnionEnum(
        [
          'MEASUREMENT_UNIT_UNSPECIFIED',
          'STANDARD',
          'CURRENCY',
          'FEET',
          'METERS',
          'KILOMETERS',
          'MILES',
          'MILLISECONDS',
          'SECONDS',
          'MINUTES',
          'HOURS',
        ],
        { description: "Required. The type for the custom metric's value.", default: undefined },
      ),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Resource name for this CustomMetric resource. Format: properties/{property}/customMetrics/{customMetric}',
        readOnly: true,
      }),
    ),
    parameterName: t.Optional(
      t.String({
        description:
          'Required. Immutable. Tagging name for this custom metric. If this is an event-scoped metric, then this is the event parameter name. May only contain alphanumeric and underscore charactes, starting with a letter. Max length of 40 characters for event-scoped metrics.',
      }),
    ),
    restrictedMetricType: t.Optional(
      t.Array(
        t.UnionEnum(['RESTRICTED_METRIC_TYPE_UNSPECIFIED', 'COST_DATA', 'REVENUE_DATA'], {
          default: undefined,
        }),
        {
          description:
            'Optional. Types of restricted data that this metric may contain. Required for metrics with CURRENCY measurement unit. Must be empty for metrics with a non-CURRENCY measurement unit.',
        },
      ),
    ),
    scope: t.Optional(
      t.UnionEnum(['METRIC_SCOPE_UNSPECIFIED', 'EVENT'], {
        description: 'Required. Immutable. The scope of this custom metric.',
        default: undefined,
      }),
    ),
  },
  { description: 'A definition for a custom metric.' },
)

export const GoogleAnalyticsAdminV1betaDataSharingSettingsSchema = t.Object(
  {
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Resource name. Format: accounts/{account}/dataSharingSettings Example: "accounts/1000/dataSharingSettings"',
        readOnly: true,
      }),
    ),
    sharingWithGoogleAnySalesEnabled: t.Optional(
      t.Boolean({
        description:
          'Allows any of Google sales to access the data in order to suggest configuration changes to improve results.',
      }),
    ),
    sharingWithGoogleAssignedSalesEnabled: t.Optional(
      t.Boolean({
        description:
          'Allows Google sales teams that are assigned to the customer to access the data in order to suggest configuration changes to improve results. Sales team restrictions still apply when enabled.',
      }),
    ),
    sharingWithGoogleProductsEnabled: t.Optional(
      t.Boolean({
        description: 'Allows Google to use the data to improve other Google products or services.',
      }),
    ),
    sharingWithGoogleSupportEnabled: t.Optional(
      t.Boolean({
        description:
          'Allows Google support to access the data in order to help troubleshoot issues.',
      }),
    ),
    sharingWithOthersEnabled: t.Optional(
      t.Boolean({
        description: 'Allows Google to share the data anonymously in aggregate form with others.',
      }),
    ),
  },
  {
    description:
      'A resource message representing data sharing settings of a Google Analytics account.',
  },
)

export const GoogleAnalyticsAdminV1betaListAccountSummariesResponseSchema = t.Object(
  {
    accountSummaries: t.Optional(
      t.Array(GoogleAnalyticsAdminV1betaAccountSummarySchema, {
        description: 'Account summaries of all accounts the caller has access to.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
  },
  { description: 'Response message for ListAccountSummaries RPC.' },
)

export const GoogleAnalyticsAdminV1betaListAccountsResponseSchema = t.Object(
  {
    accounts: t.Optional(
      t.Array(GoogleAnalyticsAdminV1betaAccountSchema, {
        description: 'Results that were accessible to the caller.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
  },
  { description: 'Request message for ListAccounts RPC.' },
)

export const GoogleAnalyticsAdminV1betaListConversionEventsResponseSchema = t.Object(
  {
    conversionEvents: t.Optional(
      t.Array(GoogleAnalyticsAdminV1betaConversionEventSchema, {
        description: 'The requested conversion events',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
  },
  { description: 'Response message for ListConversionEvents RPC.' },
)

export const GoogleAnalyticsAdminV1betaListCustomDimensionsResponseSchema = t.Object(
  {
    customDimensions: t.Optional(
      t.Array(GoogleAnalyticsAdminV1betaCustomDimensionSchema, {
        description: 'List of CustomDimensions.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
  },
  { description: 'Response message for ListCustomDimensions RPC.' },
)

export const GoogleAnalyticsAdminV1betaListCustomMetricsResponseSchema = t.Object(
  {
    customMetrics: t.Optional(
      t.Array(GoogleAnalyticsAdminV1betaCustomMetricSchema, {
        description: 'List of CustomMetrics.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
  },
  { description: 'Response message for ListCustomMetrics RPC.' },
)

export const GoogleAnalyticsAdminV1betaListDataStreamsResponseSchema = t.Object(
  {
    dataStreams: t.Optional(
      t.Array(GoogleAnalyticsAdminV1betaDataStreamSchema, { description: 'List of DataStreams.' }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
  },
  { description: 'Response message for ListDataStreams RPC.' },
)

export const GoogleAnalyticsAdminV1betaListFirebaseLinksResponseSchema = t.Object(
  {
    firebaseLinks: t.Optional(
      t.Array(GoogleAnalyticsAdminV1betaFirebaseLinkSchema, {
        description: 'List of FirebaseLinks. This will have at most one value.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages. Currently, Google Analytics supports only one FirebaseLink per property, so this will never be populated.',
      }),
    ),
  },
  { description: 'Response message for ListFirebaseLinks RPC' },
)

export const GoogleAnalyticsAdminV1betaListGoogleAdsLinksResponseSchema = t.Object(
  {
    googleAdsLinks: t.Optional(
      t.Array(GoogleAnalyticsAdminV1betaGoogleAdsLinkSchema, {
        description: 'List of GoogleAdsLinks.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
  },
  { description: 'Response message for ListGoogleAdsLinks RPC.' },
)

export const GoogleAnalyticsAdminV1betaListMeasurementProtocolSecretsResponseSchema = t.Object(
  {
    measurementProtocolSecrets: t.Optional(
      t.Array(GoogleAnalyticsAdminV1betaMeasurementProtocolSecretSchema, {
        description: 'A list of secrets for the parent stream specified in the request.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
  },
  { description: 'Response message for ListMeasurementProtocolSecret RPC' },
)

export const GoogleAnalyticsAdminV1betaListPropertiesResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    properties: t.Optional(
      t.Array(GoogleAnalyticsAdminV1betaPropertySchema, {
        description: 'Results that matched the filter criteria and were accessible to the caller.',
      }),
    ),
  },
  { description: 'Response message for ListProperties RPC.' },
)

export const GoogleAnalyticsAdminV1betaProvisionAccountTicketRequestSchema = t.Object(
  {
    account: t.Optional(GoogleAnalyticsAdminV1betaAccountSchema),
    redirectUri: t.Optional(
      t.String({
        description:
          'Redirect URI where the user will be sent after accepting Terms of Service. Must be configured in Cloud Console as a Redirect URI.',
      }),
    ),
  },
  { description: 'Request message for ProvisionAccountTicket RPC.' },
)

export const GoogleAnalyticsAdminV1betaProvisionAccountTicketResponseSchema = t.Object(
  {
    accountTicketId: t.Optional(
      t.String({ description: 'The param to be passed in the ToS link.' }),
    ),
  },
  { description: 'Response message for ProvisionAccountTicket RPC.' },
)

export const GoogleAnalyticsAdminV1betaRunAccessReportRequestSchema = t.Object(
  {
    dateRanges: t.Optional(
      t.Array(GoogleAnalyticsAdminV1betaAccessDateRangeSchema, {
        description:
          'Date ranges of access records to read. If multiple date ranges are requested, each response row will contain a zero based date range index. If two date ranges overlap, the access records for the overlapping days is included in the response rows for both date ranges. Requests are allowed up to 2 date ranges.',
      }),
    ),
    dimensionFilter: t.Optional(GoogleAnalyticsAdminV1betaAccessFilterExpressionSchema),
    dimensions: t.Optional(
      t.Array(GoogleAnalyticsAdminV1betaAccessDimensionSchema, {
        description:
          'The dimensions requested and displayed in the response. Requests are allowed up to 9 dimensions.',
      }),
    ),
    limit: t.Optional(
      t.String({
        description:
          "The number of rows to return. If unspecified, 10,000 rows are returned. The API returns a maximum of 100,000 rows per request, no matter how many you ask for. `limit` must be positive. The API may return fewer rows than the requested `limit`, if there aren't as many remaining rows as the `limit`. For instance, there are fewer than 300 possible values for the dimension `country`, so when reporting on only `country`, you can't get more than 300 rows, even if you set `limit` to a higher value. To learn more about this pagination parameter, see [Pagination](https://developers.google.com/analytics/devguides/reporting/data/v1/basics#pagination).",
      }),
    ),
    metricFilter: t.Optional(GoogleAnalyticsAdminV1betaAccessFilterExpressionSchema),
    metrics: t.Optional(
      t.Array(GoogleAnalyticsAdminV1betaAccessMetricSchema, {
        description:
          'The metrics requested and displayed in the response. Requests are allowed up to 10 metrics.',
      }),
    ),
    offset: t.Optional(
      t.String({
        description:
          'The row count of the start row. The first row is counted as row 0. If offset is unspecified, it is treated as 0. If offset is zero, then this method will return the first page of results with `limit` entries. To learn more about this pagination parameter, see [Pagination](https://developers.google.com/analytics/devguides/reporting/data/v1/basics#pagination).',
      }),
    ),
    orderBys: t.Optional(
      t.Array(GoogleAnalyticsAdminV1betaAccessOrderBySchema, {
        description: 'Specifies how rows are ordered in the response.',
      }),
    ),
    returnEntityQuota: t.Optional(
      t.Boolean({
        description:
          "Toggles whether to return the current state of this Analytics Property's quota. Quota is returned in [AccessQuota](#AccessQuota). For account-level requests, this field must be false.",
      }),
    ),
    timeZone: t.Optional(
      t.String({
        description:
          'This request\'s time zone if specified. If unspecified, the property\'s time zone is used. The request\'s time zone is used to interpret the start & end dates of the report. Formatted as strings from the IANA Time Zone database (https://www.iana.org/time-zones); for example "America/New_York" or "Asia/Tokyo".',
      }),
    ),
  },
  { description: 'The request for a Data Access Record Report.' },
)

export const GoogleAnalyticsAdminV1betaRunAccessReportResponseSchema = t.Object(
  {
    dimensionHeaders: t.Optional(
      t.Array(GoogleAnalyticsAdminV1betaAccessDimensionHeaderSchema, {
        description:
          'The header for a column in the report that corresponds to a specific dimension. The number of DimensionHeaders and ordering of DimensionHeaders matches the dimensions present in rows.',
      }),
    ),
    metricHeaders: t.Optional(
      t.Array(GoogleAnalyticsAdminV1betaAccessMetricHeaderSchema, {
        description:
          'The header for a column in the report that corresponds to a specific metric. The number of MetricHeaders and ordering of MetricHeaders matches the metrics present in rows.',
      }),
    ),
    quota: t.Optional(GoogleAnalyticsAdminV1betaAccessQuotaSchema),
    rowCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The total number of rows in the query result. `rowCount` is independent of the number of rows returned in the response, the `limit` request parameter, and the `offset` request parameter. For example if a query returns 175 rows and includes `limit` of 50 in the API request, the response will contain `rowCount` of 175 but only 50 rows. To learn more about this pagination parameter, see [Pagination](https://developers.google.com/analytics/devguides/reporting/data/v1/basics#pagination).',
      }),
    ),
    rows: t.Optional(
      t.Array(GoogleAnalyticsAdminV1betaAccessRowSchema, {
        description: 'Rows of dimension value combinations and metric values in the report.',
      }),
    ),
  },
  { description: 'The customized Data Access Record Report response.' },
)

export const GoogleAnalyticsAdminV1betaSearchChangeHistoryEventsRequestSchema = t.Object(
  {
    action: t.Optional(
      t.Array(
        t.UnionEnum(['ACTION_TYPE_UNSPECIFIED', 'CREATED', 'UPDATED', 'DELETED'], {
          default: undefined,
        }),
        {
          description:
            'Optional. If set, only return changes that match one or more of these types of actions.',
        },
      ),
    ),
    actorEmail: t.Optional(
      t.Array(t.String(), {
        description:
          'Optional. If set, only return changes if they are made by a user in this list.',
      }),
    ),
    earliestChangeTime: t.Optional(
      t.String({
        description: 'Optional. If set, only return changes made after this time (inclusive).',
      }),
    ),
    latestChangeTime: t.Optional(
      t.String({
        description: 'Optional. If set, only return changes made before this time (inclusive).',
      }),
    ),
    pageSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Optional. The maximum number of ChangeHistoryEvent items to return. The service may return fewer than this value, even if there are additional pages. If unspecified, at most 50 items will be returned. The maximum value is 200 (higher values will be coerced to the maximum).',
      }),
    ),
    pageToken: t.Optional(
      t.String({
        description:
          'Optional. A page token, received from a previous `SearchChangeHistoryEvents` call. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to `SearchChangeHistoryEvents` must match the call that provided the page token.',
      }),
    ),
    property: t.Optional(
      t.String({
        description:
          'Optional. Resource name for a child property. If set, only return changes made to this property or its child resources.',
      }),
    ),
    resourceType: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'CHANGE_HISTORY_RESOURCE_TYPE_UNSPECIFIED',
            'ACCOUNT',
            'PROPERTY',
            'FIREBASE_LINK',
            'GOOGLE_ADS_LINK',
            'GOOGLE_SIGNALS_SETTINGS',
            'CONVERSION_EVENT',
            'MEASUREMENT_PROTOCOL_SECRET',
            'DATA_RETENTION_SETTINGS',
            'DISPLAY_VIDEO_360_ADVERTISER_LINK',
            'DISPLAY_VIDEO_360_ADVERTISER_LINK_PROPOSAL',
            'DATA_STREAM',
            'ATTRIBUTION_SETTINGS',
          ],
          { default: undefined },
        ),
        {
          description:
            'Optional. If set, only return changes if they are for a resource that matches at least one of these types.',
        },
      ),
    ),
  },
  { description: 'Request message for SearchChangeHistoryEvents RPC.' },
)

export const GoogleAnalyticsAdminV1betaSearchChangeHistoryEventsResponseSchema = t.Object(
  {
    changeHistoryEvents: t.Optional(
      t.Array(GoogleAnalyticsAdminV1betaChangeHistoryEventSchema, {
        description: 'Results that were accessible to the caller.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
  },
  { description: 'Response message for SearchAccounts RPC.' },
)

export const GoogleProtobufEmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)
