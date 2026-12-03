import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const GoogleAnalyticsAdminV1betaNumericValueSchema = Schema.Struct({
  doubleValue: Schema.optionalKey(Schema.Number.annotate({ description: 'Double value' })),
  int64Value: Schema.optionalKey(Schema.String.annotate({ description: 'Integer value' })),
}).annotate({ description: 'To represent a number.' })

export type GoogleAnalyticsAdminV1betaNumericValue = Schema.Schema.Type<
  typeof GoogleAnalyticsAdminV1betaNumericValueSchema
>

export const GoogleAnalyticsAdminV1betaAccessBetweenFilterSchema = Schema.Struct({
  fromValue: Schema.optionalKey(
    GoogleAnalyticsAdminV1betaNumericValueSchema.annotate({
      description: 'Begins with this number.',
    }),
  ),
  toValue: Schema.optionalKey(
    GoogleAnalyticsAdminV1betaNumericValueSchema.annotate({
      description: 'Ends with this number.',
    }),
  ),
}).annotate({
  description: 'To express that the result needs to be between two numbers (inclusive).',
})

export type GoogleAnalyticsAdminV1betaAccessBetweenFilter = Schema.Schema.Type<
  typeof GoogleAnalyticsAdminV1betaAccessBetweenFilterSchema
>

export const GoogleAnalyticsAdminV1betaAccessDateRangeSchema = Schema.Struct({
  endDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The inclusive end date for the query in the format `YYYY-MM-DD`. Cannot be before `startDate`. The format `NdaysAgo`, `yesterday`, or `today` is also accepted, and in that case, the date is inferred based on the current time in the request's time zone.",
    }),
  ),
  startDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The inclusive start date for the query in the format `YYYY-MM-DD`. Cannot be after `endDate`. The format `NdaysAgo`, `yesterday`, or `today` is also accepted, and in that case, the date is inferred based on the current time in the request's time zone.",
    }),
  ),
}).annotate({ description: 'A contiguous range of days: startDate, startDate + 1, ..., endDate.' })

export type GoogleAnalyticsAdminV1betaAccessDateRange = Schema.Schema.Type<
  typeof GoogleAnalyticsAdminV1betaAccessDateRangeSchema
>

export const GoogleAnalyticsAdminV1betaAccessDimensionSchema = Schema.Struct({
  dimensionName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The API name of the dimension. See [Data Access Schema](https://developers.google.com/analytics/devguides/config/admin/v1/access-api-schema) for the list of dimensions supported in this API. Dimensions are referenced by name in `dimensionFilter` and `orderBys`.',
    }),
  ),
}).annotate({
  description:
    'Dimensions are attributes of your data. For example, the dimension `userEmail` indicates the email of the user that accessed reporting data. Dimension values in report responses are strings.',
})

export type GoogleAnalyticsAdminV1betaAccessDimension = Schema.Schema.Type<
  typeof GoogleAnalyticsAdminV1betaAccessDimensionSchema
>

export const GoogleAnalyticsAdminV1betaAccessDimensionHeaderSchema = Schema.Struct({
  dimensionName: Schema.optionalKey(
    Schema.String.annotate({ description: "The dimension's name; for example 'userEmail'." }),
  ),
}).annotate({
  description:
    'Describes a dimension column in the report. Dimensions requested in a report produce column entries within rows and DimensionHeaders. However, dimensions used exclusively within filters or expressions do not produce columns in a report; correspondingly, those dimensions do not produce headers.',
})

export type GoogleAnalyticsAdminV1betaAccessDimensionHeader = Schema.Schema.Type<
  typeof GoogleAnalyticsAdminV1betaAccessDimensionHeaderSchema
>

export const GoogleAnalyticsAdminV1betaAccessDimensionValueSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The dimension value. For example, this value may be 'France' for the 'country' dimension.",
    }),
  ),
}).annotate({ description: 'The value of a dimension.' })

export type GoogleAnalyticsAdminV1betaAccessDimensionValue = Schema.Schema.Type<
  typeof GoogleAnalyticsAdminV1betaAccessDimensionValueSchema
>

export const GoogleAnalyticsAdminV1betaAccessInListFilterSchema = Schema.Struct({
  caseSensitive: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'If true, the string value is case sensitive.' }),
  ),
  values: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The list of string values. Must be non-empty.',
    }),
  ),
}).annotate({ description: 'The result needs to be in a list of string values.' })

export type GoogleAnalyticsAdminV1betaAccessInListFilter = Schema.Schema.Type<
  typeof GoogleAnalyticsAdminV1betaAccessInListFilterSchema
>

export const GoogleAnalyticsAdminV1betaAccessNumericFilterSchema = Schema.Struct({
  operation: Schema.optionalKey(
    Schema.Literals([
      'OPERATION_UNSPECIFIED',
      'EQUAL',
      'LESS_THAN',
      'LESS_THAN_OR_EQUAL',
      'GREATER_THAN',
      'GREATER_THAN_OR_EQUAL',
    ]).annotate({ description: 'The operation type for this filter.' }),
  ),
  value: Schema.optionalKey(
    GoogleAnalyticsAdminV1betaNumericValueSchema.annotate({
      description: 'A numeric value or a date value.',
    }),
  ),
}).annotate({ description: 'Filters for numeric or date values.' })

export type GoogleAnalyticsAdminV1betaAccessNumericFilter = Schema.Schema.Type<
  typeof GoogleAnalyticsAdminV1betaAccessNumericFilterSchema
>

export const GoogleAnalyticsAdminV1betaAccessStringFilterSchema = Schema.Struct({
  caseSensitive: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'If true, the string value is case sensitive.' }),
  ),
  matchType: Schema.optionalKey(
    Schema.Literals([
      'MATCH_TYPE_UNSPECIFIED',
      'EXACT',
      'BEGINS_WITH',
      'ENDS_WITH',
      'CONTAINS',
      'FULL_REGEXP',
      'PARTIAL_REGEXP',
    ]).annotate({ description: 'The match type for this filter.' }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'The string value used for the matching.' }),
  ),
}).annotate({ description: 'The filter for strings.' })

export type GoogleAnalyticsAdminV1betaAccessStringFilter = Schema.Schema.Type<
  typeof GoogleAnalyticsAdminV1betaAccessStringFilterSchema
>

export const GoogleAnalyticsAdminV1betaAccessFilterSchema = Schema.Struct({
  betweenFilter: Schema.optionalKey(
    GoogleAnalyticsAdminV1betaAccessBetweenFilterSchema.annotate({
      description: 'A filter for two values.',
    }),
  ),
  fieldName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The dimension name or metric name.' }),
  ),
  inListFilter: Schema.optionalKey(
    GoogleAnalyticsAdminV1betaAccessInListFilterSchema.annotate({
      description: 'A filter for in list values.',
    }),
  ),
  numericFilter: Schema.optionalKey(
    GoogleAnalyticsAdminV1betaAccessNumericFilterSchema.annotate({
      description: 'A filter for numeric or date values.',
    }),
  ),
  stringFilter: Schema.optionalKey(
    GoogleAnalyticsAdminV1betaAccessStringFilterSchema.annotate({
      description: 'Strings related filter.',
    }),
  ),
}).annotate({ description: 'An expression to filter dimension or metric values.' })

export type GoogleAnalyticsAdminV1betaAccessFilter = Schema.Schema.Type<
  typeof GoogleAnalyticsAdminV1betaAccessFilterSchema
>

type GoogleAnalyticsAdminV1betaAccessFilterExpressionType = {
  accessFilter?: Schema.Schema.Type<typeof GoogleAnalyticsAdminV1betaAccessFilterSchema>
  andGroup?: Schema.Schema.Type<typeof GoogleAnalyticsAdminV1betaAccessFilterExpressionListSchema>
  notExpression?: GoogleAnalyticsAdminV1betaAccessFilterExpressionType
  orGroup?: Schema.Schema.Type<typeof GoogleAnalyticsAdminV1betaAccessFilterExpressionListSchema>
}

export const GoogleAnalyticsAdminV1betaAccessFilterExpressionSchema: Schema.Codec<
  GoogleAnalyticsAdminV1betaAccessFilterExpressionType,
  unknown
> = Schema.Struct({
  accessFilter: Schema.optionalKey(
    GoogleAnalyticsAdminV1betaAccessFilterSchema.annotate({
      description:
        "A primitive filter. In the same FilterExpression, all of the filter's field names need to be either all dimensions or all metrics.",
    }),
  ),
  andGroup: Schema.optionalKey(
    Schema.suspend(() => GoogleAnalyticsAdminV1betaAccessFilterExpressionListSchema).annotate({
      description: 'Each of the FilterExpressions in the and_group has an AND relationship.',
    }),
  ),
  notExpression: Schema.optionalKey(
    Schema.suspend(() => GoogleAnalyticsAdminV1betaAccessFilterExpressionSchema).annotate({
      description: 'The FilterExpression is NOT of not_expression.',
    }),
  ),
  orGroup: Schema.optionalKey(
    Schema.suspend(() => GoogleAnalyticsAdminV1betaAccessFilterExpressionListSchema).annotate({
      description: 'Each of the FilterExpressions in the or_group has an OR relationship.',
    }),
  ),
}).annotate({
  description:
    'Expresses dimension or metric filters. The fields in the same expression need to be either all dimensions or all metrics.',
})

export type GoogleAnalyticsAdminV1betaAccessFilterExpression = Schema.Schema.Type<
  typeof GoogleAnalyticsAdminV1betaAccessFilterExpressionSchema
>

type GoogleAnalyticsAdminV1betaAccessFilterExpressionListType = {
  expressions?: readonly Schema.Schema.Type<
    typeof GoogleAnalyticsAdminV1betaAccessFilterExpressionSchema
  >[]
}

export const GoogleAnalyticsAdminV1betaAccessFilterExpressionListSchema: Schema.Codec<
  GoogleAnalyticsAdminV1betaAccessFilterExpressionListType,
  unknown
> = Schema.Struct({
  expressions: Schema.optionalKey(
    Schema.Array(
      Schema.suspend(() => GoogleAnalyticsAdminV1betaAccessFilterExpressionSchema),
    ).annotate({ description: 'A list of filter expressions.' }),
  ),
}).annotate({ description: 'A list of filter expressions.' })

export type GoogleAnalyticsAdminV1betaAccessFilterExpressionList = Schema.Schema.Type<
  typeof GoogleAnalyticsAdminV1betaAccessFilterExpressionListSchema
>

export const GoogleAnalyticsAdminV1betaAccessMetricSchema = Schema.Struct({
  metricName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The API name of the metric. See [Data Access Schema](https://developers.google.com/analytics/devguides/config/admin/v1/access-api-schema) for the list of metrics supported in this API. Metrics are referenced by name in `metricFilter` & `orderBys`.',
    }),
  ),
}).annotate({
  description:
    'The quantitative measurements of a report. For example, the metric `accessCount` is the total number of data access records.',
})

export type GoogleAnalyticsAdminV1betaAccessMetric = Schema.Schema.Type<
  typeof GoogleAnalyticsAdminV1betaAccessMetricSchema
>

export const GoogleAnalyticsAdminV1betaAccessMetricHeaderSchema = Schema.Struct({
  metricName: Schema.optionalKey(
    Schema.String.annotate({ description: "The metric's name; for example 'accessCount'." }),
  ),
}).annotate({
  description:
    'Describes a metric column in the report. Visible metrics requested in a report produce column entries within rows and MetricHeaders. However, metrics used exclusively within filters or expressions do not produce columns in a report; correspondingly, those metrics do not produce headers.',
})

export type GoogleAnalyticsAdminV1betaAccessMetricHeader = Schema.Schema.Type<
  typeof GoogleAnalyticsAdminV1betaAccessMetricHeaderSchema
>

export const GoogleAnalyticsAdminV1betaAccessMetricValueSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({
      description: "The measurement value. For example, this value may be '13'.",
    }),
  ),
}).annotate({ description: 'The value of a metric.' })

export type GoogleAnalyticsAdminV1betaAccessMetricValue = Schema.Schema.Type<
  typeof GoogleAnalyticsAdminV1betaAccessMetricValueSchema
>

export const GoogleAnalyticsAdminV1betaAccessOrderByDimensionOrderBySchema = Schema.Struct({
  dimensionName: Schema.optionalKey(
    Schema.String.annotate({ description: 'A dimension name in the request to order by.' }),
  ),
  orderType: Schema.optionalKey(
    Schema.Literals([
      'ORDER_TYPE_UNSPECIFIED',
      'ALPHANUMERIC',
      'CASE_INSENSITIVE_ALPHANUMERIC',
      'NUMERIC',
    ]).annotate({ description: 'Controls the rule for dimension value ordering.' }),
  ),
}).annotate({ description: 'Sorts by dimension values.' })

export type GoogleAnalyticsAdminV1betaAccessOrderByDimensionOrderBy = Schema.Schema.Type<
  typeof GoogleAnalyticsAdminV1betaAccessOrderByDimensionOrderBySchema
>

export const GoogleAnalyticsAdminV1betaAccessOrderByMetricOrderBySchema = Schema.Struct({
  metricName: Schema.optionalKey(
    Schema.String.annotate({ description: 'A metric name in the request to order by.' }),
  ),
}).annotate({ description: 'Sorts by metric values.' })

export type GoogleAnalyticsAdminV1betaAccessOrderByMetricOrderBy = Schema.Schema.Type<
  typeof GoogleAnalyticsAdminV1betaAccessOrderByMetricOrderBySchema
>

export const GoogleAnalyticsAdminV1betaAccessOrderBySchema = Schema.Struct({
  desc: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, sorts by descending order. If false or unspecified, sorts in ascending order.',
    }),
  ),
  dimension: Schema.optionalKey(
    GoogleAnalyticsAdminV1betaAccessOrderByDimensionOrderBySchema.annotate({
      description: "Sorts results by a dimension's values.",
    }),
  ),
  metric: Schema.optionalKey(
    GoogleAnalyticsAdminV1betaAccessOrderByMetricOrderBySchema.annotate({
      description: "Sorts results by a metric's values.",
    }),
  ),
}).annotate({
  description:
    'Order bys define how rows will be sorted in the response. For example, ordering rows by descending access count is one ordering, and ordering rows by the country string is a different ordering.',
})

export type GoogleAnalyticsAdminV1betaAccessOrderBy = Schema.Schema.Type<
  typeof GoogleAnalyticsAdminV1betaAccessOrderBySchema
>

export const GoogleAnalyticsAdminV1betaAccessQuotaStatusSchema = Schema.Struct({
  consumed: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Quota consumed by this request.',
    }),
  ),
  remaining: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Quota remaining after this request.',
    }),
  ),
}).annotate({ description: 'Current state for a particular quota group.' })

export type GoogleAnalyticsAdminV1betaAccessQuotaStatus = Schema.Schema.Type<
  typeof GoogleAnalyticsAdminV1betaAccessQuotaStatusSchema
>

export const GoogleAnalyticsAdminV1betaAccessQuotaSchema = Schema.Struct({
  concurrentRequests: Schema.optionalKey(
    GoogleAnalyticsAdminV1betaAccessQuotaStatusSchema.annotate({
      description: 'Properties can use up to 50 concurrent requests.',
    }),
  ),
  serverErrorsPerProjectPerHour: Schema.optionalKey(
    GoogleAnalyticsAdminV1betaAccessQuotaStatusSchema.annotate({
      description: 'Properties and cloud project pairs can have up to 50 server errors per hour.',
    }),
  ),
  tokensPerDay: Schema.optionalKey(
    GoogleAnalyticsAdminV1betaAccessQuotaStatusSchema.annotate({
      description:
        'Properties can use 250,000 tokens per day. Most requests consume fewer than 10 tokens.',
    }),
  ),
  tokensPerHour: Schema.optionalKey(
    GoogleAnalyticsAdminV1betaAccessQuotaStatusSchema.annotate({
      description:
        'Properties can use 50,000 tokens per hour. An API request consumes a single number of tokens, and that number is deducted from all of the hourly, daily, and per project hourly quotas.',
    }),
  ),
  tokensPerProjectPerHour: Schema.optionalKey(
    GoogleAnalyticsAdminV1betaAccessQuotaStatusSchema.annotate({
      description:
        'Properties can use up to 25% of their tokens per project per hour. This amounts to Analytics 360 Properties can use 12,500 tokens per project per hour. An API request consumes a single number of tokens, and that number is deducted from all of the hourly, daily, and per project hourly quotas.',
    }),
  ),
}).annotate({
  description:
    'Current state of all quotas for this Analytics property. If any quota for a property is exhausted, all requests to that property will return Resource Exhausted errors.',
})

export type GoogleAnalyticsAdminV1betaAccessQuota = Schema.Schema.Type<
  typeof GoogleAnalyticsAdminV1betaAccessQuotaSchema
>

export const GoogleAnalyticsAdminV1betaAccessRowSchema = Schema.Struct({
  dimensionValues: Schema.optionalKey(
    Schema.Array(GoogleAnalyticsAdminV1betaAccessDimensionValueSchema).annotate({
      description:
        'List of dimension values. These values are in the same order as specified in the request.',
    }),
  ),
  metricValues: Schema.optionalKey(
    Schema.Array(GoogleAnalyticsAdminV1betaAccessMetricValueSchema).annotate({
      description:
        'List of metric values. These values are in the same order as specified in the request.',
    }),
  ),
}).annotate({ description: 'Access report data for each row.' })

export type GoogleAnalyticsAdminV1betaAccessRow = Schema.Schema.Type<
  typeof GoogleAnalyticsAdminV1betaAccessRowSchema
>

export const GoogleAnalyticsAdminV1betaAccountSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Time when this account was originally created.',
      readOnly: true,
    }),
  ),
  deleted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. Indicates whether this Account is soft-deleted or not. Deleted accounts are excluded from List results unless specifically requested.',
      readOnly: true,
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. Human-readable display name for this account.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Resource name of this account. Format: accounts/{account} Example: "accounts/100"',
      readOnly: true,
    }),
  ),
  regionCode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Country of business. Must be a Unicode CLDR region code.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Time when account payload fields were last updated.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'A resource message representing a Google Analytics account.' })

export type GoogleAnalyticsAdminV1betaAccount = Schema.Schema.Type<
  typeof GoogleAnalyticsAdminV1betaAccountSchema
>

export const GoogleAnalyticsAdminV1betaPropertySummarySchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Display name for the property referred to in this property summary.',
    }),
  ),
  parent: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Resource name of this property\'s logical parent. Note: The Property-Moving UI can be used to change the parent. Format: accounts/{account}, properties/{property} Example: "accounts/100", "properties/200"',
    }),
  ),
  property: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Resource name of property referred to by this property summary Format: properties/{property_id} Example: "properties/1000"',
    }),
  ),
  propertyType: Schema.optionalKey(
    Schema.Literals([
      'PROPERTY_TYPE_UNSPECIFIED',
      'PROPERTY_TYPE_ORDINARY',
      'PROPERTY_TYPE_SUBPROPERTY',
      'PROPERTY_TYPE_ROLLUP',
    ]).annotate({ description: "The property's property type." }),
  ),
}).annotate({ description: 'A virtual resource representing metadata for a GA4 property.' })

export type GoogleAnalyticsAdminV1betaPropertySummary = Schema.Schema.Type<
  typeof GoogleAnalyticsAdminV1betaPropertySummarySchema
>

export const GoogleAnalyticsAdminV1betaAccountSummarySchema = Schema.Struct({
  account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Resource name of account referred to by this account summary Format: accounts/{account_id} Example: "accounts/1000"',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Display name for the account referred to in this account summary.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Resource name for this account summary. Format: accountSummaries/{account_id} Example: "accountSummaries/1000"',
    }),
  ),
  propertySummaries: Schema.optionalKey(
    Schema.Array(GoogleAnalyticsAdminV1betaPropertySummarySchema).annotate({
      description: 'List of summaries for child accounts of this account.',
    }),
  ),
}).annotate({
  description:
    'A virtual resource representing an overview of an account and all its child GA4 properties.',
})

export type GoogleAnalyticsAdminV1betaAccountSummary = Schema.Schema.Type<
  typeof GoogleAnalyticsAdminV1betaAccountSummarySchema
>

export const GoogleAnalyticsAdminV1betaAcknowledgeUserDataCollectionRequestSchema = Schema.Struct({
  acknowledgement: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. An acknowledgement that the caller of this method understands the terms of user data collection. This field must contain the exact value: "I acknowledge that I have the necessary privacy disclosures and rights from my end users for the collection and processing of their data, including the association of such data with the visitation information Google Analytics collects from my site and/or app property."',
    }),
  ),
}).annotate({ description: 'Request message for AcknowledgeUserDataCollection RPC.' })

export type GoogleAnalyticsAdminV1betaAcknowledgeUserDataCollectionRequest = Schema.Schema.Type<
  typeof GoogleAnalyticsAdminV1betaAcknowledgeUserDataCollectionRequestSchema
>

export const GoogleAnalyticsAdminV1betaAcknowledgeUserDataCollectionResponseSchema = Schema.Struct(
  {},
).annotate({ description: 'Response message for AcknowledgeUserDataCollection RPC.' })

export type GoogleAnalyticsAdminV1betaAcknowledgeUserDataCollectionResponse = Schema.Schema.Type<
  typeof GoogleAnalyticsAdminV1betaAcknowledgeUserDataCollectionResponseSchema
>

export const GoogleAnalyticsAdminV1betaArchiveCustomDimensionRequestSchema = Schema.Struct(
  {},
).annotate({ description: 'Request message for ArchiveCustomDimension RPC.' })

export type GoogleAnalyticsAdminV1betaArchiveCustomDimensionRequest = Schema.Schema.Type<
  typeof GoogleAnalyticsAdminV1betaArchiveCustomDimensionRequestSchema
>

export const GoogleAnalyticsAdminV1betaArchiveCustomMetricRequestSchema = Schema.Struct(
  {},
).annotate({ description: 'Request message for ArchiveCustomMetric RPC.' })

export type GoogleAnalyticsAdminV1betaArchiveCustomMetricRequest = Schema.Schema.Type<
  typeof GoogleAnalyticsAdminV1betaArchiveCustomMetricRequestSchema
>

export const GoogleAnalyticsAdminV1betaConversionEventSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Time when this conversion event was created in the property.',
      readOnly: true,
    }),
  ),
  custom: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. If set to true, this conversion event refers to a custom event. If set to false, this conversion event refers to a default event in GA. Default events typically have special meaning in GA. Default events are usually created for you by the GA system, but in some cases can be created by property admins. Custom events count towards the maximum number of custom conversion events that may be created per property.',
      readOnly: true,
    }),
  ),
  deletable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. If set, this event can currently be deleted with DeleteConversionEvent.',
      readOnly: true,
    }),
  ),
  eventName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Immutable. The event name for this conversion event. Examples: 'click', 'purchase'",
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Resource name of this conversion event. Format: properties/{property}/conversionEvents/{conversion_event}',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'A conversion event in a Google Analytics property.' })

export type GoogleAnalyticsAdminV1betaConversionEvent = Schema.Schema.Type<
  typeof GoogleAnalyticsAdminV1betaConversionEventSchema
>

export const GoogleAnalyticsAdminV1betaDataRetentionSettingsSchema = Schema.Struct({
  eventDataRetention: Schema.optionalKey(
    Schema.Literals([
      'RETENTION_DURATION_UNSPECIFIED',
      'TWO_MONTHS',
      'FOURTEEN_MONTHS',
      'TWENTY_SIX_MONTHS',
      'THIRTY_EIGHT_MONTHS',
      'FIFTY_MONTHS',
    ]).annotate({ description: 'The length of time that event-level data is retained.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Resource name for this DataRetentionSetting resource. Format: properties/{property}/dataRetentionSettings',
      readOnly: true,
    }),
  ),
  resetUserDataOnNewActivity: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, reset the retention period for the user identifier with every event from that user.',
    }),
  ),
}).annotate({ description: 'Settings values for data retention. This is a singleton resource.' })

export type GoogleAnalyticsAdminV1betaDataRetentionSettings = Schema.Schema.Type<
  typeof GoogleAnalyticsAdminV1betaDataRetentionSettingsSchema
>

export const GoogleAnalyticsAdminV1betaDataStreamAndroidAppStreamDataSchema = Schema.Struct({
  firebaseAppId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. ID of the corresponding Android app in Firebase, if any. This ID can change if the Android app is deleted and recreated.',
      readOnly: true,
    }),
  ),
  packageName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. The package name for the app being measured. Example: "com.example.myandroidapp"',
    }),
  ),
}).annotate({ description: 'Data specific to Android app streams.' })

export type GoogleAnalyticsAdminV1betaDataStreamAndroidAppStreamData = Schema.Schema.Type<
  typeof GoogleAnalyticsAdminV1betaDataStreamAndroidAppStreamDataSchema
>

export const GoogleAnalyticsAdminV1betaDataStreamIosAppStreamDataSchema = Schema.Struct({
  bundleId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Immutable. The Apple App Store Bundle ID for the app Example: "com.example.myiosapp"',
    }),
  ),
  firebaseAppId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. ID of the corresponding iOS app in Firebase, if any. This ID can change if the iOS app is deleted and recreated.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Data specific to iOS app streams.' })

export type GoogleAnalyticsAdminV1betaDataStreamIosAppStreamData = Schema.Schema.Type<
  typeof GoogleAnalyticsAdminV1betaDataStreamIosAppStreamDataSchema
>

export const GoogleAnalyticsAdminV1betaDataStreamWebStreamDataSchema = Schema.Struct({
  defaultUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. Domain name of the web app being measured, or empty. Example: "http://www.google.com", "https://www.google.com"',
    }),
  ),
  firebaseAppId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. ID of the corresponding web app in Firebase, if any. This ID can change if the web app is deleted and recreated.',
      readOnly: true,
    }),
  ),
  measurementId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Analytics "Measurement ID", without the "G-" prefix. Example: "G-1A2BCD345E" would just be "1A2BCD345E"',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Data specific to web streams.' })

export type GoogleAnalyticsAdminV1betaDataStreamWebStreamData = Schema.Schema.Type<
  typeof GoogleAnalyticsAdminV1betaDataStreamWebStreamDataSchema
>

export const GoogleAnalyticsAdminV1betaDataStreamSchema = Schema.Struct({
  androidAppStreamData: Schema.optionalKey(
    GoogleAnalyticsAdminV1betaDataStreamAndroidAppStreamDataSchema.annotate({
      description:
        'Data specific to Android app streams. Must be populated if type is ANDROID_APP_DATA_STREAM.',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Time when this stream was originally created.',
      readOnly: true,
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Human-readable display name for the Data Stream. Required for web data streams. The max allowed display name length is 255 UTF-16 code units.',
    }),
  ),
  iosAppStreamData: Schema.optionalKey(
    GoogleAnalyticsAdminV1betaDataStreamIosAppStreamDataSchema.annotate({
      description:
        'Data specific to iOS app streams. Must be populated if type is IOS_APP_DATA_STREAM.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Resource name of this Data Stream. Format: properties/{property_id}/dataStreams/{stream_id} Example: "properties/1000/dataStreams/2000"',
      readOnly: true,
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'DATA_STREAM_TYPE_UNSPECIFIED',
      'WEB_DATA_STREAM',
      'ANDROID_APP_DATA_STREAM',
      'IOS_APP_DATA_STREAM',
    ]).annotate({ description: 'Required. Immutable. The type of this DataStream resource.' }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Time when stream payload fields were last updated.',
      readOnly: true,
    }),
  ),
  webStreamData: Schema.optionalKey(
    GoogleAnalyticsAdminV1betaDataStreamWebStreamDataSchema.annotate({
      description: 'Data specific to web streams. Must be populated if type is WEB_DATA_STREAM.',
    }),
  ),
}).annotate({ description: 'A resource message representing a data stream.' })

export type GoogleAnalyticsAdminV1betaDataStream = Schema.Schema.Type<
  typeof GoogleAnalyticsAdminV1betaDataStreamSchema
>

export const GoogleAnalyticsAdminV1betaFirebaseLinkSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Time when this FirebaseLink was originally created.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Example format: properties/1234/firebaseLinks/5678',
      readOnly: true,
    }),
  ),
  project: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Immutable. Firebase project resource name. When creating a FirebaseLink, you may provide this resource name using either a project number or project ID. Once this resource has been created, returned FirebaseLinks will always have a project_name that contains a project number. Format: 'projects/{project number}' Example: 'projects/1234'",
    }),
  ),
}).annotate({ description: 'A link between a GA4 property and a Firebase project.' })

export type GoogleAnalyticsAdminV1betaFirebaseLink = Schema.Schema.Type<
  typeof GoogleAnalyticsAdminV1betaFirebaseLinkSchema
>

export const GoogleAnalyticsAdminV1betaGoogleAdsLinkSchema = Schema.Struct({
  adsPersonalizationEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Enable personalized advertising features with this integration. Automatically publish my Google Analytics audience lists and Google Analytics remarketing events/parameters to the linked Google Ads account. If this field is not set on create/update, it will be defaulted to true.',
    }),
  ),
  canManageClients: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. If true, this link is for a Google Ads manager account.',
      readOnly: true,
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Time when this link was originally created.',
      readOnly: true,
    }),
  ),
  creatorEmailAddress: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Output only. Email address of the user that created the link. An empty string will be returned if the email address can't be retrieved.",
      readOnly: true,
    }),
  ),
  customerId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Immutable. Google Ads customer ID.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Format: properties/{propertyId}/googleAdsLinks/{googleAdsLinkId} Note: googleAdsLinkId is not the Google Ads customer ID.',
      readOnly: true,
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Time when this link was last updated.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'A link between a GA4 property and a Google Ads account.' })

export type GoogleAnalyticsAdminV1betaGoogleAdsLink = Schema.Schema.Type<
  typeof GoogleAnalyticsAdminV1betaGoogleAdsLinkSchema
>

export const GoogleAnalyticsAdminV1betaMeasurementProtocolSecretSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. Human-readable display name for this secret.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Resource name of this secret. This secret may be a child of any type of stream. Format: properties/{property}/dataStreams/{dataStream}/measurementProtocolSecrets/{measurementProtocolSecret}',
      readOnly: true,
    }),
  ),
  secretValue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Output only. The measurement protocol secret value. Pass this value to the api_secret field of the Measurement Protocol API when sending hits to this secret's parent property.",
      readOnly: true,
    }),
  ),
}).annotate({ description: 'A secret value used for sending hits to Measurement Protocol.' })

export type GoogleAnalyticsAdminV1betaMeasurementProtocolSecret = Schema.Schema.Type<
  typeof GoogleAnalyticsAdminV1betaMeasurementProtocolSecretSchema
>

export const GoogleAnalyticsAdminV1betaPropertySchema = Schema.Struct({
  account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. The resource name of the parent account Format: accounts/{account_id} Example: "accounts/123"',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Time when the entity was originally created.',
      readOnly: true,
    }),
  ),
  currencyCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The currency type used in reports involving monetary values. Format: https://en.wikipedia.org/wiki/ISO_4217 Examples: "USD", "EUR", "JPY"',
    }),
  ),
  deleteTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. If set, the time at which this property was trashed. If not set, then this property is not currently in the trash can.',
      readOnly: true,
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Human-readable display name for this property. The max allowed display name length is 100 UTF-16 code units.',
    }),
  ),
  expireTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. If set, the time at which this trashed property will be permanently deleted. If not set, then this property is not currently in the trash can and is not slated to be deleted.',
      readOnly: true,
    }),
  ),
  industryCategory: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description: 'Industry associated with this property Example: AUTOMOTIVE, FOOD_AND_DRINK',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Resource name of this property. Format: properties/{property_id} Example: "properties/1000"',
      readOnly: true,
    }),
  ),
  parent: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. Resource name of this property\'s logical parent. Note: The Property-Moving UI can be used to change the parent. Format: accounts/{account}, properties/{property} Example: "accounts/100", "properties/101"',
    }),
  ),
  propertyType: Schema.optionalKey(
    Schema.Literals([
      'PROPERTY_TYPE_UNSPECIFIED',
      'PROPERTY_TYPE_ORDINARY',
      'PROPERTY_TYPE_SUBPROPERTY',
      'PROPERTY_TYPE_ROLLUP',
    ]).annotate({
      description:
        'Immutable. The property type for this Property resource. When creating a property, if the type is "PROPERTY_TYPE_UNSPECIFIED", then "ORDINARY_PROPERTY" will be implied. "SUBPROPERTY" and "ROLLUP_PROPERTY" types cannot yet be created with the Google Analytics Admin API.',
    }),
  ),
  serviceLevel: Schema.optionalKey(
    Schema.Literals([
      'SERVICE_LEVEL_UNSPECIFIED',
      'GOOGLE_ANALYTICS_STANDARD',
      'GOOGLE_ANALYTICS_360',
    ]).annotate({
      description: 'Output only. The Google Analytics service level that applies to this property.',
      readOnly: true,
    }),
  ),
  timeZone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Reporting Time Zone, used as the day boundary for reports, regardless of where the data originates. If the time zone honors DST, Analytics will automatically adjust for the changes. NOTE: Changing the time zone only affects data going forward, and is not applied retroactively. Format: https://www.iana.org/time-zones Example: "America/Los_Angeles"',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Time when entity payload fields were last updated.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'A resource message representing a Google Analytics GA4 property.' })

export type GoogleAnalyticsAdminV1betaProperty = Schema.Schema.Type<
  typeof GoogleAnalyticsAdminV1betaPropertySchema
>

export const GoogleAnalyticsAdminV1betaChangeHistoryChangeChangeHistoryResourceSchema =
  Schema.Struct({
    account: Schema.optionalKey(
      GoogleAnalyticsAdminV1betaAccountSchema.annotate({
        description: 'A snapshot of an Account resource in change history.',
      }),
    ),
    conversionEvent: Schema.optionalKey(
      GoogleAnalyticsAdminV1betaConversionEventSchema.annotate({
        description: 'A snapshot of a ConversionEvent resource in change history.',
      }),
    ),
    dataRetentionSettings: Schema.optionalKey(
      GoogleAnalyticsAdminV1betaDataRetentionSettingsSchema.annotate({
        description: 'A snapshot of a data retention settings resource in change history.',
      }),
    ),
    dataStream: Schema.optionalKey(
      GoogleAnalyticsAdminV1betaDataStreamSchema.annotate({
        description: 'A snapshot of a DataStream resource in change history.',
      }),
    ),
    firebaseLink: Schema.optionalKey(
      GoogleAnalyticsAdminV1betaFirebaseLinkSchema.annotate({
        description: 'A snapshot of a FirebaseLink resource in change history.',
      }),
    ),
    googleAdsLink: Schema.optionalKey(
      GoogleAnalyticsAdminV1betaGoogleAdsLinkSchema.annotate({
        description: 'A snapshot of a GoogleAdsLink resource in change history.',
      }),
    ),
    measurementProtocolSecret: Schema.optionalKey(
      GoogleAnalyticsAdminV1betaMeasurementProtocolSecretSchema.annotate({
        description: 'A snapshot of a MeasurementProtocolSecret resource in change history.',
      }),
    ),
    property: Schema.optionalKey(
      GoogleAnalyticsAdminV1betaPropertySchema.annotate({
        description: 'A snapshot of a Property resource in change history.',
      }),
    ),
  }).annotate({
    description:
      'A snapshot of a resource as before or after the result of a change in change history.',
  })

export type GoogleAnalyticsAdminV1betaChangeHistoryChangeChangeHistoryResource = Schema.Schema.Type<
  typeof GoogleAnalyticsAdminV1betaChangeHistoryChangeChangeHistoryResourceSchema
>

export const GoogleAnalyticsAdminV1betaChangeHistoryChangeSchema = Schema.Struct({
  action: Schema.optionalKey(
    Schema.Literals(['ACTION_TYPE_UNSPECIFIED', 'CREATED', 'UPDATED', 'DELETED']).annotate({
      description: 'The type of action that changed this resource.',
    }),
  ),
  resource: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Resource name of the resource whose changes are described by this entry.',
    }),
  ),
  resourceAfterChange: Schema.optionalKey(
    GoogleAnalyticsAdminV1betaChangeHistoryChangeChangeHistoryResourceSchema.annotate({
      description:
        'Resource contents from after the change was made. If this resource was deleted in this change, this field will be missing.',
    }),
  ),
  resourceBeforeChange: Schema.optionalKey(
    GoogleAnalyticsAdminV1betaChangeHistoryChangeChangeHistoryResourceSchema.annotate({
      description:
        'Resource contents from before the change was made. If this resource was created in this change, this field will be missing.',
    }),
  ),
}).annotate({ description: 'A description of a change to a single Google Analytics resource.' })

export type GoogleAnalyticsAdminV1betaChangeHistoryChange = Schema.Schema.Type<
  typeof GoogleAnalyticsAdminV1betaChangeHistoryChangeSchema
>

export const GoogleAnalyticsAdminV1betaChangeHistoryEventSchema = Schema.Struct({
  actorType: Schema.optionalKey(
    Schema.Literals(['ACTOR_TYPE_UNSPECIFIED', 'USER', 'SYSTEM', 'SUPPORT']).annotate({
      description: 'The type of actor that made this change.',
    }),
  ),
  changeTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Time when change was made.' }),
  ),
  changes: Schema.optionalKey(
    Schema.Array(GoogleAnalyticsAdminV1betaChangeHistoryChangeSchema).annotate({
      description:
        'A list of changes made in this change history event that fit the filters specified in SearchChangeHistoryEventsRequest.',
    }),
  ),
  changesFiltered: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, then the list of changes returned was filtered, and does not represent all changes that occurred in this event.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID of this change history event. This ID is unique across Google Analytics.',
    }),
  ),
  userActorEmail: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Email address of the Google account that made the change. This will be a valid email address if the actor field is set to USER, and empty otherwise. Google accounts that have been deleted will cause an error.',
    }),
  ),
}).annotate({
  description:
    'A set of changes within a Google Analytics account or its child properties that resulted from the same cause. Common causes would be updates made in the Google Analytics UI, changes from customer support, or automatic Google Analytics system changes.',
})

export type GoogleAnalyticsAdminV1betaChangeHistoryEvent = Schema.Schema.Type<
  typeof GoogleAnalyticsAdminV1betaChangeHistoryEventSchema
>

export const GoogleAnalyticsAdminV1betaCustomDimensionSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. Description for this custom dimension. Max length of 150 characters.',
    }),
  ),
  disallowAdsPersonalization: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. If set to true, sets this dimension as NPA and excludes it from ads personalization. This is currently only supported by user-scoped custom dimensions.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Display name for this custom dimension as shown in the Analytics UI. Max length of 82 characters, alphanumeric plus space and underscore starting with a letter. Legacy system-generated display names may contain square brackets, but updates to this field will never permit square brackets.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Resource name for this CustomDimension resource. Format: properties/{property}/customDimensions/{customDimension}',
      readOnly: true,
    }),
  ),
  parameterName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Immutable. Tagging parameter name for this custom dimension. If this is a user-scoped dimension, then this is the user property name. If this is an event-scoped dimension, then this is the event parameter name. If this is an item-scoped dimension, then this is the parameter name found in the eCommerce items array. May only contain alphanumeric and underscore characters, starting with a letter. Max length of 24 characters for user-scoped dimensions, 40 characters for event-scoped dimensions.',
    }),
  ),
  scope: Schema.optionalKey(
    Schema.Literals(['DIMENSION_SCOPE_UNSPECIFIED', 'EVENT', 'USER', 'ITEM']).annotate({
      description: 'Required. Immutable. The scope of this dimension.',
    }),
  ),
}).annotate({ description: 'A definition for a CustomDimension.' })

export type GoogleAnalyticsAdminV1betaCustomDimension = Schema.Schema.Type<
  typeof GoogleAnalyticsAdminV1betaCustomDimensionSchema
>

export const GoogleAnalyticsAdminV1betaCustomMetricSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. Description for this custom dimension. Max length of 150 characters.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Display name for this custom metric as shown in the Analytics UI. Max length of 82 characters, alphanumeric plus space and underscore starting with a letter. Legacy system-generated display names may contain square brackets, but updates to this field will never permit square brackets.',
    }),
  ),
  measurementUnit: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: "Required. The type for the custom metric's value." }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Resource name for this CustomMetric resource. Format: properties/{property}/customMetrics/{customMetric}',
      readOnly: true,
    }),
  ),
  parameterName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Immutable. Tagging name for this custom metric. If this is an event-scoped metric, then this is the event parameter name. May only contain alphanumeric and underscore charactes, starting with a letter. Max length of 40 characters for event-scoped metrics.',
    }),
  ),
  restrictedMetricType: Schema.optionalKey(
    Schema.Array(
      Schema.Literals(['RESTRICTED_METRIC_TYPE_UNSPECIFIED', 'COST_DATA', 'REVENUE_DATA']),
    ).annotate({
      description:
        'Optional. Types of restricted data that this metric may contain. Required for metrics with CURRENCY measurement unit. Must be empty for metrics with a non-CURRENCY measurement unit.',
    }),
  ),
  scope: Schema.optionalKey(
    Schema.Literals(['METRIC_SCOPE_UNSPECIFIED', 'EVENT']).annotate({
      description: 'Required. Immutable. The scope of this custom metric.',
    }),
  ),
}).annotate({ description: 'A definition for a custom metric.' })

export type GoogleAnalyticsAdminV1betaCustomMetric = Schema.Schema.Type<
  typeof GoogleAnalyticsAdminV1betaCustomMetricSchema
>

export const GoogleAnalyticsAdminV1betaDataSharingSettingsSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Resource name. Format: accounts/{account}/dataSharingSettings Example: "accounts/1000/dataSharingSettings"',
      readOnly: true,
    }),
  ),
  sharingWithGoogleAnySalesEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Allows any of Google sales to access the data in order to suggest configuration changes to improve results.',
    }),
  ),
  sharingWithGoogleAssignedSalesEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Allows Google sales teams that are assigned to the customer to access the data in order to suggest configuration changes to improve results. Sales team restrictions still apply when enabled.',
    }),
  ),
  sharingWithGoogleProductsEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Allows Google to use the data to improve other Google products or services.',
    }),
  ),
  sharingWithGoogleSupportEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Allows Google support to access the data in order to help troubleshoot issues.',
    }),
  ),
  sharingWithOthersEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Allows Google to share the data anonymously in aggregate form with others.',
    }),
  ),
}).annotate({
  description:
    'A resource message representing data sharing settings of a Google Analytics account.',
})

export type GoogleAnalyticsAdminV1betaDataSharingSettings = Schema.Schema.Type<
  typeof GoogleAnalyticsAdminV1betaDataSharingSettingsSchema
>

export const GoogleAnalyticsAdminV1betaListAccountSummariesResponseSchema = Schema.Struct({
  accountSummaries: Schema.optionalKey(
    Schema.Array(GoogleAnalyticsAdminV1betaAccountSummarySchema).annotate({
      description: 'Account summaries of all accounts the caller has access to.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    }),
  ),
}).annotate({ description: 'Response message for ListAccountSummaries RPC.' })

export type GoogleAnalyticsAdminV1betaListAccountSummariesResponse = Schema.Schema.Type<
  typeof GoogleAnalyticsAdminV1betaListAccountSummariesResponseSchema
>

export const GoogleAnalyticsAdminV1betaListAccountsResponseSchema = Schema.Struct({
  accounts: Schema.optionalKey(
    Schema.Array(GoogleAnalyticsAdminV1betaAccountSchema).annotate({
      description: 'Results that were accessible to the caller.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    }),
  ),
}).annotate({ description: 'Request message for ListAccounts RPC.' })

export type GoogleAnalyticsAdminV1betaListAccountsResponse = Schema.Schema.Type<
  typeof GoogleAnalyticsAdminV1betaListAccountsResponseSchema
>

export const GoogleAnalyticsAdminV1betaListConversionEventsResponseSchema = Schema.Struct({
  conversionEvents: Schema.optionalKey(
    Schema.Array(GoogleAnalyticsAdminV1betaConversionEventSchema).annotate({
      description: 'The requested conversion events',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    }),
  ),
}).annotate({ description: 'Response message for ListConversionEvents RPC.' })

export type GoogleAnalyticsAdminV1betaListConversionEventsResponse = Schema.Schema.Type<
  typeof GoogleAnalyticsAdminV1betaListConversionEventsResponseSchema
>

export const GoogleAnalyticsAdminV1betaListCustomDimensionsResponseSchema = Schema.Struct({
  customDimensions: Schema.optionalKey(
    Schema.Array(GoogleAnalyticsAdminV1betaCustomDimensionSchema).annotate({
      description: 'List of CustomDimensions.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    }),
  ),
}).annotate({ description: 'Response message for ListCustomDimensions RPC.' })

export type GoogleAnalyticsAdminV1betaListCustomDimensionsResponse = Schema.Schema.Type<
  typeof GoogleAnalyticsAdminV1betaListCustomDimensionsResponseSchema
>

export const GoogleAnalyticsAdminV1betaListCustomMetricsResponseSchema = Schema.Struct({
  customMetrics: Schema.optionalKey(
    Schema.Array(GoogleAnalyticsAdminV1betaCustomMetricSchema).annotate({
      description: 'List of CustomMetrics.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    }),
  ),
}).annotate({ description: 'Response message for ListCustomMetrics RPC.' })

export type GoogleAnalyticsAdminV1betaListCustomMetricsResponse = Schema.Schema.Type<
  typeof GoogleAnalyticsAdminV1betaListCustomMetricsResponseSchema
>

export const GoogleAnalyticsAdminV1betaListDataStreamsResponseSchema = Schema.Struct({
  dataStreams: Schema.optionalKey(
    Schema.Array(GoogleAnalyticsAdminV1betaDataStreamSchema).annotate({
      description: 'List of DataStreams.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    }),
  ),
}).annotate({ description: 'Response message for ListDataStreams RPC.' })

export type GoogleAnalyticsAdminV1betaListDataStreamsResponse = Schema.Schema.Type<
  typeof GoogleAnalyticsAdminV1betaListDataStreamsResponseSchema
>

export const GoogleAnalyticsAdminV1betaListFirebaseLinksResponseSchema = Schema.Struct({
  firebaseLinks: Schema.optionalKey(
    Schema.Array(GoogleAnalyticsAdminV1betaFirebaseLinkSchema).annotate({
      description: 'List of FirebaseLinks. This will have at most one value.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages. Currently, Google Analytics supports only one FirebaseLink per property, so this will never be populated.',
    }),
  ),
}).annotate({ description: 'Response message for ListFirebaseLinks RPC' })

export type GoogleAnalyticsAdminV1betaListFirebaseLinksResponse = Schema.Schema.Type<
  typeof GoogleAnalyticsAdminV1betaListFirebaseLinksResponseSchema
>

export const GoogleAnalyticsAdminV1betaListGoogleAdsLinksResponseSchema = Schema.Struct({
  googleAdsLinks: Schema.optionalKey(
    Schema.Array(GoogleAnalyticsAdminV1betaGoogleAdsLinkSchema).annotate({
      description: 'List of GoogleAdsLinks.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    }),
  ),
}).annotate({ description: 'Response message for ListGoogleAdsLinks RPC.' })

export type GoogleAnalyticsAdminV1betaListGoogleAdsLinksResponse = Schema.Schema.Type<
  typeof GoogleAnalyticsAdminV1betaListGoogleAdsLinksResponseSchema
>

export const GoogleAnalyticsAdminV1betaListMeasurementProtocolSecretsResponseSchema = Schema.Struct(
  {
    measurementProtocolSecrets: Schema.optionalKey(
      Schema.Array(GoogleAnalyticsAdminV1betaMeasurementProtocolSecretSchema).annotate({
        description: 'A list of secrets for the parent stream specified in the request.',
      }),
    ),
    nextPageToken: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
  },
).annotate({ description: 'Response message for ListMeasurementProtocolSecret RPC' })

export type GoogleAnalyticsAdminV1betaListMeasurementProtocolSecretsResponse = Schema.Schema.Type<
  typeof GoogleAnalyticsAdminV1betaListMeasurementProtocolSecretsResponseSchema
>

export const GoogleAnalyticsAdminV1betaListPropertiesResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    }),
  ),
  properties: Schema.optionalKey(
    Schema.Array(GoogleAnalyticsAdminV1betaPropertySchema).annotate({
      description: 'Results that matched the filter criteria and were accessible to the caller.',
    }),
  ),
}).annotate({ description: 'Response message for ListProperties RPC.' })

export type GoogleAnalyticsAdminV1betaListPropertiesResponse = Schema.Schema.Type<
  typeof GoogleAnalyticsAdminV1betaListPropertiesResponseSchema
>

export const GoogleAnalyticsAdminV1betaProvisionAccountTicketRequestSchema = Schema.Struct({
  account: Schema.optionalKey(
    GoogleAnalyticsAdminV1betaAccountSchema.annotate({ description: 'The account to create.' }),
  ),
  redirectUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Redirect URI where the user will be sent after accepting Terms of Service. Must be configured in Cloud Console as a Redirect URI.',
    }),
  ),
}).annotate({ description: 'Request message for ProvisionAccountTicket RPC.' })

export type GoogleAnalyticsAdminV1betaProvisionAccountTicketRequest = Schema.Schema.Type<
  typeof GoogleAnalyticsAdminV1betaProvisionAccountTicketRequestSchema
>

export const GoogleAnalyticsAdminV1betaProvisionAccountTicketResponseSchema = Schema.Struct({
  accountTicketId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The param to be passed in the ToS link.' }),
  ),
}).annotate({ description: 'Response message for ProvisionAccountTicket RPC.' })

export type GoogleAnalyticsAdminV1betaProvisionAccountTicketResponse = Schema.Schema.Type<
  typeof GoogleAnalyticsAdminV1betaProvisionAccountTicketResponseSchema
>

export const GoogleAnalyticsAdminV1betaRunAccessReportRequestSchema = Schema.Struct({
  dateRanges: Schema.optionalKey(
    Schema.Array(GoogleAnalyticsAdminV1betaAccessDateRangeSchema).annotate({
      description:
        'Date ranges of access records to read. If multiple date ranges are requested, each response row will contain a zero based date range index. If two date ranges overlap, the access records for the overlapping days is included in the response rows for both date ranges. Requests are allowed up to 2 date ranges.',
    }),
  ),
  dimensionFilter: Schema.optionalKey(
    GoogleAnalyticsAdminV1betaAccessFilterExpressionSchema.annotate({
      description:
        'Dimension filters let you restrict report response to specific dimension values which match the filter. For example, filtering on access records of a single user. To learn more, see [Fundamentals of Dimension Filters](https://developers.google.com/analytics/devguides/reporting/data/v1/basics#dimension_filters) for examples. Metrics cannot be used in this filter.',
    }),
  ),
  dimensions: Schema.optionalKey(
    Schema.Array(GoogleAnalyticsAdminV1betaAccessDimensionSchema).annotate({
      description:
        'The dimensions requested and displayed in the response. Requests are allowed up to 9 dimensions.',
    }),
  ),
  limit: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The number of rows to return. If unspecified, 10,000 rows are returned. The API returns a maximum of 100,000 rows per request, no matter how many you ask for. `limit` must be positive. The API may return fewer rows than the requested `limit`, if there aren't as many remaining rows as the `limit`. For instance, there are fewer than 300 possible values for the dimension `country`, so when reporting on only `country`, you can't get more than 300 rows, even if you set `limit` to a higher value. To learn more about this pagination parameter, see [Pagination](https://developers.google.com/analytics/devguides/reporting/data/v1/basics#pagination).",
    }),
  ),
  metricFilter: Schema.optionalKey(
    GoogleAnalyticsAdminV1betaAccessFilterExpressionSchema.annotate({
      description:
        "Metric filters allow you to restrict report response to specific metric values which match the filter. Metric filters are applied after aggregating the report's rows, similar to SQL having-clause. Dimensions cannot be used in this filter.",
    }),
  ),
  metrics: Schema.optionalKey(
    Schema.Array(GoogleAnalyticsAdminV1betaAccessMetricSchema).annotate({
      description:
        'The metrics requested and displayed in the response. Requests are allowed up to 10 metrics.',
    }),
  ),
  offset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The row count of the start row. The first row is counted as row 0. If offset is unspecified, it is treated as 0. If offset is zero, then this method will return the first page of results with `limit` entries. To learn more about this pagination parameter, see [Pagination](https://developers.google.com/analytics/devguides/reporting/data/v1/basics#pagination).',
    }),
  ),
  orderBys: Schema.optionalKey(
    Schema.Array(GoogleAnalyticsAdminV1betaAccessOrderBySchema).annotate({
      description: 'Specifies how rows are ordered in the response.',
    }),
  ),
  returnEntityQuota: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Toggles whether to return the current state of this Analytics Property's quota. Quota is returned in [AccessQuota](#AccessQuota). For account-level requests, this field must be false.",
    }),
  ),
  timeZone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This request\'s time zone if specified. If unspecified, the property\'s time zone is used. The request\'s time zone is used to interpret the start & end dates of the report. Formatted as strings from the IANA Time Zone database (https://www.iana.org/time-zones); for example "America/New_York" or "Asia/Tokyo".',
    }),
  ),
}).annotate({ description: 'The request for a Data Access Record Report.' })

export type GoogleAnalyticsAdminV1betaRunAccessReportRequest = Schema.Schema.Type<
  typeof GoogleAnalyticsAdminV1betaRunAccessReportRequestSchema
>

export const GoogleAnalyticsAdminV1betaRunAccessReportResponseSchema = Schema.Struct({
  dimensionHeaders: Schema.optionalKey(
    Schema.Array(GoogleAnalyticsAdminV1betaAccessDimensionHeaderSchema).annotate({
      description:
        'The header for a column in the report that corresponds to a specific dimension. The number of DimensionHeaders and ordering of DimensionHeaders matches the dimensions present in rows.',
    }),
  ),
  metricHeaders: Schema.optionalKey(
    Schema.Array(GoogleAnalyticsAdminV1betaAccessMetricHeaderSchema).annotate({
      description:
        'The header for a column in the report that corresponds to a specific metric. The number of MetricHeaders and ordering of MetricHeaders matches the metrics present in rows.',
    }),
  ),
  quota: Schema.optionalKey(
    GoogleAnalyticsAdminV1betaAccessQuotaSchema.annotate({
      description:
        "The quota state for this Analytics property including this request. This field doesn't work with account-level requests.",
    }),
  ),
  rowCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The total number of rows in the query result. `rowCount` is independent of the number of rows returned in the response, the `limit` request parameter, and the `offset` request parameter. For example if a query returns 175 rows and includes `limit` of 50 in the API request, the response will contain `rowCount` of 175 but only 50 rows. To learn more about this pagination parameter, see [Pagination](https://developers.google.com/analytics/devguides/reporting/data/v1/basics#pagination).',
    }),
  ),
  rows: Schema.optionalKey(
    Schema.Array(GoogleAnalyticsAdminV1betaAccessRowSchema).annotate({
      description: 'Rows of dimension value combinations and metric values in the report.',
    }),
  ),
}).annotate({ description: 'The customized Data Access Record Report response.' })

export type GoogleAnalyticsAdminV1betaRunAccessReportResponse = Schema.Schema.Type<
  typeof GoogleAnalyticsAdminV1betaRunAccessReportResponseSchema
>

export const GoogleAnalyticsAdminV1betaSearchChangeHistoryEventsRequestSchema = Schema.Struct({
  action: Schema.optionalKey(
    Schema.Array(
      Schema.Literals(['ACTION_TYPE_UNSPECIFIED', 'CREATED', 'UPDATED', 'DELETED']),
    ).annotate({
      description:
        'Optional. If set, only return changes that match one or more of these types of actions.',
    }),
  ),
  actorEmail: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Optional. If set, only return changes if they are made by a user in this list.',
    }),
  ),
  earliestChangeTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. If set, only return changes made after this time (inclusive).',
    }),
  ),
  latestChangeTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. If set, only return changes made before this time (inclusive).',
    }),
  ),
  pageSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optional. The maximum number of ChangeHistoryEvent items to return. The service may return fewer than this value, even if there are additional pages. If unspecified, at most 50 items will be returned. The maximum value is 200 (higher values will be coerced to the maximum).',
    }),
  ),
  pageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. A page token, received from a previous `SearchChangeHistoryEvents` call. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to `SearchChangeHistoryEvents` must match the call that provided the page token.',
    }),
  ),
  property: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Resource name for a child property. If set, only return changes made to this property or its child resources.',
    }),
  ),
  resourceType: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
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
      ]),
    ).annotate({
      description:
        'Optional. If set, only return changes if they are for a resource that matches at least one of these types.',
    }),
  ),
}).annotate({ description: 'Request message for SearchChangeHistoryEvents RPC.' })

export type GoogleAnalyticsAdminV1betaSearchChangeHistoryEventsRequest = Schema.Schema.Type<
  typeof GoogleAnalyticsAdminV1betaSearchChangeHistoryEventsRequestSchema
>

export const GoogleAnalyticsAdminV1betaSearchChangeHistoryEventsResponseSchema = Schema.Struct({
  changeHistoryEvents: Schema.optionalKey(
    Schema.Array(GoogleAnalyticsAdminV1betaChangeHistoryEventSchema).annotate({
      description: 'Results that were accessible to the caller.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    }),
  ),
}).annotate({ description: 'Response message for SearchAccounts RPC.' })

export type GoogleAnalyticsAdminV1betaSearchChangeHistoryEventsResponse = Schema.Schema.Type<
  typeof GoogleAnalyticsAdminV1betaSearchChangeHistoryEventsResponseSchema
>

export const GoogleProtobufEmptySchema = Schema.Struct({}).annotate({
  description:
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
})

export type GoogleProtobufEmpty = Schema.Schema.Type<typeof GoogleProtobufEmptySchema>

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
  response: Schema.toStandardSchemaV1(GoogleAnalyticsAdminV1betaListAccountSummariesResponseSchema),
})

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
      showDeleted: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleAnalyticsAdminV1betaListAccountsResponseSchema),
})

export const postV1betaAccountsProvisionAccountTicketHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(GoogleAnalyticsAdminV1betaProvisionAccountTicketRequestSchema),
  response: Schema.toStandardSchemaV1(
    GoogleAnalyticsAdminV1betaProvisionAccountTicketResponseSchema,
  ),
})

export const getV1betaPropertiesHandler = defineHandler({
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
      filter: Schema.optionalKey(Schema.String),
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
      showDeleted: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleAnalyticsAdminV1betaListPropertiesResponseSchema),
})

export const postV1betaPropertiesHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(GoogleAnalyticsAdminV1betaPropertySchema),
  response: Schema.toStandardSchemaV1(GoogleAnalyticsAdminV1betaPropertySchema),
})

export const postV1betaAccountSearchChangeHistoryEventsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ account: Schema.String })),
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
  json: Schema.toStandardSchemaV1(GoogleAnalyticsAdminV1betaSearchChangeHistoryEventsRequestSchema),
  response: Schema.toStandardSchemaV1(
    GoogleAnalyticsAdminV1betaSearchChangeHistoryEventsResponseSchema,
  ),
})

export const postV1betaEntityRunAccessReportHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ entity: Schema.String })),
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
  json: Schema.toStandardSchemaV1(GoogleAnalyticsAdminV1betaRunAccessReportRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleAnalyticsAdminV1betaRunAccessReportResponseSchema),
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
  response: Schema.toStandardSchemaV1(GoogleAnalyticsAdminV1betaMeasurementProtocolSecretSchema),
})

export const deleteV1betaNameHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(GoogleProtobufEmptySchema),
})

export const patchV1betaNameHandler = defineHandler({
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
      updateMask: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleAnalyticsAdminV1betaGoogleAdsLinkSchema),
  response: Schema.toStandardSchemaV1(GoogleAnalyticsAdminV1betaGoogleAdsLinkSchema),
})

export const postV1betaNameArchiveHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(GoogleAnalyticsAdminV1betaArchiveCustomMetricRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleProtobufEmptySchema),
})

export const getV1betaParentConversionEventsHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(GoogleAnalyticsAdminV1betaListConversionEventsResponseSchema),
})

export const postV1betaParentConversionEventsHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(GoogleAnalyticsAdminV1betaConversionEventSchema),
  response: Schema.toStandardSchemaV1(GoogleAnalyticsAdminV1betaConversionEventSchema),
})

export const getV1betaParentCustomDimensionsHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(GoogleAnalyticsAdminV1betaListCustomDimensionsResponseSchema),
})

export const postV1betaParentCustomDimensionsHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(GoogleAnalyticsAdminV1betaCustomDimensionSchema),
  response: Schema.toStandardSchemaV1(GoogleAnalyticsAdminV1betaCustomDimensionSchema),
})

export const getV1betaParentCustomMetricsHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(GoogleAnalyticsAdminV1betaListCustomMetricsResponseSchema),
})

export const postV1betaParentCustomMetricsHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(GoogleAnalyticsAdminV1betaCustomMetricSchema),
  response: Schema.toStandardSchemaV1(GoogleAnalyticsAdminV1betaCustomMetricSchema),
})

export const getV1betaParentDataStreamsHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(GoogleAnalyticsAdminV1betaListDataStreamsResponseSchema),
})

export const postV1betaParentDataStreamsHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(GoogleAnalyticsAdminV1betaDataStreamSchema),
  response: Schema.toStandardSchemaV1(GoogleAnalyticsAdminV1betaDataStreamSchema),
})

export const getV1betaParentFirebaseLinksHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(GoogleAnalyticsAdminV1betaListFirebaseLinksResponseSchema),
})

export const postV1betaParentFirebaseLinksHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(GoogleAnalyticsAdminV1betaFirebaseLinkSchema),
  response: Schema.toStandardSchemaV1(GoogleAnalyticsAdminV1betaFirebaseLinkSchema),
})

export const getV1betaParentGoogleAdsLinksHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(GoogleAnalyticsAdminV1betaListGoogleAdsLinksResponseSchema),
})

export const postV1betaParentGoogleAdsLinksHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(GoogleAnalyticsAdminV1betaGoogleAdsLinkSchema),
  response: Schema.toStandardSchemaV1(GoogleAnalyticsAdminV1betaGoogleAdsLinkSchema),
})

export const getV1betaParentMeasurementProtocolSecretsHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(
    GoogleAnalyticsAdminV1betaListMeasurementProtocolSecretsResponseSchema,
  ),
})

export const postV1betaParentMeasurementProtocolSecretsHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(GoogleAnalyticsAdminV1betaMeasurementProtocolSecretSchema),
  response: Schema.toStandardSchemaV1(GoogleAnalyticsAdminV1betaMeasurementProtocolSecretSchema),
})

export const postV1betaPropertyAcknowledgeUserDataCollectionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ property: Schema.String })),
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
  json: Schema.toStandardSchemaV1(
    GoogleAnalyticsAdminV1betaAcknowledgeUserDataCollectionRequestSchema,
  ),
  response: Schema.toStandardSchemaV1(
    GoogleAnalyticsAdminV1betaAcknowledgeUserDataCollectionResponseSchema,
  ),
})
