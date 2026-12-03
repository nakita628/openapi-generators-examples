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

export const ScreenviewDataSchema = Type.Object(
  {
    appName: Type.Optional(Type.String({ description: 'The application name.' })),
    mobileDeviceBranding: Type.Optional(
      Type.String({
        description: 'Mobile manufacturer or branded name. Eg: "Google", "Apple" etc.',
      }),
    ),
    mobileDeviceModel: Type.Optional(
      Type.String({ description: 'Mobile device model. Eg: "Pixel", "iPhone" etc.' }),
    ),
    screenName: Type.Optional(Type.String({ description: 'The name of the screen.' })),
  },
  { ref: 'ScreenviewData' },
)

export type ScreenviewData = Static<typeof ScreenviewDataSchema>

export const CustomDimensionSchema = Type.Object(
  {
    index: Type.Optional(Type.Integer({ description: 'Slot number of custom dimension.' })),
    value: Type.Optional(
      Type.String({
        description:
          'Value of the custom dimension. Default value (i.e. empty string) indicates clearing sesion/visitor scope custom dimension value.',
      }),
    ),
  },
  { ref: 'CustomDimension', description: 'Custom dimension.' },
)

export type CustomDimension = Static<typeof CustomDimensionSchema>

export const ProductDataSchema = Type.Object(
  {
    itemRevenue: Type.Optional(
      Type.Number({ description: 'The total revenue from purchased product items.' }),
    ),
    productName: Type.Optional(
      Type.String({
        description:
          'The product name, supplied by the e-commerce tracking application, for the purchased items.',
      }),
    ),
    productQuantity: Type.Optional(
      Type.String({ description: 'Total number of this product units in the transaction.' }),
    ),
    productSku: Type.Optional(
      Type.String({ description: 'Unique code that represents the product.' }),
    ),
  },
  { ref: 'ProductData', description: 'Details of the products in an e-commerce transaction.' },
)

export type ProductData = Static<typeof ProductDataSchema>

export const TransactionDataSchema = Type.Object(
  {
    transactionId: Type.Optional(
      Type.String({
        description:
          'The transaction ID, supplied by the e-commerce tracking method, for the purchase in the shopping cart.',
      }),
    ),
    transactionRevenue: Type.Optional(
      Type.Number({
        description: 'The total sale revenue (excluding shipping and tax) of the transaction.',
      }),
    ),
    transactionShipping: Type.Optional(Type.Number({ description: 'Total cost of shipping.' })),
    transactionTax: Type.Optional(Type.Number({ description: 'Total tax for the transaction.' })),
  },
  {
    ref: 'TransactionData',
    description:
      'Represents details collected when the visitor performs a transaction on the page.',
  },
)

export type TransactionData = Static<typeof TransactionDataSchema>

export const EcommerceDataSchema = Type.Object(
  {
    actionType: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('CLICK'),
          Type.Literal('DETAILS_VIEW'),
          Type.Literal('ADD_TO_CART'),
          Type.Literal('REMOVE_FROM_CART'),
          Type.Literal('CHECKOUT'),
          Type.Literal('PAYMENT'),
          Type.Literal('REFUND'),
          Type.Literal('CHECKOUT_OPTION'),
        ],
        { description: 'Action associated with this e-commerce action.' },
      ),
    ),
    ecommerceType: Type.Optional(
      Type.Union(
        [
          Type.Literal('ECOMMERCE_TYPE_UNSPECIFIED'),
          Type.Literal('CLASSIC'),
          Type.Literal('ENHANCED'),
        ],
        { description: 'The type of this e-commerce activity.' },
      ),
    ),
    products: Type.Optional(
      Type.Array(ProductDataSchema, {
        description: 'Details of the products in this transaction.',
      }),
    ),
    transaction: Type.Optional(TransactionDataSchema),
  },
  { ref: 'EcommerceData', description: 'E-commerce details associated with the user activity.' },
)

export type EcommerceData = Static<typeof EcommerceDataSchema>

export const EventDataSchema = Type.Object(
  {
    eventAction: Type.Optional(
      Type.String({ description: "Type of interaction with the object. Eg: 'play'." }),
    ),
    eventCategory: Type.Optional(
      Type.String({ description: "The object on the page that was interacted with. Eg: 'Video'." }),
    ),
    eventCount: Type.Optional(
      Type.String({ description: 'Number of such events in this activity.' }),
    ),
    eventLabel: Type.Optional(Type.String({ description: 'Label attached with the event.' })),
    eventValue: Type.Optional(
      Type.String({ description: 'Numeric value associated with the event.' }),
    ),
  },
  { ref: 'EventData', description: 'Represents all the details pertaining to an event.' },
)

export type EventData = Static<typeof EventDataSchema>

export const GoalDataSchema = Type.Object(
  {
    goalCompletionLocation: Type.Optional(
      Type.String({ description: 'URL of the page where this goal was completed.' }),
    ),
    goalCompletions: Type.Optional(
      Type.String({ description: 'Total number of goal completions in this activity.' }),
    ),
    goalIndex: Type.Optional(
      Type.Integer({ description: 'This identifies the goal as configured for the profile.' }),
    ),
    goalName: Type.Optional(Type.String({ description: 'Name of the goal.' })),
    goalPreviousStep1: Type.Optional(
      Type.String({ description: 'URL of the page one step prior to the goal completion.' }),
    ),
    goalPreviousStep2: Type.Optional(
      Type.String({ description: 'URL of the page two steps prior to the goal completion.' }),
    ),
    goalPreviousStep3: Type.Optional(
      Type.String({ description: 'URL of the page three steps prior to the goal completion.' }),
    ),
    goalValue: Type.Optional(Type.Number({ description: 'Value in this goal.' })),
  },
  { ref: 'GoalData', description: 'Represents all the details pertaining to a goal.' },
)

export type GoalData = Static<typeof GoalDataSchema>

export const GoalSetDataSchema = Type.Object(
  {
    goals: Type.Optional(
      Type.Array(GoalDataSchema, {
        description: 'All the goals that were reached in the current activity.',
      }),
    ),
  },
  {
    ref: 'GoalSetData',
    description: 'Represents a set of goals that were reached in an activity.',
  },
)

export type GoalSetData = Static<typeof GoalSetDataSchema>

export const PageviewDataSchema = Type.Object(
  {
    pagePath: Type.Optional(
      Type.String({ description: 'The URL of the page that the visitor viewed.' }),
    ),
    pageTitle: Type.Optional(
      Type.String({ description: 'The title of the page that the visitor viewed.' }),
    ),
  },
  {
    ref: 'PageviewData',
    description: 'Represents details collected when the visitor views a page.',
  },
)

export type PageviewData = Static<typeof PageviewDataSchema>

export const ActivitySchema = Type.Object(
  {
    activityTime: Type.Optional(
      Type.String({
        description:
          'Timestamp of the activity. If activities for a visit cross midnight and occur in two separate dates, then two sessions (one per date) share the session identifier. For example, say session ID 113472 has activity within 2019-08-20, and session ID 243742 has activity within 2019-08-25 and 2019-08-26. Session ID 113472 is one session, and session ID 243742 is two sessions.',
      }),
    ),
    activityType: Type.Optional(
      Type.Union(
        [
          Type.Literal('ACTIVITY_TYPE_UNSPECIFIED'),
          Type.Literal('PAGEVIEW'),
          Type.Literal('SCREENVIEW'),
          Type.Literal('GOAL'),
          Type.Literal('ECOMMERCE'),
          Type.Literal('EVENT'),
        ],
        { description: 'Type of this activity.' },
      ),
    ),
    appview: Type.Optional(ScreenviewDataSchema),
    campaign: Type.Optional(
      Type.String({
        description:
          'For manual campaign tracking, it is the value of the utm_campaign campaign tracking parameter. For AdWords autotagging, it is the name(s) of the online ad campaign(s) you use for the property. If you use neither, its value is (not set).',
      }),
    ),
    channelGrouping: Type.Optional(
      Type.String({
        description:
          "The Channel Group associated with an end user's session for this View (defined by the View's Channel Groupings).",
      }),
    ),
    customDimension: Type.Optional(
      Type.Array(CustomDimensionSchema, {
        description: 'A list of all custom dimensions associated with this activity.',
      }),
    ),
    ecommerce: Type.Optional(EcommerceDataSchema),
    event: Type.Optional(EventDataSchema),
    goals: Type.Optional(GoalSetDataSchema),
    hostname: Type.Optional(
      Type.String({ description: 'The hostname from which the tracking request was made.' }),
    ),
    keyword: Type.Optional(
      Type.String({
        description:
          'For manual campaign tracking, it is the value of the utm_term campaign tracking parameter. For AdWords traffic, it contains the best matching targeting criteria. For the display network, where multiple targeting criteria could have caused the ad to show up, it returns the best matching targeting criteria as selected by Ads. This could be display_keyword, site placement, boomuserlist, user_interest, age, or gender. Otherwise its value is (not set).',
      }),
    ),
    landingPagePath: Type.Optional(
      Type.String({ description: "The first page in users' sessions, or the landing page." }),
    ),
    medium: Type.Optional(
      Type.String({
        description:
          'The type of referrals. For manual campaign tracking, it is the value of the utm_medium campaign tracking parameter. For AdWords autotagging, it is cpc. If users came from a search engine detected by Google Analytics, it is organic. If the referrer is not a search engine, it is referral. If users came directly to the property and document.referrer is empty, its value is (none).',
      }),
    ),
    pageview: Type.Optional(PageviewDataSchema),
    source: Type.Optional(
      Type.String({
        description:
          'The source of referrals. For manual campaign tracking, it is the value of the utm_source campaign tracking parameter. For AdWords autotagging, it is google. If you use neither, it is the domain of the source (e.g., document.referrer) referring the users. It may also contain a port address. If users arrived without a referrer, its value is (direct).',
      }),
    ),
  },
  {
    ref: 'Activity',
    description:
      "An Activity represents data for an activity of a user. Note that an Activity is different from a hit. A hit might result in multiple Activity's. For example, if a hit includes a transaction and a goal completion, there will be two Activity protos for this hit, one for ECOMMERCE and one for GOAL. Conversely, multiple hits can also construct one Activity. In classic e-commerce, data for one transaction might be sent through multiple hits. These hits will be merged into one ECOMMERCE Activity.",
  },
)

export type Activity = Static<typeof ActivitySchema>

export const DateRangeSchema = Type.Object(
  {
    endDate: Type.Optional(
      Type.String({ description: 'The end date for the query in the format `YYYY-MM-DD`.' }),
    ),
    startDate: Type.Optional(
      Type.String({ description: 'The start date for the query in the format `YYYY-MM-DD`.' }),
    ),
  },
  {
    ref: 'DateRange',
    description:
      'A contiguous set of days: startDate, startDate + 1 day, ..., endDate. The start and end dates are specified in [ISO8601](https://en.wikipedia.org/wiki/ISO_8601) date format `YYYY-MM-DD`.',
  },
)

export type DateRange = Static<typeof DateRangeSchema>

export const CohortSchema = Type.Object(
  {
    dateRange: Type.Optional(DateRangeSchema),
    name: Type.Optional(
      Type.String({
        description:
          'A unique name for the cohort. If not defined name will be auto-generated with values cohort_[1234...].',
      }),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('UNSPECIFIED_COHORT_TYPE'), Type.Literal('FIRST_VISIT_DATE')], {
        description:
          'Type of the cohort. The only supported type as of now is `FIRST_VISIT_DATE`. If this field is unspecified the cohort is treated as `FIRST_VISIT_DATE` type cohort.',
      }),
    ),
  },
  {
    ref: 'Cohort',
    description:
      'Defines a cohort. A cohort is a group of users who share a common characteristic. For example, all users with the same acquisition date belong to the same cohort.',
  },
)

export type Cohort = Static<typeof CohortSchema>

export const CohortGroupSchema = Type.Object(
  {
    cohorts: Type.Optional(
      Type.Array(CohortSchema, { description: 'The definition for the cohort.' }),
    ),
    lifetimeValue: Type.Optional(
      Type.Boolean({
        description:
          'Enable Life Time Value (LTV). LTV measures lifetime value for users acquired through different channels. Please see: [Cohort Analysis](https://support.google.com/analytics/answer/6074676) and [Lifetime Value](https://support.google.com/analytics/answer/6182550) If the value of lifetimeValue is false: - The metric values are similar to the values in the web interface cohort report. - The cohort definition date ranges must be aligned to the calendar week and month. i.e. while requesting `ga:cohortNthWeek` the `startDate` in the cohort definition should be a Sunday and the `endDate` should be the following Saturday, and for `ga:cohortNthMonth`, the `startDate` should be the 1st of the month and `endDate` should be the last day of the month. When the lifetimeValue is true: - The metric values will correspond to the values in the web interface LifeTime value report. - The Lifetime Value report shows you how user value (Revenue) and engagement (Appviews, Goal Completions, Sessions, and Session Duration) grow during the 90 days after a user is acquired. - The metrics are calculated as a cumulative average per user per the time increment. - The cohort definition date ranges need not be aligned to the calendar week and month boundaries. - The `viewId` must be an [app view ID](https://support.google.com/analytics/answer/2649553#WebVersusAppViews)',
      }),
    ),
  },
  {
    ref: 'CohortGroup',
    description:
      'Defines a cohort group. For example: "cohortGroup": { "cohorts": [{ "name": "cohort 1", "type": "FIRST_VISIT_DATE", "dateRange": { "startDate": "2015-08-01", "endDate": "2015-08-01" } },{ "name": "cohort 2" "type": "FIRST_VISIT_DATE" "dateRange": { "startDate": "2015-07-01", "endDate": "2015-07-01" } }] }',
  },
)

export type CohortGroup = Static<typeof CohortGroupSchema>

export const MetricHeaderEntrySchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'The name of the header.' })),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('METRIC_TYPE_UNSPECIFIED'),
          Type.Literal('INTEGER'),
          Type.Literal('FLOAT'),
          Type.Literal('CURRENCY'),
          Type.Literal('PERCENT'),
          Type.Literal('TIME'),
        ],
        { description: 'The type of the metric, for example `INTEGER`.' },
      ),
    ),
  },
  { ref: 'MetricHeaderEntry', description: 'Header for the metrics.' },
)

export type MetricHeaderEntry = Static<typeof MetricHeaderEntrySchema>

export const PivotHeaderEntrySchema = Type.Object(
  {
    dimensionNames: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The name of the dimensions in the pivot response.',
      }),
    ),
    dimensionValues: Type.Optional(
      Type.Array(Type.String(), { description: 'The values for the dimensions in the pivot.' }),
    ),
    metric: Type.Optional(MetricHeaderEntrySchema),
  },
  {
    ref: 'PivotHeaderEntry',
    description:
      'The headers for the each of the metric column corresponding to the metrics requested in the pivots section of the response.',
  },
)

export type PivotHeaderEntry = Static<typeof PivotHeaderEntrySchema>

export const PivotHeaderSchema = Type.Object(
  {
    pivotHeaderEntries: Type.Optional(
      Type.Array(PivotHeaderEntrySchema, { description: 'A single pivot section header.' }),
    ),
    totalPivotGroupsCount: Type.Optional(
      Type.Integer({ description: 'The total number of groups for this pivot.' }),
    ),
  },
  {
    ref: 'PivotHeader',
    description: 'The headers for each of the pivot sections defined in the request.',
  },
)

export type PivotHeader = Static<typeof PivotHeaderSchema>

export const MetricHeaderSchema = Type.Object(
  {
    metricHeaderEntries: Type.Optional(
      Type.Array(MetricHeaderEntrySchema, {
        description: 'Headers for the metrics in the response.',
      }),
    ),
    pivotHeaders: Type.Optional(
      Type.Array(PivotHeaderSchema, { description: 'Headers for the pivots in the response.' }),
    ),
  },
  { ref: 'MetricHeader', description: 'The headers for the metrics.' },
)

export type MetricHeader = Static<typeof MetricHeaderSchema>

export const ColumnHeaderSchema = Type.Object(
  {
    dimensions: Type.Optional(
      Type.Array(Type.String(), { description: 'The dimension names in the response.' }),
    ),
    metricHeader: Type.Optional(MetricHeaderSchema),
  },
  { ref: 'ColumnHeader', description: 'Column headers.' },
)

export type ColumnHeader = Static<typeof ColumnHeaderSchema>

export const PivotValueRegionSchema = Type.Object(
  {
    values: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The values of the metrics in each of the pivot regions.',
      }),
    ),
  },
  { ref: 'PivotValueRegion', description: 'The metric values in the pivot region.' },
)

export type PivotValueRegion = Static<typeof PivotValueRegionSchema>

export const DateRangeValuesSchema = Type.Object(
  {
    pivotValueRegions: Type.Optional(
      Type.Array(PivotValueRegionSchema, { description: 'The values of each pivot region.' }),
    ),
    values: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Each value corresponds to each Metric in the request.',
      }),
    ),
  },
  {
    ref: 'DateRangeValues',
    description: 'Used to return a list of metrics for a single DateRange / dimension combination',
  },
)

export type DateRangeValues = Static<typeof DateRangeValuesSchema>

export const DimensionSchema = Type.Object(
  {
    histogramBuckets: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'If non-empty, we place dimension values into buckets after string to int64. Dimension values that are not the string representation of an integral value will be converted to zero. The bucket values have to be in increasing order. Each bucket is closed on the lower end, and open on the upper end. The "first" bucket includes all values less than the first boundary, the "last" bucket includes all values up to infinity. Dimension values that fall in a bucket get transformed to a new dimension value. For example, if one gives a list of "0, 1, 3, 4, 7", then we return the following buckets: - bucket #1: values < 0, dimension value "<0" - bucket #2: values in [0,1), dimension value "0" - bucket #3: values in [1,3), dimension value "1-2" - bucket #4: values in [3,4), dimension value "3" - bucket #5: values in [4,7), dimension value "4-6" - bucket #6: values >= 7, dimension value "7+" NOTE: If you are applying histogram mutation on any dimension, and using that dimension in sort, you will want to use the sort type `HISTOGRAM_BUCKET` for that purpose. Without that the dimension values will be sorted according to dictionary (lexicographic) order. For example the ascending dictionary order is: "<50", "1001+", "121-1000", "50-120" And the ascending `HISTOGRAM_BUCKET` order is: "<50", "50-120", "121-1000", "1001+" The client has to explicitly request `"orderType": "HISTOGRAM_BUCKET"` for a histogram-mutated dimension.',
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Name of the dimension to fetch, for example `ga:browser`.' }),
    ),
  },
  {
    ref: 'Dimension',
    description:
      '[Dimensions](https://support.google.com/analytics/answer/1033861) are attributes of your data. For example, the dimension `ga:city` indicates the city, for example, "Paris" or "New York", from which a session originates.',
  },
)

export type Dimension = Static<typeof DimensionSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const DimensionFilterSchema = Type.Object(
  {
    caseSensitive: Type.Optional(
      Type.Boolean({ description: 'Should the match be case sensitive? Default is false.' }),
    ),
    dimensionName: Type.Optional(
      Type.String({
        description: 'The dimension to filter on. A DimensionFilter must contain a dimension.',
      }),
    ),
    expressions: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Strings or regular expression to match against. Only the first value of the list is used for comparison unless the operator is `IN_LIST`. If `IN_LIST` operator, then the entire list is used to filter the dimensions as explained in the description of the `IN_LIST` operator.',
      }),
    ),
    not: Type.Optional(
      Type.Boolean({
        description:
          'Logical `NOT` operator. If this boolean is set to true, then the matching dimension values will be excluded in the report. The default is false.',
      }),
    ),
    operator: Type.Optional(
      Type.Union(
        [
          Type.Literal('OPERATOR_UNSPECIFIED'),
          Type.Literal('REGEXP'),
          Type.Literal('BEGINS_WITH'),
          Type.Literal('ENDS_WITH'),
          Type.Literal('PARTIAL'),
          Type.Literal('EXACT'),
          Type.Literal('NUMERIC_EQUAL'),
          Type.Literal('NUMERIC_GREATER_THAN'),
          Type.Literal('NUMERIC_LESS_THAN'),
          Type.Literal('IN_LIST'),
        ],
        { description: 'How to match the dimension to the expression. The default is REGEXP.' },
      ),
    ),
  },
  {
    ref: 'DimensionFilter',
    description: 'Dimension filter specifies the filtering options on a dimension.',
  },
)

export type DimensionFilter = Static<typeof DimensionFilterSchema>

export const DimensionFilterClauseSchema = Type.Object(
  {
    filters: Type.Optional(
      Type.Array(DimensionFilterSchema, {
        description:
          'The repeated set of filters. They are logically combined based on the operator specified.',
      }),
    ),
    operator: Type.Optional(
      Type.Union([Type.Literal('OPERATOR_UNSPECIFIED'), Type.Literal('OR'), Type.Literal('AND')], {
        description:
          'The operator for combining multiple dimension filters. If unspecified, it is treated as an `OR`.',
      }),
    ),
  },
  {
    ref: 'DimensionFilterClause',
    description:
      'A group of dimension filters. Set the operator value to specify how the filters are logically combined.',
  },
)

export type DimensionFilterClause = Static<typeof DimensionFilterClauseSchema>

export const SegmentDimensionFilterSchema = Type.Object(
  {
    caseSensitive: Type.Optional(
      Type.Boolean({
        description: 'Should the match be case sensitive, ignored for `IN_LIST` operator.',
      }),
    ),
    dimensionName: Type.Optional(
      Type.String({ description: 'Name of the dimension for which the filter is being applied.' }),
    ),
    expressions: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The list of expressions, only the first element is used for all operators',
      }),
    ),
    maxComparisonValue: Type.Optional(
      Type.String({ description: 'Maximum comparison values for `BETWEEN` match type.' }),
    ),
    minComparisonValue: Type.Optional(
      Type.String({ description: 'Minimum comparison values for `BETWEEN` match type.' }),
    ),
    operator: Type.Optional(
      Type.Union(
        [
          Type.Literal('OPERATOR_UNSPECIFIED'),
          Type.Literal('REGEXP'),
          Type.Literal('BEGINS_WITH'),
          Type.Literal('ENDS_WITH'),
          Type.Literal('PARTIAL'),
          Type.Literal('EXACT'),
          Type.Literal('IN_LIST'),
          Type.Literal('NUMERIC_LESS_THAN'),
          Type.Literal('NUMERIC_GREATER_THAN'),
          Type.Literal('NUMERIC_BETWEEN'),
        ],
        { description: 'The operator to use to match the dimension with the expressions.' },
      ),
    ),
  },
  {
    ref: 'SegmentDimensionFilter',
    description: 'Dimension filter specifies the filtering options on a dimension.',
  },
)

export type SegmentDimensionFilter = Static<typeof SegmentDimensionFilterSchema>

export const SegmentMetricFilterSchema = Type.Object(
  {
    comparisonValue: Type.Optional(
      Type.String({
        description:
          'The value to compare against. If the operator is `BETWEEN`, this value is treated as minimum comparison value.',
      }),
    ),
    maxComparisonValue: Type.Optional(
      Type.String({ description: 'Max comparison value is only used for `BETWEEN` operator.' }),
    ),
    metricName: Type.Optional(
      Type.String({
        description:
          'The metric that will be filtered on. A `metricFilter` must contain a metric name.',
      }),
    ),
    operator: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED_OPERATOR'),
          Type.Literal('LESS_THAN'),
          Type.Literal('GREATER_THAN'),
          Type.Literal('EQUAL'),
          Type.Literal('BETWEEN'),
        ],
        {
          description:
            'Specifies is the operation to perform to compare the metric. The default is `EQUAL`.',
        },
      ),
    ),
    scope: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED_SCOPE'),
          Type.Literal('PRODUCT'),
          Type.Literal('HIT'),
          Type.Literal('SESSION'),
          Type.Literal('USER'),
        ],
        {
          description:
            'Scope for a metric defines the level at which that metric is defined. The specified metric scope must be equal to or greater than its primary scope as defined in the data model. The primary scope is defined by if the segment is selecting users or sessions.',
        },
      ),
    ),
  },
  {
    ref: 'SegmentMetricFilter',
    description: 'Metric filter to be used in a segment filter clause.',
  },
)

export type SegmentMetricFilter = Static<typeof SegmentMetricFilterSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const SegmentFilterClauseSchema = Type.Object(
  {
    dimensionFilter: Type.Optional(SegmentDimensionFilterSchema),
    metricFilter: Type.Optional(SegmentMetricFilterSchema),
    not: Type.Optional(
      Type.Boolean({ description: 'Matches the complement (`!`) of the filter.' }),
    ),
  },
  {
    ref: 'SegmentFilterClause',
    description:
      'Filter Clause to be used in a segment definition, can be wither a metric or a dimension filter.',
  },
)

export type SegmentFilterClause = Static<typeof SegmentFilterClauseSchema>

export const OrFiltersForSegmentSchema = Type.Object(
  {
    segmentFilterClauses: Type.Optional(
      Type.Array(SegmentFilterClauseSchema, {
        description: 'List of segment filters to be combined with a `OR` operator.',
      }),
    ),
  },
  {
    ref: 'OrFiltersForSegment',
    description:
      'A list of segment filters in the `OR` group are combined with the logical OR operator.',
  },
)

export type OrFiltersForSegment = Static<typeof OrFiltersForSegmentSchema>

export const SegmentSequenceStepSchema = Type.Object(
  {
    matchType: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED_MATCH_TYPE'),
          Type.Literal('PRECEDES'),
          Type.Literal('IMMEDIATELY_PRECEDES'),
        ],
        {
          description:
            'Specifies if the step immediately precedes or can be any time before the next step.',
        },
      ),
    ),
    orFiltersForSegment: Type.Optional(
      Type.Array(OrFiltersForSegmentSchema, {
        description:
          'A sequence is specified with a list of Or grouped filters which are combined with `AND` operator.',
      }),
    ),
  },
  { ref: 'SegmentSequenceStep', description: 'A segment sequence definition.' },
)

export type SegmentSequenceStep = Static<typeof SegmentSequenceStepSchema>

export const SequenceSegmentSchema = Type.Object(
  {
    firstStepShouldMatchFirstHit: Type.Optional(
      Type.Boolean({
        description:
          'If set, first step condition must match the first hit of the visitor (in the date range).',
      }),
    ),
    segmentSequenceSteps: Type.Optional(
      Type.Array(SegmentSequenceStepSchema, { description: 'The list of steps in the sequence.' }),
    ),
  },
  {
    ref: 'SequenceSegment',
    description:
      'Sequence conditions consist of one or more steps, where each step is defined by one or more dimension/metric conditions. Multiple steps can be combined with special sequence operators.',
  },
)

export type SequenceSegment = Static<typeof SequenceSegmentSchema>

export const SimpleSegmentSchema = Type.Object(
  {
    orFiltersForSegment: Type.Optional(
      Type.Array(OrFiltersForSegmentSchema, {
        description:
          'A list of segment filters groups which are combined with logical `AND` operator.',
      }),
    ),
  },
  {
    ref: 'SimpleSegment',
    description:
      'A Simple segment conditions consist of one or more dimension/metric conditions that can be combined.',
  },
)

export type SimpleSegment = Static<typeof SimpleSegmentSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const SegmentFilterSchema = Type.Object(
  {
    not: Type.Optional(
      Type.Boolean({
        description:
          'If true, match the complement of simple or sequence segment. For example, to match all visits not from "New York", we can define the segment as follows: "sessionSegment": { "segmentFilters": [{ "simpleSegment" :{ "orFiltersForSegment": [{ "segmentFilterClauses":[{ "dimensionFilter": { "dimensionName": "ga:city", "expressions": ["New York"] } }] }] }, "not": "True" }] },',
      }),
    ),
    sequenceSegment: Type.Optional(SequenceSegmentSchema),
    simpleSegment: Type.Optional(SimpleSegmentSchema),
  },
  {
    ref: 'SegmentFilter',
    description:
      'SegmentFilter defines the segment to be either a simple or a sequence segment. A simple segment condition contains dimension and metric conditions to select the sessions or users. A sequence segment condition can be used to select users or sessions based on sequential conditions.',
  },
)

export type SegmentFilter = Static<typeof SegmentFilterSchema>

export const SegmentDefinitionSchema = Type.Object(
  {
    segmentFilters: Type.Optional(
      Type.Array(SegmentFilterSchema, {
        description:
          'A segment is defined by a set of segment filters which are combined together with a logical `AND` operation.',
      }),
    ),
  },
  {
    ref: 'SegmentDefinition',
    description:
      'SegmentDefinition defines the segment to be a set of SegmentFilters which are combined together with a logical `AND` operation.',
  },
)

export type SegmentDefinition = Static<typeof SegmentDefinitionSchema>

export const DynamicSegmentSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'The name of the dynamic segment.' })),
    sessionSegment: Type.Optional(SegmentDefinitionSchema),
    userSegment: Type.Optional(SegmentDefinitionSchema),
  },
  {
    ref: 'DynamicSegment',
    description:
      'Dynamic segment definition for defining the segment within the request. A segment can select users, sessions or both.',
  },
)

export type DynamicSegment = Static<typeof DynamicSegmentSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const MetricFilterSchema = Type.Object(
  {
    comparisonValue: Type.Optional(Type.String({ description: 'The value to compare against.' })),
    metricName: Type.Optional(
      Type.String({
        description:
          'The metric that will be filtered on. A metricFilter must contain a metric name. A metric name can be an alias earlier defined as a metric or it can also be a metric expression.',
      }),
    ),
    not: Type.Optional(
      Type.Boolean({
        description:
          'Logical `NOT` operator. If this boolean is set to true, then the matching metric values will be excluded in the report. The default is false.',
      }),
    ),
    operator: Type.Optional(
      Type.Union(
        [
          Type.Literal('OPERATOR_UNSPECIFIED'),
          Type.Literal('EQUAL'),
          Type.Literal('LESS_THAN'),
          Type.Literal('GREATER_THAN'),
          Type.Literal('IS_MISSING'),
        ],
        {
          description:
            'Is the metric `EQUAL`, `LESS_THAN` or `GREATER_THAN` the comparisonValue, the default is `EQUAL`. If the operator is `IS_MISSING`, checks if the metric is missing and would ignore the comparisonValue.',
        },
      ),
    ),
  },
  { ref: 'MetricFilter', description: 'MetricFilter specifies the filter on a metric.' },
)

export type MetricFilter = Static<typeof MetricFilterSchema>

export const MetricFilterClauseSchema = Type.Object(
  {
    filters: Type.Optional(
      Type.Array(MetricFilterSchema, {
        description:
          'The repeated set of filters. They are logically combined based on the operator specified.',
      }),
    ),
    operator: Type.Optional(
      Type.Union([Type.Literal('OPERATOR_UNSPECIFIED'), Type.Literal('OR'), Type.Literal('AND')], {
        description:
          'The operator for combining multiple metric filters. If unspecified, it is treated as an `OR`.',
      }),
    ),
  },
  {
    ref: 'MetricFilterClause',
    description:
      'Represents a group of metric filters. Set the operator value to specify how the filters are logically combined.',
  },
)

export type MetricFilterClause = Static<typeof MetricFilterClauseSchema>

export const MetricSchema = Type.Object(
  {
    alias: Type.Optional(
      Type.String({
        description:
          'An alias for the metric expression is an alternate name for the expression. The alias can be used for filtering and sorting. This field is optional and is useful if the expression is not a single metric but a complex expression which cannot be used in filtering and sorting. The alias is also used in the response column header.',
      }),
    ),
    expression: Type.Optional(
      Type.String({
        description:
          'A metric expression in the request. An expression is constructed from one or more metrics and numbers. Accepted operators include: Plus (+), Minus (-), Negation (Unary -), Divided by (/), Multiplied by (*), Parenthesis, Positive cardinal numbers (0-9), can include decimals and is limited to 1024 characters. Example `ga:totalRefunds/ga:users`, in most cases the metric expression is just a single metric name like `ga:users`. Adding mixed `MetricType` (E.g., `CURRENCY` + `PERCENTAGE`) metrics will result in unexpected results.',
      }),
    ),
    formattingType: Type.Optional(
      Type.Union(
        [
          Type.Literal('METRIC_TYPE_UNSPECIFIED'),
          Type.Literal('INTEGER'),
          Type.Literal('FLOAT'),
          Type.Literal('CURRENCY'),
          Type.Literal('PERCENT'),
          Type.Literal('TIME'),
        ],
        {
          description:
            'Specifies how the metric expression should be formatted, for example `INTEGER`.',
        },
      ),
    ),
  },
  {
    ref: 'Metric',
    description:
      '[Metrics](https://support.google.com/analytics/answer/1033861) are the quantitative measurements. For example, the metric `ga:users` indicates the total number of users for the requested time period.',
  },
)

export type Metric = Static<typeof MetricSchema>

export const OrderBySchema = Type.Object(
  {
    fieldName: Type.Optional(
      Type.String({
        description:
          'The field which to sort by. The default sort order is ascending. Example: `ga:browser`. Note, that you can only specify one field for sort here. For example, `ga:browser, ga:city` is not valid.',
      }),
    ),
    orderType: Type.Optional(
      Type.Union(
        [
          Type.Literal('ORDER_TYPE_UNSPECIFIED'),
          Type.Literal('VALUE'),
          Type.Literal('DELTA'),
          Type.Literal('SMART'),
          Type.Literal('HISTOGRAM_BUCKET'),
          Type.Literal('DIMENSION_AS_INTEGER'),
        ],
        { description: 'The order type. The default orderType is `VALUE`.' },
      ),
    ),
    sortOrder: Type.Optional(
      Type.Union(
        [
          Type.Literal('SORT_ORDER_UNSPECIFIED'),
          Type.Literal('ASCENDING'),
          Type.Literal('DESCENDING'),
        ],
        { description: 'The sorting order for the field.' },
      ),
    ),
  },
  { ref: 'OrderBy', description: 'Specifies the sorting options.' },
)

export type OrderBy = Static<typeof OrderBySchema>

export const PivotSchema = Type.Object(
  {
    dimensionFilterClauses: Type.Optional(
      Type.Array(DimensionFilterClauseSchema, {
        description:
          'DimensionFilterClauses are logically combined with an `AND` operator: only data that is included by all these DimensionFilterClauses contributes to the values in this pivot region. Dimension filters can be used to restrict the columns shown in the pivot region. For example if you have `ga:browser` as the requested dimension in the pivot region, and you specify key filters to restrict `ga:browser` to only "IE" or "Firefox", then only those two browsers would show up as columns.',
      }),
    ),
    dimensions: Type.Optional(
      Type.Array(DimensionSchema, {
        description:
          'A list of dimensions to show as pivot columns. A Pivot can have a maximum of 4 dimensions. Pivot dimensions are part of the restriction on the total number of dimensions allowed in the request.',
      }),
    ),
    maxGroupCount: Type.Optional(
      Type.Integer({
        description:
          'Specifies the maximum number of groups to return. The default value is 10, also the maximum value is 1,000.',
      }),
    ),
    metrics: Type.Optional(
      Type.Array(MetricSchema, {
        description:
          'The pivot metrics. Pivot metrics are part of the restriction on total number of metrics allowed in the request.',
      }),
    ),
    startGroup: Type.Optional(
      Type.Integer({
        description:
          'If k metrics were requested, then the response will contain some data-dependent multiple of k columns in the report. E.g., if you pivoted on the dimension `ga:browser` then you\'d get k columns for "Firefox", k columns for "IE", k columns for "Chrome", etc. The ordering of the groups of columns is determined by descending order of "total" for the first of the k values. Ties are broken by lexicographic ordering of the first pivot dimension, then lexicographic ordering of the second pivot dimension, and so on. E.g., if the totals for the first value for Firefox, IE, and Chrome were 8, 2, 8, respectively, the order of columns would be Chrome, Firefox, IE. The following let you choose which of the groups of k columns are included in the response.',
      }),
    ),
  },
  {
    ref: 'Pivot',
    description:
      'The Pivot describes the pivot section in the request. The Pivot helps rearrange the information in the table for certain reports by pivoting your data on a second dimension.',
  },
)

export type Pivot = Static<typeof PivotSchema>

export const SegmentSchema = Type.Object(
  {
    dynamicSegment: Type.Optional(DynamicSegmentSchema),
    segmentId: Type.Optional(
      Type.String({
        description: 'The segment ID of a built-in or custom segment, for example `gaid::-3`.',
      }),
    ),
  },
  {
    ref: 'Segment',
    description:
      'The segment definition, if the report needs to be segmented. A Segment is a subset of the Analytics data. For example, of the entire set of users, one Segment might be users from a particular country or city.',
  },
)

export type Segment = Static<typeof SegmentSchema>

export const ReportRequestSchema = Type.Object(
  {
    cohortGroup: Type.Optional(CohortGroupSchema),
    dateRanges: Type.Optional(
      Type.Array(DateRangeSchema, {
        description:
          'Date ranges in the request. The request can have a maximum of 2 date ranges. The response will contain a set of metric values for each combination of the dimensions for each date range in the request. So, if there are two date ranges, there will be two set of metric values, one for the original date range and one for the second date range. The `reportRequest.dateRanges` field should not be specified for cohorts or Lifetime value requests. If a date range is not provided, the default date range is (startDate: current date - 7 days, endDate: current date - 1 day). Every [ReportRequest](#ReportRequest) within a `batchGet` method must contain the same `dateRanges` definition.',
      }),
    ),
    dimensionFilterClauses: Type.Optional(
      Type.Array(DimensionFilterClauseSchema, {
        description:
          'The dimension filter clauses for filtering Dimension Values. They are logically combined with the `AND` operator. Note that filtering occurs before any dimensions are aggregated, so that the returned metrics represent the total for only the relevant dimensions.',
      }),
    ),
    dimensions: Type.Optional(
      Type.Array(DimensionSchema, {
        description: 'The dimensions requested. Requests can have a total of 9 dimensions.',
      }),
    ),
    filtersExpression: Type.Optional(
      Type.String({
        description:
          'Dimension or metric filters that restrict the data returned for your request. To use the `filtersExpression`, supply a dimension or metric on which to filter, followed by the filter expression. For example, the following expression selects `ga:browser` dimension which starts with Firefox; `ga:browser=~^Firefox`. For more information on dimensions and metric filters, see [Filters reference](https://developers.google.com/analytics/devguides/reporting/core/v3/reference#filters).',
      }),
    ),
    hideTotals: Type.Optional(
      Type.Boolean({
        description:
          'If set to true, hides the total of all metrics for all the matching rows, for every date range. The default false and will return the totals.',
      }),
    ),
    hideValueRanges: Type.Optional(
      Type.Boolean({
        description:
          'If set to true, hides the minimum and maximum across all matching rows. The default is false and the value ranges are returned.',
      }),
    ),
    includeEmptyRows: Type.Optional(
      Type.Boolean({
        description:
          'If set to false, the response does not include rows if all the retrieved metrics are equal to zero. The default is false which will exclude these rows.',
      }),
    ),
    metricFilterClauses: Type.Optional(
      Type.Array(MetricFilterClauseSchema, {
        description:
          'The metric filter clauses. They are logically combined with the `AND` operator. Metric filters look at only the first date range and not the comparing date range. Note that filtering on metrics occurs after the metrics are aggregated.',
      }),
    ),
    metrics: Type.Optional(
      Type.Array(MetricSchema, {
        description:
          'The metrics requested. Requests must specify at least one metric. Requests can have a total of 10 metrics.',
      }),
    ),
    orderBys: Type.Optional(
      Type.Array(OrderBySchema, {
        description:
          'Sort order on output rows. To compare two rows, the elements of the following are applied in order until a difference is found. All date ranges in the output get the same row order.',
      }),
    ),
    pageSize: Type.Optional(
      Type.Integer({
        description:
          "Page size is for paging and specifies the maximum number of returned rows. Page size should be >= 0. A query returns the default of 1,000 rows. The Analytics Core Reporting API returns a maximum of 100,000 rows per request, no matter how many you ask for. It can also return fewer rows than requested, if there aren't as many dimension segments as you expect. For instance, there are fewer than 300 possible values for `ga:country`, so when segmenting only by country, you can't get more than 300 rows, even if you set `pageSize` to a higher value.",
      }),
    ),
    pageToken: Type.Optional(
      Type.String({
        description:
          'A continuation token to get the next page of the results. Adding this to the request will return the rows after the pageToken. The pageToken should be the value returned in the nextPageToken parameter in the response to the GetReports request.',
      }),
    ),
    pivots: Type.Optional(
      Type.Array(PivotSchema, {
        description: 'The pivot definitions. Requests can have a maximum of 2 pivots.',
      }),
    ),
    samplingLevel: Type.Optional(
      Type.Union(
        [
          Type.Literal('SAMPLING_UNSPECIFIED'),
          Type.Literal('DEFAULT'),
          Type.Literal('SMALL'),
          Type.Literal('LARGE'),
        ],
        {
          description:
            'The desired report [sample](https://support.google.com/analytics/answer/2637192) size. If the the `samplingLevel` field is unspecified the `DEFAULT` sampling level is used. Every [ReportRequest](#ReportRequest) within a `batchGet` method must contain the same `samplingLevel` definition. See [developer guide](/analytics/devguides/reporting/core/v4/basics#sampling) for details.',
        },
      ),
    ),
    segments: Type.Optional(
      Type.Array(SegmentSchema, {
        description:
          'Segment the data returned for the request. A segment definition helps look at a subset of the segment request. A request can contain up to four segments. Every [ReportRequest](#ReportRequest) within a `batchGet` method must contain the same `segments` definition. Requests with segments must have the `ga:segment` dimension.',
      }),
    ),
    viewId: Type.Optional(
      Type.String({
        description:
          'The Analytics [view ID](https://support.google.com/analytics/answer/1009618) from which to retrieve data. Every [ReportRequest](#ReportRequest) within a `batchGet` method must contain the same `viewId`.',
      }),
    ),
  },
  {
    ref: 'ReportRequest',
    description: 'The main request class which specifies the Reporting API request.',
  },
)

export type ReportRequest = Static<typeof ReportRequestSchema>

export const GetReportsRequestSchema = Type.Object(
  {
    reportRequests: Type.Optional(
      Type.Array(ReportRequestSchema, {
        description:
          'Requests, each request will have a separate response. There can be a maximum of 5 requests. All requests should have the same `dateRanges`, `viewId`, `segments`, `samplingLevel`, and `cohortGroup`.',
      }),
    ),
    useResourceQuotas: Type.Optional(
      Type.Boolean({
        description:
          'Enables [resource based quotas](/analytics/devguides/reporting/core/v4/limits-quotas#analytics_reporting_api_v4), (defaults to `False`). If this field is set to `True` the per view (profile) quotas are governed by the computational cost of the request. Note that using cost based quotas will higher enable sampling rates. (10 Million for `SMALL`, 100M for `LARGE`. See the [limits and quotas documentation](/analytics/devguides/reporting/core/v4/limits-quotas#analytics_reporting_api_v4) for details.',
      }),
    ),
  },
  {
    ref: 'GetReportsRequest',
    description: 'The batch request containing multiple report request.',
  },
)

export type GetReportsRequest = Static<typeof GetReportsRequestSchema>

export const ReportRowSchema = Type.Object(
  {
    dimensions: Type.Optional(
      Type.Array(Type.String(), { description: 'List of requested dimensions.' }),
    ),
    metrics: Type.Optional(
      Type.Array(DateRangeValuesSchema, {
        description: 'List of metrics for each requested DateRange.',
      }),
    ),
  },
  { ref: 'ReportRow', description: 'A row in the report.' },
)

export type ReportRow = Static<typeof ReportRowSchema>

export const ReportDataSchema = Type.Object(
  {
    dataLastRefreshed: Type.Optional(
      Type.String({
        description:
          'The last time the data in the report was refreshed. All the hits received before this timestamp are included in the calculation of the report.',
      }),
    ),
    emptyReason: Type.Optional(
      Type.String({
        description: 'If empty reason is specified, the report is empty for this reason.',
      }),
    ),
    isDataGolden: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if response to this request is golden or not. Data is golden when the exact same request will not produce any new results if asked at a later point in time.',
      }),
    ),
    maximums: Type.Optional(
      Type.Array(DateRangeValuesSchema, {
        description:
          'Minimum and maximum values seen over all matching rows. These are both empty when `hideValueRanges` in the request is false, or when rowCount is zero.',
      }),
    ),
    minimums: Type.Optional(
      Type.Array(DateRangeValuesSchema, {
        description:
          'Minimum and maximum values seen over all matching rows. These are both empty when `hideValueRanges` in the request is false, or when rowCount is zero.',
      }),
    ),
    rowCount: Type.Optional(
      Type.Integer({ description: 'Total number of matching rows for this query.' }),
    ),
    rows: Type.Optional(
      Type.Array(ReportRowSchema, {
        description: "There's one ReportRow for every unique combination of dimensions.",
      }),
    ),
    samplesReadCounts: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'If the results are [sampled](https://support.google.com/analytics/answer/2637192), this returns the total number of samples read, one entry per date range. If the results are not sampled this field will not be defined. See [developer guide](/analytics/devguides/reporting/core/v4/basics#sampling) for details.',
      }),
    ),
    samplingSpaceSizes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'If the results are [sampled](https://support.google.com/analytics/answer/2637192), this returns the total number of samples present, one entry per date range. If the results are not sampled this field will not be defined. See [developer guide](/analytics/devguides/reporting/core/v4/basics#sampling) for details.',
      }),
    ),
    totals: Type.Optional(
      Type.Array(DateRangeValuesSchema, {
        description:
          'For each requested date range, for the set of all rows that match the query, every requested value format gets a total. The total for a value format is computed by first totaling the metrics mentioned in the value format and then evaluating the value format as a scalar expression. E.g., The "totals" for `3 / (ga:sessions + 2)` we compute `3 / ((sum of all relevant ga:sessions) + 2)`. Totals are computed before pagination.',
      }),
    ),
  },
  { ref: 'ReportData', description: 'The data part of the report.' },
)

export type ReportData = Static<typeof ReportDataSchema>

export const ReportSchema = Type.Object(
  {
    columnHeader: Type.Optional(ColumnHeaderSchema),
    data: Type.Optional(ReportDataSchema),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Page token to retrieve the next page of results in the list.' }),
    ),
  },
  { ref: 'Report', description: 'The data response corresponding to the request.' },
)

export type Report = Static<typeof ReportSchema>

export const ResourceQuotasRemainingSchema = Type.Object(
  {
    dailyQuotaTokensRemaining: Type.Optional(
      Type.Integer({ description: 'Daily resource quota remaining remaining.' }),
    ),
    hourlyQuotaTokensRemaining: Type.Optional(
      Type.Integer({ description: 'Hourly resource quota tokens remaining.' }),
    ),
  },
  {
    ref: 'ResourceQuotasRemaining',
    description:
      'The resource quota tokens remaining for the property after the request is completed.',
  },
)

export type ResourceQuotasRemaining = Static<typeof ResourceQuotasRemainingSchema>

export const GetReportsResponseSchema = Type.Object(
  {
    queryCost: Type.Optional(
      Type.Integer({
        description:
          'The amount of resource quota tokens deducted to execute the query. Includes all responses.',
      }),
    ),
    reports: Type.Optional(
      Type.Array(ReportSchema, { description: 'Responses corresponding to each of the request.' }),
    ),
    resourceQuotasRemaining: Type.Optional(ResourceQuotasRemainingSchema),
  },
  {
    ref: 'GetReportsResponse',
    description:
      'The main response class which holds the reports from the Reporting API `batchGet` call.',
  },
)

export type GetReportsResponse = Static<typeof GetReportsResponseSchema>

export const UserSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('USER_ID_TYPE_UNSPECIFIED'),
          Type.Literal('USER_ID'),
          Type.Literal('CLIENT_ID'),
        ],
        {
          description:
            'Type of the user in the request. The field `userId` is associated with this type.',
        },
      ),
    ),
    userId: Type.Optional(
      Type.String({ description: 'Unique Id of the user for which the data is being requested.' }),
    ),
  },
  { ref: 'User', description: 'Contains information to identify a particular user uniquely.' },
)

export type User = Static<typeof UserSchema>

export const SearchUserActivityRequestSchema = Type.Object(
  {
    activityTypes: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('ACTIVITY_TYPE_UNSPECIFIED'),
          Type.Literal('PAGEVIEW'),
          Type.Literal('SCREENVIEW'),
          Type.Literal('GOAL'),
          Type.Literal('ECOMMERCE'),
          Type.Literal('EVENT'),
        ]),
        {
          description:
            'Set of all activity types being requested. Only acvities matching these types will be returned in the response. If empty, all activies will be returned.',
        },
      ),
    ),
    dateRange: Type.Optional(DateRangeSchema),
    pageSize: Type.Optional(
      Type.Integer({
        description:
          "Page size is for paging and specifies the maximum number of returned rows. Page size should be > 0. If the value is 0 or if the field isn't specified, the request returns the default of 1000 rows per page.",
      }),
    ),
    pageToken: Type.Optional(
      Type.String({
        description:
          'A continuation token to get the next page of the results. Adding this to the request will return the rows after the pageToken. The pageToken should be the value returned in the nextPageToken parameter in the response to the [SearchUserActivityRequest](#SearchUserActivityRequest) request.',
      }),
    ),
    user: Type.Optional(UserSchema),
    viewId: Type.Optional(
      Type.String({
        description:
          'Required. The Analytics [view ID](https://support.google.com/analytics/answer/1009618) from which to retrieve data. Every [SearchUserActivityRequest](#SearchUserActivityRequest) must contain the `viewId`.',
      }),
    ),
  },
  {
    ref: 'SearchUserActivityRequest',
    description: 'The request to fetch User Report from Reporting API `userActivity:get` call.',
  },
)

export type SearchUserActivityRequest = Static<typeof SearchUserActivityRequestSchema>

export const UserActivitySessionSchema = Type.Object(
  {
    activities: Type.Optional(
      Type.Array(ActivitySchema, {
        description: 'Represents a detailed view into each of the activity in this session.',
      }),
    ),
    dataSource: Type.Optional(
      Type.String({
        description:
          'The data source of a hit. By default, hits sent from analytics.js are reported as "web" and hits sent from the mobile SDKs are reported as "app". These values can be overridden in the Measurement Protocol.',
      }),
    ),
    deviceCategory: Type.Optional(
      Type.String({ description: 'The type of device used: "mobile", "tablet" etc.' }),
    ),
    platform: Type.Optional(
      Type.String({
        description: 'Platform on which the activity happened: "android", "ios" etc.',
      }),
    ),
    sessionDate: Type.Optional(
      Type.String({ description: 'Date of this session in ISO-8601 format.' }),
    ),
    sessionId: Type.Optional(Type.String({ description: 'Unique ID of the session.' })),
  },
  {
    ref: 'UserActivitySession',
    description:
      'This represents a user session performed on a specific device at a certain time over a period of time.',
  },
)

export type UserActivitySession = Static<typeof UserActivitySessionSchema>

export const SearchUserActivityResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'This token should be passed to [SearchUserActivityRequest](#SearchUserActivityRequest) to retrieve the next page.',
      }),
    ),
    sampleRate: Type.Optional(
      Type.Number({
        description:
          'This field represents the [sampling rate](https://support.google.com/analytics/answer/2637192) for the given request and is a number between 0.0 to 1.0. See [developer guide](/analytics/devguides/reporting/core/v4/basics#sampling) for details.',
      }),
    ),
    sessions: Type.Optional(
      Type.Array(UserActivitySessionSchema, {
        description: 'Each record represents a session (device details, duration, etc).',
      }),
    ),
    totalRows: Type.Optional(
      Type.Integer({ description: 'Total rows returned by this query (across different pages).' }),
    ),
  },
  { ref: 'SearchUserActivityResponse', description: 'The response from `userActivity:get` call.' },
)

export type SearchUserActivityResponse = Static<typeof SearchUserActivityResponseSchema>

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
        'https://www.googleapis.com/auth/analytics': 'View and manage your Google Analytics data',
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
        'https://www.googleapis.com/auth/analytics': 'View and manage your Google Analytics data',
        'https://www.googleapis.com/auth/analytics.readonly':
          'See and download your Google Analytics data',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}
