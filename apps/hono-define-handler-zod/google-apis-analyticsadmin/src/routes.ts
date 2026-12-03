import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const GoogleAnalyticsAdminV1betaNumericValueSchema = z
  .object({
    doubleValue: z.number().meta({ description: 'Double value' }).exactOptional(),
    int64Value: z.string().meta({ description: 'Integer value' }).exactOptional(),
  })
  .meta({ description: 'To represent a number.' })

export type GoogleAnalyticsAdminV1betaNumericValue = z.infer<
  typeof GoogleAnalyticsAdminV1betaNumericValueSchema
>

export const GoogleAnalyticsAdminV1betaAccessBetweenFilterSchema = z
  .object({
    fromValue: GoogleAnalyticsAdminV1betaNumericValueSchema.meta({
      description: 'Begins with this number.',
    }).exactOptional(),
    toValue: GoogleAnalyticsAdminV1betaNumericValueSchema.meta({
      description: 'Ends with this number.',
    }).exactOptional(),
  })
  .meta({ description: 'To express that the result needs to be between two numbers (inclusive).' })

export type GoogleAnalyticsAdminV1betaAccessBetweenFilter = z.infer<
  typeof GoogleAnalyticsAdminV1betaAccessBetweenFilterSchema
>

export const GoogleAnalyticsAdminV1betaAccessDateRangeSchema = z
  .object({
    endDate: z
      .string()
      .meta({
        description:
          "The inclusive end date for the query in the format `YYYY-MM-DD`. Cannot be before `startDate`. The format `NdaysAgo`, `yesterday`, or `today` is also accepted, and in that case, the date is inferred based on the current time in the request's time zone.",
      })
      .exactOptional(),
    startDate: z
      .string()
      .meta({
        description:
          "The inclusive start date for the query in the format `YYYY-MM-DD`. Cannot be after `endDate`. The format `NdaysAgo`, `yesterday`, or `today` is also accepted, and in that case, the date is inferred based on the current time in the request's time zone.",
      })
      .exactOptional(),
  })
  .meta({ description: 'A contiguous range of days: startDate, startDate + 1, ..., endDate.' })

export type GoogleAnalyticsAdminV1betaAccessDateRange = z.infer<
  typeof GoogleAnalyticsAdminV1betaAccessDateRangeSchema
>

export const GoogleAnalyticsAdminV1betaAccessDimensionSchema = z
  .object({
    dimensionName: z
      .string()
      .meta({
        description:
          'The API name of the dimension. See [Data Access Schema](https://developers.google.com/analytics/devguides/config/admin/v1/access-api-schema) for the list of dimensions supported in this API. Dimensions are referenced by name in `dimensionFilter` and `orderBys`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Dimensions are attributes of your data. For example, the dimension `userEmail` indicates the email of the user that accessed reporting data. Dimension values in report responses are strings.',
  })

export type GoogleAnalyticsAdminV1betaAccessDimension = z.infer<
  typeof GoogleAnalyticsAdminV1betaAccessDimensionSchema
>

export const GoogleAnalyticsAdminV1betaAccessDimensionHeaderSchema = z
  .object({
    dimensionName: z
      .string()
      .meta({ description: "The dimension's name; for example 'userEmail'." })
      .exactOptional(),
  })
  .meta({
    description:
      'Describes a dimension column in the report. Dimensions requested in a report produce column entries within rows and DimensionHeaders. However, dimensions used exclusively within filters or expressions do not produce columns in a report; correspondingly, those dimensions do not produce headers.',
  })

export type GoogleAnalyticsAdminV1betaAccessDimensionHeader = z.infer<
  typeof GoogleAnalyticsAdminV1betaAccessDimensionHeaderSchema
>

export const GoogleAnalyticsAdminV1betaAccessDimensionValueSchema = z
  .object({
    value: z
      .string()
      .meta({
        description:
          "The dimension value. For example, this value may be 'France' for the 'country' dimension.",
      })
      .exactOptional(),
  })
  .meta({ description: 'The value of a dimension.' })

export type GoogleAnalyticsAdminV1betaAccessDimensionValue = z.infer<
  typeof GoogleAnalyticsAdminV1betaAccessDimensionValueSchema
>

export const GoogleAnalyticsAdminV1betaAccessInListFilterSchema = z
  .object({
    caseSensitive: z
      .boolean()
      .meta({ description: 'If true, the string value is case sensitive.' })
      .exactOptional(),
    values: z
      .array(z.string())
      .meta({ description: 'The list of string values. Must be non-empty.' })
      .exactOptional(),
  })
  .meta({ description: 'The result needs to be in a list of string values.' })

export type GoogleAnalyticsAdminV1betaAccessInListFilter = z.infer<
  typeof GoogleAnalyticsAdminV1betaAccessInListFilterSchema
>

export const GoogleAnalyticsAdminV1betaAccessNumericFilterSchema = z
  .object({
    operation: z
      .enum([
        'OPERATION_UNSPECIFIED',
        'EQUAL',
        'LESS_THAN',
        'LESS_THAN_OR_EQUAL',
        'GREATER_THAN',
        'GREATER_THAN_OR_EQUAL',
      ])
      .meta({ description: 'The operation type for this filter.' })
      .exactOptional(),
    value: GoogleAnalyticsAdminV1betaNumericValueSchema.meta({
      description: 'A numeric value or a date value.',
    }).exactOptional(),
  })
  .meta({ description: 'Filters for numeric or date values.' })

export type GoogleAnalyticsAdminV1betaAccessNumericFilter = z.infer<
  typeof GoogleAnalyticsAdminV1betaAccessNumericFilterSchema
>

export const GoogleAnalyticsAdminV1betaAccessStringFilterSchema = z
  .object({
    caseSensitive: z
      .boolean()
      .meta({ description: 'If true, the string value is case sensitive.' })
      .exactOptional(),
    matchType: z
      .enum([
        'MATCH_TYPE_UNSPECIFIED',
        'EXACT',
        'BEGINS_WITH',
        'ENDS_WITH',
        'CONTAINS',
        'FULL_REGEXP',
        'PARTIAL_REGEXP',
      ])
      .meta({ description: 'The match type for this filter.' })
      .exactOptional(),
    value: z
      .string()
      .meta({ description: 'The string value used for the matching.' })
      .exactOptional(),
  })
  .meta({ description: 'The filter for strings.' })

export type GoogleAnalyticsAdminV1betaAccessStringFilter = z.infer<
  typeof GoogleAnalyticsAdminV1betaAccessStringFilterSchema
>

export const GoogleAnalyticsAdminV1betaAccessFilterSchema = z
  .object({
    betweenFilter: GoogleAnalyticsAdminV1betaAccessBetweenFilterSchema.meta({
      description: 'A filter for two values.',
    }).exactOptional(),
    fieldName: z
      .string()
      .meta({ description: 'The dimension name or metric name.' })
      .exactOptional(),
    inListFilter: GoogleAnalyticsAdminV1betaAccessInListFilterSchema.meta({
      description: 'A filter for in list values.',
    }).exactOptional(),
    numericFilter: GoogleAnalyticsAdminV1betaAccessNumericFilterSchema.meta({
      description: 'A filter for numeric or date values.',
    }).exactOptional(),
    stringFilter: GoogleAnalyticsAdminV1betaAccessStringFilterSchema.meta({
      description: 'Strings related filter.',
    }).exactOptional(),
  })
  .meta({ description: 'An expression to filter dimension or metric values.' })

export type GoogleAnalyticsAdminV1betaAccessFilter = z.infer<
  typeof GoogleAnalyticsAdminV1betaAccessFilterSchema
>

type GoogleAnalyticsAdminV1betaAccessFilterExpressionType = {
  accessFilter?: z.infer<typeof GoogleAnalyticsAdminV1betaAccessFilterSchema>
  andGroup?: z.infer<typeof GoogleAnalyticsAdminV1betaAccessFilterExpressionListSchema>
  notExpression?: GoogleAnalyticsAdminV1betaAccessFilterExpressionType
  orGroup?: z.infer<typeof GoogleAnalyticsAdminV1betaAccessFilterExpressionListSchema>
}

export const GoogleAnalyticsAdminV1betaAccessFilterExpressionSchema: z.ZodType<GoogleAnalyticsAdminV1betaAccessFilterExpressionType> =
  z
    .object({
      accessFilter: GoogleAnalyticsAdminV1betaAccessFilterSchema.meta({
        description:
          "A primitive filter. In the same FilterExpression, all of the filter's field names need to be either all dimensions or all metrics.",
      }).exactOptional(),
      andGroup: z
        .lazy(() => GoogleAnalyticsAdminV1betaAccessFilterExpressionListSchema)
        .meta({
          description: 'Each of the FilterExpressions in the and_group has an AND relationship.',
        })
        .exactOptional(),
      notExpression: z
        .lazy(() => GoogleAnalyticsAdminV1betaAccessFilterExpressionSchema)
        .meta({ description: 'The FilterExpression is NOT of not_expression.' })
        .exactOptional(),
      orGroup: z
        .lazy(() => GoogleAnalyticsAdminV1betaAccessFilterExpressionListSchema)
        .meta({
          description: 'Each of the FilterExpressions in the or_group has an OR relationship.',
        })
        .exactOptional(),
    })
    .meta({
      description:
        'Expresses dimension or metric filters. The fields in the same expression need to be either all dimensions or all metrics.',
    })

export type GoogleAnalyticsAdminV1betaAccessFilterExpression = z.infer<
  typeof GoogleAnalyticsAdminV1betaAccessFilterExpressionSchema
>

type GoogleAnalyticsAdminV1betaAccessFilterExpressionListType = {
  expressions?: z.infer<typeof GoogleAnalyticsAdminV1betaAccessFilterExpressionSchema>[]
}

export const GoogleAnalyticsAdminV1betaAccessFilterExpressionListSchema: z.ZodType<GoogleAnalyticsAdminV1betaAccessFilterExpressionListType> =
  z
    .object({
      expressions: z
        .array(z.lazy(() => GoogleAnalyticsAdminV1betaAccessFilterExpressionSchema))
        .meta({ description: 'A list of filter expressions.' })
        .exactOptional(),
    })
    .meta({ description: 'A list of filter expressions.' })

export type GoogleAnalyticsAdminV1betaAccessFilterExpressionList = z.infer<
  typeof GoogleAnalyticsAdminV1betaAccessFilterExpressionListSchema
>

export const GoogleAnalyticsAdminV1betaAccessMetricSchema = z
  .object({
    metricName: z
      .string()
      .meta({
        description:
          'The API name of the metric. See [Data Access Schema](https://developers.google.com/analytics/devguides/config/admin/v1/access-api-schema) for the list of metrics supported in this API. Metrics are referenced by name in `metricFilter` & `orderBys`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The quantitative measurements of a report. For example, the metric `accessCount` is the total number of data access records.',
  })

export type GoogleAnalyticsAdminV1betaAccessMetric = z.infer<
  typeof GoogleAnalyticsAdminV1betaAccessMetricSchema
>

export const GoogleAnalyticsAdminV1betaAccessMetricHeaderSchema = z
  .object({
    metricName: z
      .string()
      .meta({ description: "The metric's name; for example 'accessCount'." })
      .exactOptional(),
  })
  .meta({
    description:
      'Describes a metric column in the report. Visible metrics requested in a report produce column entries within rows and MetricHeaders. However, metrics used exclusively within filters or expressions do not produce columns in a report; correspondingly, those metrics do not produce headers.',
  })

export type GoogleAnalyticsAdminV1betaAccessMetricHeader = z.infer<
  typeof GoogleAnalyticsAdminV1betaAccessMetricHeaderSchema
>

export const GoogleAnalyticsAdminV1betaAccessMetricValueSchema = z
  .object({
    value: z
      .string()
      .meta({ description: "The measurement value. For example, this value may be '13'." })
      .exactOptional(),
  })
  .meta({ description: 'The value of a metric.' })

export type GoogleAnalyticsAdminV1betaAccessMetricValue = z.infer<
  typeof GoogleAnalyticsAdminV1betaAccessMetricValueSchema
>

export const GoogleAnalyticsAdminV1betaAccessOrderByDimensionOrderBySchema = z
  .object({
    dimensionName: z
      .string()
      .meta({ description: 'A dimension name in the request to order by.' })
      .exactOptional(),
    orderType: z
      .enum(['ORDER_TYPE_UNSPECIFIED', 'ALPHANUMERIC', 'CASE_INSENSITIVE_ALPHANUMERIC', 'NUMERIC'])
      .meta({ description: 'Controls the rule for dimension value ordering.' })
      .exactOptional(),
  })
  .meta({ description: 'Sorts by dimension values.' })

export type GoogleAnalyticsAdminV1betaAccessOrderByDimensionOrderBy = z.infer<
  typeof GoogleAnalyticsAdminV1betaAccessOrderByDimensionOrderBySchema
>

export const GoogleAnalyticsAdminV1betaAccessOrderByMetricOrderBySchema = z
  .object({
    metricName: z
      .string()
      .meta({ description: 'A metric name in the request to order by.' })
      .exactOptional(),
  })
  .meta({ description: 'Sorts by metric values.' })

export type GoogleAnalyticsAdminV1betaAccessOrderByMetricOrderBy = z.infer<
  typeof GoogleAnalyticsAdminV1betaAccessOrderByMetricOrderBySchema
>

export const GoogleAnalyticsAdminV1betaAccessOrderBySchema = z
  .object({
    desc: z
      .boolean()
      .meta({
        description:
          'If true, sorts by descending order. If false or unspecified, sorts in ascending order.',
      })
      .exactOptional(),
    dimension: GoogleAnalyticsAdminV1betaAccessOrderByDimensionOrderBySchema.meta({
      description: "Sorts results by a dimension's values.",
    }).exactOptional(),
    metric: GoogleAnalyticsAdminV1betaAccessOrderByMetricOrderBySchema.meta({
      description: "Sorts results by a metric's values.",
    }).exactOptional(),
  })
  .meta({
    description:
      'Order bys define how rows will be sorted in the response. For example, ordering rows by descending access count is one ordering, and ordering rows by the country string is a different ordering.',
  })

export type GoogleAnalyticsAdminV1betaAccessOrderBy = z.infer<
  typeof GoogleAnalyticsAdminV1betaAccessOrderBySchema
>

export const GoogleAnalyticsAdminV1betaAccessQuotaStatusSchema = z
  .object({
    consumed: z.int32().meta({ description: 'Quota consumed by this request.' }).exactOptional(),
    remaining: z
      .int32()
      .meta({ description: 'Quota remaining after this request.' })
      .exactOptional(),
  })
  .meta({ description: 'Current state for a particular quota group.' })

export type GoogleAnalyticsAdminV1betaAccessQuotaStatus = z.infer<
  typeof GoogleAnalyticsAdminV1betaAccessQuotaStatusSchema
>

export const GoogleAnalyticsAdminV1betaAccessQuotaSchema = z
  .object({
    concurrentRequests: GoogleAnalyticsAdminV1betaAccessQuotaStatusSchema.meta({
      description: 'Properties can use up to 50 concurrent requests.',
    }).exactOptional(),
    serverErrorsPerProjectPerHour: GoogleAnalyticsAdminV1betaAccessQuotaStatusSchema.meta({
      description: 'Properties and cloud project pairs can have up to 50 server errors per hour.',
    }).exactOptional(),
    tokensPerDay: GoogleAnalyticsAdminV1betaAccessQuotaStatusSchema.meta({
      description:
        'Properties can use 250,000 tokens per day. Most requests consume fewer than 10 tokens.',
    }).exactOptional(),
    tokensPerHour: GoogleAnalyticsAdminV1betaAccessQuotaStatusSchema.meta({
      description:
        'Properties can use 50,000 tokens per hour. An API request consumes a single number of tokens, and that number is deducted from all of the hourly, daily, and per project hourly quotas.',
    }).exactOptional(),
    tokensPerProjectPerHour: GoogleAnalyticsAdminV1betaAccessQuotaStatusSchema.meta({
      description:
        'Properties can use up to 25% of their tokens per project per hour. This amounts to Analytics 360 Properties can use 12,500 tokens per project per hour. An API request consumes a single number of tokens, and that number is deducted from all of the hourly, daily, and per project hourly quotas.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Current state of all quotas for this Analytics property. If any quota for a property is exhausted, all requests to that property will return Resource Exhausted errors.',
  })

export type GoogleAnalyticsAdminV1betaAccessQuota = z.infer<
  typeof GoogleAnalyticsAdminV1betaAccessQuotaSchema
>

export const GoogleAnalyticsAdminV1betaAccessRowSchema = z
  .object({
    dimensionValues: z
      .array(GoogleAnalyticsAdminV1betaAccessDimensionValueSchema)
      .meta({
        description:
          'List of dimension values. These values are in the same order as specified in the request.',
      })
      .exactOptional(),
    metricValues: z
      .array(GoogleAnalyticsAdminV1betaAccessMetricValueSchema)
      .meta({
        description:
          'List of metric values. These values are in the same order as specified in the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Access report data for each row.' })

export type GoogleAnalyticsAdminV1betaAccessRow = z.infer<
  typeof GoogleAnalyticsAdminV1betaAccessRowSchema
>

export const GoogleAnalyticsAdminV1betaAccountSchema = z
  .object({
    createTime: z
      .string()
      .meta({
        description: 'Output only. Time when this account was originally created.',
        readOnly: true,
      })
      .exactOptional(),
    deleted: z
      .boolean()
      .meta({
        description:
          'Output only. Indicates whether this Account is soft-deleted or not. Deleted accounts are excluded from List results unless specifically requested.',
        readOnly: true,
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'Required. Human-readable display name for this account.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. Resource name of this account. Format: accounts/{account} Example: "accounts/100"',
        readOnly: true,
      })
      .exactOptional(),
    regionCode: z
      .string()
      .meta({ description: 'Country of business. Must be a Unicode CLDR region code.' })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. Time when account payload fields were last updated.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'A resource message representing a Google Analytics account.' })

export type GoogleAnalyticsAdminV1betaAccount = z.infer<
  typeof GoogleAnalyticsAdminV1betaAccountSchema
>

export const GoogleAnalyticsAdminV1betaPropertySummarySchema = z
  .object({
    displayName: z
      .string()
      .meta({ description: 'Display name for the property referred to in this property summary.' })
      .exactOptional(),
    parent: z
      .string()
      .meta({
        description:
          'Resource name of this property\'s logical parent. Note: The Property-Moving UI can be used to change the parent. Format: accounts/{account}, properties/{property} Example: "accounts/100", "properties/200"',
      })
      .exactOptional(),
    property: z
      .string()
      .meta({
        description:
          'Resource name of property referred to by this property summary Format: properties/{property_id} Example: "properties/1000"',
      })
      .exactOptional(),
    propertyType: z
      .enum([
        'PROPERTY_TYPE_UNSPECIFIED',
        'PROPERTY_TYPE_ORDINARY',
        'PROPERTY_TYPE_SUBPROPERTY',
        'PROPERTY_TYPE_ROLLUP',
      ])
      .meta({ description: "The property's property type." })
      .exactOptional(),
  })
  .meta({ description: 'A virtual resource representing metadata for a GA4 property.' })

export type GoogleAnalyticsAdminV1betaPropertySummary = z.infer<
  typeof GoogleAnalyticsAdminV1betaPropertySummarySchema
>

export const GoogleAnalyticsAdminV1betaAccountSummarySchema = z
  .object({
    account: z
      .string()
      .meta({
        description:
          'Resource name of account referred to by this account summary Format: accounts/{account_id} Example: "accounts/1000"',
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'Display name for the account referred to in this account summary.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Resource name for this account summary. Format: accountSummaries/{account_id} Example: "accountSummaries/1000"',
      })
      .exactOptional(),
    propertySummaries: z
      .array(GoogleAnalyticsAdminV1betaPropertySummarySchema)
      .meta({ description: 'List of summaries for child accounts of this account.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A virtual resource representing an overview of an account and all its child GA4 properties.',
  })

export type GoogleAnalyticsAdminV1betaAccountSummary = z.infer<
  typeof GoogleAnalyticsAdminV1betaAccountSummarySchema
>

export const GoogleAnalyticsAdminV1betaAcknowledgeUserDataCollectionRequestSchema = z
  .object({
    acknowledgement: z
      .string()
      .meta({
        description:
          'Required. An acknowledgement that the caller of this method understands the terms of user data collection. This field must contain the exact value: "I acknowledge that I have the necessary privacy disclosures and rights from my end users for the collection and processing of their data, including the association of such data with the visitation information Google Analytics collects from my site and/or app property."',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for AcknowledgeUserDataCollection RPC.' })

export type GoogleAnalyticsAdminV1betaAcknowledgeUserDataCollectionRequest = z.infer<
  typeof GoogleAnalyticsAdminV1betaAcknowledgeUserDataCollectionRequestSchema
>

export const GoogleAnalyticsAdminV1betaAcknowledgeUserDataCollectionResponseSchema = z
  .object({})
  .meta({ description: 'Response message for AcknowledgeUserDataCollection RPC.' })

export type GoogleAnalyticsAdminV1betaAcknowledgeUserDataCollectionResponse = z.infer<
  typeof GoogleAnalyticsAdminV1betaAcknowledgeUserDataCollectionResponseSchema
>

export const GoogleAnalyticsAdminV1betaArchiveCustomDimensionRequestSchema = z
  .object({})
  .meta({ description: 'Request message for ArchiveCustomDimension RPC.' })

export type GoogleAnalyticsAdminV1betaArchiveCustomDimensionRequest = z.infer<
  typeof GoogleAnalyticsAdminV1betaArchiveCustomDimensionRequestSchema
>

export const GoogleAnalyticsAdminV1betaArchiveCustomMetricRequestSchema = z
  .object({})
  .meta({ description: 'Request message for ArchiveCustomMetric RPC.' })

export type GoogleAnalyticsAdminV1betaArchiveCustomMetricRequest = z.infer<
  typeof GoogleAnalyticsAdminV1betaArchiveCustomMetricRequestSchema
>

export const GoogleAnalyticsAdminV1betaConversionEventSchema = z
  .object({
    createTime: z
      .string()
      .meta({
        description: 'Output only. Time when this conversion event was created in the property.',
        readOnly: true,
      })
      .exactOptional(),
    custom: z
      .boolean()
      .meta({
        description:
          'Output only. If set to true, this conversion event refers to a custom event. If set to false, this conversion event refers to a default event in GA. Default events typically have special meaning in GA. Default events are usually created for you by the GA system, but in some cases can be created by property admins. Custom events count towards the maximum number of custom conversion events that may be created per property.',
        readOnly: true,
      })
      .exactOptional(),
    deletable: z
      .boolean()
      .meta({
        description:
          'Output only. If set, this event can currently be deleted with DeleteConversionEvent.',
        readOnly: true,
      })
      .exactOptional(),
    eventName: z
      .string()
      .meta({
        description:
          "Immutable. The event name for this conversion event. Examples: 'click', 'purchase'",
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. Resource name of this conversion event. Format: properties/{property}/conversionEvents/{conversion_event}',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'A conversion event in a Google Analytics property.' })

export type GoogleAnalyticsAdminV1betaConversionEvent = z.infer<
  typeof GoogleAnalyticsAdminV1betaConversionEventSchema
>

export const GoogleAnalyticsAdminV1betaDataRetentionSettingsSchema = z
  .object({
    eventDataRetention: z
      .enum([
        'RETENTION_DURATION_UNSPECIFIED',
        'TWO_MONTHS',
        'FOURTEEN_MONTHS',
        'TWENTY_SIX_MONTHS',
        'THIRTY_EIGHT_MONTHS',
        'FIFTY_MONTHS',
      ])
      .meta({ description: 'The length of time that event-level data is retained.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. Resource name for this DataRetentionSetting resource. Format: properties/{property}/dataRetentionSettings',
        readOnly: true,
      })
      .exactOptional(),
    resetUserDataOnNewActivity: z
      .boolean()
      .meta({
        description:
          'If true, reset the retention period for the user identifier with every event from that user.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Settings values for data retention. This is a singleton resource.' })

export type GoogleAnalyticsAdminV1betaDataRetentionSettings = z.infer<
  typeof GoogleAnalyticsAdminV1betaDataRetentionSettingsSchema
>

export const GoogleAnalyticsAdminV1betaDataStreamAndroidAppStreamDataSchema = z
  .object({
    firebaseAppId: z
      .string()
      .meta({
        description:
          'Output only. ID of the corresponding Android app in Firebase, if any. This ID can change if the Android app is deleted and recreated.',
        readOnly: true,
      })
      .exactOptional(),
    packageName: z
      .string()
      .meta({
        description:
          'Immutable. The package name for the app being measured. Example: "com.example.myandroidapp"',
      })
      .exactOptional(),
  })
  .meta({ description: 'Data specific to Android app streams.' })

export type GoogleAnalyticsAdminV1betaDataStreamAndroidAppStreamData = z.infer<
  typeof GoogleAnalyticsAdminV1betaDataStreamAndroidAppStreamDataSchema
>

export const GoogleAnalyticsAdminV1betaDataStreamIosAppStreamDataSchema = z
  .object({
    bundleId: z
      .string()
      .meta({
        description:
          'Required. Immutable. The Apple App Store Bundle ID for the app Example: "com.example.myiosapp"',
      })
      .exactOptional(),
    firebaseAppId: z
      .string()
      .meta({
        description:
          'Output only. ID of the corresponding iOS app in Firebase, if any. This ID can change if the iOS app is deleted and recreated.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Data specific to iOS app streams.' })

export type GoogleAnalyticsAdminV1betaDataStreamIosAppStreamData = z.infer<
  typeof GoogleAnalyticsAdminV1betaDataStreamIosAppStreamDataSchema
>

export const GoogleAnalyticsAdminV1betaDataStreamWebStreamDataSchema = z
  .object({
    defaultUri: z
      .string()
      .meta({
        description:
          'Immutable. Domain name of the web app being measured, or empty. Example: "http://www.google.com", "https://www.google.com"',
      })
      .exactOptional(),
    firebaseAppId: z
      .string()
      .meta({
        description:
          'Output only. ID of the corresponding web app in Firebase, if any. This ID can change if the web app is deleted and recreated.',
        readOnly: true,
      })
      .exactOptional(),
    measurementId: z
      .string()
      .meta({
        description:
          'Output only. Analytics "Measurement ID", without the "G-" prefix. Example: "G-1A2BCD345E" would just be "1A2BCD345E"',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Data specific to web streams.' })

export type GoogleAnalyticsAdminV1betaDataStreamWebStreamData = z.infer<
  typeof GoogleAnalyticsAdminV1betaDataStreamWebStreamDataSchema
>

export const GoogleAnalyticsAdminV1betaDataStreamSchema = z
  .object({
    androidAppStreamData: GoogleAnalyticsAdminV1betaDataStreamAndroidAppStreamDataSchema.meta({
      description:
        'Data specific to Android app streams. Must be populated if type is ANDROID_APP_DATA_STREAM.',
    }).exactOptional(),
    createTime: z
      .string()
      .meta({
        description: 'Output only. Time when this stream was originally created.',
        readOnly: true,
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'Human-readable display name for the Data Stream. Required for web data streams. The max allowed display name length is 255 UTF-16 code units.',
      })
      .exactOptional(),
    iosAppStreamData: GoogleAnalyticsAdminV1betaDataStreamIosAppStreamDataSchema.meta({
      description:
        'Data specific to iOS app streams. Must be populated if type is IOS_APP_DATA_STREAM.',
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. Resource name of this Data Stream. Format: properties/{property_id}/dataStreams/{stream_id} Example: "properties/1000/dataStreams/2000"',
        readOnly: true,
      })
      .exactOptional(),
    type: z
      .enum([
        'DATA_STREAM_TYPE_UNSPECIFIED',
        'WEB_DATA_STREAM',
        'ANDROID_APP_DATA_STREAM',
        'IOS_APP_DATA_STREAM',
      ])
      .meta({ description: 'Required. Immutable. The type of this DataStream resource.' })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. Time when stream payload fields were last updated.',
        readOnly: true,
      })
      .exactOptional(),
    webStreamData: GoogleAnalyticsAdminV1betaDataStreamWebStreamDataSchema.meta({
      description: 'Data specific to web streams. Must be populated if type is WEB_DATA_STREAM.',
    }).exactOptional(),
  })
  .meta({ description: 'A resource message representing a data stream.' })

export type GoogleAnalyticsAdminV1betaDataStream = z.infer<
  typeof GoogleAnalyticsAdminV1betaDataStreamSchema
>

export const GoogleAnalyticsAdminV1betaFirebaseLinkSchema = z
  .object({
    createTime: z
      .string()
      .meta({
        description: 'Output only. Time when this FirebaseLink was originally created.',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'Output only. Example format: properties/1234/firebaseLinks/5678',
        readOnly: true,
      })
      .exactOptional(),
    project: z
      .string()
      .meta({
        description:
          "Immutable. Firebase project resource name. When creating a FirebaseLink, you may provide this resource name using either a project number or project ID. Once this resource has been created, returned FirebaseLinks will always have a project_name that contains a project number. Format: 'projects/{project number}' Example: 'projects/1234'",
      })
      .exactOptional(),
  })
  .meta({ description: 'A link between a GA4 property and a Firebase project.' })

export type GoogleAnalyticsAdminV1betaFirebaseLink = z.infer<
  typeof GoogleAnalyticsAdminV1betaFirebaseLinkSchema
>

export const GoogleAnalyticsAdminV1betaGoogleAdsLinkSchema = z
  .object({
    adsPersonalizationEnabled: z
      .boolean()
      .meta({
        description:
          'Enable personalized advertising features with this integration. Automatically publish my Google Analytics audience lists and Google Analytics remarketing events/parameters to the linked Google Ads account. If this field is not set on create/update, it will be defaulted to true.',
      })
      .exactOptional(),
    canManageClients: z
      .boolean()
      .meta({
        description: 'Output only. If true, this link is for a Google Ads manager account.',
        readOnly: true,
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({
        description: 'Output only. Time when this link was originally created.',
        readOnly: true,
      })
      .exactOptional(),
    creatorEmailAddress: z
      .string()
      .meta({
        description:
          "Output only. Email address of the user that created the link. An empty string will be returned if the email address can't be retrieved.",
        readOnly: true,
      })
      .exactOptional(),
    customerId: z
      .string()
      .meta({ description: 'Immutable. Google Ads customer ID.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. Format: properties/{propertyId}/googleAdsLinks/{googleAdsLinkId} Note: googleAdsLinkId is not the Google Ads customer ID.',
        readOnly: true,
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'Output only. Time when this link was last updated.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A link between a GA4 property and a Google Ads account.' })

export type GoogleAnalyticsAdminV1betaGoogleAdsLink = z.infer<
  typeof GoogleAnalyticsAdminV1betaGoogleAdsLinkSchema
>

export const GoogleAnalyticsAdminV1betaMeasurementProtocolSecretSchema = z
  .object({
    displayName: z
      .string()
      .meta({ description: 'Required. Human-readable display name for this secret.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. Resource name of this secret. This secret may be a child of any type of stream. Format: properties/{property}/dataStreams/{dataStream}/measurementProtocolSecrets/{measurementProtocolSecret}',
        readOnly: true,
      })
      .exactOptional(),
    secretValue: z
      .string()
      .meta({
        description:
          "Output only. The measurement protocol secret value. Pass this value to the api_secret field of the Measurement Protocol API when sending hits to this secret's parent property.",
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'A secret value used for sending hits to Measurement Protocol.' })

export type GoogleAnalyticsAdminV1betaMeasurementProtocolSecret = z.infer<
  typeof GoogleAnalyticsAdminV1betaMeasurementProtocolSecretSchema
>

export const GoogleAnalyticsAdminV1betaPropertySchema = z
  .object({
    account: z
      .string()
      .meta({
        description:
          'Immutable. The resource name of the parent account Format: accounts/{account_id} Example: "accounts/123"',
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({
        description: 'Output only. Time when the entity was originally created.',
        readOnly: true,
      })
      .exactOptional(),
    currencyCode: z
      .string()
      .meta({
        description:
          'The currency type used in reports involving monetary values. Format: https://en.wikipedia.org/wiki/ISO_4217 Examples: "USD", "EUR", "JPY"',
      })
      .exactOptional(),
    deleteTime: z
      .string()
      .meta({
        description:
          'Output only. If set, the time at which this property was trashed. If not set, then this property is not currently in the trash can.',
        readOnly: true,
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'Required. Human-readable display name for this property. The max allowed display name length is 100 UTF-16 code units.',
      })
      .exactOptional(),
    expireTime: z
      .string()
      .meta({
        description:
          'Output only. If set, the time at which this trashed property will be permanently deleted. If not set, then this property is not currently in the trash can and is not slated to be deleted.',
        readOnly: true,
      })
      .exactOptional(),
    industryCategory: z
      .enum([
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
      ])
      .meta({
        description: 'Industry associated with this property Example: AUTOMOTIVE, FOOD_AND_DRINK',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. Resource name of this property. Format: properties/{property_id} Example: "properties/1000"',
        readOnly: true,
      })
      .exactOptional(),
    parent: z
      .string()
      .meta({
        description:
          'Immutable. Resource name of this property\'s logical parent. Note: The Property-Moving UI can be used to change the parent. Format: accounts/{account}, properties/{property} Example: "accounts/100", "properties/101"',
      })
      .exactOptional(),
    propertyType: z
      .enum([
        'PROPERTY_TYPE_UNSPECIFIED',
        'PROPERTY_TYPE_ORDINARY',
        'PROPERTY_TYPE_SUBPROPERTY',
        'PROPERTY_TYPE_ROLLUP',
      ])
      .meta({
        description:
          'Immutable. The property type for this Property resource. When creating a property, if the type is "PROPERTY_TYPE_UNSPECIFIED", then "ORDINARY_PROPERTY" will be implied. "SUBPROPERTY" and "ROLLUP_PROPERTY" types cannot yet be created with the Google Analytics Admin API.',
      })
      .exactOptional(),
    serviceLevel: z
      .enum(['SERVICE_LEVEL_UNSPECIFIED', 'GOOGLE_ANALYTICS_STANDARD', 'GOOGLE_ANALYTICS_360'])
      .meta({
        description:
          'Output only. The Google Analytics service level that applies to this property.',
        readOnly: true,
      })
      .exactOptional(),
    timeZone: z
      .string()
      .meta({
        description:
          'Required. Reporting Time Zone, used as the day boundary for reports, regardless of where the data originates. If the time zone honors DST, Analytics will automatically adjust for the changes. NOTE: Changing the time zone only affects data going forward, and is not applied retroactively. Format: https://www.iana.org/time-zones Example: "America/Los_Angeles"',
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. Time when entity payload fields were last updated.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'A resource message representing a Google Analytics GA4 property.' })

export type GoogleAnalyticsAdminV1betaProperty = z.infer<
  typeof GoogleAnalyticsAdminV1betaPropertySchema
>

export const GoogleAnalyticsAdminV1betaChangeHistoryChangeChangeHistoryResourceSchema = z
  .object({
    account: GoogleAnalyticsAdminV1betaAccountSchema.meta({
      description: 'A snapshot of an Account resource in change history.',
    }).exactOptional(),
    conversionEvent: GoogleAnalyticsAdminV1betaConversionEventSchema.meta({
      description: 'A snapshot of a ConversionEvent resource in change history.',
    }).exactOptional(),
    dataRetentionSettings: GoogleAnalyticsAdminV1betaDataRetentionSettingsSchema.meta({
      description: 'A snapshot of a data retention settings resource in change history.',
    }).exactOptional(),
    dataStream: GoogleAnalyticsAdminV1betaDataStreamSchema.meta({
      description: 'A snapshot of a DataStream resource in change history.',
    }).exactOptional(),
    firebaseLink: GoogleAnalyticsAdminV1betaFirebaseLinkSchema.meta({
      description: 'A snapshot of a FirebaseLink resource in change history.',
    }).exactOptional(),
    googleAdsLink: GoogleAnalyticsAdminV1betaGoogleAdsLinkSchema.meta({
      description: 'A snapshot of a GoogleAdsLink resource in change history.',
    }).exactOptional(),
    measurementProtocolSecret: GoogleAnalyticsAdminV1betaMeasurementProtocolSecretSchema.meta({
      description: 'A snapshot of a MeasurementProtocolSecret resource in change history.',
    }).exactOptional(),
    property: GoogleAnalyticsAdminV1betaPropertySchema.meta({
      description: 'A snapshot of a Property resource in change history.',
    }).exactOptional(),
  })
  .meta({
    description:
      'A snapshot of a resource as before or after the result of a change in change history.',
  })

export type GoogleAnalyticsAdminV1betaChangeHistoryChangeChangeHistoryResource = z.infer<
  typeof GoogleAnalyticsAdminV1betaChangeHistoryChangeChangeHistoryResourceSchema
>

export const GoogleAnalyticsAdminV1betaChangeHistoryChangeSchema = z
  .object({
    action: z
      .enum(['ACTION_TYPE_UNSPECIFIED', 'CREATED', 'UPDATED', 'DELETED'])
      .meta({ description: 'The type of action that changed this resource.' })
      .exactOptional(),
    resource: z
      .string()
      .meta({
        description: 'Resource name of the resource whose changes are described by this entry.',
      })
      .exactOptional(),
    resourceAfterChange:
      GoogleAnalyticsAdminV1betaChangeHistoryChangeChangeHistoryResourceSchema.meta({
        description:
          'Resource contents from after the change was made. If this resource was deleted in this change, this field will be missing.',
      }).exactOptional(),
    resourceBeforeChange:
      GoogleAnalyticsAdminV1betaChangeHistoryChangeChangeHistoryResourceSchema.meta({
        description:
          'Resource contents from before the change was made. If this resource was created in this change, this field will be missing.',
      }).exactOptional(),
  })
  .meta({ description: 'A description of a change to a single Google Analytics resource.' })

export type GoogleAnalyticsAdminV1betaChangeHistoryChange = z.infer<
  typeof GoogleAnalyticsAdminV1betaChangeHistoryChangeSchema
>

export const GoogleAnalyticsAdminV1betaChangeHistoryEventSchema = z
  .object({
    actorType: z
      .enum(['ACTOR_TYPE_UNSPECIFIED', 'USER', 'SYSTEM', 'SUPPORT'])
      .meta({ description: 'The type of actor that made this change.' })
      .exactOptional(),
    changeTime: z.string().meta({ description: 'Time when change was made.' }).exactOptional(),
    changes: z
      .array(GoogleAnalyticsAdminV1betaChangeHistoryChangeSchema)
      .meta({
        description:
          'A list of changes made in this change history event that fit the filters specified in SearchChangeHistoryEventsRequest.',
      })
      .exactOptional(),
    changesFiltered: z
      .boolean()
      .meta({
        description:
          'If true, then the list of changes returned was filtered, and does not represent all changes that occurred in this event.',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'ID of this change history event. This ID is unique across Google Analytics.',
      })
      .exactOptional(),
    userActorEmail: z
      .string()
      .meta({
        description:
          'Email address of the Google account that made the change. This will be a valid email address if the actor field is set to USER, and empty otherwise. Google accounts that have been deleted will cause an error.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A set of changes within a Google Analytics account or its child properties that resulted from the same cause. Common causes would be updates made in the Google Analytics UI, changes from customer support, or automatic Google Analytics system changes.',
  })

export type GoogleAnalyticsAdminV1betaChangeHistoryEvent = z.infer<
  typeof GoogleAnalyticsAdminV1betaChangeHistoryEventSchema
>

export const GoogleAnalyticsAdminV1betaCustomDimensionSchema = z
  .object({
    description: z
      .string()
      .meta({
        description:
          'Optional. Description for this custom dimension. Max length of 150 characters.',
      })
      .exactOptional(),
    disallowAdsPersonalization: z
      .boolean()
      .meta({
        description:
          'Optional. If set to true, sets this dimension as NPA and excludes it from ads personalization. This is currently only supported by user-scoped custom dimensions.',
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'Required. Display name for this custom dimension as shown in the Analytics UI. Max length of 82 characters, alphanumeric plus space and underscore starting with a letter. Legacy system-generated display names may contain square brackets, but updates to this field will never permit square brackets.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. Resource name for this CustomDimension resource. Format: properties/{property}/customDimensions/{customDimension}',
        readOnly: true,
      })
      .exactOptional(),
    parameterName: z
      .string()
      .meta({
        description:
          'Required. Immutable. Tagging parameter name for this custom dimension. If this is a user-scoped dimension, then this is the user property name. If this is an event-scoped dimension, then this is the event parameter name. If this is an item-scoped dimension, then this is the parameter name found in the eCommerce items array. May only contain alphanumeric and underscore characters, starting with a letter. Max length of 24 characters for user-scoped dimensions, 40 characters for event-scoped dimensions.',
      })
      .exactOptional(),
    scope: z
      .enum(['DIMENSION_SCOPE_UNSPECIFIED', 'EVENT', 'USER', 'ITEM'])
      .meta({ description: 'Required. Immutable. The scope of this dimension.' })
      .exactOptional(),
  })
  .meta({ description: 'A definition for a CustomDimension.' })

export type GoogleAnalyticsAdminV1betaCustomDimension = z.infer<
  typeof GoogleAnalyticsAdminV1betaCustomDimensionSchema
>

export const GoogleAnalyticsAdminV1betaCustomMetricSchema = z
  .object({
    description: z
      .string()
      .meta({
        description:
          'Optional. Description for this custom dimension. Max length of 150 characters.',
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'Required. Display name for this custom metric as shown in the Analytics UI. Max length of 82 characters, alphanumeric plus space and underscore starting with a letter. Legacy system-generated display names may contain square brackets, but updates to this field will never permit square brackets.',
      })
      .exactOptional(),
    measurementUnit: z
      .enum([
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
      ])
      .meta({ description: "Required. The type for the custom metric's value." })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. Resource name for this CustomMetric resource. Format: properties/{property}/customMetrics/{customMetric}',
        readOnly: true,
      })
      .exactOptional(),
    parameterName: z
      .string()
      .meta({
        description:
          'Required. Immutable. Tagging name for this custom metric. If this is an event-scoped metric, then this is the event parameter name. May only contain alphanumeric and underscore charactes, starting with a letter. Max length of 40 characters for event-scoped metrics.',
      })
      .exactOptional(),
    restrictedMetricType: z
      .array(z.enum(['RESTRICTED_METRIC_TYPE_UNSPECIFIED', 'COST_DATA', 'REVENUE_DATA']))
      .meta({
        description:
          'Optional. Types of restricted data that this metric may contain. Required for metrics with CURRENCY measurement unit. Must be empty for metrics with a non-CURRENCY measurement unit.',
      })
      .exactOptional(),
    scope: z
      .enum(['METRIC_SCOPE_UNSPECIFIED', 'EVENT'])
      .meta({ description: 'Required. Immutable. The scope of this custom metric.' })
      .exactOptional(),
  })
  .meta({ description: 'A definition for a custom metric.' })

export type GoogleAnalyticsAdminV1betaCustomMetric = z.infer<
  typeof GoogleAnalyticsAdminV1betaCustomMetricSchema
>

export const GoogleAnalyticsAdminV1betaDataSharingSettingsSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'Output only. Resource name. Format: accounts/{account}/dataSharingSettings Example: "accounts/1000/dataSharingSettings"',
        readOnly: true,
      })
      .exactOptional(),
    sharingWithGoogleAnySalesEnabled: z
      .boolean()
      .meta({
        description:
          'Allows any of Google sales to access the data in order to suggest configuration changes to improve results.',
      })
      .exactOptional(),
    sharingWithGoogleAssignedSalesEnabled: z
      .boolean()
      .meta({
        description:
          'Allows Google sales teams that are assigned to the customer to access the data in order to suggest configuration changes to improve results. Sales team restrictions still apply when enabled.',
      })
      .exactOptional(),
    sharingWithGoogleProductsEnabled: z
      .boolean()
      .meta({
        description: 'Allows Google to use the data to improve other Google products or services.',
      })
      .exactOptional(),
    sharingWithGoogleSupportEnabled: z
      .boolean()
      .meta({
        description:
          'Allows Google support to access the data in order to help troubleshoot issues.',
      })
      .exactOptional(),
    sharingWithOthersEnabled: z
      .boolean()
      .meta({
        description: 'Allows Google to share the data anonymously in aggregate form with others.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A resource message representing data sharing settings of a Google Analytics account.',
  })

export type GoogleAnalyticsAdminV1betaDataSharingSettings = z.infer<
  typeof GoogleAnalyticsAdminV1betaDataSharingSettingsSchema
>

export const GoogleAnalyticsAdminV1betaListAccountSummariesResponseSchema = z
  .object({
    accountSummaries: z
      .array(GoogleAnalyticsAdminV1betaAccountSummarySchema)
      .meta({ description: 'Account summaries of all accounts the caller has access to.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for ListAccountSummaries RPC.' })

export type GoogleAnalyticsAdminV1betaListAccountSummariesResponse = z.infer<
  typeof GoogleAnalyticsAdminV1betaListAccountSummariesResponseSchema
>

export const GoogleAnalyticsAdminV1betaListAccountsResponseSchema = z
  .object({
    accounts: z
      .array(GoogleAnalyticsAdminV1betaAccountSchema)
      .meta({ description: 'Results that were accessible to the caller.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for ListAccounts RPC.' })

export type GoogleAnalyticsAdminV1betaListAccountsResponse = z.infer<
  typeof GoogleAnalyticsAdminV1betaListAccountsResponseSchema
>

export const GoogleAnalyticsAdminV1betaListConversionEventsResponseSchema = z
  .object({
    conversionEvents: z
      .array(GoogleAnalyticsAdminV1betaConversionEventSchema)
      .meta({ description: 'The requested conversion events' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for ListConversionEvents RPC.' })

export type GoogleAnalyticsAdminV1betaListConversionEventsResponse = z.infer<
  typeof GoogleAnalyticsAdminV1betaListConversionEventsResponseSchema
>

export const GoogleAnalyticsAdminV1betaListCustomDimensionsResponseSchema = z
  .object({
    customDimensions: z
      .array(GoogleAnalyticsAdminV1betaCustomDimensionSchema)
      .meta({ description: 'List of CustomDimensions.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for ListCustomDimensions RPC.' })

export type GoogleAnalyticsAdminV1betaListCustomDimensionsResponse = z.infer<
  typeof GoogleAnalyticsAdminV1betaListCustomDimensionsResponseSchema
>

export const GoogleAnalyticsAdminV1betaListCustomMetricsResponseSchema = z
  .object({
    customMetrics: z
      .array(GoogleAnalyticsAdminV1betaCustomMetricSchema)
      .meta({ description: 'List of CustomMetrics.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for ListCustomMetrics RPC.' })

export type GoogleAnalyticsAdminV1betaListCustomMetricsResponse = z.infer<
  typeof GoogleAnalyticsAdminV1betaListCustomMetricsResponseSchema
>

export const GoogleAnalyticsAdminV1betaListDataStreamsResponseSchema = z
  .object({
    dataStreams: z
      .array(GoogleAnalyticsAdminV1betaDataStreamSchema)
      .meta({ description: 'List of DataStreams.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for ListDataStreams RPC.' })

export type GoogleAnalyticsAdminV1betaListDataStreamsResponse = z.infer<
  typeof GoogleAnalyticsAdminV1betaListDataStreamsResponseSchema
>

export const GoogleAnalyticsAdminV1betaListFirebaseLinksResponseSchema = z
  .object({
    firebaseLinks: z
      .array(GoogleAnalyticsAdminV1betaFirebaseLinkSchema)
      .meta({ description: 'List of FirebaseLinks. This will have at most one value.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages. Currently, Google Analytics supports only one FirebaseLink per property, so this will never be populated.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for ListFirebaseLinks RPC' })

export type GoogleAnalyticsAdminV1betaListFirebaseLinksResponse = z.infer<
  typeof GoogleAnalyticsAdminV1betaListFirebaseLinksResponseSchema
>

export const GoogleAnalyticsAdminV1betaListGoogleAdsLinksResponseSchema = z
  .object({
    googleAdsLinks: z
      .array(GoogleAnalyticsAdminV1betaGoogleAdsLinkSchema)
      .meta({ description: 'List of GoogleAdsLinks.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for ListGoogleAdsLinks RPC.' })

export type GoogleAnalyticsAdminV1betaListGoogleAdsLinksResponse = z.infer<
  typeof GoogleAnalyticsAdminV1betaListGoogleAdsLinksResponseSchema
>

export const GoogleAnalyticsAdminV1betaListMeasurementProtocolSecretsResponseSchema = z
  .object({
    measurementProtocolSecrets: z
      .array(GoogleAnalyticsAdminV1betaMeasurementProtocolSecretSchema)
      .meta({ description: 'A list of secrets for the parent stream specified in the request.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for ListMeasurementProtocolSecret RPC' })

export type GoogleAnalyticsAdminV1betaListMeasurementProtocolSecretsResponse = z.infer<
  typeof GoogleAnalyticsAdminV1betaListMeasurementProtocolSecretsResponseSchema
>

export const GoogleAnalyticsAdminV1betaListPropertiesResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
    properties: z
      .array(GoogleAnalyticsAdminV1betaPropertySchema)
      .meta({
        description: 'Results that matched the filter criteria and were accessible to the caller.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for ListProperties RPC.' })

export type GoogleAnalyticsAdminV1betaListPropertiesResponse = z.infer<
  typeof GoogleAnalyticsAdminV1betaListPropertiesResponseSchema
>

export const GoogleAnalyticsAdminV1betaProvisionAccountTicketRequestSchema = z
  .object({
    account: GoogleAnalyticsAdminV1betaAccountSchema.meta({
      description: 'The account to create.',
    }).exactOptional(),
    redirectUri: z
      .string()
      .meta({
        description:
          'Redirect URI where the user will be sent after accepting Terms of Service. Must be configured in Cloud Console as a Redirect URI.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for ProvisionAccountTicket RPC.' })

export type GoogleAnalyticsAdminV1betaProvisionAccountTicketRequest = z.infer<
  typeof GoogleAnalyticsAdminV1betaProvisionAccountTicketRequestSchema
>

export const GoogleAnalyticsAdminV1betaProvisionAccountTicketResponseSchema = z
  .object({
    accountTicketId: z
      .string()
      .meta({ description: 'The param to be passed in the ToS link.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for ProvisionAccountTicket RPC.' })

export type GoogleAnalyticsAdminV1betaProvisionAccountTicketResponse = z.infer<
  typeof GoogleAnalyticsAdminV1betaProvisionAccountTicketResponseSchema
>

export const GoogleAnalyticsAdminV1betaRunAccessReportRequestSchema = z
  .object({
    dateRanges: z
      .array(GoogleAnalyticsAdminV1betaAccessDateRangeSchema)
      .meta({
        description:
          'Date ranges of access records to read. If multiple date ranges are requested, each response row will contain a zero based date range index. If two date ranges overlap, the access records for the overlapping days is included in the response rows for both date ranges. Requests are allowed up to 2 date ranges.',
      })
      .exactOptional(),
    dimensionFilter: GoogleAnalyticsAdminV1betaAccessFilterExpressionSchema.meta({
      description:
        'Dimension filters let you restrict report response to specific dimension values which match the filter. For example, filtering on access records of a single user. To learn more, see [Fundamentals of Dimension Filters](https://developers.google.com/analytics/devguides/reporting/data/v1/basics#dimension_filters) for examples. Metrics cannot be used in this filter.',
    }).exactOptional(),
    dimensions: z
      .array(GoogleAnalyticsAdminV1betaAccessDimensionSchema)
      .meta({
        description:
          'The dimensions requested and displayed in the response. Requests are allowed up to 9 dimensions.',
      })
      .exactOptional(),
    limit: z
      .string()
      .meta({
        description:
          "The number of rows to return. If unspecified, 10,000 rows are returned. The API returns a maximum of 100,000 rows per request, no matter how many you ask for. `limit` must be positive. The API may return fewer rows than the requested `limit`, if there aren't as many remaining rows as the `limit`. For instance, there are fewer than 300 possible values for the dimension `country`, so when reporting on only `country`, you can't get more than 300 rows, even if you set `limit` to a higher value. To learn more about this pagination parameter, see [Pagination](https://developers.google.com/analytics/devguides/reporting/data/v1/basics#pagination).",
      })
      .exactOptional(),
    metricFilter: GoogleAnalyticsAdminV1betaAccessFilterExpressionSchema.meta({
      description:
        "Metric filters allow you to restrict report response to specific metric values which match the filter. Metric filters are applied after aggregating the report's rows, similar to SQL having-clause. Dimensions cannot be used in this filter.",
    }).exactOptional(),
    metrics: z
      .array(GoogleAnalyticsAdminV1betaAccessMetricSchema)
      .meta({
        description:
          'The metrics requested and displayed in the response. Requests are allowed up to 10 metrics.',
      })
      .exactOptional(),
    offset: z
      .string()
      .meta({
        description:
          'The row count of the start row. The first row is counted as row 0. If offset is unspecified, it is treated as 0. If offset is zero, then this method will return the first page of results with `limit` entries. To learn more about this pagination parameter, see [Pagination](https://developers.google.com/analytics/devguides/reporting/data/v1/basics#pagination).',
      })
      .exactOptional(),
    orderBys: z
      .array(GoogleAnalyticsAdminV1betaAccessOrderBySchema)
      .meta({ description: 'Specifies how rows are ordered in the response.' })
      .exactOptional(),
    returnEntityQuota: z
      .boolean()
      .meta({
        description:
          "Toggles whether to return the current state of this Analytics Property's quota. Quota is returned in [AccessQuota](#AccessQuota). For account-level requests, this field must be false.",
      })
      .exactOptional(),
    timeZone: z
      .string()
      .meta({
        description:
          'This request\'s time zone if specified. If unspecified, the property\'s time zone is used. The request\'s time zone is used to interpret the start & end dates of the report. Formatted as strings from the IANA Time Zone database (https://www.iana.org/time-zones); for example "America/New_York" or "Asia/Tokyo".',
      })
      .exactOptional(),
  })
  .meta({ description: 'The request for a Data Access Record Report.' })

export type GoogleAnalyticsAdminV1betaRunAccessReportRequest = z.infer<
  typeof GoogleAnalyticsAdminV1betaRunAccessReportRequestSchema
>

export const GoogleAnalyticsAdminV1betaRunAccessReportResponseSchema = z
  .object({
    dimensionHeaders: z
      .array(GoogleAnalyticsAdminV1betaAccessDimensionHeaderSchema)
      .meta({
        description:
          'The header for a column in the report that corresponds to a specific dimension. The number of DimensionHeaders and ordering of DimensionHeaders matches the dimensions present in rows.',
      })
      .exactOptional(),
    metricHeaders: z
      .array(GoogleAnalyticsAdminV1betaAccessMetricHeaderSchema)
      .meta({
        description:
          'The header for a column in the report that corresponds to a specific metric. The number of MetricHeaders and ordering of MetricHeaders matches the metrics present in rows.',
      })
      .exactOptional(),
    quota: GoogleAnalyticsAdminV1betaAccessQuotaSchema.meta({
      description:
        "The quota state for this Analytics property including this request. This field doesn't work with account-level requests.",
    }).exactOptional(),
    rowCount: z
      .int32()
      .meta({
        description:
          'The total number of rows in the query result. `rowCount` is independent of the number of rows returned in the response, the `limit` request parameter, and the `offset` request parameter. For example if a query returns 175 rows and includes `limit` of 50 in the API request, the response will contain `rowCount` of 175 but only 50 rows. To learn more about this pagination parameter, see [Pagination](https://developers.google.com/analytics/devguides/reporting/data/v1/basics#pagination).',
      })
      .exactOptional(),
    rows: z
      .array(GoogleAnalyticsAdminV1betaAccessRowSchema)
      .meta({
        description: 'Rows of dimension value combinations and metric values in the report.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The customized Data Access Record Report response.' })

export type GoogleAnalyticsAdminV1betaRunAccessReportResponse = z.infer<
  typeof GoogleAnalyticsAdminV1betaRunAccessReportResponseSchema
>

export const GoogleAnalyticsAdminV1betaSearchChangeHistoryEventsRequestSchema = z
  .object({
    action: z
      .array(z.enum(['ACTION_TYPE_UNSPECIFIED', 'CREATED', 'UPDATED', 'DELETED']))
      .meta({
        description:
          'Optional. If set, only return changes that match one or more of these types of actions.',
      })
      .exactOptional(),
    actorEmail: z
      .array(z.string())
      .meta({
        description:
          'Optional. If set, only return changes if they are made by a user in this list.',
      })
      .exactOptional(),
    earliestChangeTime: z
      .string()
      .meta({
        description: 'Optional. If set, only return changes made after this time (inclusive).',
      })
      .exactOptional(),
    latestChangeTime: z
      .string()
      .meta({
        description: 'Optional. If set, only return changes made before this time (inclusive).',
      })
      .exactOptional(),
    pageSize: z
      .int32()
      .meta({
        description:
          'Optional. The maximum number of ChangeHistoryEvent items to return. The service may return fewer than this value, even if there are additional pages. If unspecified, at most 50 items will be returned. The maximum value is 200 (higher values will be coerced to the maximum).',
      })
      .exactOptional(),
    pageToken: z
      .string()
      .meta({
        description:
          'Optional. A page token, received from a previous `SearchChangeHistoryEvents` call. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to `SearchChangeHistoryEvents` must match the call that provided the page token.',
      })
      .exactOptional(),
    property: z
      .string()
      .meta({
        description:
          'Optional. Resource name for a child property. If set, only return changes made to this property or its child resources.',
      })
      .exactOptional(),
    resourceType: z
      .array(
        z.enum([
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
      )
      .meta({
        description:
          'Optional. If set, only return changes if they are for a resource that matches at least one of these types.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for SearchChangeHistoryEvents RPC.' })

export type GoogleAnalyticsAdminV1betaSearchChangeHistoryEventsRequest = z.infer<
  typeof GoogleAnalyticsAdminV1betaSearchChangeHistoryEventsRequestSchema
>

export const GoogleAnalyticsAdminV1betaSearchChangeHistoryEventsResponseSchema = z
  .object({
    changeHistoryEvents: z
      .array(GoogleAnalyticsAdminV1betaChangeHistoryEventSchema)
      .meta({ description: 'Results that were accessible to the caller.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for SearchAccounts RPC.' })

export type GoogleAnalyticsAdminV1betaSearchChangeHistoryEventsResponse = z.infer<
  typeof GoogleAnalyticsAdminV1betaSearchChangeHistoryEventsResponseSchema
>

export const GoogleProtobufEmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type GoogleProtobufEmpty = z.infer<typeof GoogleProtobufEmptySchema>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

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
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleAnalyticsAdminV1betaListAccountSummariesResponseSchema,
})

export const getV1betaAccountsHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    showDeleted: z.stringbool().exactOptional(),
  }),
  response: GoogleAnalyticsAdminV1betaListAccountsResponseSchema,
})

export const postV1betaAccountsProvisionAccountTicketHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleAnalyticsAdminV1betaProvisionAccountTicketRequestSchema,
  response: GoogleAnalyticsAdminV1betaProvisionAccountTicketResponseSchema,
})

export const getV1betaPropertiesHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    showDeleted: z.stringbool().exactOptional(),
  }),
  response: GoogleAnalyticsAdminV1betaListPropertiesResponseSchema,
})

export const postV1betaPropertiesHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleAnalyticsAdminV1betaPropertySchema,
  response: GoogleAnalyticsAdminV1betaPropertySchema,
})

export const postV1betaAccountSearchChangeHistoryEventsHandler = defineHandler({
  param: z.object({ account: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleAnalyticsAdminV1betaSearchChangeHistoryEventsRequestSchema,
  response: GoogleAnalyticsAdminV1betaSearchChangeHistoryEventsResponseSchema,
})

export const postV1betaEntityRunAccessReportHandler = defineHandler({
  param: z.object({ entity: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleAnalyticsAdminV1betaRunAccessReportRequestSchema,
  response: GoogleAnalyticsAdminV1betaRunAccessReportResponseSchema,
})

export const getV1betaNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: GoogleAnalyticsAdminV1betaMeasurementProtocolSecretSchema,
})

export const deleteV1betaNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: GoogleProtobufEmptySchema,
})

export const patchV1betaNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    updateMask: z.string().exactOptional(),
  }),
  json: GoogleAnalyticsAdminV1betaGoogleAdsLinkSchema,
  response: GoogleAnalyticsAdminV1betaGoogleAdsLinkSchema,
})

export const postV1betaNameArchiveHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleAnalyticsAdminV1betaArchiveCustomMetricRequestSchema,
  response: GoogleProtobufEmptySchema,
})

export const getV1betaParentConversionEventsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleAnalyticsAdminV1betaListConversionEventsResponseSchema,
})

export const postV1betaParentConversionEventsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleAnalyticsAdminV1betaConversionEventSchema,
  response: GoogleAnalyticsAdminV1betaConversionEventSchema,
})

export const getV1betaParentCustomDimensionsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleAnalyticsAdminV1betaListCustomDimensionsResponseSchema,
})

export const postV1betaParentCustomDimensionsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleAnalyticsAdminV1betaCustomDimensionSchema,
  response: GoogleAnalyticsAdminV1betaCustomDimensionSchema,
})

export const getV1betaParentCustomMetricsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleAnalyticsAdminV1betaListCustomMetricsResponseSchema,
})

export const postV1betaParentCustomMetricsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleAnalyticsAdminV1betaCustomMetricSchema,
  response: GoogleAnalyticsAdminV1betaCustomMetricSchema,
})

export const getV1betaParentDataStreamsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleAnalyticsAdminV1betaListDataStreamsResponseSchema,
})

export const postV1betaParentDataStreamsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleAnalyticsAdminV1betaDataStreamSchema,
  response: GoogleAnalyticsAdminV1betaDataStreamSchema,
})

export const getV1betaParentFirebaseLinksHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleAnalyticsAdminV1betaListFirebaseLinksResponseSchema,
})

export const postV1betaParentFirebaseLinksHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleAnalyticsAdminV1betaFirebaseLinkSchema,
  response: GoogleAnalyticsAdminV1betaFirebaseLinkSchema,
})

export const getV1betaParentGoogleAdsLinksHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleAnalyticsAdminV1betaListGoogleAdsLinksResponseSchema,
})

export const postV1betaParentGoogleAdsLinksHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleAnalyticsAdminV1betaGoogleAdsLinkSchema,
  response: GoogleAnalyticsAdminV1betaGoogleAdsLinkSchema,
})

export const getV1betaParentMeasurementProtocolSecretsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleAnalyticsAdminV1betaListMeasurementProtocolSecretsResponseSchema,
})

export const postV1betaParentMeasurementProtocolSecretsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleAnalyticsAdminV1betaMeasurementProtocolSecretSchema,
  response: GoogleAnalyticsAdminV1betaMeasurementProtocolSecretSchema,
})

export const postV1betaPropertyAcknowledgeUserDataCollectionHandler = defineHandler({
  param: z.object({ property: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleAnalyticsAdminV1betaAcknowledgeUserDataCollectionRequestSchema,
  response: GoogleAnalyticsAdminV1betaAcknowledgeUserDataCollectionResponseSchema,
})
