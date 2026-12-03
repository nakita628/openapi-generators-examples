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

export const GoogleAnalyticsAdminV1betaNumericValueSchema = Type.Object(
  {
    doubleValue: Type.Optional(Type.Number({ description: 'Double value' })),
    int64Value: Type.Optional(Type.String({ description: 'Integer value' })),
  },
  { ref: 'GoogleAnalyticsAdminV1betaNumericValue', description: 'To represent a number.' },
)

export type GoogleAnalyticsAdminV1betaNumericValue = Static<
  typeof GoogleAnalyticsAdminV1betaNumericValueSchema
>

export const GoogleAnalyticsAdminV1betaAccessBetweenFilterSchema = Type.Object(
  {
    fromValue: Type.Optional(GoogleAnalyticsAdminV1betaNumericValueSchema),
    toValue: Type.Optional(GoogleAnalyticsAdminV1betaNumericValueSchema),
  },
  {
    ref: 'GoogleAnalyticsAdminV1betaAccessBetweenFilter',
    description: 'To express that the result needs to be between two numbers (inclusive).',
  },
)

export type GoogleAnalyticsAdminV1betaAccessBetweenFilter = Static<
  typeof GoogleAnalyticsAdminV1betaAccessBetweenFilterSchema
>

export const GoogleAnalyticsAdminV1betaAccessDateRangeSchema = Type.Object(
  {
    endDate: Type.Optional(
      Type.String({
        description:
          "The inclusive end date for the query in the format `YYYY-MM-DD`. Cannot be before `startDate`. The format `NdaysAgo`, `yesterday`, or `today` is also accepted, and in that case, the date is inferred based on the current time in the request's time zone.",
      }),
    ),
    startDate: Type.Optional(
      Type.String({
        description:
          "The inclusive start date for the query in the format `YYYY-MM-DD`. Cannot be after `endDate`. The format `NdaysAgo`, `yesterday`, or `today` is also accepted, and in that case, the date is inferred based on the current time in the request's time zone.",
      }),
    ),
  },
  {
    ref: 'GoogleAnalyticsAdminV1betaAccessDateRange',
    description: 'A contiguous range of days: startDate, startDate + 1, ..., endDate.',
  },
)

export type GoogleAnalyticsAdminV1betaAccessDateRange = Static<
  typeof GoogleAnalyticsAdminV1betaAccessDateRangeSchema
>

export const GoogleAnalyticsAdminV1betaAccessDimensionSchema = Type.Object(
  {
    dimensionName: Type.Optional(
      Type.String({
        description:
          'The API name of the dimension. See [Data Access Schema](https://developers.google.com/analytics/devguides/config/admin/v1/access-api-schema) for the list of dimensions supported in this API. Dimensions are referenced by name in `dimensionFilter` and `orderBys`.',
      }),
    ),
  },
  {
    ref: 'GoogleAnalyticsAdminV1betaAccessDimension',
    description:
      'Dimensions are attributes of your data. For example, the dimension `userEmail` indicates the email of the user that accessed reporting data. Dimension values in report responses are strings.',
  },
)

export type GoogleAnalyticsAdminV1betaAccessDimension = Static<
  typeof GoogleAnalyticsAdminV1betaAccessDimensionSchema
>

export const GoogleAnalyticsAdminV1betaAccessDimensionHeaderSchema = Type.Object(
  {
    dimensionName: Type.Optional(
      Type.String({ description: "The dimension's name; for example 'userEmail'." }),
    ),
  },
  {
    ref: 'GoogleAnalyticsAdminV1betaAccessDimensionHeader',
    description:
      'Describes a dimension column in the report. Dimensions requested in a report produce column entries within rows and DimensionHeaders. However, dimensions used exclusively within filters or expressions do not produce columns in a report; correspondingly, those dimensions do not produce headers.',
  },
)

export type GoogleAnalyticsAdminV1betaAccessDimensionHeader = Static<
  typeof GoogleAnalyticsAdminV1betaAccessDimensionHeaderSchema
>

export const GoogleAnalyticsAdminV1betaAccessDimensionValueSchema = Type.Object(
  {
    value: Type.Optional(
      Type.String({
        description:
          "The dimension value. For example, this value may be 'France' for the 'country' dimension.",
      }),
    ),
  },
  {
    ref: 'GoogleAnalyticsAdminV1betaAccessDimensionValue',
    description: 'The value of a dimension.',
  },
)

export type GoogleAnalyticsAdminV1betaAccessDimensionValue = Static<
  typeof GoogleAnalyticsAdminV1betaAccessDimensionValueSchema
>

export const GoogleAnalyticsAdminV1betaAccessInListFilterSchema = Type.Object(
  {
    caseSensitive: Type.Optional(
      Type.Boolean({ description: 'If true, the string value is case sensitive.' }),
    ),
    values: Type.Optional(
      Type.Array(Type.String(), { description: 'The list of string values. Must be non-empty.' }),
    ),
  },
  {
    ref: 'GoogleAnalyticsAdminV1betaAccessInListFilter',
    description: 'The result needs to be in a list of string values.',
  },
)

export type GoogleAnalyticsAdminV1betaAccessInListFilter = Static<
  typeof GoogleAnalyticsAdminV1betaAccessInListFilterSchema
>

export const GoogleAnalyticsAdminV1betaAccessNumericFilterSchema = Type.Object(
  {
    operation: Type.Optional(
      Type.Union(
        [
          Type.Literal('OPERATION_UNSPECIFIED'),
          Type.Literal('EQUAL'),
          Type.Literal('LESS_THAN'),
          Type.Literal('LESS_THAN_OR_EQUAL'),
          Type.Literal('GREATER_THAN'),
          Type.Literal('GREATER_THAN_OR_EQUAL'),
        ],
        { description: 'The operation type for this filter.' },
      ),
    ),
    value: Type.Optional(GoogleAnalyticsAdminV1betaNumericValueSchema),
  },
  {
    ref: 'GoogleAnalyticsAdminV1betaAccessNumericFilter',
    description: 'Filters for numeric or date values.',
  },
)

export type GoogleAnalyticsAdminV1betaAccessNumericFilter = Static<
  typeof GoogleAnalyticsAdminV1betaAccessNumericFilterSchema
>

export const GoogleAnalyticsAdminV1betaAccessStringFilterSchema = Type.Object(
  {
    caseSensitive: Type.Optional(
      Type.Boolean({ description: 'If true, the string value is case sensitive.' }),
    ),
    matchType: Type.Optional(
      Type.Union(
        [
          Type.Literal('MATCH_TYPE_UNSPECIFIED'),
          Type.Literal('EXACT'),
          Type.Literal('BEGINS_WITH'),
          Type.Literal('ENDS_WITH'),
          Type.Literal('CONTAINS'),
          Type.Literal('FULL_REGEXP'),
          Type.Literal('PARTIAL_REGEXP'),
        ],
        { description: 'The match type for this filter.' },
      ),
    ),
    value: Type.Optional(Type.String({ description: 'The string value used for the matching.' })),
  },
  { ref: 'GoogleAnalyticsAdminV1betaAccessStringFilter', description: 'The filter for strings.' },
)

export type GoogleAnalyticsAdminV1betaAccessStringFilter = Static<
  typeof GoogleAnalyticsAdminV1betaAccessStringFilterSchema
>

export const GoogleAnalyticsAdminV1betaAccessFilterSchema = Type.Object(
  {
    betweenFilter: Type.Optional(GoogleAnalyticsAdminV1betaAccessBetweenFilterSchema),
    fieldName: Type.Optional(Type.String({ description: 'The dimension name or metric name.' })),
    inListFilter: Type.Optional(GoogleAnalyticsAdminV1betaAccessInListFilterSchema),
    numericFilter: Type.Optional(GoogleAnalyticsAdminV1betaAccessNumericFilterSchema),
    stringFilter: Type.Optional(GoogleAnalyticsAdminV1betaAccessStringFilterSchema),
  },
  {
    ref: 'GoogleAnalyticsAdminV1betaAccessFilter',
    description: 'An expression to filter dimension or metric values.',
  },
)

export type GoogleAnalyticsAdminV1betaAccessFilter = Static<
  typeof GoogleAnalyticsAdminV1betaAccessFilterSchema
>

export const GoogleAnalyticsAdminV1betaAccessFilterExpressionSchema = Type.Cyclic(
  {
    GoogleAnalyticsAdminV1betaAccessFilterExpressionListSchema: Type.Object(
      {
        expressions: Type.Optional(
          Type.Array(Type.Ref('GoogleAnalyticsAdminV1betaAccessFilterExpressionSchema'), {
            description: 'A list of filter expressions.',
          }),
        ),
      },
      { description: 'A list of filter expressions.' },
    ),
    GoogleAnalyticsAdminV1betaAccessFilterExpressionSchema: Type.Object(
      {
        accessFilter: Type.Optional(GoogleAnalyticsAdminV1betaAccessFilterSchema),
        andGroup: Type.Optional(
          Type.Ref('GoogleAnalyticsAdminV1betaAccessFilterExpressionListSchema', {
            description: 'Each of the FilterExpressions in the and_group has an AND relationship.',
          }),
        ),
        notExpression: Type.Optional(
          Type.Ref('GoogleAnalyticsAdminV1betaAccessFilterExpressionSchema', {
            description: 'The FilterExpression is NOT of not_expression.',
          }),
        ),
        orGroup: Type.Optional(
          Type.Ref('GoogleAnalyticsAdminV1betaAccessFilterExpressionListSchema', {
            description: 'Each of the FilterExpressions in the or_group has an OR relationship.',
          }),
        ),
      },
      {
        description:
          'Expresses dimension or metric filters. The fields in the same expression need to be either all dimensions or all metrics.',
      },
    ),
  },
  'GoogleAnalyticsAdminV1betaAccessFilterExpressionSchema',
  { ref: 'GoogleAnalyticsAdminV1betaAccessFilterExpression' },
)

export type GoogleAnalyticsAdminV1betaAccessFilterExpression = Static<
  typeof GoogleAnalyticsAdminV1betaAccessFilterExpressionSchema
>

export const GoogleAnalyticsAdminV1betaAccessFilterExpressionListSchema = Type.Cyclic(
  {
    GoogleAnalyticsAdminV1betaAccessFilterExpressionSchema: Type.Object(
      {
        accessFilter: Type.Optional(GoogleAnalyticsAdminV1betaAccessFilterSchema),
        andGroup: Type.Optional(
          Type.Ref('GoogleAnalyticsAdminV1betaAccessFilterExpressionListSchema', {
            description: 'Each of the FilterExpressions in the and_group has an AND relationship.',
          }),
        ),
        notExpression: Type.Optional(
          Type.Ref('GoogleAnalyticsAdminV1betaAccessFilterExpressionSchema', {
            description: 'The FilterExpression is NOT of not_expression.',
          }),
        ),
        orGroup: Type.Optional(
          Type.Ref('GoogleAnalyticsAdminV1betaAccessFilterExpressionListSchema', {
            description: 'Each of the FilterExpressions in the or_group has an OR relationship.',
          }),
        ),
      },
      {
        description:
          'Expresses dimension or metric filters. The fields in the same expression need to be either all dimensions or all metrics.',
      },
    ),
    GoogleAnalyticsAdminV1betaAccessFilterExpressionListSchema: Type.Object(
      {
        expressions: Type.Optional(
          Type.Array(Type.Ref('GoogleAnalyticsAdminV1betaAccessFilterExpressionSchema'), {
            description: 'A list of filter expressions.',
          }),
        ),
      },
      { description: 'A list of filter expressions.' },
    ),
  },
  'GoogleAnalyticsAdminV1betaAccessFilterExpressionListSchema',
  { ref: 'GoogleAnalyticsAdminV1betaAccessFilterExpressionList' },
)

export type GoogleAnalyticsAdminV1betaAccessFilterExpressionList = Static<
  typeof GoogleAnalyticsAdminV1betaAccessFilterExpressionListSchema
>

export const GoogleAnalyticsAdminV1betaAccessMetricSchema = Type.Object(
  {
    metricName: Type.Optional(
      Type.String({
        description:
          'The API name of the metric. See [Data Access Schema](https://developers.google.com/analytics/devguides/config/admin/v1/access-api-schema) for the list of metrics supported in this API. Metrics are referenced by name in `metricFilter` & `orderBys`.',
      }),
    ),
  },
  {
    ref: 'GoogleAnalyticsAdminV1betaAccessMetric',
    description:
      'The quantitative measurements of a report. For example, the metric `accessCount` is the total number of data access records.',
  },
)

export type GoogleAnalyticsAdminV1betaAccessMetric = Static<
  typeof GoogleAnalyticsAdminV1betaAccessMetricSchema
>

export const GoogleAnalyticsAdminV1betaAccessMetricHeaderSchema = Type.Object(
  {
    metricName: Type.Optional(
      Type.String({ description: "The metric's name; for example 'accessCount'." }),
    ),
  },
  {
    ref: 'GoogleAnalyticsAdminV1betaAccessMetricHeader',
    description:
      'Describes a metric column in the report. Visible metrics requested in a report produce column entries within rows and MetricHeaders. However, metrics used exclusively within filters or expressions do not produce columns in a report; correspondingly, those metrics do not produce headers.',
  },
)

export type GoogleAnalyticsAdminV1betaAccessMetricHeader = Static<
  typeof GoogleAnalyticsAdminV1betaAccessMetricHeaderSchema
>

export const GoogleAnalyticsAdminV1betaAccessMetricValueSchema = Type.Object(
  {
    value: Type.Optional(
      Type.String({ description: "The measurement value. For example, this value may be '13'." }),
    ),
  },
  { ref: 'GoogleAnalyticsAdminV1betaAccessMetricValue', description: 'The value of a metric.' },
)

export type GoogleAnalyticsAdminV1betaAccessMetricValue = Static<
  typeof GoogleAnalyticsAdminV1betaAccessMetricValueSchema
>

export const GoogleAnalyticsAdminV1betaAccessOrderByDimensionOrderBySchema = Type.Object(
  {
    dimensionName: Type.Optional(
      Type.String({ description: 'A dimension name in the request to order by.' }),
    ),
    orderType: Type.Optional(
      Type.Union(
        [
          Type.Literal('ORDER_TYPE_UNSPECIFIED'),
          Type.Literal('ALPHANUMERIC'),
          Type.Literal('CASE_INSENSITIVE_ALPHANUMERIC'),
          Type.Literal('NUMERIC'),
        ],
        { description: 'Controls the rule for dimension value ordering.' },
      ),
    ),
  },
  {
    ref: 'GoogleAnalyticsAdminV1betaAccessOrderByDimensionOrderBy',
    description: 'Sorts by dimension values.',
  },
)

export type GoogleAnalyticsAdminV1betaAccessOrderByDimensionOrderBy = Static<
  typeof GoogleAnalyticsAdminV1betaAccessOrderByDimensionOrderBySchema
>

export const GoogleAnalyticsAdminV1betaAccessOrderByMetricOrderBySchema = Type.Object(
  {
    metricName: Type.Optional(
      Type.String({ description: 'A metric name in the request to order by.' }),
    ),
  },
  {
    ref: 'GoogleAnalyticsAdminV1betaAccessOrderByMetricOrderBy',
    description: 'Sorts by metric values.',
  },
)

export type GoogleAnalyticsAdminV1betaAccessOrderByMetricOrderBy = Static<
  typeof GoogleAnalyticsAdminV1betaAccessOrderByMetricOrderBySchema
>

export const GoogleAnalyticsAdminV1betaAccessOrderBySchema = Type.Object(
  {
    desc: Type.Optional(
      Type.Boolean({
        description:
          'If true, sorts by descending order. If false or unspecified, sorts in ascending order.',
      }),
    ),
    dimension: Type.Optional(GoogleAnalyticsAdminV1betaAccessOrderByDimensionOrderBySchema),
    metric: Type.Optional(GoogleAnalyticsAdminV1betaAccessOrderByMetricOrderBySchema),
  },
  {
    ref: 'GoogleAnalyticsAdminV1betaAccessOrderBy',
    description:
      'Order bys define how rows will be sorted in the response. For example, ordering rows by descending access count is one ordering, and ordering rows by the country string is a different ordering.',
  },
)

export type GoogleAnalyticsAdminV1betaAccessOrderBy = Static<
  typeof GoogleAnalyticsAdminV1betaAccessOrderBySchema
>

export const GoogleAnalyticsAdminV1betaAccessQuotaStatusSchema = Type.Object(
  {
    consumed: Type.Optional(Type.Integer({ description: 'Quota consumed by this request.' })),
    remaining: Type.Optional(Type.Integer({ description: 'Quota remaining after this request.' })),
  },
  {
    ref: 'GoogleAnalyticsAdminV1betaAccessQuotaStatus',
    description: 'Current state for a particular quota group.',
  },
)

export type GoogleAnalyticsAdminV1betaAccessQuotaStatus = Static<
  typeof GoogleAnalyticsAdminV1betaAccessQuotaStatusSchema
>

export const GoogleAnalyticsAdminV1betaAccessQuotaSchema = Type.Object(
  {
    concurrentRequests: Type.Optional(GoogleAnalyticsAdminV1betaAccessQuotaStatusSchema),
    serverErrorsPerProjectPerHour: Type.Optional(GoogleAnalyticsAdminV1betaAccessQuotaStatusSchema),
    tokensPerDay: Type.Optional(GoogleAnalyticsAdminV1betaAccessQuotaStatusSchema),
    tokensPerHour: Type.Optional(GoogleAnalyticsAdminV1betaAccessQuotaStatusSchema),
    tokensPerProjectPerHour: Type.Optional(GoogleAnalyticsAdminV1betaAccessQuotaStatusSchema),
  },
  {
    ref: 'GoogleAnalyticsAdminV1betaAccessQuota',
    description:
      'Current state of all quotas for this Analytics property. If any quota for a property is exhausted, all requests to that property will return Resource Exhausted errors.',
  },
)

export type GoogleAnalyticsAdminV1betaAccessQuota = Static<
  typeof GoogleAnalyticsAdminV1betaAccessQuotaSchema
>

export const GoogleAnalyticsAdminV1betaAccessRowSchema = Type.Object(
  {
    dimensionValues: Type.Optional(
      Type.Array(GoogleAnalyticsAdminV1betaAccessDimensionValueSchema, {
        description:
          'List of dimension values. These values are in the same order as specified in the request.',
      }),
    ),
    metricValues: Type.Optional(
      Type.Array(GoogleAnalyticsAdminV1betaAccessMetricValueSchema, {
        description:
          'List of metric values. These values are in the same order as specified in the request.',
      }),
    ),
  },
  { ref: 'GoogleAnalyticsAdminV1betaAccessRow', description: 'Access report data for each row.' },
)

export type GoogleAnalyticsAdminV1betaAccessRow = Static<
  typeof GoogleAnalyticsAdminV1betaAccessRowSchema
>

export const GoogleAnalyticsAdminV1betaAccountSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. Time when this account was originally created.',
        readOnly: true,
      }),
    ),
    deleted: Type.Optional(
      Type.Boolean({
        description:
          'Output only. Indicates whether this Account is soft-deleted or not. Deleted accounts are excluded from List results unless specifically requested.',
        readOnly: true,
      }),
    ),
    displayName: Type.Optional(
      Type.String({ description: 'Required. Human-readable display name for this account.' }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. Resource name of this account. Format: accounts/{account} Example: "accounts/100"',
        readOnly: true,
      }),
    ),
    regionCode: Type.Optional(
      Type.String({ description: 'Country of business. Must be a Unicode CLDR region code.' }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. Time when account payload fields were last updated.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleAnalyticsAdminV1betaAccount',
    description: 'A resource message representing a Google Analytics account.',
  },
)

export type GoogleAnalyticsAdminV1betaAccount = Static<
  typeof GoogleAnalyticsAdminV1betaAccountSchema
>

export const GoogleAnalyticsAdminV1betaPropertySummarySchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({
        description: 'Display name for the property referred to in this property summary.',
      }),
    ),
    parent: Type.Optional(
      Type.String({
        description:
          'Resource name of this property\'s logical parent. Note: The Property-Moving UI can be used to change the parent. Format: accounts/{account}, properties/{property} Example: "accounts/100", "properties/200"',
      }),
    ),
    property: Type.Optional(
      Type.String({
        description:
          'Resource name of property referred to by this property summary Format: properties/{property_id} Example: "properties/1000"',
      }),
    ),
    propertyType: Type.Optional(
      Type.Union(
        [
          Type.Literal('PROPERTY_TYPE_UNSPECIFIED'),
          Type.Literal('PROPERTY_TYPE_ORDINARY'),
          Type.Literal('PROPERTY_TYPE_SUBPROPERTY'),
          Type.Literal('PROPERTY_TYPE_ROLLUP'),
        ],
        { description: "The property's property type." },
      ),
    ),
  },
  {
    ref: 'GoogleAnalyticsAdminV1betaPropertySummary',
    description: 'A virtual resource representing metadata for a GA4 property.',
  },
)

export type GoogleAnalyticsAdminV1betaPropertySummary = Static<
  typeof GoogleAnalyticsAdminV1betaPropertySummarySchema
>

export const GoogleAnalyticsAdminV1betaAccountSummarySchema = Type.Object(
  {
    account: Type.Optional(
      Type.String({
        description:
          'Resource name of account referred to by this account summary Format: accounts/{account_id} Example: "accounts/1000"',
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description: 'Display name for the account referred to in this account summary.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Resource name for this account summary. Format: accountSummaries/{account_id} Example: "accountSummaries/1000"',
      }),
    ),
    propertySummaries: Type.Optional(
      Type.Array(GoogleAnalyticsAdminV1betaPropertySummarySchema, {
        description: 'List of summaries for child accounts of this account.',
      }),
    ),
  },
  {
    ref: 'GoogleAnalyticsAdminV1betaAccountSummary',
    description:
      'A virtual resource representing an overview of an account and all its child GA4 properties.',
  },
)

export type GoogleAnalyticsAdminV1betaAccountSummary = Static<
  typeof GoogleAnalyticsAdminV1betaAccountSummarySchema
>

export const GoogleAnalyticsAdminV1betaAcknowledgeUserDataCollectionRequestSchema = Type.Object(
  {
    acknowledgement: Type.Optional(
      Type.String({
        description:
          'Required. An acknowledgement that the caller of this method understands the terms of user data collection. This field must contain the exact value: "I acknowledge that I have the necessary privacy disclosures and rights from my end users for the collection and processing of their data, including the association of such data with the visitation information Google Analytics collects from my site and/or app property."',
      }),
    ),
  },
  {
    ref: 'GoogleAnalyticsAdminV1betaAcknowledgeUserDataCollectionRequest',
    description: 'Request message for AcknowledgeUserDataCollection RPC.',
  },
)

export type GoogleAnalyticsAdminV1betaAcknowledgeUserDataCollectionRequest = Static<
  typeof GoogleAnalyticsAdminV1betaAcknowledgeUserDataCollectionRequestSchema
>

export const GoogleAnalyticsAdminV1betaAcknowledgeUserDataCollectionResponseSchema = Type.Object(
  {},
  {
    ref: 'GoogleAnalyticsAdminV1betaAcknowledgeUserDataCollectionResponse',
    description: 'Response message for AcknowledgeUserDataCollection RPC.',
  },
)

export type GoogleAnalyticsAdminV1betaAcknowledgeUserDataCollectionResponse = Static<
  typeof GoogleAnalyticsAdminV1betaAcknowledgeUserDataCollectionResponseSchema
>

export const GoogleAnalyticsAdminV1betaArchiveCustomDimensionRequestSchema = Type.Object(
  {},
  {
    ref: 'GoogleAnalyticsAdminV1betaArchiveCustomDimensionRequest',
    description: 'Request message for ArchiveCustomDimension RPC.',
  },
)

export type GoogleAnalyticsAdminV1betaArchiveCustomDimensionRequest = Static<
  typeof GoogleAnalyticsAdminV1betaArchiveCustomDimensionRequestSchema
>

export const GoogleAnalyticsAdminV1betaArchiveCustomMetricRequestSchema = Type.Object(
  {},
  {
    ref: 'GoogleAnalyticsAdminV1betaArchiveCustomMetricRequest',
    description: 'Request message for ArchiveCustomMetric RPC.',
  },
)

export type GoogleAnalyticsAdminV1betaArchiveCustomMetricRequest = Static<
  typeof GoogleAnalyticsAdminV1betaArchiveCustomMetricRequestSchema
>

export const GoogleAnalyticsAdminV1betaConversionEventSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. Time when this conversion event was created in the property.',
        readOnly: true,
      }),
    ),
    custom: Type.Optional(
      Type.Boolean({
        description:
          'Output only. If set to true, this conversion event refers to a custom event. If set to false, this conversion event refers to a default event in GA. Default events typically have special meaning in GA. Default events are usually created for you by the GA system, but in some cases can be created by property admins. Custom events count towards the maximum number of custom conversion events that may be created per property.',
        readOnly: true,
      }),
    ),
    deletable: Type.Optional(
      Type.Boolean({
        description:
          'Output only. If set, this event can currently be deleted with DeleteConversionEvent.',
        readOnly: true,
      }),
    ),
    eventName: Type.Optional(
      Type.String({
        description:
          "Immutable. The event name for this conversion event. Examples: 'click', 'purchase'",
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. Resource name of this conversion event. Format: properties/{property}/conversionEvents/{conversion_event}',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleAnalyticsAdminV1betaConversionEvent',
    description: 'A conversion event in a Google Analytics property.',
  },
)

export type GoogleAnalyticsAdminV1betaConversionEvent = Static<
  typeof GoogleAnalyticsAdminV1betaConversionEventSchema
>

export const GoogleAnalyticsAdminV1betaDataRetentionSettingsSchema = Type.Object(
  {
    eventDataRetention: Type.Optional(
      Type.Union(
        [
          Type.Literal('RETENTION_DURATION_UNSPECIFIED'),
          Type.Literal('TWO_MONTHS'),
          Type.Literal('FOURTEEN_MONTHS'),
          Type.Literal('TWENTY_SIX_MONTHS'),
          Type.Literal('THIRTY_EIGHT_MONTHS'),
          Type.Literal('FIFTY_MONTHS'),
        ],
        { description: 'The length of time that event-level data is retained.' },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. Resource name for this DataRetentionSetting resource. Format: properties/{property}/dataRetentionSettings',
        readOnly: true,
      }),
    ),
    resetUserDataOnNewActivity: Type.Optional(
      Type.Boolean({
        description:
          'If true, reset the retention period for the user identifier with every event from that user.',
      }),
    ),
  },
  {
    ref: 'GoogleAnalyticsAdminV1betaDataRetentionSettings',
    description: 'Settings values for data retention. This is a singleton resource.',
  },
)

export type GoogleAnalyticsAdminV1betaDataRetentionSettings = Static<
  typeof GoogleAnalyticsAdminV1betaDataRetentionSettingsSchema
>

export const GoogleAnalyticsAdminV1betaDataStreamAndroidAppStreamDataSchema = Type.Object(
  {
    firebaseAppId: Type.Optional(
      Type.String({
        description:
          'Output only. ID of the corresponding Android app in Firebase, if any. This ID can change if the Android app is deleted and recreated.',
        readOnly: true,
      }),
    ),
    packageName: Type.Optional(
      Type.String({
        description:
          'Immutable. The package name for the app being measured. Example: "com.example.myandroidapp"',
      }),
    ),
  },
  {
    ref: 'GoogleAnalyticsAdminV1betaDataStreamAndroidAppStreamData',
    description: 'Data specific to Android app streams.',
  },
)

export type GoogleAnalyticsAdminV1betaDataStreamAndroidAppStreamData = Static<
  typeof GoogleAnalyticsAdminV1betaDataStreamAndroidAppStreamDataSchema
>

export const GoogleAnalyticsAdminV1betaDataStreamIosAppStreamDataSchema = Type.Object(
  {
    bundleId: Type.Optional(
      Type.String({
        description:
          'Required. Immutable. The Apple App Store Bundle ID for the app Example: "com.example.myiosapp"',
      }),
    ),
    firebaseAppId: Type.Optional(
      Type.String({
        description:
          'Output only. ID of the corresponding iOS app in Firebase, if any. This ID can change if the iOS app is deleted and recreated.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleAnalyticsAdminV1betaDataStreamIosAppStreamData',
    description: 'Data specific to iOS app streams.',
  },
)

export type GoogleAnalyticsAdminV1betaDataStreamIosAppStreamData = Static<
  typeof GoogleAnalyticsAdminV1betaDataStreamIosAppStreamDataSchema
>

export const GoogleAnalyticsAdminV1betaDataStreamWebStreamDataSchema = Type.Object(
  {
    defaultUri: Type.Optional(
      Type.String({
        description:
          'Immutable. Domain name of the web app being measured, or empty. Example: "http://www.google.com", "https://www.google.com"',
      }),
    ),
    firebaseAppId: Type.Optional(
      Type.String({
        description:
          'Output only. ID of the corresponding web app in Firebase, if any. This ID can change if the web app is deleted and recreated.',
        readOnly: true,
      }),
    ),
    measurementId: Type.Optional(
      Type.String({
        description:
          'Output only. Analytics "Measurement ID", without the "G-" prefix. Example: "G-1A2BCD345E" would just be "1A2BCD345E"',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleAnalyticsAdminV1betaDataStreamWebStreamData',
    description: 'Data specific to web streams.',
  },
)

export type GoogleAnalyticsAdminV1betaDataStreamWebStreamData = Static<
  typeof GoogleAnalyticsAdminV1betaDataStreamWebStreamDataSchema
>

export const GoogleAnalyticsAdminV1betaDataStreamSchema = Type.Object(
  {
    androidAppStreamData: Type.Optional(
      GoogleAnalyticsAdminV1betaDataStreamAndroidAppStreamDataSchema,
    ),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. Time when this stream was originally created.',
        readOnly: true,
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description:
          'Human-readable display name for the Data Stream. Required for web data streams. The max allowed display name length is 255 UTF-16 code units.',
      }),
    ),
    iosAppStreamData: Type.Optional(GoogleAnalyticsAdminV1betaDataStreamIosAppStreamDataSchema),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. Resource name of this Data Stream. Format: properties/{property_id}/dataStreams/{stream_id} Example: "properties/1000/dataStreams/2000"',
        readOnly: true,
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('DATA_STREAM_TYPE_UNSPECIFIED'),
          Type.Literal('WEB_DATA_STREAM'),
          Type.Literal('ANDROID_APP_DATA_STREAM'),
          Type.Literal('IOS_APP_DATA_STREAM'),
        ],
        { description: 'Required. Immutable. The type of this DataStream resource.' },
      ),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. Time when stream payload fields were last updated.',
        readOnly: true,
      }),
    ),
    webStreamData: Type.Optional(GoogleAnalyticsAdminV1betaDataStreamWebStreamDataSchema),
  },
  {
    ref: 'GoogleAnalyticsAdminV1betaDataStream',
    description: 'A resource message representing a data stream.',
  },
)

export type GoogleAnalyticsAdminV1betaDataStream = Static<
  typeof GoogleAnalyticsAdminV1betaDataStreamSchema
>

export const GoogleAnalyticsAdminV1betaFirebaseLinkSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. Time when this FirebaseLink was originally created.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'Output only. Example format: properties/1234/firebaseLinks/5678',
        readOnly: true,
      }),
    ),
    project: Type.Optional(
      Type.String({
        description:
          "Immutable. Firebase project resource name. When creating a FirebaseLink, you may provide this resource name using either a project number or project ID. Once this resource has been created, returned FirebaseLinks will always have a project_name that contains a project number. Format: 'projects/{project number}' Example: 'projects/1234'",
      }),
    ),
  },
  {
    ref: 'GoogleAnalyticsAdminV1betaFirebaseLink',
    description: 'A link between a GA4 property and a Firebase project.',
  },
)

export type GoogleAnalyticsAdminV1betaFirebaseLink = Static<
  typeof GoogleAnalyticsAdminV1betaFirebaseLinkSchema
>

export const GoogleAnalyticsAdminV1betaGoogleAdsLinkSchema = Type.Object(
  {
    adsPersonalizationEnabled: Type.Optional(
      Type.Boolean({
        description:
          'Enable personalized advertising features with this integration. Automatically publish my Google Analytics audience lists and Google Analytics remarketing events/parameters to the linked Google Ads account. If this field is not set on create/update, it will be defaulted to true.',
      }),
    ),
    canManageClients: Type.Optional(
      Type.Boolean({
        description: 'Output only. If true, this link is for a Google Ads manager account.',
        readOnly: true,
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. Time when this link was originally created.',
        readOnly: true,
      }),
    ),
    creatorEmailAddress: Type.Optional(
      Type.String({
        description:
          "Output only. Email address of the user that created the link. An empty string will be returned if the email address can't be retrieved.",
        readOnly: true,
      }),
    ),
    customerId: Type.Optional(Type.String({ description: 'Immutable. Google Ads customer ID.' })),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. Format: properties/{propertyId}/googleAdsLinks/{googleAdsLinkId} Note: googleAdsLinkId is not the Google Ads customer ID.',
        readOnly: true,
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. Time when this link was last updated.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleAnalyticsAdminV1betaGoogleAdsLink',
    description: 'A link between a GA4 property and a Google Ads account.',
  },
)

export type GoogleAnalyticsAdminV1betaGoogleAdsLink = Static<
  typeof GoogleAnalyticsAdminV1betaGoogleAdsLinkSchema
>

export const GoogleAnalyticsAdminV1betaMeasurementProtocolSecretSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({ description: 'Required. Human-readable display name for this secret.' }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. Resource name of this secret. This secret may be a child of any type of stream. Format: properties/{property}/dataStreams/{dataStream}/measurementProtocolSecrets/{measurementProtocolSecret}',
        readOnly: true,
      }),
    ),
    secretValue: Type.Optional(
      Type.String({
        description:
          "Output only. The measurement protocol secret value. Pass this value to the api_secret field of the Measurement Protocol API when sending hits to this secret's parent property.",
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleAnalyticsAdminV1betaMeasurementProtocolSecret',
    description: 'A secret value used for sending hits to Measurement Protocol.',
  },
)

export type GoogleAnalyticsAdminV1betaMeasurementProtocolSecret = Static<
  typeof GoogleAnalyticsAdminV1betaMeasurementProtocolSecretSchema
>

export const GoogleAnalyticsAdminV1betaPropertySchema = Type.Object(
  {
    account: Type.Optional(
      Type.String({
        description:
          'Immutable. The resource name of the parent account Format: accounts/{account_id} Example: "accounts/123"',
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. Time when the entity was originally created.',
        readOnly: true,
      }),
    ),
    currencyCode: Type.Optional(
      Type.String({
        description:
          'The currency type used in reports involving monetary values. Format: https://en.wikipedia.org/wiki/ISO_4217 Examples: "USD", "EUR", "JPY"',
      }),
    ),
    deleteTime: Type.Optional(
      Type.String({
        description:
          'Output only. If set, the time at which this property was trashed. If not set, then this property is not currently in the trash can.',
        readOnly: true,
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description:
          'Required. Human-readable display name for this property. The max allowed display name length is 100 UTF-16 code units.',
      }),
    ),
    expireTime: Type.Optional(
      Type.String({
        description:
          'Output only. If set, the time at which this trashed property will be permanently deleted. If not set, then this property is not currently in the trash can and is not slated to be deleted.',
        readOnly: true,
      }),
    ),
    industryCategory: Type.Optional(
      Type.Union(
        [
          Type.Literal('INDUSTRY_CATEGORY_UNSPECIFIED'),
          Type.Literal('AUTOMOTIVE'),
          Type.Literal('BUSINESS_AND_INDUSTRIAL_MARKETS'),
          Type.Literal('FINANCE'),
          Type.Literal('HEALTHCARE'),
          Type.Literal('TECHNOLOGY'),
          Type.Literal('TRAVEL'),
          Type.Literal('OTHER'),
          Type.Literal('ARTS_AND_ENTERTAINMENT'),
          Type.Literal('BEAUTY_AND_FITNESS'),
          Type.Literal('BOOKS_AND_LITERATURE'),
          Type.Literal('FOOD_AND_DRINK'),
          Type.Literal('GAMES'),
          Type.Literal('HOBBIES_AND_LEISURE'),
          Type.Literal('HOME_AND_GARDEN'),
          Type.Literal('INTERNET_AND_TELECOM'),
          Type.Literal('LAW_AND_GOVERNMENT'),
          Type.Literal('NEWS'),
          Type.Literal('ONLINE_COMMUNITIES'),
          Type.Literal('PEOPLE_AND_SOCIETY'),
          Type.Literal('PETS_AND_ANIMALS'),
          Type.Literal('REAL_ESTATE'),
          Type.Literal('REFERENCE'),
          Type.Literal('SCIENCE'),
          Type.Literal('SPORTS'),
          Type.Literal('JOBS_AND_EDUCATION'),
          Type.Literal('SHOPPING'),
        ],
        {
          description: 'Industry associated with this property Example: AUTOMOTIVE, FOOD_AND_DRINK',
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. Resource name of this property. Format: properties/{property_id} Example: "properties/1000"',
        readOnly: true,
      }),
    ),
    parent: Type.Optional(
      Type.String({
        description:
          'Immutable. Resource name of this property\'s logical parent. Note: The Property-Moving UI can be used to change the parent. Format: accounts/{account}, properties/{property} Example: "accounts/100", "properties/101"',
      }),
    ),
    propertyType: Type.Optional(
      Type.Union(
        [
          Type.Literal('PROPERTY_TYPE_UNSPECIFIED'),
          Type.Literal('PROPERTY_TYPE_ORDINARY'),
          Type.Literal('PROPERTY_TYPE_SUBPROPERTY'),
          Type.Literal('PROPERTY_TYPE_ROLLUP'),
        ],
        {
          description:
            'Immutable. The property type for this Property resource. When creating a property, if the type is "PROPERTY_TYPE_UNSPECIFIED", then "ORDINARY_PROPERTY" will be implied. "SUBPROPERTY" and "ROLLUP_PROPERTY" types cannot yet be created with the Google Analytics Admin API.',
        },
      ),
    ),
    serviceLevel: Type.Optional(
      Type.Union(
        [
          Type.Literal('SERVICE_LEVEL_UNSPECIFIED'),
          Type.Literal('GOOGLE_ANALYTICS_STANDARD'),
          Type.Literal('GOOGLE_ANALYTICS_360'),
        ],
        {
          description:
            'Output only. The Google Analytics service level that applies to this property.',
          readOnly: true,
        },
      ),
    ),
    timeZone: Type.Optional(
      Type.String({
        description:
          'Required. Reporting Time Zone, used as the day boundary for reports, regardless of where the data originates. If the time zone honors DST, Analytics will automatically adjust for the changes. NOTE: Changing the time zone only affects data going forward, and is not applied retroactively. Format: https://www.iana.org/time-zones Example: "America/Los_Angeles"',
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. Time when entity payload fields were last updated.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleAnalyticsAdminV1betaProperty',
    description: 'A resource message representing a Google Analytics GA4 property.',
  },
)

export type GoogleAnalyticsAdminV1betaProperty = Static<
  typeof GoogleAnalyticsAdminV1betaPropertySchema
>

export const GoogleAnalyticsAdminV1betaChangeHistoryChangeChangeHistoryResourceSchema = Type.Object(
  {
    account: Type.Optional(GoogleAnalyticsAdminV1betaAccountSchema),
    conversionEvent: Type.Optional(GoogleAnalyticsAdminV1betaConversionEventSchema),
    dataRetentionSettings: Type.Optional(GoogleAnalyticsAdminV1betaDataRetentionSettingsSchema),
    dataStream: Type.Optional(GoogleAnalyticsAdminV1betaDataStreamSchema),
    firebaseLink: Type.Optional(GoogleAnalyticsAdminV1betaFirebaseLinkSchema),
    googleAdsLink: Type.Optional(GoogleAnalyticsAdminV1betaGoogleAdsLinkSchema),
    measurementProtocolSecret: Type.Optional(
      GoogleAnalyticsAdminV1betaMeasurementProtocolSecretSchema,
    ),
    property: Type.Optional(GoogleAnalyticsAdminV1betaPropertySchema),
  },
  {
    ref: 'GoogleAnalyticsAdminV1betaChangeHistoryChangeChangeHistoryResource',
    description:
      'A snapshot of a resource as before or after the result of a change in change history.',
  },
)

export type GoogleAnalyticsAdminV1betaChangeHistoryChangeChangeHistoryResource = Static<
  typeof GoogleAnalyticsAdminV1betaChangeHistoryChangeChangeHistoryResourceSchema
>

export const GoogleAnalyticsAdminV1betaChangeHistoryChangeSchema = Type.Object(
  {
    action: Type.Optional(
      Type.Union(
        [
          Type.Literal('ACTION_TYPE_UNSPECIFIED'),
          Type.Literal('CREATED'),
          Type.Literal('UPDATED'),
          Type.Literal('DELETED'),
        ],
        { description: 'The type of action that changed this resource.' },
      ),
    ),
    resource: Type.Optional(
      Type.String({
        description: 'Resource name of the resource whose changes are described by this entry.',
      }),
    ),
    resourceAfterChange: Type.Optional(
      GoogleAnalyticsAdminV1betaChangeHistoryChangeChangeHistoryResourceSchema,
    ),
    resourceBeforeChange: Type.Optional(
      GoogleAnalyticsAdminV1betaChangeHistoryChangeChangeHistoryResourceSchema,
    ),
  },
  {
    ref: 'GoogleAnalyticsAdminV1betaChangeHistoryChange',
    description: 'A description of a change to a single Google Analytics resource.',
  },
)

export type GoogleAnalyticsAdminV1betaChangeHistoryChange = Static<
  typeof GoogleAnalyticsAdminV1betaChangeHistoryChangeSchema
>

export const GoogleAnalyticsAdminV1betaChangeHistoryEventSchema = Type.Object(
  {
    actorType: Type.Optional(
      Type.Union(
        [
          Type.Literal('ACTOR_TYPE_UNSPECIFIED'),
          Type.Literal('USER'),
          Type.Literal('SYSTEM'),
          Type.Literal('SUPPORT'),
        ],
        { description: 'The type of actor that made this change.' },
      ),
    ),
    changeTime: Type.Optional(Type.String({ description: 'Time when change was made.' })),
    changes: Type.Optional(
      Type.Array(GoogleAnalyticsAdminV1betaChangeHistoryChangeSchema, {
        description:
          'A list of changes made in this change history event that fit the filters specified in SearchChangeHistoryEventsRequest.',
      }),
    ),
    changesFiltered: Type.Optional(
      Type.Boolean({
        description:
          'If true, then the list of changes returned was filtered, and does not represent all changes that occurred in this event.',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'ID of this change history event. This ID is unique across Google Analytics.',
      }),
    ),
    userActorEmail: Type.Optional(
      Type.String({
        description:
          'Email address of the Google account that made the change. This will be a valid email address if the actor field is set to USER, and empty otherwise. Google accounts that have been deleted will cause an error.',
      }),
    ),
  },
  {
    ref: 'GoogleAnalyticsAdminV1betaChangeHistoryEvent',
    description:
      'A set of changes within a Google Analytics account or its child properties that resulted from the same cause. Common causes would be updates made in the Google Analytics UI, changes from customer support, or automatic Google Analytics system changes.',
  },
)

export type GoogleAnalyticsAdminV1betaChangeHistoryEvent = Static<
  typeof GoogleAnalyticsAdminV1betaChangeHistoryEventSchema
>

export const GoogleAnalyticsAdminV1betaCustomDimensionSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description:
          'Optional. Description for this custom dimension. Max length of 150 characters.',
      }),
    ),
    disallowAdsPersonalization: Type.Optional(
      Type.Boolean({
        description:
          'Optional. If set to true, sets this dimension as NPA and excludes it from ads personalization. This is currently only supported by user-scoped custom dimensions.',
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description:
          'Required. Display name for this custom dimension as shown in the Analytics UI. Max length of 82 characters, alphanumeric plus space and underscore starting with a letter. Legacy system-generated display names may contain square brackets, but updates to this field will never permit square brackets.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. Resource name for this CustomDimension resource. Format: properties/{property}/customDimensions/{customDimension}',
        readOnly: true,
      }),
    ),
    parameterName: Type.Optional(
      Type.String({
        description:
          'Required. Immutable. Tagging parameter name for this custom dimension. If this is a user-scoped dimension, then this is the user property name. If this is an event-scoped dimension, then this is the event parameter name. If this is an item-scoped dimension, then this is the parameter name found in the eCommerce items array. May only contain alphanumeric and underscore characters, starting with a letter. Max length of 24 characters for user-scoped dimensions, 40 characters for event-scoped dimensions.',
      }),
    ),
    scope: Type.Optional(
      Type.Union(
        [
          Type.Literal('DIMENSION_SCOPE_UNSPECIFIED'),
          Type.Literal('EVENT'),
          Type.Literal('USER'),
          Type.Literal('ITEM'),
        ],
        { description: 'Required. Immutable. The scope of this dimension.' },
      ),
    ),
  },
  {
    ref: 'GoogleAnalyticsAdminV1betaCustomDimension',
    description: 'A definition for a CustomDimension.',
  },
)

export type GoogleAnalyticsAdminV1betaCustomDimension = Static<
  typeof GoogleAnalyticsAdminV1betaCustomDimensionSchema
>

export const GoogleAnalyticsAdminV1betaCustomMetricSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description:
          'Optional. Description for this custom dimension. Max length of 150 characters.',
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description:
          'Required. Display name for this custom metric as shown in the Analytics UI. Max length of 82 characters, alphanumeric plus space and underscore starting with a letter. Legacy system-generated display names may contain square brackets, but updates to this field will never permit square brackets.',
      }),
    ),
    measurementUnit: Type.Optional(
      Type.Union(
        [
          Type.Literal('MEASUREMENT_UNIT_UNSPECIFIED'),
          Type.Literal('STANDARD'),
          Type.Literal('CURRENCY'),
          Type.Literal('FEET'),
          Type.Literal('METERS'),
          Type.Literal('KILOMETERS'),
          Type.Literal('MILES'),
          Type.Literal('MILLISECONDS'),
          Type.Literal('SECONDS'),
          Type.Literal('MINUTES'),
          Type.Literal('HOURS'),
        ],
        { description: "Required. The type for the custom metric's value." },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. Resource name for this CustomMetric resource. Format: properties/{property}/customMetrics/{customMetric}',
        readOnly: true,
      }),
    ),
    parameterName: Type.Optional(
      Type.String({
        description:
          'Required. Immutable. Tagging name for this custom metric. If this is an event-scoped metric, then this is the event parameter name. May only contain alphanumeric and underscore charactes, starting with a letter. Max length of 40 characters for event-scoped metrics.',
      }),
    ),
    restrictedMetricType: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('RESTRICTED_METRIC_TYPE_UNSPECIFIED'),
          Type.Literal('COST_DATA'),
          Type.Literal('REVENUE_DATA'),
        ]),
        {
          description:
            'Optional. Types of restricted data that this metric may contain. Required for metrics with CURRENCY measurement unit. Must be empty for metrics with a non-CURRENCY measurement unit.',
        },
      ),
    ),
    scope: Type.Optional(
      Type.Union([Type.Literal('METRIC_SCOPE_UNSPECIFIED'), Type.Literal('EVENT')], {
        description: 'Required. Immutable. The scope of this custom metric.',
      }),
    ),
  },
  {
    ref: 'GoogleAnalyticsAdminV1betaCustomMetric',
    description: 'A definition for a custom metric.',
  },
)

export type GoogleAnalyticsAdminV1betaCustomMetric = Static<
  typeof GoogleAnalyticsAdminV1betaCustomMetricSchema
>

export const GoogleAnalyticsAdminV1betaDataSharingSettingsSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'Output only. Resource name. Format: accounts/{account}/dataSharingSettings Example: "accounts/1000/dataSharingSettings"',
        readOnly: true,
      }),
    ),
    sharingWithGoogleAnySalesEnabled: Type.Optional(
      Type.Boolean({
        description:
          'Allows any of Google sales to access the data in order to suggest configuration changes to improve results.',
      }),
    ),
    sharingWithGoogleAssignedSalesEnabled: Type.Optional(
      Type.Boolean({
        description:
          'Allows Google sales teams that are assigned to the customer to access the data in order to suggest configuration changes to improve results. Sales team restrictions still apply when enabled.',
      }),
    ),
    sharingWithGoogleProductsEnabled: Type.Optional(
      Type.Boolean({
        description: 'Allows Google to use the data to improve other Google products or services.',
      }),
    ),
    sharingWithGoogleSupportEnabled: Type.Optional(
      Type.Boolean({
        description:
          'Allows Google support to access the data in order to help troubleshoot issues.',
      }),
    ),
    sharingWithOthersEnabled: Type.Optional(
      Type.Boolean({
        description: 'Allows Google to share the data anonymously in aggregate form with others.',
      }),
    ),
  },
  {
    ref: 'GoogleAnalyticsAdminV1betaDataSharingSettings',
    description:
      'A resource message representing data sharing settings of a Google Analytics account.',
  },
)

export type GoogleAnalyticsAdminV1betaDataSharingSettings = Static<
  typeof GoogleAnalyticsAdminV1betaDataSharingSettingsSchema
>

export const GoogleAnalyticsAdminV1betaListAccountSummariesResponseSchema = Type.Object(
  {
    accountSummaries: Type.Optional(
      Type.Array(GoogleAnalyticsAdminV1betaAccountSummarySchema, {
        description: 'Account summaries of all accounts the caller has access to.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
  },
  {
    ref: 'GoogleAnalyticsAdminV1betaListAccountSummariesResponse',
    description: 'Response message for ListAccountSummaries RPC.',
  },
)

export type GoogleAnalyticsAdminV1betaListAccountSummariesResponse = Static<
  typeof GoogleAnalyticsAdminV1betaListAccountSummariesResponseSchema
>

export const GoogleAnalyticsAdminV1betaListAccountsResponseSchema = Type.Object(
  {
    accounts: Type.Optional(
      Type.Array(GoogleAnalyticsAdminV1betaAccountSchema, {
        description: 'Results that were accessible to the caller.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
  },
  {
    ref: 'GoogleAnalyticsAdminV1betaListAccountsResponse',
    description: 'Request message for ListAccounts RPC.',
  },
)

export type GoogleAnalyticsAdminV1betaListAccountsResponse = Static<
  typeof GoogleAnalyticsAdminV1betaListAccountsResponseSchema
>

export const GoogleAnalyticsAdminV1betaListConversionEventsResponseSchema = Type.Object(
  {
    conversionEvents: Type.Optional(
      Type.Array(GoogleAnalyticsAdminV1betaConversionEventSchema, {
        description: 'The requested conversion events',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
  },
  {
    ref: 'GoogleAnalyticsAdminV1betaListConversionEventsResponse',
    description: 'Response message for ListConversionEvents RPC.',
  },
)

export type GoogleAnalyticsAdminV1betaListConversionEventsResponse = Static<
  typeof GoogleAnalyticsAdminV1betaListConversionEventsResponseSchema
>

export const GoogleAnalyticsAdminV1betaListCustomDimensionsResponseSchema = Type.Object(
  {
    customDimensions: Type.Optional(
      Type.Array(GoogleAnalyticsAdminV1betaCustomDimensionSchema, {
        description: 'List of CustomDimensions.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
  },
  {
    ref: 'GoogleAnalyticsAdminV1betaListCustomDimensionsResponse',
    description: 'Response message for ListCustomDimensions RPC.',
  },
)

export type GoogleAnalyticsAdminV1betaListCustomDimensionsResponse = Static<
  typeof GoogleAnalyticsAdminV1betaListCustomDimensionsResponseSchema
>

export const GoogleAnalyticsAdminV1betaListCustomMetricsResponseSchema = Type.Object(
  {
    customMetrics: Type.Optional(
      Type.Array(GoogleAnalyticsAdminV1betaCustomMetricSchema, {
        description: 'List of CustomMetrics.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
  },
  {
    ref: 'GoogleAnalyticsAdminV1betaListCustomMetricsResponse',
    description: 'Response message for ListCustomMetrics RPC.',
  },
)

export type GoogleAnalyticsAdminV1betaListCustomMetricsResponse = Static<
  typeof GoogleAnalyticsAdminV1betaListCustomMetricsResponseSchema
>

export const GoogleAnalyticsAdminV1betaListDataStreamsResponseSchema = Type.Object(
  {
    dataStreams: Type.Optional(
      Type.Array(GoogleAnalyticsAdminV1betaDataStreamSchema, {
        description: 'List of DataStreams.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
  },
  {
    ref: 'GoogleAnalyticsAdminV1betaListDataStreamsResponse',
    description: 'Response message for ListDataStreams RPC.',
  },
)

export type GoogleAnalyticsAdminV1betaListDataStreamsResponse = Static<
  typeof GoogleAnalyticsAdminV1betaListDataStreamsResponseSchema
>

export const GoogleAnalyticsAdminV1betaListFirebaseLinksResponseSchema = Type.Object(
  {
    firebaseLinks: Type.Optional(
      Type.Array(GoogleAnalyticsAdminV1betaFirebaseLinkSchema, {
        description: 'List of FirebaseLinks. This will have at most one value.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages. Currently, Google Analytics supports only one FirebaseLink per property, so this will never be populated.',
      }),
    ),
  },
  {
    ref: 'GoogleAnalyticsAdminV1betaListFirebaseLinksResponse',
    description: 'Response message for ListFirebaseLinks RPC',
  },
)

export type GoogleAnalyticsAdminV1betaListFirebaseLinksResponse = Static<
  typeof GoogleAnalyticsAdminV1betaListFirebaseLinksResponseSchema
>

export const GoogleAnalyticsAdminV1betaListGoogleAdsLinksResponseSchema = Type.Object(
  {
    googleAdsLinks: Type.Optional(
      Type.Array(GoogleAnalyticsAdminV1betaGoogleAdsLinkSchema, {
        description: 'List of GoogleAdsLinks.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
  },
  {
    ref: 'GoogleAnalyticsAdminV1betaListGoogleAdsLinksResponse',
    description: 'Response message for ListGoogleAdsLinks RPC.',
  },
)

export type GoogleAnalyticsAdminV1betaListGoogleAdsLinksResponse = Static<
  typeof GoogleAnalyticsAdminV1betaListGoogleAdsLinksResponseSchema
>

export const GoogleAnalyticsAdminV1betaListMeasurementProtocolSecretsResponseSchema = Type.Object(
  {
    measurementProtocolSecrets: Type.Optional(
      Type.Array(GoogleAnalyticsAdminV1betaMeasurementProtocolSecretSchema, {
        description: 'A list of secrets for the parent stream specified in the request.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
  },
  {
    ref: 'GoogleAnalyticsAdminV1betaListMeasurementProtocolSecretsResponse',
    description: 'Response message for ListMeasurementProtocolSecret RPC',
  },
)

export type GoogleAnalyticsAdminV1betaListMeasurementProtocolSecretsResponse = Static<
  typeof GoogleAnalyticsAdminV1betaListMeasurementProtocolSecretsResponseSchema
>

export const GoogleAnalyticsAdminV1betaListPropertiesResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    properties: Type.Optional(
      Type.Array(GoogleAnalyticsAdminV1betaPropertySchema, {
        description: 'Results that matched the filter criteria and were accessible to the caller.',
      }),
    ),
  },
  {
    ref: 'GoogleAnalyticsAdminV1betaListPropertiesResponse',
    description: 'Response message for ListProperties RPC.',
  },
)

export type GoogleAnalyticsAdminV1betaListPropertiesResponse = Static<
  typeof GoogleAnalyticsAdminV1betaListPropertiesResponseSchema
>

export const GoogleAnalyticsAdminV1betaProvisionAccountTicketRequestSchema = Type.Object(
  {
    account: Type.Optional(GoogleAnalyticsAdminV1betaAccountSchema),
    redirectUri: Type.Optional(
      Type.String({
        description:
          'Redirect URI where the user will be sent after accepting Terms of Service. Must be configured in Cloud Console as a Redirect URI.',
      }),
    ),
  },
  {
    ref: 'GoogleAnalyticsAdminV1betaProvisionAccountTicketRequest',
    description: 'Request message for ProvisionAccountTicket RPC.',
  },
)

export type GoogleAnalyticsAdminV1betaProvisionAccountTicketRequest = Static<
  typeof GoogleAnalyticsAdminV1betaProvisionAccountTicketRequestSchema
>

export const GoogleAnalyticsAdminV1betaProvisionAccountTicketResponseSchema = Type.Object(
  {
    accountTicketId: Type.Optional(
      Type.String({ description: 'The param to be passed in the ToS link.' }),
    ),
  },
  {
    ref: 'GoogleAnalyticsAdminV1betaProvisionAccountTicketResponse',
    description: 'Response message for ProvisionAccountTicket RPC.',
  },
)

export type GoogleAnalyticsAdminV1betaProvisionAccountTicketResponse = Static<
  typeof GoogleAnalyticsAdminV1betaProvisionAccountTicketResponseSchema
>

export const GoogleAnalyticsAdminV1betaRunAccessReportRequestSchema = Type.Object(
  {
    dateRanges: Type.Optional(
      Type.Array(GoogleAnalyticsAdminV1betaAccessDateRangeSchema, {
        description:
          'Date ranges of access records to read. If multiple date ranges are requested, each response row will contain a zero based date range index. If two date ranges overlap, the access records for the overlapping days is included in the response rows for both date ranges. Requests are allowed up to 2 date ranges.',
      }),
    ),
    dimensionFilter: Type.Optional(GoogleAnalyticsAdminV1betaAccessFilterExpressionSchema),
    dimensions: Type.Optional(
      Type.Array(GoogleAnalyticsAdminV1betaAccessDimensionSchema, {
        description:
          'The dimensions requested and displayed in the response. Requests are allowed up to 9 dimensions.',
      }),
    ),
    limit: Type.Optional(
      Type.String({
        description:
          "The number of rows to return. If unspecified, 10,000 rows are returned. The API returns a maximum of 100,000 rows per request, no matter how many you ask for. `limit` must be positive. The API may return fewer rows than the requested `limit`, if there aren't as many remaining rows as the `limit`. For instance, there are fewer than 300 possible values for the dimension `country`, so when reporting on only `country`, you can't get more than 300 rows, even if you set `limit` to a higher value. To learn more about this pagination parameter, see [Pagination](https://developers.google.com/analytics/devguides/reporting/data/v1/basics#pagination).",
      }),
    ),
    metricFilter: Type.Optional(GoogleAnalyticsAdminV1betaAccessFilterExpressionSchema),
    metrics: Type.Optional(
      Type.Array(GoogleAnalyticsAdminV1betaAccessMetricSchema, {
        description:
          'The metrics requested and displayed in the response. Requests are allowed up to 10 metrics.',
      }),
    ),
    offset: Type.Optional(
      Type.String({
        description:
          'The row count of the start row. The first row is counted as row 0. If offset is unspecified, it is treated as 0. If offset is zero, then this method will return the first page of results with `limit` entries. To learn more about this pagination parameter, see [Pagination](https://developers.google.com/analytics/devguides/reporting/data/v1/basics#pagination).',
      }),
    ),
    orderBys: Type.Optional(
      Type.Array(GoogleAnalyticsAdminV1betaAccessOrderBySchema, {
        description: 'Specifies how rows are ordered in the response.',
      }),
    ),
    returnEntityQuota: Type.Optional(
      Type.Boolean({
        description:
          "Toggles whether to return the current state of this Analytics Property's quota. Quota is returned in [AccessQuota](#AccessQuota). For account-level requests, this field must be false.",
      }),
    ),
    timeZone: Type.Optional(
      Type.String({
        description:
          'This request\'s time zone if specified. If unspecified, the property\'s time zone is used. The request\'s time zone is used to interpret the start & end dates of the report. Formatted as strings from the IANA Time Zone database (https://www.iana.org/time-zones); for example "America/New_York" or "Asia/Tokyo".',
      }),
    ),
  },
  {
    ref: 'GoogleAnalyticsAdminV1betaRunAccessReportRequest',
    description: 'The request for a Data Access Record Report.',
  },
)

export type GoogleAnalyticsAdminV1betaRunAccessReportRequest = Static<
  typeof GoogleAnalyticsAdminV1betaRunAccessReportRequestSchema
>

export const GoogleAnalyticsAdminV1betaRunAccessReportResponseSchema = Type.Object(
  {
    dimensionHeaders: Type.Optional(
      Type.Array(GoogleAnalyticsAdminV1betaAccessDimensionHeaderSchema, {
        description:
          'The header for a column in the report that corresponds to a specific dimension. The number of DimensionHeaders and ordering of DimensionHeaders matches the dimensions present in rows.',
      }),
    ),
    metricHeaders: Type.Optional(
      Type.Array(GoogleAnalyticsAdminV1betaAccessMetricHeaderSchema, {
        description:
          'The header for a column in the report that corresponds to a specific metric. The number of MetricHeaders and ordering of MetricHeaders matches the metrics present in rows.',
      }),
    ),
    quota: Type.Optional(GoogleAnalyticsAdminV1betaAccessQuotaSchema),
    rowCount: Type.Optional(
      Type.Integer({
        description:
          'The total number of rows in the query result. `rowCount` is independent of the number of rows returned in the response, the `limit` request parameter, and the `offset` request parameter. For example if a query returns 175 rows and includes `limit` of 50 in the API request, the response will contain `rowCount` of 175 but only 50 rows. To learn more about this pagination parameter, see [Pagination](https://developers.google.com/analytics/devguides/reporting/data/v1/basics#pagination).',
      }),
    ),
    rows: Type.Optional(
      Type.Array(GoogleAnalyticsAdminV1betaAccessRowSchema, {
        description: 'Rows of dimension value combinations and metric values in the report.',
      }),
    ),
  },
  {
    ref: 'GoogleAnalyticsAdminV1betaRunAccessReportResponse',
    description: 'The customized Data Access Record Report response.',
  },
)

export type GoogleAnalyticsAdminV1betaRunAccessReportResponse = Static<
  typeof GoogleAnalyticsAdminV1betaRunAccessReportResponseSchema
>

export const GoogleAnalyticsAdminV1betaSearchChangeHistoryEventsRequestSchema = Type.Object(
  {
    action: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('ACTION_TYPE_UNSPECIFIED'),
          Type.Literal('CREATED'),
          Type.Literal('UPDATED'),
          Type.Literal('DELETED'),
        ]),
        {
          description:
            'Optional. If set, only return changes that match one or more of these types of actions.',
        },
      ),
    ),
    actorEmail: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. If set, only return changes if they are made by a user in this list.',
      }),
    ),
    earliestChangeTime: Type.Optional(
      Type.String({
        description: 'Optional. If set, only return changes made after this time (inclusive).',
      }),
    ),
    latestChangeTime: Type.Optional(
      Type.String({
        description: 'Optional. If set, only return changes made before this time (inclusive).',
      }),
    ),
    pageSize: Type.Optional(
      Type.Integer({
        description:
          'Optional. The maximum number of ChangeHistoryEvent items to return. The service may return fewer than this value, even if there are additional pages. If unspecified, at most 50 items will be returned. The maximum value is 200 (higher values will be coerced to the maximum).',
      }),
    ),
    pageToken: Type.Optional(
      Type.String({
        description:
          'Optional. A page token, received from a previous `SearchChangeHistoryEvents` call. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to `SearchChangeHistoryEvents` must match the call that provided the page token.',
      }),
    ),
    property: Type.Optional(
      Type.String({
        description:
          'Optional. Resource name for a child property. If set, only return changes made to this property or its child resources.',
      }),
    ),
    resourceType: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('CHANGE_HISTORY_RESOURCE_TYPE_UNSPECIFIED'),
          Type.Literal('ACCOUNT'),
          Type.Literal('PROPERTY'),
          Type.Literal('FIREBASE_LINK'),
          Type.Literal('GOOGLE_ADS_LINK'),
          Type.Literal('GOOGLE_SIGNALS_SETTINGS'),
          Type.Literal('CONVERSION_EVENT'),
          Type.Literal('MEASUREMENT_PROTOCOL_SECRET'),
          Type.Literal('DATA_RETENTION_SETTINGS'),
          Type.Literal('DISPLAY_VIDEO_360_ADVERTISER_LINK'),
          Type.Literal('DISPLAY_VIDEO_360_ADVERTISER_LINK_PROPOSAL'),
          Type.Literal('DATA_STREAM'),
          Type.Literal('ATTRIBUTION_SETTINGS'),
        ]),
        {
          description:
            'Optional. If set, only return changes if they are for a resource that matches at least one of these types.',
        },
      ),
    ),
  },
  {
    ref: 'GoogleAnalyticsAdminV1betaSearchChangeHistoryEventsRequest',
    description: 'Request message for SearchChangeHistoryEvents RPC.',
  },
)

export type GoogleAnalyticsAdminV1betaSearchChangeHistoryEventsRequest = Static<
  typeof GoogleAnalyticsAdminV1betaSearchChangeHistoryEventsRequestSchema
>

export const GoogleAnalyticsAdminV1betaSearchChangeHistoryEventsResponseSchema = Type.Object(
  {
    changeHistoryEvents: Type.Optional(
      Type.Array(GoogleAnalyticsAdminV1betaChangeHistoryEventSchema, {
        description: 'Results that were accessible to the caller.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
  },
  {
    ref: 'GoogleAnalyticsAdminV1betaSearchChangeHistoryEventsResponse',
    description: 'Response message for SearchAccounts RPC.',
  },
)

export type GoogleAnalyticsAdminV1betaSearchChangeHistoryEventsResponse = Static<
  typeof GoogleAnalyticsAdminV1betaSearchChangeHistoryEventsResponseSchema
>

export const GoogleProtobufEmptySchema = Type.Object(
  {},
  {
    ref: 'GoogleProtobufEmpty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type GoogleProtobufEmpty = Static<typeof GoogleProtobufEmptySchema>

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
