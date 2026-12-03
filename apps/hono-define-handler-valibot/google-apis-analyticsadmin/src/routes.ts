import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const GoogleAnalyticsAdminV1betaNumericValueSchema = v.pipe(
  v.partial(
    v.object({
      doubleValue: v.pipe(v.number(), v.description('Double value')),
      int64Value: v.pipe(v.string(), v.description('Integer value')),
    }),
  ),
  v.description('To represent a number.'),
)

export type GoogleAnalyticsAdminV1betaNumericValue = v.InferOutput<
  typeof GoogleAnalyticsAdminV1betaNumericValueSchema
>

export const GoogleAnalyticsAdminV1betaAccessBetweenFilterSchema = v.pipe(
  v.partial(
    v.object({
      fromValue: v.pipe(
        GoogleAnalyticsAdminV1betaNumericValueSchema,
        v.description('Begins with this number.'),
      ),
      toValue: v.pipe(
        GoogleAnalyticsAdminV1betaNumericValueSchema,
        v.description('Ends with this number.'),
      ),
    }),
  ),
  v.description('To express that the result needs to be between two numbers (inclusive).'),
)

export type GoogleAnalyticsAdminV1betaAccessBetweenFilter = v.InferOutput<
  typeof GoogleAnalyticsAdminV1betaAccessBetweenFilterSchema
>

export const GoogleAnalyticsAdminV1betaAccessDateRangeSchema = v.pipe(
  v.partial(
    v.object({
      endDate: v.pipe(
        v.string(),
        v.description(
          "The inclusive end date for the query in the format `YYYY-MM-DD`. Cannot be before `startDate`. The format `NdaysAgo`, `yesterday`, or `today` is also accepted, and in that case, the date is inferred based on the current time in the request's time zone.",
        ),
      ),
      startDate: v.pipe(
        v.string(),
        v.description(
          "The inclusive start date for the query in the format `YYYY-MM-DD`. Cannot be after `endDate`. The format `NdaysAgo`, `yesterday`, or `today` is also accepted, and in that case, the date is inferred based on the current time in the request's time zone.",
        ),
      ),
    }),
  ),
  v.description('A contiguous range of days: startDate, startDate + 1, ..., endDate.'),
)

export type GoogleAnalyticsAdminV1betaAccessDateRange = v.InferOutput<
  typeof GoogleAnalyticsAdminV1betaAccessDateRangeSchema
>

export const GoogleAnalyticsAdminV1betaAccessDimensionSchema = v.pipe(
  v.partial(
    v.object({
      dimensionName: v.pipe(
        v.string(),
        v.description(
          'The API name of the dimension. See [Data Access Schema](https://developers.google.com/analytics/devguides/config/admin/v1/access-api-schema) for the list of dimensions supported in this API. Dimensions are referenced by name in `dimensionFilter` and `orderBys`.',
        ),
      ),
    }),
  ),
  v.description(
    'Dimensions are attributes of your data. For example, the dimension `userEmail` indicates the email of the user that accessed reporting data. Dimension values in report responses are strings.',
  ),
)

export type GoogleAnalyticsAdminV1betaAccessDimension = v.InferOutput<
  typeof GoogleAnalyticsAdminV1betaAccessDimensionSchema
>

export const GoogleAnalyticsAdminV1betaAccessDimensionHeaderSchema = v.pipe(
  v.partial(
    v.object({
      dimensionName: v.pipe(
        v.string(),
        v.description("The dimension's name; for example 'userEmail'."),
      ),
    }),
  ),
  v.description(
    'Describes a dimension column in the report. Dimensions requested in a report produce column entries within rows and DimensionHeaders. However, dimensions used exclusively within filters or expressions do not produce columns in a report; correspondingly, those dimensions do not produce headers.',
  ),
)

export type GoogleAnalyticsAdminV1betaAccessDimensionHeader = v.InferOutput<
  typeof GoogleAnalyticsAdminV1betaAccessDimensionHeaderSchema
>

export const GoogleAnalyticsAdminV1betaAccessDimensionValueSchema = v.pipe(
  v.partial(
    v.object({
      value: v.pipe(
        v.string(),
        v.description(
          "The dimension value. For example, this value may be 'France' for the 'country' dimension.",
        ),
      ),
    }),
  ),
  v.description('The value of a dimension.'),
)

export type GoogleAnalyticsAdminV1betaAccessDimensionValue = v.InferOutput<
  typeof GoogleAnalyticsAdminV1betaAccessDimensionValueSchema
>

export const GoogleAnalyticsAdminV1betaAccessInListFilterSchema = v.pipe(
  v.partial(
    v.object({
      caseSensitive: v.pipe(
        v.boolean(),
        v.description('If true, the string value is case sensitive.'),
      ),
      values: v.pipe(
        v.array(v.string()),
        v.description('The list of string values. Must be non-empty.'),
      ),
    }),
  ),
  v.description('The result needs to be in a list of string values.'),
)

export type GoogleAnalyticsAdminV1betaAccessInListFilter = v.InferOutput<
  typeof GoogleAnalyticsAdminV1betaAccessInListFilterSchema
>

export const GoogleAnalyticsAdminV1betaAccessNumericFilterSchema = v.pipe(
  v.partial(
    v.object({
      operation: v.pipe(
        v.picklist([
          'OPERATION_UNSPECIFIED',
          'EQUAL',
          'LESS_THAN',
          'LESS_THAN_OR_EQUAL',
          'GREATER_THAN',
          'GREATER_THAN_OR_EQUAL',
        ]),
        v.description('The operation type for this filter.'),
      ),
      value: v.pipe(
        GoogleAnalyticsAdminV1betaNumericValueSchema,
        v.description('A numeric value or a date value.'),
      ),
    }),
  ),
  v.description('Filters for numeric or date values.'),
)

export type GoogleAnalyticsAdminV1betaAccessNumericFilter = v.InferOutput<
  typeof GoogleAnalyticsAdminV1betaAccessNumericFilterSchema
>

export const GoogleAnalyticsAdminV1betaAccessStringFilterSchema = v.pipe(
  v.partial(
    v.object({
      caseSensitive: v.pipe(
        v.boolean(),
        v.description('If true, the string value is case sensitive.'),
      ),
      matchType: v.pipe(
        v.picklist([
          'MATCH_TYPE_UNSPECIFIED',
          'EXACT',
          'BEGINS_WITH',
          'ENDS_WITH',
          'CONTAINS',
          'FULL_REGEXP',
          'PARTIAL_REGEXP',
        ]),
        v.description('The match type for this filter.'),
      ),
      value: v.pipe(v.string(), v.description('The string value used for the matching.')),
    }),
  ),
  v.description('The filter for strings.'),
)

export type GoogleAnalyticsAdminV1betaAccessStringFilter = v.InferOutput<
  typeof GoogleAnalyticsAdminV1betaAccessStringFilterSchema
>

export const GoogleAnalyticsAdminV1betaAccessFilterSchema = v.pipe(
  v.partial(
    v.object({
      betweenFilter: v.pipe(
        GoogleAnalyticsAdminV1betaAccessBetweenFilterSchema,
        v.description('A filter for two values.'),
      ),
      fieldName: v.pipe(v.string(), v.description('The dimension name or metric name.')),
      inListFilter: v.pipe(
        GoogleAnalyticsAdminV1betaAccessInListFilterSchema,
        v.description('A filter for in list values.'),
      ),
      numericFilter: v.pipe(
        GoogleAnalyticsAdminV1betaAccessNumericFilterSchema,
        v.description('A filter for numeric or date values.'),
      ),
      stringFilter: v.pipe(
        GoogleAnalyticsAdminV1betaAccessStringFilterSchema,
        v.description('Strings related filter.'),
      ),
    }),
  ),
  v.description('An expression to filter dimension or metric values.'),
)

export type GoogleAnalyticsAdminV1betaAccessFilter = v.InferOutput<
  typeof GoogleAnalyticsAdminV1betaAccessFilterSchema
>

type GoogleAnalyticsAdminV1betaAccessFilterExpressionType = {
  accessFilter?: v.InferOutput<typeof GoogleAnalyticsAdminV1betaAccessFilterSchema> | undefined
  andGroup?:
    | v.InferOutput<typeof GoogleAnalyticsAdminV1betaAccessFilterExpressionListSchema>
    | undefined
  notExpression?: GoogleAnalyticsAdminV1betaAccessFilterExpressionType | undefined
  orGroup?:
    | v.InferOutput<typeof GoogleAnalyticsAdminV1betaAccessFilterExpressionListSchema>
    | undefined
}

export const GoogleAnalyticsAdminV1betaAccessFilterExpressionSchema: v.GenericSchema<GoogleAnalyticsAdminV1betaAccessFilterExpressionType> =
  v.pipe(
    v.partial(
      v.object({
        accessFilter: v.pipe(
          GoogleAnalyticsAdminV1betaAccessFilterSchema,
          v.description(
            "A primitive filter. In the same FilterExpression, all of the filter's field names need to be either all dimensions or all metrics.",
          ),
        ),
        andGroup: v.pipe(
          v.lazy(() => GoogleAnalyticsAdminV1betaAccessFilterExpressionListSchema),
          v.description('Each of the FilterExpressions in the and_group has an AND relationship.'),
        ),
        notExpression: v.pipe(
          v.lazy(() => GoogleAnalyticsAdminV1betaAccessFilterExpressionSchema),
          v.description('The FilterExpression is NOT of not_expression.'),
        ),
        orGroup: v.pipe(
          v.lazy(() => GoogleAnalyticsAdminV1betaAccessFilterExpressionListSchema),
          v.description('Each of the FilterExpressions in the or_group has an OR relationship.'),
        ),
      }),
    ),
    v.description(
      'Expresses dimension or metric filters. The fields in the same expression need to be either all dimensions or all metrics.',
    ),
  )

export type GoogleAnalyticsAdminV1betaAccessFilterExpression = v.InferOutput<
  typeof GoogleAnalyticsAdminV1betaAccessFilterExpressionSchema
>

type GoogleAnalyticsAdminV1betaAccessFilterExpressionListType = {
  expressions?:
    | v.InferOutput<typeof GoogleAnalyticsAdminV1betaAccessFilterExpressionSchema>[]
    | undefined
}

export const GoogleAnalyticsAdminV1betaAccessFilterExpressionListSchema: v.GenericSchema<GoogleAnalyticsAdminV1betaAccessFilterExpressionListType> =
  v.pipe(
    v.partial(
      v.object({
        expressions: v.pipe(
          v.array(v.lazy(() => GoogleAnalyticsAdminV1betaAccessFilterExpressionSchema)),
          v.description('A list of filter expressions.'),
        ),
      }),
    ),
    v.description('A list of filter expressions.'),
  )

export type GoogleAnalyticsAdminV1betaAccessFilterExpressionList = v.InferOutput<
  typeof GoogleAnalyticsAdminV1betaAccessFilterExpressionListSchema
>

export const GoogleAnalyticsAdminV1betaAccessMetricSchema = v.pipe(
  v.partial(
    v.object({
      metricName: v.pipe(
        v.string(),
        v.description(
          'The API name of the metric. See [Data Access Schema](https://developers.google.com/analytics/devguides/config/admin/v1/access-api-schema) for the list of metrics supported in this API. Metrics are referenced by name in `metricFilter` & `orderBys`.',
        ),
      ),
    }),
  ),
  v.description(
    'The quantitative measurements of a report. For example, the metric `accessCount` is the total number of data access records.',
  ),
)

export type GoogleAnalyticsAdminV1betaAccessMetric = v.InferOutput<
  typeof GoogleAnalyticsAdminV1betaAccessMetricSchema
>

export const GoogleAnalyticsAdminV1betaAccessMetricHeaderSchema = v.pipe(
  v.partial(
    v.object({
      metricName: v.pipe(
        v.string(),
        v.description("The metric's name; for example 'accessCount'."),
      ),
    }),
  ),
  v.description(
    'Describes a metric column in the report. Visible metrics requested in a report produce column entries within rows and MetricHeaders. However, metrics used exclusively within filters or expressions do not produce columns in a report; correspondingly, those metrics do not produce headers.',
  ),
)

export type GoogleAnalyticsAdminV1betaAccessMetricHeader = v.InferOutput<
  typeof GoogleAnalyticsAdminV1betaAccessMetricHeaderSchema
>

export const GoogleAnalyticsAdminV1betaAccessMetricValueSchema = v.pipe(
  v.partial(
    v.object({
      value: v.pipe(
        v.string(),
        v.description("The measurement value. For example, this value may be '13'."),
      ),
    }),
  ),
  v.description('The value of a metric.'),
)

export type GoogleAnalyticsAdminV1betaAccessMetricValue = v.InferOutput<
  typeof GoogleAnalyticsAdminV1betaAccessMetricValueSchema
>

export const GoogleAnalyticsAdminV1betaAccessOrderByDimensionOrderBySchema = v.pipe(
  v.partial(
    v.object({
      dimensionName: v.pipe(
        v.string(),
        v.description('A dimension name in the request to order by.'),
      ),
      orderType: v.pipe(
        v.picklist([
          'ORDER_TYPE_UNSPECIFIED',
          'ALPHANUMERIC',
          'CASE_INSENSITIVE_ALPHANUMERIC',
          'NUMERIC',
        ]),
        v.description('Controls the rule for dimension value ordering.'),
      ),
    }),
  ),
  v.description('Sorts by dimension values.'),
)

export type GoogleAnalyticsAdminV1betaAccessOrderByDimensionOrderBy = v.InferOutput<
  typeof GoogleAnalyticsAdminV1betaAccessOrderByDimensionOrderBySchema
>

export const GoogleAnalyticsAdminV1betaAccessOrderByMetricOrderBySchema = v.pipe(
  v.partial(
    v.object({
      metricName: v.pipe(v.string(), v.description('A metric name in the request to order by.')),
    }),
  ),
  v.description('Sorts by metric values.'),
)

export type GoogleAnalyticsAdminV1betaAccessOrderByMetricOrderBy = v.InferOutput<
  typeof GoogleAnalyticsAdminV1betaAccessOrderByMetricOrderBySchema
>

export const GoogleAnalyticsAdminV1betaAccessOrderBySchema = v.pipe(
  v.partial(
    v.object({
      desc: v.pipe(
        v.boolean(),
        v.description(
          'If true, sorts by descending order. If false or unspecified, sorts in ascending order.',
        ),
      ),
      dimension: v.pipe(
        GoogleAnalyticsAdminV1betaAccessOrderByDimensionOrderBySchema,
        v.description("Sorts results by a dimension's values."),
      ),
      metric: v.pipe(
        GoogleAnalyticsAdminV1betaAccessOrderByMetricOrderBySchema,
        v.description("Sorts results by a metric's values."),
      ),
    }),
  ),
  v.description(
    'Order bys define how rows will be sorted in the response. For example, ordering rows by descending access count is one ordering, and ordering rows by the country string is a different ordering.',
  ),
)

export type GoogleAnalyticsAdminV1betaAccessOrderBy = v.InferOutput<
  typeof GoogleAnalyticsAdminV1betaAccessOrderBySchema
>

export const GoogleAnalyticsAdminV1betaAccessQuotaStatusSchema = v.pipe(
  v.partial(
    v.object({
      consumed: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Quota consumed by this request.'),
      ),
      remaining: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Quota remaining after this request.'),
      ),
    }),
  ),
  v.description('Current state for a particular quota group.'),
)

export type GoogleAnalyticsAdminV1betaAccessQuotaStatus = v.InferOutput<
  typeof GoogleAnalyticsAdminV1betaAccessQuotaStatusSchema
>

export const GoogleAnalyticsAdminV1betaAccessQuotaSchema = v.pipe(
  v.partial(
    v.object({
      concurrentRequests: v.pipe(
        GoogleAnalyticsAdminV1betaAccessQuotaStatusSchema,
        v.description('Properties can use up to 50 concurrent requests.'),
      ),
      serverErrorsPerProjectPerHour: v.pipe(
        GoogleAnalyticsAdminV1betaAccessQuotaStatusSchema,
        v.description(
          'Properties and cloud project pairs can have up to 50 server errors per hour.',
        ),
      ),
      tokensPerDay: v.pipe(
        GoogleAnalyticsAdminV1betaAccessQuotaStatusSchema,
        v.description(
          'Properties can use 250,000 tokens per day. Most requests consume fewer than 10 tokens.',
        ),
      ),
      tokensPerHour: v.pipe(
        GoogleAnalyticsAdminV1betaAccessQuotaStatusSchema,
        v.description(
          'Properties can use 50,000 tokens per hour. An API request consumes a single number of tokens, and that number is deducted from all of the hourly, daily, and per project hourly quotas.',
        ),
      ),
      tokensPerProjectPerHour: v.pipe(
        GoogleAnalyticsAdminV1betaAccessQuotaStatusSchema,
        v.description(
          'Properties can use up to 25% of their tokens per project per hour. This amounts to Analytics 360 Properties can use 12,500 tokens per project per hour. An API request consumes a single number of tokens, and that number is deducted from all of the hourly, daily, and per project hourly quotas.',
        ),
      ),
    }),
  ),
  v.description(
    'Current state of all quotas for this Analytics property. If any quota for a property is exhausted, all requests to that property will return Resource Exhausted errors.',
  ),
)

export type GoogleAnalyticsAdminV1betaAccessQuota = v.InferOutput<
  typeof GoogleAnalyticsAdminV1betaAccessQuotaSchema
>

export const GoogleAnalyticsAdminV1betaAccessRowSchema = v.pipe(
  v.partial(
    v.object({
      dimensionValues: v.pipe(
        v.array(GoogleAnalyticsAdminV1betaAccessDimensionValueSchema),
        v.description(
          'List of dimension values. These values are in the same order as specified in the request.',
        ),
      ),
      metricValues: v.pipe(
        v.array(GoogleAnalyticsAdminV1betaAccessMetricValueSchema),
        v.description(
          'List of metric values. These values are in the same order as specified in the request.',
        ),
      ),
    }),
  ),
  v.description('Access report data for each row.'),
)

export type GoogleAnalyticsAdminV1betaAccessRow = v.InferOutput<
  typeof GoogleAnalyticsAdminV1betaAccessRowSchema
>

export const GoogleAnalyticsAdminV1betaAccountSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description('Output only. Time when this account was originally created.'),
        v.metadata({ readOnly: true }),
      ),
      deleted: v.pipe(
        v.boolean(),
        v.description(
          'Output only. Indicates whether this Account is soft-deleted or not. Deleted accounts are excluded from List results unless specifically requested.',
        ),
        v.metadata({ readOnly: true }),
      ),
      displayName: v.pipe(
        v.string(),
        v.description('Required. Human-readable display name for this account.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. Resource name of this account. Format: accounts/{account} Example: "accounts/100"',
        ),
        v.metadata({ readOnly: true }),
      ),
      regionCode: v.pipe(
        v.string(),
        v.description('Country of business. Must be a Unicode CLDR region code.'),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. Time when account payload fields were last updated.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A resource message representing a Google Analytics account.'),
)

export type GoogleAnalyticsAdminV1betaAccount = v.InferOutput<
  typeof GoogleAnalyticsAdminV1betaAccountSchema
>

export const GoogleAnalyticsAdminV1betaPropertySummarySchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(
        v.string(),
        v.description('Display name for the property referred to in this property summary.'),
      ),
      parent: v.pipe(
        v.string(),
        v.description(
          'Resource name of this property\'s logical parent. Note: The Property-Moving UI can be used to change the parent. Format: accounts/{account}, properties/{property} Example: "accounts/100", "properties/200"',
        ),
      ),
      property: v.pipe(
        v.string(),
        v.description(
          'Resource name of property referred to by this property summary Format: properties/{property_id} Example: "properties/1000"',
        ),
      ),
      propertyType: v.pipe(
        v.picklist([
          'PROPERTY_TYPE_UNSPECIFIED',
          'PROPERTY_TYPE_ORDINARY',
          'PROPERTY_TYPE_SUBPROPERTY',
          'PROPERTY_TYPE_ROLLUP',
        ]),
        v.description("The property's property type."),
      ),
    }),
  ),
  v.description('A virtual resource representing metadata for a GA4 property.'),
)

export type GoogleAnalyticsAdminV1betaPropertySummary = v.InferOutput<
  typeof GoogleAnalyticsAdminV1betaPropertySummarySchema
>

export const GoogleAnalyticsAdminV1betaAccountSummarySchema = v.pipe(
  v.partial(
    v.object({
      account: v.pipe(
        v.string(),
        v.description(
          'Resource name of account referred to by this account summary Format: accounts/{account_id} Example: "accounts/1000"',
        ),
      ),
      displayName: v.pipe(
        v.string(),
        v.description('Display name for the account referred to in this account summary.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Resource name for this account summary. Format: accountSummaries/{account_id} Example: "accountSummaries/1000"',
        ),
      ),
      propertySummaries: v.pipe(
        v.array(GoogleAnalyticsAdminV1betaPropertySummarySchema),
        v.description('List of summaries for child accounts of this account.'),
      ),
    }),
  ),
  v.description(
    'A virtual resource representing an overview of an account and all its child GA4 properties.',
  ),
)

export type GoogleAnalyticsAdminV1betaAccountSummary = v.InferOutput<
  typeof GoogleAnalyticsAdminV1betaAccountSummarySchema
>

export const GoogleAnalyticsAdminV1betaAcknowledgeUserDataCollectionRequestSchema = v.pipe(
  v.partial(
    v.object({
      acknowledgement: v.pipe(
        v.string(),
        v.description(
          'Required. An acknowledgement that the caller of this method understands the terms of user data collection. This field must contain the exact value: "I acknowledge that I have the necessary privacy disclosures and rights from my end users for the collection and processing of their data, including the association of such data with the visitation information Google Analytics collects from my site and/or app property."',
        ),
      ),
    }),
  ),
  v.description('Request message for AcknowledgeUserDataCollection RPC.'),
)

export type GoogleAnalyticsAdminV1betaAcknowledgeUserDataCollectionRequest = v.InferOutput<
  typeof GoogleAnalyticsAdminV1betaAcknowledgeUserDataCollectionRequestSchema
>

export const GoogleAnalyticsAdminV1betaAcknowledgeUserDataCollectionResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Response message for AcknowledgeUserDataCollection RPC.'),
)

export type GoogleAnalyticsAdminV1betaAcknowledgeUserDataCollectionResponse = v.InferOutput<
  typeof GoogleAnalyticsAdminV1betaAcknowledgeUserDataCollectionResponseSchema
>

export const GoogleAnalyticsAdminV1betaArchiveCustomDimensionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request message for ArchiveCustomDimension RPC.'),
)

export type GoogleAnalyticsAdminV1betaArchiveCustomDimensionRequest = v.InferOutput<
  typeof GoogleAnalyticsAdminV1betaArchiveCustomDimensionRequestSchema
>

export const GoogleAnalyticsAdminV1betaArchiveCustomMetricRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request message for ArchiveCustomMetric RPC.'),
)

export type GoogleAnalyticsAdminV1betaArchiveCustomMetricRequest = v.InferOutput<
  typeof GoogleAnalyticsAdminV1betaArchiveCustomMetricRequestSchema
>

export const GoogleAnalyticsAdminV1betaConversionEventSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description('Output only. Time when this conversion event was created in the property.'),
        v.metadata({ readOnly: true }),
      ),
      custom: v.pipe(
        v.boolean(),
        v.description(
          'Output only. If set to true, this conversion event refers to a custom event. If set to false, this conversion event refers to a default event in GA. Default events typically have special meaning in GA. Default events are usually created for you by the GA system, but in some cases can be created by property admins. Custom events count towards the maximum number of custom conversion events that may be created per property.',
        ),
        v.metadata({ readOnly: true }),
      ),
      deletable: v.pipe(
        v.boolean(),
        v.description(
          'Output only. If set, this event can currently be deleted with DeleteConversionEvent.',
        ),
        v.metadata({ readOnly: true }),
      ),
      eventName: v.pipe(
        v.string(),
        v.description(
          "Immutable. The event name for this conversion event. Examples: 'click', 'purchase'",
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. Resource name of this conversion event. Format: properties/{property}/conversionEvents/{conversion_event}',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A conversion event in a Google Analytics property.'),
)

export type GoogleAnalyticsAdminV1betaConversionEvent = v.InferOutput<
  typeof GoogleAnalyticsAdminV1betaConversionEventSchema
>

export const GoogleAnalyticsAdminV1betaDataRetentionSettingsSchema = v.pipe(
  v.partial(
    v.object({
      eventDataRetention: v.pipe(
        v.picklist([
          'RETENTION_DURATION_UNSPECIFIED',
          'TWO_MONTHS',
          'FOURTEEN_MONTHS',
          'TWENTY_SIX_MONTHS',
          'THIRTY_EIGHT_MONTHS',
          'FIFTY_MONTHS',
        ]),
        v.description('The length of time that event-level data is retained.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. Resource name for this DataRetentionSetting resource. Format: properties/{property}/dataRetentionSettings',
        ),
        v.metadata({ readOnly: true }),
      ),
      resetUserDataOnNewActivity: v.pipe(
        v.boolean(),
        v.description(
          'If true, reset the retention period for the user identifier with every event from that user.',
        ),
      ),
    }),
  ),
  v.description('Settings values for data retention. This is a singleton resource.'),
)

export type GoogleAnalyticsAdminV1betaDataRetentionSettings = v.InferOutput<
  typeof GoogleAnalyticsAdminV1betaDataRetentionSettingsSchema
>

export const GoogleAnalyticsAdminV1betaDataStreamAndroidAppStreamDataSchema = v.pipe(
  v.partial(
    v.object({
      firebaseAppId: v.pipe(
        v.string(),
        v.description(
          'Output only. ID of the corresponding Android app in Firebase, if any. This ID can change if the Android app is deleted and recreated.',
        ),
        v.metadata({ readOnly: true }),
      ),
      packageName: v.pipe(
        v.string(),
        v.description(
          'Immutable. The package name for the app being measured. Example: "com.example.myandroidapp"',
        ),
      ),
    }),
  ),
  v.description('Data specific to Android app streams.'),
)

export type GoogleAnalyticsAdminV1betaDataStreamAndroidAppStreamData = v.InferOutput<
  typeof GoogleAnalyticsAdminV1betaDataStreamAndroidAppStreamDataSchema
>

export const GoogleAnalyticsAdminV1betaDataStreamIosAppStreamDataSchema = v.pipe(
  v.partial(
    v.object({
      bundleId: v.pipe(
        v.string(),
        v.description(
          'Required. Immutable. The Apple App Store Bundle ID for the app Example: "com.example.myiosapp"',
        ),
      ),
      firebaseAppId: v.pipe(
        v.string(),
        v.description(
          'Output only. ID of the corresponding iOS app in Firebase, if any. This ID can change if the iOS app is deleted and recreated.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Data specific to iOS app streams.'),
)

export type GoogleAnalyticsAdminV1betaDataStreamIosAppStreamData = v.InferOutput<
  typeof GoogleAnalyticsAdminV1betaDataStreamIosAppStreamDataSchema
>

export const GoogleAnalyticsAdminV1betaDataStreamWebStreamDataSchema = v.pipe(
  v.partial(
    v.object({
      defaultUri: v.pipe(
        v.string(),
        v.description(
          'Immutable. Domain name of the web app being measured, or empty. Example: "http://www.google.com", "https://www.google.com"',
        ),
      ),
      firebaseAppId: v.pipe(
        v.string(),
        v.description(
          'Output only. ID of the corresponding web app in Firebase, if any. This ID can change if the web app is deleted and recreated.',
        ),
        v.metadata({ readOnly: true }),
      ),
      measurementId: v.pipe(
        v.string(),
        v.description(
          'Output only. Analytics "Measurement ID", without the "G-" prefix. Example: "G-1A2BCD345E" would just be "1A2BCD345E"',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Data specific to web streams.'),
)

export type GoogleAnalyticsAdminV1betaDataStreamWebStreamData = v.InferOutput<
  typeof GoogleAnalyticsAdminV1betaDataStreamWebStreamDataSchema
>

export const GoogleAnalyticsAdminV1betaDataStreamSchema = v.pipe(
  v.partial(
    v.object({
      androidAppStreamData: v.pipe(
        GoogleAnalyticsAdminV1betaDataStreamAndroidAppStreamDataSchema,
        v.description(
          'Data specific to Android app streams. Must be populated if type is ANDROID_APP_DATA_STREAM.',
        ),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. Time when this stream was originally created.'),
        v.metadata({ readOnly: true }),
      ),
      displayName: v.pipe(
        v.string(),
        v.description(
          'Human-readable display name for the Data Stream. Required for web data streams. The max allowed display name length is 255 UTF-16 code units.',
        ),
      ),
      iosAppStreamData: v.pipe(
        GoogleAnalyticsAdminV1betaDataStreamIosAppStreamDataSchema,
        v.description(
          'Data specific to iOS app streams. Must be populated if type is IOS_APP_DATA_STREAM.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. Resource name of this Data Stream. Format: properties/{property_id}/dataStreams/{stream_id} Example: "properties/1000/dataStreams/2000"',
        ),
        v.metadata({ readOnly: true }),
      ),
      type: v.pipe(
        v.picklist([
          'DATA_STREAM_TYPE_UNSPECIFIED',
          'WEB_DATA_STREAM',
          'ANDROID_APP_DATA_STREAM',
          'IOS_APP_DATA_STREAM',
        ]),
        v.description('Required. Immutable. The type of this DataStream resource.'),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. Time when stream payload fields were last updated.'),
        v.metadata({ readOnly: true }),
      ),
      webStreamData: v.pipe(
        GoogleAnalyticsAdminV1betaDataStreamWebStreamDataSchema,
        v.description(
          'Data specific to web streams. Must be populated if type is WEB_DATA_STREAM.',
        ),
      ),
    }),
  ),
  v.description('A resource message representing a data stream.'),
)

export type GoogleAnalyticsAdminV1betaDataStream = v.InferOutput<
  typeof GoogleAnalyticsAdminV1betaDataStreamSchema
>

export const GoogleAnalyticsAdminV1betaFirebaseLinkSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description('Output only. Time when this FirebaseLink was originally created.'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Output only. Example format: properties/1234/firebaseLinks/5678'),
        v.metadata({ readOnly: true }),
      ),
      project: v.pipe(
        v.string(),
        v.description(
          "Immutable. Firebase project resource name. When creating a FirebaseLink, you may provide this resource name using either a project number or project ID. Once this resource has been created, returned FirebaseLinks will always have a project_name that contains a project number. Format: 'projects/{project number}' Example: 'projects/1234'",
        ),
      ),
    }),
  ),
  v.description('A link between a GA4 property and a Firebase project.'),
)

export type GoogleAnalyticsAdminV1betaFirebaseLink = v.InferOutput<
  typeof GoogleAnalyticsAdminV1betaFirebaseLinkSchema
>

export const GoogleAnalyticsAdminV1betaGoogleAdsLinkSchema = v.pipe(
  v.partial(
    v.object({
      adsPersonalizationEnabled: v.pipe(
        v.boolean(),
        v.description(
          'Enable personalized advertising features with this integration. Automatically publish my Google Analytics audience lists and Google Analytics remarketing events/parameters to the linked Google Ads account. If this field is not set on create/update, it will be defaulted to true.',
        ),
      ),
      canManageClients: v.pipe(
        v.boolean(),
        v.description('Output only. If true, this link is for a Google Ads manager account.'),
        v.metadata({ readOnly: true }),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. Time when this link was originally created.'),
        v.metadata({ readOnly: true }),
      ),
      creatorEmailAddress: v.pipe(
        v.string(),
        v.description(
          "Output only. Email address of the user that created the link. An empty string will be returned if the email address can't be retrieved.",
        ),
        v.metadata({ readOnly: true }),
      ),
      customerId: v.pipe(v.string(), v.description('Immutable. Google Ads customer ID.')),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. Format: properties/{propertyId}/googleAdsLinks/{googleAdsLinkId} Note: googleAdsLinkId is not the Google Ads customer ID.',
        ),
        v.metadata({ readOnly: true }),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. Time when this link was last updated.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A link between a GA4 property and a Google Ads account.'),
)

export type GoogleAnalyticsAdminV1betaGoogleAdsLink = v.InferOutput<
  typeof GoogleAnalyticsAdminV1betaGoogleAdsLinkSchema
>

export const GoogleAnalyticsAdminV1betaMeasurementProtocolSecretSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(
        v.string(),
        v.description('Required. Human-readable display name for this secret.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. Resource name of this secret. This secret may be a child of any type of stream. Format: properties/{property}/dataStreams/{dataStream}/measurementProtocolSecrets/{measurementProtocolSecret}',
        ),
        v.metadata({ readOnly: true }),
      ),
      secretValue: v.pipe(
        v.string(),
        v.description(
          "Output only. The measurement protocol secret value. Pass this value to the api_secret field of the Measurement Protocol API when sending hits to this secret's parent property.",
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A secret value used for sending hits to Measurement Protocol.'),
)

export type GoogleAnalyticsAdminV1betaMeasurementProtocolSecret = v.InferOutput<
  typeof GoogleAnalyticsAdminV1betaMeasurementProtocolSecretSchema
>

export const GoogleAnalyticsAdminV1betaPropertySchema = v.pipe(
  v.partial(
    v.object({
      account: v.pipe(
        v.string(),
        v.description(
          'Immutable. The resource name of the parent account Format: accounts/{account_id} Example: "accounts/123"',
        ),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. Time when the entity was originally created.'),
        v.metadata({ readOnly: true }),
      ),
      currencyCode: v.pipe(
        v.string(),
        v.description(
          'The currency type used in reports involving monetary values. Format: https://en.wikipedia.org/wiki/ISO_4217 Examples: "USD", "EUR", "JPY"',
        ),
      ),
      deleteTime: v.pipe(
        v.string(),
        v.description(
          'Output only. If set, the time at which this property was trashed. If not set, then this property is not currently in the trash can.',
        ),
        v.metadata({ readOnly: true }),
      ),
      displayName: v.pipe(
        v.string(),
        v.description(
          'Required. Human-readable display name for this property. The max allowed display name length is 100 UTF-16 code units.',
        ),
      ),
      expireTime: v.pipe(
        v.string(),
        v.description(
          'Output only. If set, the time at which this trashed property will be permanently deleted. If not set, then this property is not currently in the trash can and is not slated to be deleted.',
        ),
        v.metadata({ readOnly: true }),
      ),
      industryCategory: v.pipe(
        v.picklist([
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
        ]),
        v.description('Industry associated with this property Example: AUTOMOTIVE, FOOD_AND_DRINK'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. Resource name of this property. Format: properties/{property_id} Example: "properties/1000"',
        ),
        v.metadata({ readOnly: true }),
      ),
      parent: v.pipe(
        v.string(),
        v.description(
          'Immutable. Resource name of this property\'s logical parent. Note: The Property-Moving UI can be used to change the parent. Format: accounts/{account}, properties/{property} Example: "accounts/100", "properties/101"',
        ),
      ),
      propertyType: v.pipe(
        v.picklist([
          'PROPERTY_TYPE_UNSPECIFIED',
          'PROPERTY_TYPE_ORDINARY',
          'PROPERTY_TYPE_SUBPROPERTY',
          'PROPERTY_TYPE_ROLLUP',
        ]),
        v.description(
          'Immutable. The property type for this Property resource. When creating a property, if the type is "PROPERTY_TYPE_UNSPECIFIED", then "ORDINARY_PROPERTY" will be implied. "SUBPROPERTY" and "ROLLUP_PROPERTY" types cannot yet be created with the Google Analytics Admin API.',
        ),
      ),
      serviceLevel: v.pipe(
        v.picklist([
          'SERVICE_LEVEL_UNSPECIFIED',
          'GOOGLE_ANALYTICS_STANDARD',
          'GOOGLE_ANALYTICS_360',
        ]),
        v.description(
          'Output only. The Google Analytics service level that applies to this property.',
        ),
        v.metadata({ readOnly: true }),
      ),
      timeZone: v.pipe(
        v.string(),
        v.description(
          'Required. Reporting Time Zone, used as the day boundary for reports, regardless of where the data originates. If the time zone honors DST, Analytics will automatically adjust for the changes. NOTE: Changing the time zone only affects data going forward, and is not applied retroactively. Format: https://www.iana.org/time-zones Example: "America/Los_Angeles"',
        ),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. Time when entity payload fields were last updated.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A resource message representing a Google Analytics GA4 property.'),
)

export type GoogleAnalyticsAdminV1betaProperty = v.InferOutput<
  typeof GoogleAnalyticsAdminV1betaPropertySchema
>

export const GoogleAnalyticsAdminV1betaChangeHistoryChangeChangeHistoryResourceSchema = v.pipe(
  v.partial(
    v.object({
      account: v.pipe(
        GoogleAnalyticsAdminV1betaAccountSchema,
        v.description('A snapshot of an Account resource in change history.'),
      ),
      conversionEvent: v.pipe(
        GoogleAnalyticsAdminV1betaConversionEventSchema,
        v.description('A snapshot of a ConversionEvent resource in change history.'),
      ),
      dataRetentionSettings: v.pipe(
        GoogleAnalyticsAdminV1betaDataRetentionSettingsSchema,
        v.description('A snapshot of a data retention settings resource in change history.'),
      ),
      dataStream: v.pipe(
        GoogleAnalyticsAdminV1betaDataStreamSchema,
        v.description('A snapshot of a DataStream resource in change history.'),
      ),
      firebaseLink: v.pipe(
        GoogleAnalyticsAdminV1betaFirebaseLinkSchema,
        v.description('A snapshot of a FirebaseLink resource in change history.'),
      ),
      googleAdsLink: v.pipe(
        GoogleAnalyticsAdminV1betaGoogleAdsLinkSchema,
        v.description('A snapshot of a GoogleAdsLink resource in change history.'),
      ),
      measurementProtocolSecret: v.pipe(
        GoogleAnalyticsAdminV1betaMeasurementProtocolSecretSchema,
        v.description('A snapshot of a MeasurementProtocolSecret resource in change history.'),
      ),
      property: v.pipe(
        GoogleAnalyticsAdminV1betaPropertySchema,
        v.description('A snapshot of a Property resource in change history.'),
      ),
    }),
  ),
  v.description(
    'A snapshot of a resource as before or after the result of a change in change history.',
  ),
)

export type GoogleAnalyticsAdminV1betaChangeHistoryChangeChangeHistoryResource = v.InferOutput<
  typeof GoogleAnalyticsAdminV1betaChangeHistoryChangeChangeHistoryResourceSchema
>

export const GoogleAnalyticsAdminV1betaChangeHistoryChangeSchema = v.pipe(
  v.partial(
    v.object({
      action: v.pipe(
        v.picklist(['ACTION_TYPE_UNSPECIFIED', 'CREATED', 'UPDATED', 'DELETED']),
        v.description('The type of action that changed this resource.'),
      ),
      resource: v.pipe(
        v.string(),
        v.description('Resource name of the resource whose changes are described by this entry.'),
      ),
      resourceAfterChange: v.pipe(
        GoogleAnalyticsAdminV1betaChangeHistoryChangeChangeHistoryResourceSchema,
        v.description(
          'Resource contents from after the change was made. If this resource was deleted in this change, this field will be missing.',
        ),
      ),
      resourceBeforeChange: v.pipe(
        GoogleAnalyticsAdminV1betaChangeHistoryChangeChangeHistoryResourceSchema,
        v.description(
          'Resource contents from before the change was made. If this resource was created in this change, this field will be missing.',
        ),
      ),
    }),
  ),
  v.description('A description of a change to a single Google Analytics resource.'),
)

export type GoogleAnalyticsAdminV1betaChangeHistoryChange = v.InferOutput<
  typeof GoogleAnalyticsAdminV1betaChangeHistoryChangeSchema
>

export const GoogleAnalyticsAdminV1betaChangeHistoryEventSchema = v.pipe(
  v.partial(
    v.object({
      actorType: v.pipe(
        v.picklist(['ACTOR_TYPE_UNSPECIFIED', 'USER', 'SYSTEM', 'SUPPORT']),
        v.description('The type of actor that made this change.'),
      ),
      changeTime: v.pipe(v.string(), v.description('Time when change was made.')),
      changes: v.pipe(
        v.array(GoogleAnalyticsAdminV1betaChangeHistoryChangeSchema),
        v.description(
          'A list of changes made in this change history event that fit the filters specified in SearchChangeHistoryEventsRequest.',
        ),
      ),
      changesFiltered: v.pipe(
        v.boolean(),
        v.description(
          'If true, then the list of changes returned was filtered, and does not represent all changes that occurred in this event.',
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description(
          'ID of this change history event. This ID is unique across Google Analytics.',
        ),
      ),
      userActorEmail: v.pipe(
        v.string(),
        v.description(
          'Email address of the Google account that made the change. This will be a valid email address if the actor field is set to USER, and empty otherwise. Google accounts that have been deleted will cause an error.',
        ),
      ),
    }),
  ),
  v.description(
    'A set of changes within a Google Analytics account or its child properties that resulted from the same cause. Common causes would be updates made in the Google Analytics UI, changes from customer support, or automatic Google Analytics system changes.',
  ),
)

export type GoogleAnalyticsAdminV1betaChangeHistoryEvent = v.InferOutput<
  typeof GoogleAnalyticsAdminV1betaChangeHistoryEventSchema
>

export const GoogleAnalyticsAdminV1betaCustomDimensionSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(
        v.string(),
        v.description(
          'Optional. Description for this custom dimension. Max length of 150 characters.',
        ),
      ),
      disallowAdsPersonalization: v.pipe(
        v.boolean(),
        v.description(
          'Optional. If set to true, sets this dimension as NPA and excludes it from ads personalization. This is currently only supported by user-scoped custom dimensions.',
        ),
      ),
      displayName: v.pipe(
        v.string(),
        v.description(
          'Required. Display name for this custom dimension as shown in the Analytics UI. Max length of 82 characters, alphanumeric plus space and underscore starting with a letter. Legacy system-generated display names may contain square brackets, but updates to this field will never permit square brackets.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. Resource name for this CustomDimension resource. Format: properties/{property}/customDimensions/{customDimension}',
        ),
        v.metadata({ readOnly: true }),
      ),
      parameterName: v.pipe(
        v.string(),
        v.description(
          'Required. Immutable. Tagging parameter name for this custom dimension. If this is a user-scoped dimension, then this is the user property name. If this is an event-scoped dimension, then this is the event parameter name. If this is an item-scoped dimension, then this is the parameter name found in the eCommerce items array. May only contain alphanumeric and underscore characters, starting with a letter. Max length of 24 characters for user-scoped dimensions, 40 characters for event-scoped dimensions.',
        ),
      ),
      scope: v.pipe(
        v.picklist(['DIMENSION_SCOPE_UNSPECIFIED', 'EVENT', 'USER', 'ITEM']),
        v.description('Required. Immutable. The scope of this dimension.'),
      ),
    }),
  ),
  v.description('A definition for a CustomDimension.'),
)

export type GoogleAnalyticsAdminV1betaCustomDimension = v.InferOutput<
  typeof GoogleAnalyticsAdminV1betaCustomDimensionSchema
>

export const GoogleAnalyticsAdminV1betaCustomMetricSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(
        v.string(),
        v.description(
          'Optional. Description for this custom dimension. Max length of 150 characters.',
        ),
      ),
      displayName: v.pipe(
        v.string(),
        v.description(
          'Required. Display name for this custom metric as shown in the Analytics UI. Max length of 82 characters, alphanumeric plus space and underscore starting with a letter. Legacy system-generated display names may contain square brackets, but updates to this field will never permit square brackets.',
        ),
      ),
      measurementUnit: v.pipe(
        v.picklist([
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
        ]),
        v.description("Required. The type for the custom metric's value."),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. Resource name for this CustomMetric resource. Format: properties/{property}/customMetrics/{customMetric}',
        ),
        v.metadata({ readOnly: true }),
      ),
      parameterName: v.pipe(
        v.string(),
        v.description(
          'Required. Immutable. Tagging name for this custom metric. If this is an event-scoped metric, then this is the event parameter name. May only contain alphanumeric and underscore charactes, starting with a letter. Max length of 40 characters for event-scoped metrics.',
        ),
      ),
      restrictedMetricType: v.pipe(
        v.array(v.picklist(['RESTRICTED_METRIC_TYPE_UNSPECIFIED', 'COST_DATA', 'REVENUE_DATA'])),
        v.description(
          'Optional. Types of restricted data that this metric may contain. Required for metrics with CURRENCY measurement unit. Must be empty for metrics with a non-CURRENCY measurement unit.',
        ),
      ),
      scope: v.pipe(
        v.picklist(['METRIC_SCOPE_UNSPECIFIED', 'EVENT']),
        v.description('Required. Immutable. The scope of this custom metric.'),
      ),
    }),
  ),
  v.description('A definition for a custom metric.'),
)

export type GoogleAnalyticsAdminV1betaCustomMetric = v.InferOutput<
  typeof GoogleAnalyticsAdminV1betaCustomMetricSchema
>

export const GoogleAnalyticsAdminV1betaDataSharingSettingsSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. Resource name. Format: accounts/{account}/dataSharingSettings Example: "accounts/1000/dataSharingSettings"',
        ),
        v.metadata({ readOnly: true }),
      ),
      sharingWithGoogleAnySalesEnabled: v.pipe(
        v.boolean(),
        v.description(
          'Allows any of Google sales to access the data in order to suggest configuration changes to improve results.',
        ),
      ),
      sharingWithGoogleAssignedSalesEnabled: v.pipe(
        v.boolean(),
        v.description(
          'Allows Google sales teams that are assigned to the customer to access the data in order to suggest configuration changes to improve results. Sales team restrictions still apply when enabled.',
        ),
      ),
      sharingWithGoogleProductsEnabled: v.pipe(
        v.boolean(),
        v.description(
          'Allows Google to use the data to improve other Google products or services.',
        ),
      ),
      sharingWithGoogleSupportEnabled: v.pipe(
        v.boolean(),
        v.description(
          'Allows Google support to access the data in order to help troubleshoot issues.',
        ),
      ),
      sharingWithOthersEnabled: v.pipe(
        v.boolean(),
        v.description('Allows Google to share the data anonymously in aggregate form with others.'),
      ),
    }),
  ),
  v.description(
    'A resource message representing data sharing settings of a Google Analytics account.',
  ),
)

export type GoogleAnalyticsAdminV1betaDataSharingSettings = v.InferOutput<
  typeof GoogleAnalyticsAdminV1betaDataSharingSettingsSchema
>

export const GoogleAnalyticsAdminV1betaListAccountSummariesResponseSchema = v.pipe(
  v.partial(
    v.object({
      accountSummaries: v.pipe(
        v.array(GoogleAnalyticsAdminV1betaAccountSummarySchema),
        v.description('Account summaries of all accounts the caller has access to.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
      ),
    }),
  ),
  v.description('Response message for ListAccountSummaries RPC.'),
)

export type GoogleAnalyticsAdminV1betaListAccountSummariesResponse = v.InferOutput<
  typeof GoogleAnalyticsAdminV1betaListAccountSummariesResponseSchema
>

export const GoogleAnalyticsAdminV1betaListAccountsResponseSchema = v.pipe(
  v.partial(
    v.object({
      accounts: v.pipe(
        v.array(GoogleAnalyticsAdminV1betaAccountSchema),
        v.description('Results that were accessible to the caller.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
      ),
    }),
  ),
  v.description('Request message for ListAccounts RPC.'),
)

export type GoogleAnalyticsAdminV1betaListAccountsResponse = v.InferOutput<
  typeof GoogleAnalyticsAdminV1betaListAccountsResponseSchema
>

export const GoogleAnalyticsAdminV1betaListConversionEventsResponseSchema = v.pipe(
  v.partial(
    v.object({
      conversionEvents: v.pipe(
        v.array(GoogleAnalyticsAdminV1betaConversionEventSchema),
        v.description('The requested conversion events'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
      ),
    }),
  ),
  v.description('Response message for ListConversionEvents RPC.'),
)

export type GoogleAnalyticsAdminV1betaListConversionEventsResponse = v.InferOutput<
  typeof GoogleAnalyticsAdminV1betaListConversionEventsResponseSchema
>

export const GoogleAnalyticsAdminV1betaListCustomDimensionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      customDimensions: v.pipe(
        v.array(GoogleAnalyticsAdminV1betaCustomDimensionSchema),
        v.description('List of CustomDimensions.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
      ),
    }),
  ),
  v.description('Response message for ListCustomDimensions RPC.'),
)

export type GoogleAnalyticsAdminV1betaListCustomDimensionsResponse = v.InferOutput<
  typeof GoogleAnalyticsAdminV1betaListCustomDimensionsResponseSchema
>

export const GoogleAnalyticsAdminV1betaListCustomMetricsResponseSchema = v.pipe(
  v.partial(
    v.object({
      customMetrics: v.pipe(
        v.array(GoogleAnalyticsAdminV1betaCustomMetricSchema),
        v.description('List of CustomMetrics.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
      ),
    }),
  ),
  v.description('Response message for ListCustomMetrics RPC.'),
)

export type GoogleAnalyticsAdminV1betaListCustomMetricsResponse = v.InferOutput<
  typeof GoogleAnalyticsAdminV1betaListCustomMetricsResponseSchema
>

export const GoogleAnalyticsAdminV1betaListDataStreamsResponseSchema = v.pipe(
  v.partial(
    v.object({
      dataStreams: v.pipe(
        v.array(GoogleAnalyticsAdminV1betaDataStreamSchema),
        v.description('List of DataStreams.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
      ),
    }),
  ),
  v.description('Response message for ListDataStreams RPC.'),
)

export type GoogleAnalyticsAdminV1betaListDataStreamsResponse = v.InferOutput<
  typeof GoogleAnalyticsAdminV1betaListDataStreamsResponseSchema
>

export const GoogleAnalyticsAdminV1betaListFirebaseLinksResponseSchema = v.pipe(
  v.partial(
    v.object({
      firebaseLinks: v.pipe(
        v.array(GoogleAnalyticsAdminV1betaFirebaseLinkSchema),
        v.description('List of FirebaseLinks. This will have at most one value.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages. Currently, Google Analytics supports only one FirebaseLink per property, so this will never be populated.',
        ),
      ),
    }),
  ),
  v.description('Response message for ListFirebaseLinks RPC'),
)

export type GoogleAnalyticsAdminV1betaListFirebaseLinksResponse = v.InferOutput<
  typeof GoogleAnalyticsAdminV1betaListFirebaseLinksResponseSchema
>

export const GoogleAnalyticsAdminV1betaListGoogleAdsLinksResponseSchema = v.pipe(
  v.partial(
    v.object({
      googleAdsLinks: v.pipe(
        v.array(GoogleAnalyticsAdminV1betaGoogleAdsLinkSchema),
        v.description('List of GoogleAdsLinks.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
      ),
    }),
  ),
  v.description('Response message for ListGoogleAdsLinks RPC.'),
)

export type GoogleAnalyticsAdminV1betaListGoogleAdsLinksResponse = v.InferOutput<
  typeof GoogleAnalyticsAdminV1betaListGoogleAdsLinksResponseSchema
>

export const GoogleAnalyticsAdminV1betaListMeasurementProtocolSecretsResponseSchema = v.pipe(
  v.partial(
    v.object({
      measurementProtocolSecrets: v.pipe(
        v.array(GoogleAnalyticsAdminV1betaMeasurementProtocolSecretSchema),
        v.description('A list of secrets for the parent stream specified in the request.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
      ),
    }),
  ),
  v.description('Response message for ListMeasurementProtocolSecret RPC'),
)

export type GoogleAnalyticsAdminV1betaListMeasurementProtocolSecretsResponse = v.InferOutput<
  typeof GoogleAnalyticsAdminV1betaListMeasurementProtocolSecretsResponseSchema
>

export const GoogleAnalyticsAdminV1betaListPropertiesResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
      ),
      properties: v.pipe(
        v.array(GoogleAnalyticsAdminV1betaPropertySchema),
        v.description(
          'Results that matched the filter criteria and were accessible to the caller.',
        ),
      ),
    }),
  ),
  v.description('Response message for ListProperties RPC.'),
)

export type GoogleAnalyticsAdminV1betaListPropertiesResponse = v.InferOutput<
  typeof GoogleAnalyticsAdminV1betaListPropertiesResponseSchema
>

export const GoogleAnalyticsAdminV1betaProvisionAccountTicketRequestSchema = v.pipe(
  v.partial(
    v.object({
      account: v.pipe(
        GoogleAnalyticsAdminV1betaAccountSchema,
        v.description('The account to create.'),
      ),
      redirectUri: v.pipe(
        v.string(),
        v.description(
          'Redirect URI where the user will be sent after accepting Terms of Service. Must be configured in Cloud Console as a Redirect URI.',
        ),
      ),
    }),
  ),
  v.description('Request message for ProvisionAccountTicket RPC.'),
)

export type GoogleAnalyticsAdminV1betaProvisionAccountTicketRequest = v.InferOutput<
  typeof GoogleAnalyticsAdminV1betaProvisionAccountTicketRequestSchema
>

export const GoogleAnalyticsAdminV1betaProvisionAccountTicketResponseSchema = v.pipe(
  v.partial(
    v.object({
      accountTicketId: v.pipe(v.string(), v.description('The param to be passed in the ToS link.')),
    }),
  ),
  v.description('Response message for ProvisionAccountTicket RPC.'),
)

export type GoogleAnalyticsAdminV1betaProvisionAccountTicketResponse = v.InferOutput<
  typeof GoogleAnalyticsAdminV1betaProvisionAccountTicketResponseSchema
>

export const GoogleAnalyticsAdminV1betaRunAccessReportRequestSchema = v.pipe(
  v.partial(
    v.object({
      dateRanges: v.pipe(
        v.array(GoogleAnalyticsAdminV1betaAccessDateRangeSchema),
        v.description(
          'Date ranges of access records to read. If multiple date ranges are requested, each response row will contain a zero based date range index. If two date ranges overlap, the access records for the overlapping days is included in the response rows for both date ranges. Requests are allowed up to 2 date ranges.',
        ),
      ),
      dimensionFilter: v.pipe(
        GoogleAnalyticsAdminV1betaAccessFilterExpressionSchema,
        v.description(
          'Dimension filters let you restrict report response to specific dimension values which match the filter. For example, filtering on access records of a single user. To learn more, see [Fundamentals of Dimension Filters](https://developers.google.com/analytics/devguides/reporting/data/v1/basics#dimension_filters) for examples. Metrics cannot be used in this filter.',
        ),
      ),
      dimensions: v.pipe(
        v.array(GoogleAnalyticsAdminV1betaAccessDimensionSchema),
        v.description(
          'The dimensions requested and displayed in the response. Requests are allowed up to 9 dimensions.',
        ),
      ),
      limit: v.pipe(
        v.string(),
        v.description(
          "The number of rows to return. If unspecified, 10,000 rows are returned. The API returns a maximum of 100,000 rows per request, no matter how many you ask for. `limit` must be positive. The API may return fewer rows than the requested `limit`, if there aren't as many remaining rows as the `limit`. For instance, there are fewer than 300 possible values for the dimension `country`, so when reporting on only `country`, you can't get more than 300 rows, even if you set `limit` to a higher value. To learn more about this pagination parameter, see [Pagination](https://developers.google.com/analytics/devguides/reporting/data/v1/basics#pagination).",
        ),
      ),
      metricFilter: v.pipe(
        GoogleAnalyticsAdminV1betaAccessFilterExpressionSchema,
        v.description(
          "Metric filters allow you to restrict report response to specific metric values which match the filter. Metric filters are applied after aggregating the report's rows, similar to SQL having-clause. Dimensions cannot be used in this filter.",
        ),
      ),
      metrics: v.pipe(
        v.array(GoogleAnalyticsAdminV1betaAccessMetricSchema),
        v.description(
          'The metrics requested and displayed in the response. Requests are allowed up to 10 metrics.',
        ),
      ),
      offset: v.pipe(
        v.string(),
        v.description(
          'The row count of the start row. The first row is counted as row 0. If offset is unspecified, it is treated as 0. If offset is zero, then this method will return the first page of results with `limit` entries. To learn more about this pagination parameter, see [Pagination](https://developers.google.com/analytics/devguides/reporting/data/v1/basics#pagination).',
        ),
      ),
      orderBys: v.pipe(
        v.array(GoogleAnalyticsAdminV1betaAccessOrderBySchema),
        v.description('Specifies how rows are ordered in the response.'),
      ),
      returnEntityQuota: v.pipe(
        v.boolean(),
        v.description(
          "Toggles whether to return the current state of this Analytics Property's quota. Quota is returned in [AccessQuota](#AccessQuota). For account-level requests, this field must be false.",
        ),
      ),
      timeZone: v.pipe(
        v.string(),
        v.description(
          'This request\'s time zone if specified. If unspecified, the property\'s time zone is used. The request\'s time zone is used to interpret the start & end dates of the report. Formatted as strings from the IANA Time Zone database (https://www.iana.org/time-zones); for example "America/New_York" or "Asia/Tokyo".',
        ),
      ),
    }),
  ),
  v.description('The request for a Data Access Record Report.'),
)

export type GoogleAnalyticsAdminV1betaRunAccessReportRequest = v.InferOutput<
  typeof GoogleAnalyticsAdminV1betaRunAccessReportRequestSchema
>

export const GoogleAnalyticsAdminV1betaRunAccessReportResponseSchema = v.pipe(
  v.partial(
    v.object({
      dimensionHeaders: v.pipe(
        v.array(GoogleAnalyticsAdminV1betaAccessDimensionHeaderSchema),
        v.description(
          'The header for a column in the report that corresponds to a specific dimension. The number of DimensionHeaders and ordering of DimensionHeaders matches the dimensions present in rows.',
        ),
      ),
      metricHeaders: v.pipe(
        v.array(GoogleAnalyticsAdminV1betaAccessMetricHeaderSchema),
        v.description(
          'The header for a column in the report that corresponds to a specific metric. The number of MetricHeaders and ordering of MetricHeaders matches the metrics present in rows.',
        ),
      ),
      quota: v.pipe(
        GoogleAnalyticsAdminV1betaAccessQuotaSchema,
        v.description(
          "The quota state for this Analytics property including this request. This field doesn't work with account-level requests.",
        ),
      ),
      rowCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The total number of rows in the query result. `rowCount` is independent of the number of rows returned in the response, the `limit` request parameter, and the `offset` request parameter. For example if a query returns 175 rows and includes `limit` of 50 in the API request, the response will contain `rowCount` of 175 but only 50 rows. To learn more about this pagination parameter, see [Pagination](https://developers.google.com/analytics/devguides/reporting/data/v1/basics#pagination).',
        ),
      ),
      rows: v.pipe(
        v.array(GoogleAnalyticsAdminV1betaAccessRowSchema),
        v.description('Rows of dimension value combinations and metric values in the report.'),
      ),
    }),
  ),
  v.description('The customized Data Access Record Report response.'),
)

export type GoogleAnalyticsAdminV1betaRunAccessReportResponse = v.InferOutput<
  typeof GoogleAnalyticsAdminV1betaRunAccessReportResponseSchema
>

export const GoogleAnalyticsAdminV1betaSearchChangeHistoryEventsRequestSchema = v.pipe(
  v.partial(
    v.object({
      action: v.pipe(
        v.array(v.picklist(['ACTION_TYPE_UNSPECIFIED', 'CREATED', 'UPDATED', 'DELETED'])),
        v.description(
          'Optional. If set, only return changes that match one or more of these types of actions.',
        ),
      ),
      actorEmail: v.pipe(
        v.array(v.string()),
        v.description(
          'Optional. If set, only return changes if they are made by a user in this list.',
        ),
      ),
      earliestChangeTime: v.pipe(
        v.string(),
        v.description('Optional. If set, only return changes made after this time (inclusive).'),
      ),
      latestChangeTime: v.pipe(
        v.string(),
        v.description('Optional. If set, only return changes made before this time (inclusive).'),
      ),
      pageSize: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Optional. The maximum number of ChangeHistoryEvent items to return. The service may return fewer than this value, even if there are additional pages. If unspecified, at most 50 items will be returned. The maximum value is 200 (higher values will be coerced to the maximum).',
        ),
      ),
      pageToken: v.pipe(
        v.string(),
        v.description(
          'Optional. A page token, received from a previous `SearchChangeHistoryEvents` call. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to `SearchChangeHistoryEvents` must match the call that provided the page token.',
        ),
      ),
      property: v.pipe(
        v.string(),
        v.description(
          'Optional. Resource name for a child property. If set, only return changes made to this property or its child resources.',
        ),
      ),
      resourceType: v.pipe(
        v.array(
          v.picklist([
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
        ),
        v.description(
          'Optional. If set, only return changes if they are for a resource that matches at least one of these types.',
        ),
      ),
    }),
  ),
  v.description('Request message for SearchChangeHistoryEvents RPC.'),
)

export type GoogleAnalyticsAdminV1betaSearchChangeHistoryEventsRequest = v.InferOutput<
  typeof GoogleAnalyticsAdminV1betaSearchChangeHistoryEventsRequestSchema
>

export const GoogleAnalyticsAdminV1betaSearchChangeHistoryEventsResponseSchema = v.pipe(
  v.partial(
    v.object({
      changeHistoryEvents: v.pipe(
        v.array(GoogleAnalyticsAdminV1betaChangeHistoryEventSchema),
        v.description('Results that were accessible to the caller.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
      ),
    }),
  ),
  v.description('Response message for SearchAccounts RPC.'),
)

export type GoogleAnalyticsAdminV1betaSearchChangeHistoryEventsResponse = v.InferOutput<
  typeof GoogleAnalyticsAdminV1betaSearchChangeHistoryEventsResponseSchema
>

export const GoogleProtobufEmptySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  ),
)

export type GoogleProtobufEmpty = v.InferOutput<typeof GoogleProtobufEmptySchema>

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
  response: GoogleAnalyticsAdminV1betaListAccountSummariesResponseSchema,
})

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
      showDeleted: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: GoogleAnalyticsAdminV1betaListAccountsResponseSchema,
})

export const postV1betaAccountsProvisionAccountTicketHandler = defineHandler({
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
  json: GoogleAnalyticsAdminV1betaProvisionAccountTicketRequestSchema,
  response: GoogleAnalyticsAdminV1betaProvisionAccountTicketResponseSchema,
})

export const getV1betaPropertiesHandler = defineHandler({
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
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      showDeleted: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: GoogleAnalyticsAdminV1betaListPropertiesResponseSchema,
})

export const postV1betaPropertiesHandler = defineHandler({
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
  json: GoogleAnalyticsAdminV1betaPropertySchema,
  response: GoogleAnalyticsAdminV1betaPropertySchema,
})

export const postV1betaAccountSearchChangeHistoryEventsHandler = defineHandler({
  param: v.object({ account: v.string() }),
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
  json: GoogleAnalyticsAdminV1betaSearchChangeHistoryEventsRequestSchema,
  response: GoogleAnalyticsAdminV1betaSearchChangeHistoryEventsResponseSchema,
})

export const postV1betaEntityRunAccessReportHandler = defineHandler({
  param: v.object({ entity: v.string() }),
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
  json: GoogleAnalyticsAdminV1betaRunAccessReportRequestSchema,
  response: GoogleAnalyticsAdminV1betaRunAccessReportResponseSchema,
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
  response: GoogleAnalyticsAdminV1betaMeasurementProtocolSecretSchema,
})

export const deleteV1betaNameHandler = defineHandler({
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
  response: GoogleProtobufEmptySchema,
})

export const patchV1betaNameHandler = defineHandler({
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
      updateMask: v.string(),
    }),
  ),
  json: GoogleAnalyticsAdminV1betaGoogleAdsLinkSchema,
  response: GoogleAnalyticsAdminV1betaGoogleAdsLinkSchema,
})

export const postV1betaNameArchiveHandler = defineHandler({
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
  json: GoogleAnalyticsAdminV1betaArchiveCustomMetricRequestSchema,
  response: GoogleProtobufEmptySchema,
})

export const getV1betaParentConversionEventsHandler = defineHandler({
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
  response: GoogleAnalyticsAdminV1betaListConversionEventsResponseSchema,
})

export const postV1betaParentConversionEventsHandler = defineHandler({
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
  json: GoogleAnalyticsAdminV1betaConversionEventSchema,
  response: GoogleAnalyticsAdminV1betaConversionEventSchema,
})

export const getV1betaParentCustomDimensionsHandler = defineHandler({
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
  response: GoogleAnalyticsAdminV1betaListCustomDimensionsResponseSchema,
})

export const postV1betaParentCustomDimensionsHandler = defineHandler({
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
  json: GoogleAnalyticsAdminV1betaCustomDimensionSchema,
  response: GoogleAnalyticsAdminV1betaCustomDimensionSchema,
})

export const getV1betaParentCustomMetricsHandler = defineHandler({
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
  response: GoogleAnalyticsAdminV1betaListCustomMetricsResponseSchema,
})

export const postV1betaParentCustomMetricsHandler = defineHandler({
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
  json: GoogleAnalyticsAdminV1betaCustomMetricSchema,
  response: GoogleAnalyticsAdminV1betaCustomMetricSchema,
})

export const getV1betaParentDataStreamsHandler = defineHandler({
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
  response: GoogleAnalyticsAdminV1betaListDataStreamsResponseSchema,
})

export const postV1betaParentDataStreamsHandler = defineHandler({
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
  json: GoogleAnalyticsAdminV1betaDataStreamSchema,
  response: GoogleAnalyticsAdminV1betaDataStreamSchema,
})

export const getV1betaParentFirebaseLinksHandler = defineHandler({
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
  response: GoogleAnalyticsAdminV1betaListFirebaseLinksResponseSchema,
})

export const postV1betaParentFirebaseLinksHandler = defineHandler({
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
  json: GoogleAnalyticsAdminV1betaFirebaseLinkSchema,
  response: GoogleAnalyticsAdminV1betaFirebaseLinkSchema,
})

export const getV1betaParentGoogleAdsLinksHandler = defineHandler({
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
  response: GoogleAnalyticsAdminV1betaListGoogleAdsLinksResponseSchema,
})

export const postV1betaParentGoogleAdsLinksHandler = defineHandler({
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
  json: GoogleAnalyticsAdminV1betaGoogleAdsLinkSchema,
  response: GoogleAnalyticsAdminV1betaGoogleAdsLinkSchema,
})

export const getV1betaParentMeasurementProtocolSecretsHandler = defineHandler({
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
  response: GoogleAnalyticsAdminV1betaListMeasurementProtocolSecretsResponseSchema,
})

export const postV1betaParentMeasurementProtocolSecretsHandler = defineHandler({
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
  json: GoogleAnalyticsAdminV1betaMeasurementProtocolSecretSchema,
  response: GoogleAnalyticsAdminV1betaMeasurementProtocolSecretSchema,
})

export const postV1betaPropertyAcknowledgeUserDataCollectionHandler = defineHandler({
  param: v.object({ property: v.string() }),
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
  json: GoogleAnalyticsAdminV1betaAcknowledgeUserDataCollectionRequestSchema,
  response: GoogleAnalyticsAdminV1betaAcknowledgeUserDataCollectionResponseSchema,
})
