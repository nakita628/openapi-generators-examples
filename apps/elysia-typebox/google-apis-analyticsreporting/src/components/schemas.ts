import { t } from 'elysia'

export const ScreenviewDataSchema = t.Object({
  appName: t.Optional(t.String({ description: 'The application name.' })),
  mobileDeviceBranding: t.Optional(
    t.String({ description: 'Mobile manufacturer or branded name. Eg: "Google", "Apple" etc.' }),
  ),
  mobileDeviceModel: t.Optional(
    t.String({ description: 'Mobile device model. Eg: "Pixel", "iPhone" etc.' }),
  ),
  screenName: t.Optional(t.String({ description: 'The name of the screen.' })),
})

export const CustomDimensionSchema = t.Object(
  {
    index: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Slot number of custom dimension.',
      }),
    ),
    value: t.Optional(
      t.String({
        description:
          'Value of the custom dimension. Default value (i.e. empty string) indicates clearing sesion/visitor scope custom dimension value.',
      }),
    ),
  },
  { description: 'Custom dimension.' },
)

export const ProductDataSchema = t.Object(
  {
    itemRevenue: t.Optional(
      t.Number({
        format: 'double',
        description: 'The total revenue from purchased product items.',
      }),
    ),
    productName: t.Optional(
      t.String({
        description:
          'The product name, supplied by the e-commerce tracking application, for the purchased items.',
      }),
    ),
    productQuantity: t.Optional(
      t.String({ description: 'Total number of this product units in the transaction.' }),
    ),
    productSku: t.Optional(t.String({ description: 'Unique code that represents the product.' })),
  },
  { description: 'Details of the products in an e-commerce transaction.' },
)

export const TransactionDataSchema = t.Object(
  {
    transactionId: t.Optional(
      t.String({
        description:
          'The transaction ID, supplied by the e-commerce tracking method, for the purchase in the shopping cart.',
      }),
    ),
    transactionRevenue: t.Optional(
      t.Number({
        format: 'double',
        description: 'The total sale revenue (excluding shipping and tax) of the transaction.',
      }),
    ),
    transactionShipping: t.Optional(
      t.Number({ format: 'double', description: 'Total cost of shipping.' }),
    ),
    transactionTax: t.Optional(
      t.Number({ format: 'double', description: 'Total tax for the transaction.' }),
    ),
  },
  {
    description:
      'Represents details collected when the visitor performs a transaction on the page.',
  },
)

export const EcommerceDataSchema = t.Object(
  {
    actionType: t.Optional(
      t.UnionEnum(
        [
          'UNKNOWN',
          'CLICK',
          'DETAILS_VIEW',
          'ADD_TO_CART',
          'REMOVE_FROM_CART',
          'CHECKOUT',
          'PAYMENT',
          'REFUND',
          'CHECKOUT_OPTION',
        ],
        { description: 'Action associated with this e-commerce action.', default: undefined },
      ),
    ),
    ecommerceType: t.Optional(
      t.UnionEnum(['ECOMMERCE_TYPE_UNSPECIFIED', 'CLASSIC', 'ENHANCED'], {
        description: 'The type of this e-commerce activity.',
        default: undefined,
      }),
    ),
    products: t.Optional(
      t.Array(ProductDataSchema, { description: 'Details of the products in this transaction.' }),
    ),
    transaction: t.Optional(TransactionDataSchema),
  },
  { description: 'E-commerce details associated with the user activity.' },
)

export const EventDataSchema = t.Object(
  {
    eventAction: t.Optional(
      t.String({ description: "Type of interaction with the object. Eg: 'play'." }),
    ),
    eventCategory: t.Optional(
      t.String({ description: "The object on the page that was interacted with. Eg: 'Video'." }),
    ),
    eventCount: t.Optional(t.String({ description: 'Number of such events in this activity.' })),
    eventLabel: t.Optional(t.String({ description: 'Label attached with the event.' })),
    eventValue: t.Optional(t.String({ description: 'Numeric value associated with the event.' })),
  },
  { description: 'Represents all the details pertaining to an event.' },
)

export const GoalDataSchema = t.Object(
  {
    goalCompletionLocation: t.Optional(
      t.String({ description: 'URL of the page where this goal was completed.' }),
    ),
    goalCompletions: t.Optional(
      t.String({ description: 'Total number of goal completions in this activity.' }),
    ),
    goalIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'This identifies the goal as configured for the profile.',
      }),
    ),
    goalName: t.Optional(t.String({ description: 'Name of the goal.' })),
    goalPreviousStep1: t.Optional(
      t.String({ description: 'URL of the page one step prior to the goal completion.' }),
    ),
    goalPreviousStep2: t.Optional(
      t.String({ description: 'URL of the page two steps prior to the goal completion.' }),
    ),
    goalPreviousStep3: t.Optional(
      t.String({ description: 'URL of the page three steps prior to the goal completion.' }),
    ),
    goalValue: t.Optional(t.Number({ format: 'double', description: 'Value in this goal.' })),
  },
  { description: 'Represents all the details pertaining to a goal.' },
)

export const GoalSetDataSchema = t.Object(
  {
    goals: t.Optional(
      t.Array(GoalDataSchema, {
        description: 'All the goals that were reached in the current activity.',
      }),
    ),
  },
  { description: 'Represents a set of goals that were reached in an activity.' },
)

export const PageviewDataSchema = t.Object(
  {
    pagePath: t.Optional(t.String({ description: 'The URL of the page that the visitor viewed.' })),
    pageTitle: t.Optional(
      t.String({ description: 'The title of the page that the visitor viewed.' }),
    ),
  },
  { description: 'Represents details collected when the visitor views a page.' },
)

export const ActivitySchema = t.Object(
  {
    activityTime: t.Optional(
      t.String({
        description:
          'Timestamp of the activity. If activities for a visit cross midnight and occur in two separate dates, then two sessions (one per date) share the session identifier. For example, say session ID 113472 has activity within 2019-08-20, and session ID 243742 has activity within 2019-08-25 and 2019-08-26. Session ID 113472 is one session, and session ID 243742 is two sessions.',
      }),
    ),
    activityType: t.Optional(
      t.UnionEnum(
        ['ACTIVITY_TYPE_UNSPECIFIED', 'PAGEVIEW', 'SCREENVIEW', 'GOAL', 'ECOMMERCE', 'EVENT'],
        { description: 'Type of this activity.', default: undefined },
      ),
    ),
    appview: t.Optional(ScreenviewDataSchema),
    campaign: t.Optional(
      t.String({
        description:
          'For manual campaign tracking, it is the value of the utm_campaign campaign tracking parameter. For AdWords autotagging, it is the name(s) of the online ad campaign(s) you use for the property. If you use neither, its value is (not set).',
      }),
    ),
    channelGrouping: t.Optional(
      t.String({
        description:
          "The Channel Group associated with an end user's session for this View (defined by the View's Channel Groupings).",
      }),
    ),
    customDimension: t.Optional(
      t.Array(CustomDimensionSchema, {
        description: 'A list of all custom dimensions associated with this activity.',
      }),
    ),
    ecommerce: t.Optional(EcommerceDataSchema),
    event: t.Optional(EventDataSchema),
    goals: t.Optional(GoalSetDataSchema),
    hostname: t.Optional(
      t.String({ description: 'The hostname from which the tracking request was made.' }),
    ),
    keyword: t.Optional(
      t.String({
        description:
          'For manual campaign tracking, it is the value of the utm_term campaign tracking parameter. For AdWords traffic, it contains the best matching targeting criteria. For the display network, where multiple targeting criteria could have caused the ad to show up, it returns the best matching targeting criteria as selected by Ads. This could be display_keyword, site placement, boomuserlist, user_interest, age, or gender. Otherwise its value is (not set).',
      }),
    ),
    landingPagePath: t.Optional(
      t.String({ description: "The first page in users' sessions, or the landing page." }),
    ),
    medium: t.Optional(
      t.String({
        description:
          'The type of referrals. For manual campaign tracking, it is the value of the utm_medium campaign tracking parameter. For AdWords autotagging, it is cpc. If users came from a search engine detected by Google Analytics, it is organic. If the referrer is not a search engine, it is referral. If users came directly to the property and document.referrer is empty, its value is (none).',
      }),
    ),
    pageview: t.Optional(PageviewDataSchema),
    source: t.Optional(
      t.String({
        description:
          'The source of referrals. For manual campaign tracking, it is the value of the utm_source campaign tracking parameter. For AdWords autotagging, it is google. If you use neither, it is the domain of the source (e.g., document.referrer) referring the users. It may also contain a port address. If users arrived without a referrer, its value is (direct).',
      }),
    ),
  },
  {
    description:
      "An Activity represents data for an activity of a user. Note that an Activity is different from a hit. A hit might result in multiple Activity's. For example, if a hit includes a transaction and a goal completion, there will be two Activity protos for this hit, one for ECOMMERCE and one for GOAL. Conversely, multiple hits can also construct one Activity. In classic e-commerce, data for one transaction might be sent through multiple hits. These hits will be merged into one ECOMMERCE Activity.",
  },
)

export const DateRangeSchema = t.Object(
  {
    endDate: t.Optional(
      t.String({ description: 'The end date for the query in the format `YYYY-MM-DD`.' }),
    ),
    startDate: t.Optional(
      t.String({ description: 'The start date for the query in the format `YYYY-MM-DD`.' }),
    ),
  },
  {
    description:
      'A contiguous set of days: startDate, startDate + 1 day, ..., endDate. The start and end dates are specified in [ISO8601](https://en.wikipedia.org/wiki/ISO_8601) date format `YYYY-MM-DD`.',
  },
)

export const CohortSchema = t.Object(
  {
    dateRange: t.Optional(DateRangeSchema),
    name: t.Optional(
      t.String({
        description:
          'A unique name for the cohort. If not defined name will be auto-generated with values cohort_[1234...].',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['UNSPECIFIED_COHORT_TYPE', 'FIRST_VISIT_DATE'], {
        description:
          'Type of the cohort. The only supported type as of now is `FIRST_VISIT_DATE`. If this field is unspecified the cohort is treated as `FIRST_VISIT_DATE` type cohort.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Defines a cohort. A cohort is a group of users who share a common characteristic. For example, all users with the same acquisition date belong to the same cohort.',
  },
)

export const CohortGroupSchema = t.Object(
  {
    cohorts: t.Optional(t.Array(CohortSchema, { description: 'The definition for the cohort.' })),
    lifetimeValue: t.Optional(
      t.Boolean({
        description:
          'Enable Life Time Value (LTV). LTV measures lifetime value for users acquired through different channels. Please see: [Cohort Analysis](https://support.google.com/analytics/answer/6074676) and [Lifetime Value](https://support.google.com/analytics/answer/6182550) If the value of lifetimeValue is false: - The metric values are similar to the values in the web interface cohort report. - The cohort definition date ranges must be aligned to the calendar week and month. i.e. while requesting `ga:cohortNthWeek` the `startDate` in the cohort definition should be a Sunday and the `endDate` should be the following Saturday, and for `ga:cohortNthMonth`, the `startDate` should be the 1st of the month and `endDate` should be the last day of the month. When the lifetimeValue is true: - The metric values will correspond to the values in the web interface LifeTime value report. - The Lifetime Value report shows you how user value (Revenue) and engagement (Appviews, Goal Completions, Sessions, and Session Duration) grow during the 90 days after a user is acquired. - The metrics are calculated as a cumulative average per user per the time increment. - The cohort definition date ranges need not be aligned to the calendar week and month boundaries. - The `viewId` must be an [app view ID](https://support.google.com/analytics/answer/2649553#WebVersusAppViews)',
      }),
    ),
  },
  {
    description:
      'Defines a cohort group. For example: "cohortGroup": { "cohorts": [{ "name": "cohort 1", "type": "FIRST_VISIT_DATE", "dateRange": { "startDate": "2015-08-01", "endDate": "2015-08-01" } },{ "name": "cohort 2" "type": "FIRST_VISIT_DATE" "dateRange": { "startDate": "2015-07-01", "endDate": "2015-07-01" } }] }',
  },
)

export const MetricHeaderEntrySchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'The name of the header.' })),
    type: t.Optional(
      t.UnionEnum(['METRIC_TYPE_UNSPECIFIED', 'INTEGER', 'FLOAT', 'CURRENCY', 'PERCENT', 'TIME'], {
        description: 'The type of the metric, for example `INTEGER`.',
        default: undefined,
      }),
    ),
  },
  { description: 'Header for the metrics.' },
)

export const PivotHeaderEntrySchema = t.Object(
  {
    dimensionNames: t.Optional(
      t.Array(t.String(), { description: 'The name of the dimensions in the pivot response.' }),
    ),
    dimensionValues: t.Optional(
      t.Array(t.String(), { description: 'The values for the dimensions in the pivot.' }),
    ),
    metric: t.Optional(MetricHeaderEntrySchema),
  },
  {
    description:
      'The headers for the each of the metric column corresponding to the metrics requested in the pivots section of the response.',
  },
)

export const PivotHeaderSchema = t.Object(
  {
    pivotHeaderEntries: t.Optional(
      t.Array(PivotHeaderEntrySchema, { description: 'A single pivot section header.' }),
    ),
    totalPivotGroupsCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The total number of groups for this pivot.',
      }),
    ),
  },
  { description: 'The headers for each of the pivot sections defined in the request.' },
)

export const MetricHeaderSchema = t.Object(
  {
    metricHeaderEntries: t.Optional(
      t.Array(MetricHeaderEntrySchema, { description: 'Headers for the metrics in the response.' }),
    ),
    pivotHeaders: t.Optional(
      t.Array(PivotHeaderSchema, { description: 'Headers for the pivots in the response.' }),
    ),
  },
  { description: 'The headers for the metrics.' },
)

export const ColumnHeaderSchema = t.Object(
  {
    dimensions: t.Optional(
      t.Array(t.String(), { description: 'The dimension names in the response.' }),
    ),
    metricHeader: t.Optional(MetricHeaderSchema),
  },
  { description: 'Column headers.' },
)

export const PivotValueRegionSchema = t.Object(
  {
    values: t.Optional(
      t.Array(t.String(), {
        description: 'The values of the metrics in each of the pivot regions.',
      }),
    ),
  },
  { description: 'The metric values in the pivot region.' },
)

export const DateRangeValuesSchema = t.Object(
  {
    pivotValueRegions: t.Optional(
      t.Array(PivotValueRegionSchema, { description: 'The values of each pivot region.' }),
    ),
    values: t.Optional(
      t.Array(t.String(), { description: 'Each value corresponds to each Metric in the request.' }),
    ),
  },
  {
    description: 'Used to return a list of metrics for a single DateRange / dimension combination',
  },
)

export const DimensionSchema = t.Object(
  {
    histogramBuckets: t.Optional(
      t.Array(t.String(), {
        description:
          'If non-empty, we place dimension values into buckets after string to int64. Dimension values that are not the string representation of an integral value will be converted to zero. The bucket values have to be in increasing order. Each bucket is closed on the lower end, and open on the upper end. The "first" bucket includes all values less than the first boundary, the "last" bucket includes all values up to infinity. Dimension values that fall in a bucket get transformed to a new dimension value. For example, if one gives a list of "0, 1, 3, 4, 7", then we return the following buckets: - bucket #1: values < 0, dimension value "<0" - bucket #2: values in [0,1), dimension value "0" - bucket #3: values in [1,3), dimension value "1-2" - bucket #4: values in [3,4), dimension value "3" - bucket #5: values in [4,7), dimension value "4-6" - bucket #6: values >= 7, dimension value "7+" NOTE: If you are applying histogram mutation on any dimension, and using that dimension in sort, you will want to use the sort type `HISTOGRAM_BUCKET` for that purpose. Without that the dimension values will be sorted according to dictionary (lexicographic) order. For example the ascending dictionary order is: "<50", "1001+", "121-1000", "50-120" And the ascending `HISTOGRAM_BUCKET` order is: "<50", "50-120", "121-1000", "1001+" The client has to explicitly request `"orderType": "HISTOGRAM_BUCKET"` for a histogram-mutated dimension.',
      }),
    ),
    name: t.Optional(
      t.String({ description: 'Name of the dimension to fetch, for example `ga:browser`.' }),
    ),
  },
  {
    description:
      '[Dimensions](https://support.google.com/analytics/answer/1033861) are attributes of your data. For example, the dimension `ga:city` indicates the city, for example, "Paris" or "New York", from which a session originates.',
  },
)

export const DimensionFilterSchema = t.Object(
  {
    caseSensitive: t.Optional(
      t.Boolean({ description: 'Should the match be case sensitive? Default is false.' }),
    ),
    dimensionName: t.Optional(
      t.String({
        description: 'The dimension to filter on. A DimensionFilter must contain a dimension.',
      }),
    ),
    expressions: t.Optional(
      t.Array(t.String(), {
        description:
          'Strings or regular expression to match against. Only the first value of the list is used for comparison unless the operator is `IN_LIST`. If `IN_LIST` operator, then the entire list is used to filter the dimensions as explained in the description of the `IN_LIST` operator.',
      }),
    ),
    not: t.Optional(
      t.Boolean({
        description:
          'Logical `NOT` operator. If this boolean is set to true, then the matching dimension values will be excluded in the report. The default is false.',
      }),
    ),
    operator: t.Optional(
      t.UnionEnum(
        [
          'OPERATOR_UNSPECIFIED',
          'REGEXP',
          'BEGINS_WITH',
          'ENDS_WITH',
          'PARTIAL',
          'EXACT',
          'NUMERIC_EQUAL',
          'NUMERIC_GREATER_THAN',
          'NUMERIC_LESS_THAN',
          'IN_LIST',
        ],
        {
          description: 'How to match the dimension to the expression. The default is REGEXP.',
          default: undefined,
        },
      ),
    ),
  },
  { description: 'Dimension filter specifies the filtering options on a dimension.' },
)

export const DimensionFilterClauseSchema = t.Object(
  {
    filters: t.Optional(
      t.Array(DimensionFilterSchema, {
        description:
          'The repeated set of filters. They are logically combined based on the operator specified.',
      }),
    ),
    operator: t.Optional(
      t.UnionEnum(['OPERATOR_UNSPECIFIED', 'OR', 'AND'], {
        description:
          'The operator for combining multiple dimension filters. If unspecified, it is treated as an `OR`.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'A group of dimension filters. Set the operator value to specify how the filters are logically combined.',
  },
)

export const SegmentDimensionFilterSchema = t.Object(
  {
    caseSensitive: t.Optional(
      t.Boolean({
        description: 'Should the match be case sensitive, ignored for `IN_LIST` operator.',
      }),
    ),
    dimensionName: t.Optional(
      t.String({ description: 'Name of the dimension for which the filter is being applied.' }),
    ),
    expressions: t.Optional(
      t.Array(t.String(), {
        description: 'The list of expressions, only the first element is used for all operators',
      }),
    ),
    maxComparisonValue: t.Optional(
      t.String({ description: 'Maximum comparison values for `BETWEEN` match type.' }),
    ),
    minComparisonValue: t.Optional(
      t.String({ description: 'Minimum comparison values for `BETWEEN` match type.' }),
    ),
    operator: t.Optional(
      t.UnionEnum(
        [
          'OPERATOR_UNSPECIFIED',
          'REGEXP',
          'BEGINS_WITH',
          'ENDS_WITH',
          'PARTIAL',
          'EXACT',
          'IN_LIST',
          'NUMERIC_LESS_THAN',
          'NUMERIC_GREATER_THAN',
          'NUMERIC_BETWEEN',
        ],
        {
          description: 'The operator to use to match the dimension with the expressions.',
          default: undefined,
        },
      ),
    ),
  },
  { description: 'Dimension filter specifies the filtering options on a dimension.' },
)

export const SegmentMetricFilterSchema = t.Object(
  {
    comparisonValue: t.Optional(
      t.String({
        description:
          'The value to compare against. If the operator is `BETWEEN`, this value is treated as minimum comparison value.',
      }),
    ),
    maxComparisonValue: t.Optional(
      t.String({ description: 'Max comparison value is only used for `BETWEEN` operator.' }),
    ),
    metricName: t.Optional(
      t.String({
        description:
          'The metric that will be filtered on. A `metricFilter` must contain a metric name.',
      }),
    ),
    operator: t.Optional(
      t.UnionEnum(['UNSPECIFIED_OPERATOR', 'LESS_THAN', 'GREATER_THAN', 'EQUAL', 'BETWEEN'], {
        description:
          'Specifies is the operation to perform to compare the metric. The default is `EQUAL`.',
        default: undefined,
      }),
    ),
    scope: t.Optional(
      t.UnionEnum(['UNSPECIFIED_SCOPE', 'PRODUCT', 'HIT', 'SESSION', 'USER'], {
        description:
          'Scope for a metric defines the level at which that metric is defined. The specified metric scope must be equal to or greater than its primary scope as defined in the data model. The primary scope is defined by if the segment is selecting users or sessions.',
        default: undefined,
      }),
    ),
  },
  { description: 'Metric filter to be used in a segment filter clause.' },
)

export const SegmentFilterClauseSchema = t.Object(
  {
    dimensionFilter: t.Optional(SegmentDimensionFilterSchema),
    metricFilter: t.Optional(SegmentMetricFilterSchema),
    not: t.Optional(t.Boolean({ description: 'Matches the complement (`!`) of the filter.' })),
  },
  {
    description:
      'Filter Clause to be used in a segment definition, can be wither a metric or a dimension filter.',
  },
)

export const OrFiltersForSegmentSchema = t.Object(
  {
    segmentFilterClauses: t.Optional(
      t.Array(SegmentFilterClauseSchema, {
        description: 'List of segment filters to be combined with a `OR` operator.',
      }),
    ),
  },
  {
    description:
      'A list of segment filters in the `OR` group are combined with the logical OR operator.',
  },
)

export const SegmentSequenceStepSchema = t.Object(
  {
    matchType: t.Optional(
      t.UnionEnum(['UNSPECIFIED_MATCH_TYPE', 'PRECEDES', 'IMMEDIATELY_PRECEDES'], {
        description:
          'Specifies if the step immediately precedes or can be any time before the next step.',
        default: undefined,
      }),
    ),
    orFiltersForSegment: t.Optional(
      t.Array(OrFiltersForSegmentSchema, {
        description:
          'A sequence is specified with a list of Or grouped filters which are combined with `AND` operator.',
      }),
    ),
  },
  { description: 'A segment sequence definition.' },
)

export const SequenceSegmentSchema = t.Object(
  {
    firstStepShouldMatchFirstHit: t.Optional(
      t.Boolean({
        description:
          'If set, first step condition must match the first hit of the visitor (in the date range).',
      }),
    ),
    segmentSequenceSteps: t.Optional(
      t.Array(SegmentSequenceStepSchema, { description: 'The list of steps in the sequence.' }),
    ),
  },
  {
    description:
      'Sequence conditions consist of one or more steps, where each step is defined by one or more dimension/metric conditions. Multiple steps can be combined with special sequence operators.',
  },
)

export const SimpleSegmentSchema = t.Object(
  {
    orFiltersForSegment: t.Optional(
      t.Array(OrFiltersForSegmentSchema, {
        description:
          'A list of segment filters groups which are combined with logical `AND` operator.',
      }),
    ),
  },
  {
    description:
      'A Simple segment conditions consist of one or more dimension/metric conditions that can be combined.',
  },
)

export const SegmentFilterSchema = t.Object(
  {
    not: t.Optional(
      t.Boolean({
        description:
          'If true, match the complement of simple or sequence segment. For example, to match all visits not from "New York", we can define the segment as follows: "sessionSegment": { "segmentFilters": [{ "simpleSegment" :{ "orFiltersForSegment": [{ "segmentFilterClauses":[{ "dimensionFilter": { "dimensionName": "ga:city", "expressions": ["New York"] } }] }] }, "not": "True" }] },',
      }),
    ),
    sequenceSegment: t.Optional(SequenceSegmentSchema),
    simpleSegment: t.Optional(SimpleSegmentSchema),
  },
  {
    description:
      'SegmentFilter defines the segment to be either a simple or a sequence segment. A simple segment condition contains dimension and metric conditions to select the sessions or users. A sequence segment condition can be used to select users or sessions based on sequential conditions.',
  },
)

export const SegmentDefinitionSchema = t.Object(
  {
    segmentFilters: t.Optional(
      t.Array(SegmentFilterSchema, {
        description:
          'A segment is defined by a set of segment filters which are combined together with a logical `AND` operation.',
      }),
    ),
  },
  {
    description:
      'SegmentDefinition defines the segment to be a set of SegmentFilters which are combined together with a logical `AND` operation.',
  },
)

export const DynamicSegmentSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'The name of the dynamic segment.' })),
    sessionSegment: t.Optional(SegmentDefinitionSchema),
    userSegment: t.Optional(SegmentDefinitionSchema),
  },
  {
    description:
      'Dynamic segment definition for defining the segment within the request. A segment can select users, sessions or both.',
  },
)

export const MetricFilterSchema = t.Object(
  {
    comparisonValue: t.Optional(t.String({ description: 'The value to compare against.' })),
    metricName: t.Optional(
      t.String({
        description:
          'The metric that will be filtered on. A metricFilter must contain a metric name. A metric name can be an alias earlier defined as a metric or it can also be a metric expression.',
      }),
    ),
    not: t.Optional(
      t.Boolean({
        description:
          'Logical `NOT` operator. If this boolean is set to true, then the matching metric values will be excluded in the report. The default is false.',
      }),
    ),
    operator: t.Optional(
      t.UnionEnum(['OPERATOR_UNSPECIFIED', 'EQUAL', 'LESS_THAN', 'GREATER_THAN', 'IS_MISSING'], {
        description:
          'Is the metric `EQUAL`, `LESS_THAN` or `GREATER_THAN` the comparisonValue, the default is `EQUAL`. If the operator is `IS_MISSING`, checks if the metric is missing and would ignore the comparisonValue.',
        default: undefined,
      }),
    ),
  },
  { description: 'MetricFilter specifies the filter on a metric.' },
)

export const MetricFilterClauseSchema = t.Object(
  {
    filters: t.Optional(
      t.Array(MetricFilterSchema, {
        description:
          'The repeated set of filters. They are logically combined based on the operator specified.',
      }),
    ),
    operator: t.Optional(
      t.UnionEnum(['OPERATOR_UNSPECIFIED', 'OR', 'AND'], {
        description:
          'The operator for combining multiple metric filters. If unspecified, it is treated as an `OR`.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Represents a group of metric filters. Set the operator value to specify how the filters are logically combined.',
  },
)

export const MetricSchema = t.Object(
  {
    alias: t.Optional(
      t.String({
        description:
          'An alias for the metric expression is an alternate name for the expression. The alias can be used for filtering and sorting. This field is optional and is useful if the expression is not a single metric but a complex expression which cannot be used in filtering and sorting. The alias is also used in the response column header.',
      }),
    ),
    expression: t.Optional(
      t.String({
        description:
          'A metric expression in the request. An expression is constructed from one or more metrics and numbers. Accepted operators include: Plus (+), Minus (-), Negation (Unary -), Divided by (/), Multiplied by (*), Parenthesis, Positive cardinal numbers (0-9), can include decimals and is limited to 1024 characters. Example `ga:totalRefunds/ga:users`, in most cases the metric expression is just a single metric name like `ga:users`. Adding mixed `MetricType` (E.g., `CURRENCY` + `PERCENTAGE`) metrics will result in unexpected results.',
      }),
    ),
    formattingType: t.Optional(
      t.UnionEnum(['METRIC_TYPE_UNSPECIFIED', 'INTEGER', 'FLOAT', 'CURRENCY', 'PERCENT', 'TIME'], {
        description:
          'Specifies how the metric expression should be formatted, for example `INTEGER`.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      '[Metrics](https://support.google.com/analytics/answer/1033861) are the quantitative measurements. For example, the metric `ga:users` indicates the total number of users for the requested time period.',
  },
)

export const OrderBySchema = t.Object(
  {
    fieldName: t.Optional(
      t.String({
        description:
          'The field which to sort by. The default sort order is ascending. Example: `ga:browser`. Note, that you can only specify one field for sort here. For example, `ga:browser, ga:city` is not valid.',
      }),
    ),
    orderType: t.Optional(
      t.UnionEnum(
        [
          'ORDER_TYPE_UNSPECIFIED',
          'VALUE',
          'DELTA',
          'SMART',
          'HISTOGRAM_BUCKET',
          'DIMENSION_AS_INTEGER',
        ],
        { description: 'The order type. The default orderType is `VALUE`.', default: undefined },
      ),
    ),
    sortOrder: t.Optional(
      t.UnionEnum(['SORT_ORDER_UNSPECIFIED', 'ASCENDING', 'DESCENDING'], {
        description: 'The sorting order for the field.',
        default: undefined,
      }),
    ),
  },
  { description: 'Specifies the sorting options.' },
)

export const PivotSchema = t.Object(
  {
    dimensionFilterClauses: t.Optional(
      t.Array(DimensionFilterClauseSchema, {
        description:
          'DimensionFilterClauses are logically combined with an `AND` operator: only data that is included by all these DimensionFilterClauses contributes to the values in this pivot region. Dimension filters can be used to restrict the columns shown in the pivot region. For example if you have `ga:browser` as the requested dimension in the pivot region, and you specify key filters to restrict `ga:browser` to only "IE" or "Firefox", then only those two browsers would show up as columns.',
      }),
    ),
    dimensions: t.Optional(
      t.Array(DimensionSchema, {
        description:
          'A list of dimensions to show as pivot columns. A Pivot can have a maximum of 4 dimensions. Pivot dimensions are part of the restriction on the total number of dimensions allowed in the request.',
      }),
    ),
    maxGroupCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Specifies the maximum number of groups to return. The default value is 10, also the maximum value is 1,000.',
      }),
    ),
    metrics: t.Optional(
      t.Array(MetricSchema, {
        description:
          'The pivot metrics. Pivot metrics are part of the restriction on total number of metrics allowed in the request.',
      }),
    ),
    startGroup: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'If k metrics were requested, then the response will contain some data-dependent multiple of k columns in the report. E.g., if you pivoted on the dimension `ga:browser` then you\'d get k columns for "Firefox", k columns for "IE", k columns for "Chrome", etc. The ordering of the groups of columns is determined by descending order of "total" for the first of the k values. Ties are broken by lexicographic ordering of the first pivot dimension, then lexicographic ordering of the second pivot dimension, and so on. E.g., if the totals for the first value for Firefox, IE, and Chrome were 8, 2, 8, respectively, the order of columns would be Chrome, Firefox, IE. The following let you choose which of the groups of k columns are included in the response.',
      }),
    ),
  },
  {
    description:
      'The Pivot describes the pivot section in the request. The Pivot helps rearrange the information in the table for certain reports by pivoting your data on a second dimension.',
  },
)

export const SegmentSchema = t.Object(
  {
    dynamicSegment: t.Optional(DynamicSegmentSchema),
    segmentId: t.Optional(
      t.String({
        description: 'The segment ID of a built-in or custom segment, for example `gaid::-3`.',
      }),
    ),
  },
  {
    description:
      'The segment definition, if the report needs to be segmented. A Segment is a subset of the Analytics data. For example, of the entire set of users, one Segment might be users from a particular country or city.',
  },
)

export const ReportRequestSchema = t.Object(
  {
    cohortGroup: t.Optional(CohortGroupSchema),
    dateRanges: t.Optional(
      t.Array(DateRangeSchema, {
        description:
          'Date ranges in the request. The request can have a maximum of 2 date ranges. The response will contain a set of metric values for each combination of the dimensions for each date range in the request. So, if there are two date ranges, there will be two set of metric values, one for the original date range and one for the second date range. The `reportRequest.dateRanges` field should not be specified for cohorts or Lifetime value requests. If a date range is not provided, the default date range is (startDate: current date - 7 days, endDate: current date - 1 day). Every [ReportRequest](#ReportRequest) within a `batchGet` method must contain the same `dateRanges` definition.',
      }),
    ),
    dimensionFilterClauses: t.Optional(
      t.Array(DimensionFilterClauseSchema, {
        description:
          'The dimension filter clauses for filtering Dimension Values. They are logically combined with the `AND` operator. Note that filtering occurs before any dimensions are aggregated, so that the returned metrics represent the total for only the relevant dimensions.',
      }),
    ),
    dimensions: t.Optional(
      t.Array(DimensionSchema, {
        description: 'The dimensions requested. Requests can have a total of 9 dimensions.',
      }),
    ),
    filtersExpression: t.Optional(
      t.String({
        description:
          'Dimension or metric filters that restrict the data returned for your request. To use the `filtersExpression`, supply a dimension or metric on which to filter, followed by the filter expression. For example, the following expression selects `ga:browser` dimension which starts with Firefox; `ga:browser=~^Firefox`. For more information on dimensions and metric filters, see [Filters reference](https://developers.google.com/analytics/devguides/reporting/core/v3/reference#filters).',
      }),
    ),
    hideTotals: t.Optional(
      t.Boolean({
        description:
          'If set to true, hides the total of all metrics for all the matching rows, for every date range. The default false and will return the totals.',
      }),
    ),
    hideValueRanges: t.Optional(
      t.Boolean({
        description:
          'If set to true, hides the minimum and maximum across all matching rows. The default is false and the value ranges are returned.',
      }),
    ),
    includeEmptyRows: t.Optional(
      t.Boolean({
        description:
          'If set to false, the response does not include rows if all the retrieved metrics are equal to zero. The default is false which will exclude these rows.',
      }),
    ),
    metricFilterClauses: t.Optional(
      t.Array(MetricFilterClauseSchema, {
        description:
          'The metric filter clauses. They are logically combined with the `AND` operator. Metric filters look at only the first date range and not the comparing date range. Note that filtering on metrics occurs after the metrics are aggregated.',
      }),
    ),
    metrics: t.Optional(
      t.Array(MetricSchema, {
        description:
          'The metrics requested. Requests must specify at least one metric. Requests can have a total of 10 metrics.',
      }),
    ),
    orderBys: t.Optional(
      t.Array(OrderBySchema, {
        description:
          'Sort order on output rows. To compare two rows, the elements of the following are applied in order until a difference is found. All date ranges in the output get the same row order.',
      }),
    ),
    pageSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "Page size is for paging and specifies the maximum number of returned rows. Page size should be >= 0. A query returns the default of 1,000 rows. The Analytics Core Reporting API returns a maximum of 100,000 rows per request, no matter how many you ask for. It can also return fewer rows than requested, if there aren't as many dimension segments as you expect. For instance, there are fewer than 300 possible values for `ga:country`, so when segmenting only by country, you can't get more than 300 rows, even if you set `pageSize` to a higher value.",
      }),
    ),
    pageToken: t.Optional(
      t.String({
        description:
          'A continuation token to get the next page of the results. Adding this to the request will return the rows after the pageToken. The pageToken should be the value returned in the nextPageToken parameter in the response to the GetReports request.',
      }),
    ),
    pivots: t.Optional(
      t.Array(PivotSchema, {
        description: 'The pivot definitions. Requests can have a maximum of 2 pivots.',
      }),
    ),
    samplingLevel: t.Optional(
      t.UnionEnum(['SAMPLING_UNSPECIFIED', 'DEFAULT', 'SMALL', 'LARGE'], {
        description:
          'The desired report [sample](https://support.google.com/analytics/answer/2637192) size. If the the `samplingLevel` field is unspecified the `DEFAULT` sampling level is used. Every [ReportRequest](#ReportRequest) within a `batchGet` method must contain the same `samplingLevel` definition. See [developer guide](/analytics/devguides/reporting/core/v4/basics#sampling) for details.',
        default: undefined,
      }),
    ),
    segments: t.Optional(
      t.Array(SegmentSchema, {
        description:
          'Segment the data returned for the request. A segment definition helps look at a subset of the segment request. A request can contain up to four segments. Every [ReportRequest](#ReportRequest) within a `batchGet` method must contain the same `segments` definition. Requests with segments must have the `ga:segment` dimension.',
      }),
    ),
    viewId: t.Optional(
      t.String({
        description:
          'The Analytics [view ID](https://support.google.com/analytics/answer/1009618) from which to retrieve data. Every [ReportRequest](#ReportRequest) within a `batchGet` method must contain the same `viewId`.',
      }),
    ),
  },
  { description: 'The main request class which specifies the Reporting API request.' },
)

export const GetReportsRequestSchema = t.Object(
  {
    reportRequests: t.Optional(
      t.Array(ReportRequestSchema, {
        description:
          'Requests, each request will have a separate response. There can be a maximum of 5 requests. All requests should have the same `dateRanges`, `viewId`, `segments`, `samplingLevel`, and `cohortGroup`.',
      }),
    ),
    useResourceQuotas: t.Optional(
      t.Boolean({
        description:
          'Enables [resource based quotas](/analytics/devguides/reporting/core/v4/limits-quotas#analytics_reporting_api_v4), (defaults to `False`). If this field is set to `True` the per view (profile) quotas are governed by the computational cost of the request. Note that using cost based quotas will higher enable sampling rates. (10 Million for `SMALL`, 100M for `LARGE`. See the [limits and quotas documentation](/analytics/devguides/reporting/core/v4/limits-quotas#analytics_reporting_api_v4) for details.',
      }),
    ),
  },
  { description: 'The batch request containing multiple report request.' },
)

export const ReportRowSchema = t.Object(
  {
    dimensions: t.Optional(t.Array(t.String(), { description: 'List of requested dimensions.' })),
    metrics: t.Optional(
      t.Array(DateRangeValuesSchema, {
        description: 'List of metrics for each requested DateRange.',
      }),
    ),
  },
  { description: 'A row in the report.' },
)

export const ReportDataSchema = t.Object(
  {
    dataLastRefreshed: t.Optional(
      t.String({
        description:
          'The last time the data in the report was refreshed. All the hits received before this timestamp are included in the calculation of the report.',
      }),
    ),
    emptyReason: t.Optional(
      t.String({
        description: 'If empty reason is specified, the report is empty for this reason.',
      }),
    ),
    isDataGolden: t.Optional(
      t.Boolean({
        description:
          'Indicates if response to this request is golden or not. Data is golden when the exact same request will not produce any new results if asked at a later point in time.',
      }),
    ),
    maximums: t.Optional(
      t.Array(DateRangeValuesSchema, {
        description:
          'Minimum and maximum values seen over all matching rows. These are both empty when `hideValueRanges` in the request is false, or when rowCount is zero.',
      }),
    ),
    minimums: t.Optional(
      t.Array(DateRangeValuesSchema, {
        description:
          'Minimum and maximum values seen over all matching rows. These are both empty when `hideValueRanges` in the request is false, or when rowCount is zero.',
      }),
    ),
    rowCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Total number of matching rows for this query.',
      }),
    ),
    rows: t.Optional(
      t.Array(ReportRowSchema, {
        description: "There's one ReportRow for every unique combination of dimensions.",
      }),
    ),
    samplesReadCounts: t.Optional(
      t.Array(t.String(), {
        description:
          'If the results are [sampled](https://support.google.com/analytics/answer/2637192), this returns the total number of samples read, one entry per date range. If the results are not sampled this field will not be defined. See [developer guide](/analytics/devguides/reporting/core/v4/basics#sampling) for details.',
      }),
    ),
    samplingSpaceSizes: t.Optional(
      t.Array(t.String(), {
        description:
          'If the results are [sampled](https://support.google.com/analytics/answer/2637192), this returns the total number of samples present, one entry per date range. If the results are not sampled this field will not be defined. See [developer guide](/analytics/devguides/reporting/core/v4/basics#sampling) for details.',
      }),
    ),
    totals: t.Optional(
      t.Array(DateRangeValuesSchema, {
        description:
          'For each requested date range, for the set of all rows that match the query, every requested value format gets a total. The total for a value format is computed by first totaling the metrics mentioned in the value format and then evaluating the value format as a scalar expression. E.g., The "totals" for `3 / (ga:sessions + 2)` we compute `3 / ((sum of all relevant ga:sessions) + 2)`. Totals are computed before pagination.',
      }),
    ),
  },
  { description: 'The data part of the report.' },
)

export const ReportSchema = t.Object(
  {
    columnHeader: t.Optional(ColumnHeaderSchema),
    data: t.Optional(ReportDataSchema),
    nextPageToken: t.Optional(
      t.String({ description: 'Page token to retrieve the next page of results in the list.' }),
    ),
  },
  { description: 'The data response corresponding to the request.' },
)

export const ResourceQuotasRemainingSchema = t.Object(
  {
    dailyQuotaTokensRemaining: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Daily resource quota remaining remaining.',
      }),
    ),
    hourlyQuotaTokensRemaining: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Hourly resource quota tokens remaining.',
      }),
    ),
  },
  {
    description:
      'The resource quota tokens remaining for the property after the request is completed.',
  },
)

export const GetReportsResponseSchema = t.Object(
  {
    queryCost: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The amount of resource quota tokens deducted to execute the query. Includes all responses.',
      }),
    ),
    reports: t.Optional(
      t.Array(ReportSchema, { description: 'Responses corresponding to each of the request.' }),
    ),
    resourceQuotasRemaining: t.Optional(ResourceQuotasRemainingSchema),
  },
  {
    description:
      'The main response class which holds the reports from the Reporting API `batchGet` call.',
  },
)

export const UserSchema = t.Object(
  {
    type: t.Optional(
      t.UnionEnum(['USER_ID_TYPE_UNSPECIFIED', 'USER_ID', 'CLIENT_ID'], {
        description:
          'Type of the user in the request. The field `userId` is associated with this type.',
        default: undefined,
      }),
    ),
    userId: t.Optional(
      t.String({ description: 'Unique Id of the user for which the data is being requested.' }),
    ),
  },
  { description: 'Contains information to identify a particular user uniquely.' },
)

export const SearchUserActivityRequestSchema = t.Object(
  {
    activityTypes: t.Optional(
      t.Array(
        t.UnionEnum(
          ['ACTIVITY_TYPE_UNSPECIFIED', 'PAGEVIEW', 'SCREENVIEW', 'GOAL', 'ECOMMERCE', 'EVENT'],
          { default: undefined },
        ),
        {
          description:
            'Set of all activity types being requested. Only acvities matching these types will be returned in the response. If empty, all activies will be returned.',
        },
      ),
    ),
    dateRange: t.Optional(DateRangeSchema),
    pageSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "Page size is for paging and specifies the maximum number of returned rows. Page size should be > 0. If the value is 0 or if the field isn't specified, the request returns the default of 1000 rows per page.",
      }),
    ),
    pageToken: t.Optional(
      t.String({
        description:
          'A continuation token to get the next page of the results. Adding this to the request will return the rows after the pageToken. The pageToken should be the value returned in the nextPageToken parameter in the response to the [SearchUserActivityRequest](#SearchUserActivityRequest) request.',
      }),
    ),
    user: t.Optional(UserSchema),
    viewId: t.Optional(
      t.String({
        description:
          'Required. The Analytics [view ID](https://support.google.com/analytics/answer/1009618) from which to retrieve data. Every [SearchUserActivityRequest](#SearchUserActivityRequest) must contain the `viewId`.',
      }),
    ),
  },
  { description: 'The request to fetch User Report from Reporting API `userActivity:get` call.' },
)

export const UserActivitySessionSchema = t.Object(
  {
    activities: t.Optional(
      t.Array(ActivitySchema, {
        description: 'Represents a detailed view into each of the activity in this session.',
      }),
    ),
    dataSource: t.Optional(
      t.String({
        description:
          'The data source of a hit. By default, hits sent from analytics.js are reported as "web" and hits sent from the mobile SDKs are reported as "app". These values can be overridden in the Measurement Protocol.',
      }),
    ),
    deviceCategory: t.Optional(
      t.String({ description: 'The type of device used: "mobile", "tablet" etc.' }),
    ),
    platform: t.Optional(
      t.String({ description: 'Platform on which the activity happened: "android", "ios" etc.' }),
    ),
    sessionDate: t.Optional(t.String({ description: 'Date of this session in ISO-8601 format.' })),
    sessionId: t.Optional(t.String({ description: 'Unique ID of the session.' })),
  },
  {
    description:
      'This represents a user session performed on a specific device at a certain time over a period of time.',
  },
)

export const SearchUserActivityResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'This token should be passed to [SearchUserActivityRequest](#SearchUserActivityRequest) to retrieve the next page.',
      }),
    ),
    sampleRate: t.Optional(
      t.Number({
        format: 'double',
        description:
          'This field represents the [sampling rate](https://support.google.com/analytics/answer/2637192) for the given request and is a number between 0.0 to 1.0. See [developer guide](/analytics/devguides/reporting/core/v4/basics#sampling) for details.',
      }),
    ),
    sessions: t.Optional(
      t.Array(UserActivitySessionSchema, {
        description: 'Each record represents a session (device details, duration, etc).',
      }),
    ),
    totalRows: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Total rows returned by this query (across different pages).',
      }),
    ),
  },
  { description: 'The response from `userActivity:get` call.' },
)
