import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ScreenviewDataSchema = type({
  'appName?': type('string').describe('The application name.'),
  'mobileDeviceBranding?': type('string').describe(
    'Mobile manufacturer or branded name. Eg: "Google", "Apple" etc.',
  ),
  'mobileDeviceModel?': type('string').describe('Mobile device model. Eg: "Pixel", "iPhone" etc.'),
  'screenName?': type('string').describe('The name of the screen.'),
}).configure({ ref: 'ScreenviewData' })

export type ScreenviewData = typeof ScreenviewDataSchema.infer

export const CustomDimensionSchema = type({
  'index?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Slot number of custom dimension.',
  ),
  'value?': type('string').describe(
    'Value of the custom dimension. Default value (i.e. empty string) indicates clearing sesion/visitor scope custom dimension value.',
  ),
})
  .describe('Custom dimension.')
  .configure({ ref: 'CustomDimension' })

export type CustomDimension = typeof CustomDimensionSchema.infer

export const ProductDataSchema = type({
  'itemRevenue?': type('number').describe('The total revenue from purchased product items.'),
  'productName?': type('string').describe(
    'The product name, supplied by the e-commerce tracking application, for the purchased items.',
  ),
  'productQuantity?': type('string').describe(
    'Total number of this product units in the transaction.',
  ),
  'productSku?': type('string').describe('Unique code that represents the product.'),
})
  .describe('Details of the products in an e-commerce transaction.')
  .configure({ ref: 'ProductData' })

export type ProductData = typeof ProductDataSchema.infer

export const TransactionDataSchema = type({
  'transactionId?': type('string').describe(
    'The transaction ID, supplied by the e-commerce tracking method, for the purchase in the shopping cart.',
  ),
  'transactionRevenue?': type('number').describe(
    'The total sale revenue (excluding shipping and tax) of the transaction.',
  ),
  'transactionShipping?': type('number').describe('Total cost of shipping.'),
  'transactionTax?': type('number').describe('Total tax for the transaction.'),
})
  .describe('Represents details collected when the visitor performs a transaction on the page.')
  .configure({ ref: 'TransactionData' })

export type TransactionData = typeof TransactionDataSchema.infer

export const EcommerceDataSchema = type({
  'actionType?': type(
    "'UNKNOWN' | 'CLICK' | 'DETAILS_VIEW' | 'ADD_TO_CART' | 'REMOVE_FROM_CART' | 'CHECKOUT' | 'PAYMENT' | 'REFUND' | 'CHECKOUT_OPTION'",
  ).describe('Action associated with this e-commerce action.'),
  'ecommerceType?': type("'ECOMMERCE_TYPE_UNSPECIFIED' | 'CLASSIC' | 'ENHANCED'").describe(
    'The type of this e-commerce activity.',
  ),
  'products?': type(ProductDataSchema)
    .array()
    .describe('Details of the products in this transaction.'),
  'transaction?': TransactionDataSchema.describe('Transaction details of this e-commerce action.'),
})
  .describe('E-commerce details associated with the user activity.')
  .configure({ ref: 'EcommerceData' })

export type EcommerceData = typeof EcommerceDataSchema.infer

export const EventDataSchema = type({
  'eventAction?': type('string').describe("Type of interaction with the object. Eg: 'play'."),
  'eventCategory?': type('string').describe(
    "The object on the page that was interacted with. Eg: 'Video'.",
  ),
  'eventCount?': type('string').describe('Number of such events in this activity.'),
  'eventLabel?': type('string').describe('Label attached with the event.'),
  'eventValue?': type('string').describe('Numeric value associated with the event.'),
})
  .describe('Represents all the details pertaining to an event.')
  .configure({ ref: 'EventData' })

export type EventData = typeof EventDataSchema.infer

export const GoalDataSchema = type({
  'goalCompletionLocation?': type('string').describe(
    'URL of the page where this goal was completed.',
  ),
  'goalCompletions?': type('string').describe('Total number of goal completions in this activity.'),
  'goalIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'This identifies the goal as configured for the profile.',
  ),
  'goalName?': type('string').describe('Name of the goal.'),
  'goalPreviousStep1?': type('string').describe(
    'URL of the page one step prior to the goal completion.',
  ),
  'goalPreviousStep2?': type('string').describe(
    'URL of the page two steps prior to the goal completion.',
  ),
  'goalPreviousStep3?': type('string').describe(
    'URL of the page three steps prior to the goal completion.',
  ),
  'goalValue?': type('number').describe('Value in this goal.'),
})
  .describe('Represents all the details pertaining to a goal.')
  .configure({ ref: 'GoalData' })

export type GoalData = typeof GoalDataSchema.infer

export const GoalSetDataSchema = type({
  'goals?': type(GoalDataSchema)
    .array()
    .describe('All the goals that were reached in the current activity.'),
})
  .describe('Represents a set of goals that were reached in an activity.')
  .configure({ ref: 'GoalSetData' })

export type GoalSetData = typeof GoalSetDataSchema.infer

export const PageviewDataSchema = type({
  'pagePath?': type('string').describe('The URL of the page that the visitor viewed.'),
  'pageTitle?': type('string').describe('The title of the page that the visitor viewed.'),
})
  .describe('Represents details collected when the visitor views a page.')
  .configure({ ref: 'PageviewData' })

export type PageviewData = typeof PageviewDataSchema.infer

export const ActivitySchema = type({
  'activityTime?': type('string').describe(
    'Timestamp of the activity. If activities for a visit cross midnight and occur in two separate dates, then two sessions (one per date) share the session identifier. For example, say session ID 113472 has activity within 2019-08-20, and session ID 243742 has activity within 2019-08-25 and 2019-08-26. Session ID 113472 is one session, and session ID 243742 is two sessions.',
  ),
  'activityType?': type(
    "'ACTIVITY_TYPE_UNSPECIFIED' | 'PAGEVIEW' | 'SCREENVIEW' | 'GOAL' | 'ECOMMERCE' | 'EVENT'",
  ).describe('Type of this activity.'),
  'appview?': ScreenviewDataSchema.describe(
    'This will be set if `activity_type` equals `SCREEN_VIEW`.',
  ),
  'campaign?': type('string').describe(
    'For manual campaign tracking, it is the value of the utm_campaign campaign tracking parameter. For AdWords autotagging, it is the name(s) of the online ad campaign(s) you use for the property. If you use neither, its value is (not set).',
  ),
  'channelGrouping?': type('string').describe(
    "The Channel Group associated with an end user's session for this View (defined by the View's Channel Groupings).",
  ),
  'customDimension?': type(CustomDimensionSchema)
    .array()
    .describe('A list of all custom dimensions associated with this activity.'),
  'ecommerce?': EcommerceDataSchema.describe(
    'This will be set if `activity_type` equals `ECOMMERCE`.',
  ),
  'event?': EventDataSchema.describe(
    'This field contains all the details pertaining to an event and will be set if `activity_type` equals `EVENT`.',
  ),
  'goals?': GoalSetDataSchema.describe(
    'This field contains a list of all the goals that were reached in this activity when `activity_type` equals `GOAL`.',
  ),
  'hostname?': type('string').describe('The hostname from which the tracking request was made.'),
  'keyword?': type('string').describe(
    'For manual campaign tracking, it is the value of the utm_term campaign tracking parameter. For AdWords traffic, it contains the best matching targeting criteria. For the display network, where multiple targeting criteria could have caused the ad to show up, it returns the best matching targeting criteria as selected by Ads. This could be display_keyword, site placement, boomuserlist, user_interest, age, or gender. Otherwise its value is (not set).',
  ),
  'landingPagePath?': type('string').describe(
    "The first page in users' sessions, or the landing page.",
  ),
  'medium?': type('string').describe(
    'The type of referrals. For manual campaign tracking, it is the value of the utm_medium campaign tracking parameter. For AdWords autotagging, it is cpc. If users came from a search engine detected by Google Analytics, it is organic. If the referrer is not a search engine, it is referral. If users came directly to the property and document.referrer is empty, its value is (none).',
  ),
  'pageview?': PageviewDataSchema.describe(
    'This will be set if `activity_type` equals `PAGEVIEW`. This field contains all the details about the visitor and the page that was visited.',
  ),
  'source?': type('string').describe(
    'The source of referrals. For manual campaign tracking, it is the value of the utm_source campaign tracking parameter. For AdWords autotagging, it is google. If you use neither, it is the domain of the source (e.g., document.referrer) referring the users. It may also contain a port address. If users arrived without a referrer, its value is (direct).',
  ),
})
  .describe(
    "An Activity represents data for an activity of a user. Note that an Activity is different from a hit. A hit might result in multiple Activity's. For example, if a hit includes a transaction and a goal completion, there will be two Activity protos for this hit, one for ECOMMERCE and one for GOAL. Conversely, multiple hits can also construct one Activity. In classic e-commerce, data for one transaction might be sent through multiple hits. These hits will be merged into one ECOMMERCE Activity.",
  )
  .configure({ ref: 'Activity' })

export type Activity = typeof ActivitySchema.infer

export const DateRangeSchema = type({
  'endDate?': type('string').describe('The end date for the query in the format `YYYY-MM-DD`.'),
  'startDate?': type('string').describe('The start date for the query in the format `YYYY-MM-DD`.'),
})
  .describe(
    'A contiguous set of days: startDate, startDate + 1 day, ..., endDate. The start and end dates are specified in [ISO8601](https://en.wikipedia.org/wiki/ISO_8601) date format `YYYY-MM-DD`.',
  )
  .configure({ ref: 'DateRange' })

export type DateRange = typeof DateRangeSchema.infer

export const CohortSchema = type({
  'dateRange?': DateRangeSchema.describe(
    'This is used for `FIRST_VISIT_DATE` cohort, the cohort selects users whose first visit date is between start date and end date defined in the DateRange. The date ranges should be aligned for cohort requests. If the request contains `ga:cohortNthDay` it should be exactly one day long, if `ga:cohortNthWeek` it should be aligned to the week boundary (starting at Sunday and ending Saturday), and for `ga:cohortNthMonth` the date range should be aligned to the month (starting at the first and ending on the last day of the month). For LTV requests there are no such restrictions. You do not need to supply a date range for the `reportsRequest.dateRanges` field.',
  ),
  'name?': type('string').describe(
    'A unique name for the cohort. If not defined name will be auto-generated with values cohort_[1234...].',
  ),
  'type?': type("'UNSPECIFIED_COHORT_TYPE' | 'FIRST_VISIT_DATE'").describe(
    'Type of the cohort. The only supported type as of now is `FIRST_VISIT_DATE`. If this field is unspecified the cohort is treated as `FIRST_VISIT_DATE` type cohort.',
  ),
})
  .describe(
    'Defines a cohort. A cohort is a group of users who share a common characteristic. For example, all users with the same acquisition date belong to the same cohort.',
  )
  .configure({ ref: 'Cohort' })

export type Cohort = typeof CohortSchema.infer

export const CohortGroupSchema = type({
  'cohorts?': type(CohortSchema).array().describe('The definition for the cohort.'),
  'lifetimeValue?': type('boolean').describe(
    'Enable Life Time Value (LTV). LTV measures lifetime value for users acquired through different channels. Please see: [Cohort Analysis](https://support.google.com/analytics/answer/6074676) and [Lifetime Value](https://support.google.com/analytics/answer/6182550) If the value of lifetimeValue is false: - The metric values are similar to the values in the web interface cohort report. - The cohort definition date ranges must be aligned to the calendar week and month. i.e. while requesting `ga:cohortNthWeek` the `startDate` in the cohort definition should be a Sunday and the `endDate` should be the following Saturday, and for `ga:cohortNthMonth`, the `startDate` should be the 1st of the month and `endDate` should be the last day of the month. When the lifetimeValue is true: - The metric values will correspond to the values in the web interface LifeTime value report. - The Lifetime Value report shows you how user value (Revenue) and engagement (Appviews, Goal Completions, Sessions, and Session Duration) grow during the 90 days after a user is acquired. - The metrics are calculated as a cumulative average per user per the time increment. - The cohort definition date ranges need not be aligned to the calendar week and month boundaries. - The `viewId` must be an [app view ID](https://support.google.com/analytics/answer/2649553#WebVersusAppViews)',
  ),
})
  .describe(
    'Defines a cohort group. For example: "cohortGroup": { "cohorts": [{ "name": "cohort 1", "type": "FIRST_VISIT_DATE", "dateRange": { "startDate": "2015-08-01", "endDate": "2015-08-01" } },{ "name": "cohort 2" "type": "FIRST_VISIT_DATE" "dateRange": { "startDate": "2015-07-01", "endDate": "2015-07-01" } }] }',
  )
  .configure({ ref: 'CohortGroup' })

export type CohortGroup = typeof CohortGroupSchema.infer

export const MetricHeaderEntrySchema = type({
  'name?': type('string').describe('The name of the header.'),
  'type?': type(
    "'METRIC_TYPE_UNSPECIFIED' | 'INTEGER' | 'FLOAT' | 'CURRENCY' | 'PERCENT' | 'TIME'",
  ).describe('The type of the metric, for example `INTEGER`.'),
})
  .describe('Header for the metrics.')
  .configure({ ref: 'MetricHeaderEntry' })

export type MetricHeaderEntry = typeof MetricHeaderEntrySchema.infer

export const PivotHeaderEntrySchema = type({
  'dimensionNames?': type('string[]').describe('The name of the dimensions in the pivot response.'),
  'dimensionValues?': type('string[]').describe('The values for the dimensions in the pivot.'),
  'metric?': MetricHeaderEntrySchema.describe('The metric header for the metric in the pivot.'),
})
  .describe(
    'The headers for the each of the metric column corresponding to the metrics requested in the pivots section of the response.',
  )
  .configure({ ref: 'PivotHeaderEntry' })

export type PivotHeaderEntry = typeof PivotHeaderEntrySchema.infer

export const PivotHeaderSchema = type({
  'pivotHeaderEntries?': type(PivotHeaderEntrySchema)
    .array()
    .describe('A single pivot section header.'),
  'totalPivotGroupsCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The total number of groups for this pivot.'),
})
  .describe('The headers for each of the pivot sections defined in the request.')
  .configure({ ref: 'PivotHeader' })

export type PivotHeader = typeof PivotHeaderSchema.infer

export const MetricHeaderSchema = type({
  'metricHeaderEntries?': type(MetricHeaderEntrySchema)
    .array()
    .describe('Headers for the metrics in the response.'),
  'pivotHeaders?': type(PivotHeaderSchema)
    .array()
    .describe('Headers for the pivots in the response.'),
})
  .describe('The headers for the metrics.')
  .configure({ ref: 'MetricHeader' })

export type MetricHeader = typeof MetricHeaderSchema.infer

export const ColumnHeaderSchema = type({
  'dimensions?': type('string[]').describe('The dimension names in the response.'),
  'metricHeader?': MetricHeaderSchema.describe('Metric headers for the metrics in the response.'),
})
  .describe('Column headers.')
  .configure({ ref: 'ColumnHeader' })

export type ColumnHeader = typeof ColumnHeaderSchema.infer

export const PivotValueRegionSchema = type({
  'values?': type('string[]').describe('The values of the metrics in each of the pivot regions.'),
})
  .describe('The metric values in the pivot region.')
  .configure({ ref: 'PivotValueRegion' })

export type PivotValueRegion = typeof PivotValueRegionSchema.infer

export const DateRangeValuesSchema = type({
  'pivotValueRegions?': type(PivotValueRegionSchema)
    .array()
    .describe('The values of each pivot region.'),
  'values?': type('string[]').describe('Each value corresponds to each Metric in the request.'),
})
  .describe('Used to return a list of metrics for a single DateRange / dimension combination')
  .configure({ ref: 'DateRangeValues' })

export type DateRangeValues = typeof DateRangeValuesSchema.infer

export const DimensionSchema = type({
  'histogramBuckets?': type('string[]').describe(
    'If non-empty, we place dimension values into buckets after string to int64. Dimension values that are not the string representation of an integral value will be converted to zero. The bucket values have to be in increasing order. Each bucket is closed on the lower end, and open on the upper end. The "first" bucket includes all values less than the first boundary, the "last" bucket includes all values up to infinity. Dimension values that fall in a bucket get transformed to a new dimension value. For example, if one gives a list of "0, 1, 3, 4, 7", then we return the following buckets: - bucket #1: values < 0, dimension value "<0" - bucket #2: values in [0,1), dimension value "0" - bucket #3: values in [1,3), dimension value "1-2" - bucket #4: values in [3,4), dimension value "3" - bucket #5: values in [4,7), dimension value "4-6" - bucket #6: values >= 7, dimension value "7+" NOTE: If you are applying histogram mutation on any dimension, and using that dimension in sort, you will want to use the sort type `HISTOGRAM_BUCKET` for that purpose. Without that the dimension values will be sorted according to dictionary (lexicographic) order. For example the ascending dictionary order is: "<50", "1001+", "121-1000", "50-120" And the ascending `HISTOGRAM_BUCKET` order is: "<50", "50-120", "121-1000", "1001+" The client has to explicitly request `"orderType": "HISTOGRAM_BUCKET"` for a histogram-mutated dimension.',
  ),
  'name?': type('string').describe('Name of the dimension to fetch, for example `ga:browser`.'),
})
  .describe(
    '[Dimensions](https://support.google.com/analytics/answer/1033861) are attributes of your data. For example, the dimension `ga:city` indicates the city, for example, "Paris" or "New York", from which a session originates.',
  )
  .configure({ ref: 'Dimension' })

export type Dimension = typeof DimensionSchema.infer

export const DimensionFilterSchema = type({
  'caseSensitive?': type('boolean').describe(
    'Should the match be case sensitive? Default is false.',
  ),
  'dimensionName?': type('string').describe(
    'The dimension to filter on. A DimensionFilter must contain a dimension.',
  ),
  'expressions?': type('string[]').describe(
    'Strings or regular expression to match against. Only the first value of the list is used for comparison unless the operator is `IN_LIST`. If `IN_LIST` operator, then the entire list is used to filter the dimensions as explained in the description of the `IN_LIST` operator.',
  ),
  'not?': type('boolean').describe(
    'Logical `NOT` operator. If this boolean is set to true, then the matching dimension values will be excluded in the report. The default is false.',
  ),
  'operator?': type(
    "'OPERATOR_UNSPECIFIED' | 'REGEXP' | 'BEGINS_WITH' | 'ENDS_WITH' | 'PARTIAL' | 'EXACT' | 'NUMERIC_EQUAL' | 'NUMERIC_GREATER_THAN' | 'NUMERIC_LESS_THAN' | 'IN_LIST'",
  ).describe('How to match the dimension to the expression. The default is REGEXP.'),
})
  .describe('Dimension filter specifies the filtering options on a dimension.')
  .configure({ ref: 'DimensionFilter' })

export type DimensionFilter = typeof DimensionFilterSchema.infer

export const DimensionFilterClauseSchema = type({
  'filters?': type(DimensionFilterSchema)
    .array()
    .describe(
      'The repeated set of filters. They are logically combined based on the operator specified.',
    ),
  'operator?': type("'OPERATOR_UNSPECIFIED' | 'OR' | 'AND'").describe(
    'The operator for combining multiple dimension filters. If unspecified, it is treated as an `OR`.',
  ),
})
  .describe(
    'A group of dimension filters. Set the operator value to specify how the filters are logically combined.',
  )
  .configure({ ref: 'DimensionFilterClause' })

export type DimensionFilterClause = typeof DimensionFilterClauseSchema.infer

export const SegmentDimensionFilterSchema = type({
  'caseSensitive?': type('boolean').describe(
    'Should the match be case sensitive, ignored for `IN_LIST` operator.',
  ),
  'dimensionName?': type('string').describe(
    'Name of the dimension for which the filter is being applied.',
  ),
  'expressions?': type('string[]').describe(
    'The list of expressions, only the first element is used for all operators',
  ),
  'maxComparisonValue?': type('string').describe(
    'Maximum comparison values for `BETWEEN` match type.',
  ),
  'minComparisonValue?': type('string').describe(
    'Minimum comparison values for `BETWEEN` match type.',
  ),
  'operator?': type(
    "'OPERATOR_UNSPECIFIED' | 'REGEXP' | 'BEGINS_WITH' | 'ENDS_WITH' | 'PARTIAL' | 'EXACT' | 'IN_LIST' | 'NUMERIC_LESS_THAN' | 'NUMERIC_GREATER_THAN' | 'NUMERIC_BETWEEN'",
  ).describe('The operator to use to match the dimension with the expressions.'),
})
  .describe('Dimension filter specifies the filtering options on a dimension.')
  .configure({ ref: 'SegmentDimensionFilter' })

export type SegmentDimensionFilter = typeof SegmentDimensionFilterSchema.infer

export const SegmentMetricFilterSchema = type({
  'comparisonValue?': type('string').describe(
    'The value to compare against. If the operator is `BETWEEN`, this value is treated as minimum comparison value.',
  ),
  'maxComparisonValue?': type('string').describe(
    'Max comparison value is only used for `BETWEEN` operator.',
  ),
  'metricName?': type('string').describe(
    'The metric that will be filtered on. A `metricFilter` must contain a metric name.',
  ),
  'operator?': type(
    "'UNSPECIFIED_OPERATOR' | 'LESS_THAN' | 'GREATER_THAN' | 'EQUAL' | 'BETWEEN'",
  ).describe(
    'Specifies is the operation to perform to compare the metric. The default is `EQUAL`.',
  ),
  'scope?': type("'UNSPECIFIED_SCOPE' | 'PRODUCT' | 'HIT' | 'SESSION' | 'USER'").describe(
    'Scope for a metric defines the level at which that metric is defined. The specified metric scope must be equal to or greater than its primary scope as defined in the data model. The primary scope is defined by if the segment is selecting users or sessions.',
  ),
})
  .describe('Metric filter to be used in a segment filter clause.')
  .configure({ ref: 'SegmentMetricFilter' })

export type SegmentMetricFilter = typeof SegmentMetricFilterSchema.infer

export const SegmentFilterClauseSchema = type({
  'dimensionFilter?': SegmentDimensionFilterSchema.describe(
    'Dimension Filter for the segment definition.',
  ),
  'metricFilter?': SegmentMetricFilterSchema.describe('Metric Filter for the segment definition.'),
  'not?': type('boolean').describe('Matches the complement (`!`) of the filter.'),
})
  .describe(
    'Filter Clause to be used in a segment definition, can be wither a metric or a dimension filter.',
  )
  .configure({ ref: 'SegmentFilterClause' })

export type SegmentFilterClause = typeof SegmentFilterClauseSchema.infer

export const OrFiltersForSegmentSchema = type({
  'segmentFilterClauses?': type(SegmentFilterClauseSchema)
    .array()
    .describe('List of segment filters to be combined with a `OR` operator.'),
})
  .describe(
    'A list of segment filters in the `OR` group are combined with the logical OR operator.',
  )
  .configure({ ref: 'OrFiltersForSegment' })

export type OrFiltersForSegment = typeof OrFiltersForSegmentSchema.infer

export const SegmentSequenceStepSchema = type({
  'matchType?': type("'UNSPECIFIED_MATCH_TYPE' | 'PRECEDES' | 'IMMEDIATELY_PRECEDES'").describe(
    'Specifies if the step immediately precedes or can be any time before the next step.',
  ),
  'orFiltersForSegment?': type(OrFiltersForSegmentSchema)
    .array()
    .describe(
      'A sequence is specified with a list of Or grouped filters which are combined with `AND` operator.',
    ),
})
  .describe('A segment sequence definition.')
  .configure({ ref: 'SegmentSequenceStep' })

export type SegmentSequenceStep = typeof SegmentSequenceStepSchema.infer

export const SequenceSegmentSchema = type({
  'firstStepShouldMatchFirstHit?': type('boolean').describe(
    'If set, first step condition must match the first hit of the visitor (in the date range).',
  ),
  'segmentSequenceSteps?': type(SegmentSequenceStepSchema)
    .array()
    .describe('The list of steps in the sequence.'),
})
  .describe(
    'Sequence conditions consist of one or more steps, where each step is defined by one or more dimension/metric conditions. Multiple steps can be combined with special sequence operators.',
  )
  .configure({ ref: 'SequenceSegment' })

export type SequenceSegment = typeof SequenceSegmentSchema.infer

export const SimpleSegmentSchema = type({
  'orFiltersForSegment?': type(OrFiltersForSegmentSchema)
    .array()
    .describe('A list of segment filters groups which are combined with logical `AND` operator.'),
})
  .describe(
    'A Simple segment conditions consist of one or more dimension/metric conditions that can be combined.',
  )
  .configure({ ref: 'SimpleSegment' })

export type SimpleSegment = typeof SimpleSegmentSchema.infer

export const SegmentFilterSchema = type({
  'not?': type('boolean').describe(
    'If true, match the complement of simple or sequence segment. For example, to match all visits not from "New York", we can define the segment as follows: "sessionSegment": { "segmentFilters": [{ "simpleSegment" :{ "orFiltersForSegment": [{ "segmentFilterClauses":[{ "dimensionFilter": { "dimensionName": "ga:city", "expressions": ["New York"] } }] }] }, "not": "True" }] },',
  ),
  'sequenceSegment?': SequenceSegmentSchema.describe(
    'Sequence conditions consist of one or more steps, where each step is defined by one or more dimension/metric conditions. Multiple steps can be combined with special sequence operators.',
  ),
  'simpleSegment?': SimpleSegmentSchema.describe(
    'A Simple segment conditions consist of one or more dimension/metric conditions that can be combined',
  ),
})
  .describe(
    'SegmentFilter defines the segment to be either a simple or a sequence segment. A simple segment condition contains dimension and metric conditions to select the sessions or users. A sequence segment condition can be used to select users or sessions based on sequential conditions.',
  )
  .configure({ ref: 'SegmentFilter' })

export type SegmentFilter = typeof SegmentFilterSchema.infer

export const SegmentDefinitionSchema = type({
  'segmentFilters?': type(SegmentFilterSchema)
    .array()
    .describe(
      'A segment is defined by a set of segment filters which are combined together with a logical `AND` operation.',
    ),
})
  .describe(
    'SegmentDefinition defines the segment to be a set of SegmentFilters which are combined together with a logical `AND` operation.',
  )
  .configure({ ref: 'SegmentDefinition' })

export type SegmentDefinition = typeof SegmentDefinitionSchema.infer

export const DynamicSegmentSchema = type({
  'name?': type('string').describe('The name of the dynamic segment.'),
  'sessionSegment?': SegmentDefinitionSchema.describe(
    'Session Segment to select sessions to include in the segment.',
  ),
  'userSegment?': SegmentDefinitionSchema.describe(
    'User Segment to select users to include in the segment.',
  ),
})
  .describe(
    'Dynamic segment definition for defining the segment within the request. A segment can select users, sessions or both.',
  )
  .configure({ ref: 'DynamicSegment' })

export type DynamicSegment = typeof DynamicSegmentSchema.infer

export const MetricFilterSchema = type({
  'comparisonValue?': type('string').describe('The value to compare against.'),
  'metricName?': type('string').describe(
    'The metric that will be filtered on. A metricFilter must contain a metric name. A metric name can be an alias earlier defined as a metric or it can also be a metric expression.',
  ),
  'not?': type('boolean').describe(
    'Logical `NOT` operator. If this boolean is set to true, then the matching metric values will be excluded in the report. The default is false.',
  ),
  'operator?': type(
    "'OPERATOR_UNSPECIFIED' | 'EQUAL' | 'LESS_THAN' | 'GREATER_THAN' | 'IS_MISSING'",
  ).describe(
    'Is the metric `EQUAL`, `LESS_THAN` or `GREATER_THAN` the comparisonValue, the default is `EQUAL`. If the operator is `IS_MISSING`, checks if the metric is missing and would ignore the comparisonValue.',
  ),
})
  .describe('MetricFilter specifies the filter on a metric.')
  .configure({ ref: 'MetricFilter' })

export type MetricFilter = typeof MetricFilterSchema.infer

export const MetricFilterClauseSchema = type({
  'filters?': type(MetricFilterSchema)
    .array()
    .describe(
      'The repeated set of filters. They are logically combined based on the operator specified.',
    ),
  'operator?': type("'OPERATOR_UNSPECIFIED' | 'OR' | 'AND'").describe(
    'The operator for combining multiple metric filters. If unspecified, it is treated as an `OR`.',
  ),
})
  .describe(
    'Represents a group of metric filters. Set the operator value to specify how the filters are logically combined.',
  )
  .configure({ ref: 'MetricFilterClause' })

export type MetricFilterClause = typeof MetricFilterClauseSchema.infer

export const MetricSchema = type({
  'alias?': type('string').describe(
    'An alias for the metric expression is an alternate name for the expression. The alias can be used for filtering and sorting. This field is optional and is useful if the expression is not a single metric but a complex expression which cannot be used in filtering and sorting. The alias is also used in the response column header.',
  ),
  'expression?': type('string').describe(
    'A metric expression in the request. An expression is constructed from one or more metrics and numbers. Accepted operators include: Plus (+), Minus (-), Negation (Unary -), Divided by (/), Multiplied by (*), Parenthesis, Positive cardinal numbers (0-9), can include decimals and is limited to 1024 characters. Example `ga:totalRefunds/ga:users`, in most cases the metric expression is just a single metric name like `ga:users`. Adding mixed `MetricType` (E.g., `CURRENCY` + `PERCENTAGE`) metrics will result in unexpected results.',
  ),
  'formattingType?': type(
    "'METRIC_TYPE_UNSPECIFIED' | 'INTEGER' | 'FLOAT' | 'CURRENCY' | 'PERCENT' | 'TIME'",
  ).describe('Specifies how the metric expression should be formatted, for example `INTEGER`.'),
})
  .describe(
    '[Metrics](https://support.google.com/analytics/answer/1033861) are the quantitative measurements. For example, the metric `ga:users` indicates the total number of users for the requested time period.',
  )
  .configure({ ref: 'Metric' })

export type Metric = typeof MetricSchema.infer

export const OrderBySchema = type({
  'fieldName?': type('string').describe(
    'The field which to sort by. The default sort order is ascending. Example: `ga:browser`. Note, that you can only specify one field for sort here. For example, `ga:browser, ga:city` is not valid.',
  ),
  'orderType?': type(
    "'ORDER_TYPE_UNSPECIFIED' | 'VALUE' | 'DELTA' | 'SMART' | 'HISTOGRAM_BUCKET' | 'DIMENSION_AS_INTEGER'",
  ).describe('The order type. The default orderType is `VALUE`.'),
  'sortOrder?': type("'SORT_ORDER_UNSPECIFIED' | 'ASCENDING' | 'DESCENDING'").describe(
    'The sorting order for the field.',
  ),
})
  .describe('Specifies the sorting options.')
  .configure({ ref: 'OrderBy' })

export type OrderBy = typeof OrderBySchema.infer

export const PivotSchema = type({
  'dimensionFilterClauses?': type(DimensionFilterClauseSchema)
    .array()
    .describe(
      'DimensionFilterClauses are logically combined with an `AND` operator: only data that is included by all these DimensionFilterClauses contributes to the values in this pivot region. Dimension filters can be used to restrict the columns shown in the pivot region. For example if you have `ga:browser` as the requested dimension in the pivot region, and you specify key filters to restrict `ga:browser` to only "IE" or "Firefox", then only those two browsers would show up as columns.',
    ),
  'dimensions?': type(DimensionSchema)
    .array()
    .describe(
      'A list of dimensions to show as pivot columns. A Pivot can have a maximum of 4 dimensions. Pivot dimensions are part of the restriction on the total number of dimensions allowed in the request.',
    ),
  'maxGroupCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Specifies the maximum number of groups to return. The default value is 10, also the maximum value is 1,000.',
  ),
  'metrics?': type(MetricSchema)
    .array()
    .describe(
      'The pivot metrics. Pivot metrics are part of the restriction on total number of metrics allowed in the request.',
    ),
  'startGroup?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'If k metrics were requested, then the response will contain some data-dependent multiple of k columns in the report. E.g., if you pivoted on the dimension `ga:browser` then you\'d get k columns for "Firefox", k columns for "IE", k columns for "Chrome", etc. The ordering of the groups of columns is determined by descending order of "total" for the first of the k values. Ties are broken by lexicographic ordering of the first pivot dimension, then lexicographic ordering of the second pivot dimension, and so on. E.g., if the totals for the first value for Firefox, IE, and Chrome were 8, 2, 8, respectively, the order of columns would be Chrome, Firefox, IE. The following let you choose which of the groups of k columns are included in the response.',
  ),
})
  .describe(
    'The Pivot describes the pivot section in the request. The Pivot helps rearrange the information in the table for certain reports by pivoting your data on a second dimension.',
  )
  .configure({ ref: 'Pivot' })

export type Pivot = typeof PivotSchema.infer

export const SegmentSchema = type({
  'dynamicSegment?': DynamicSegmentSchema.describe('A dynamic segment definition in the request.'),
  'segmentId?': type('string').describe(
    'The segment ID of a built-in or custom segment, for example `gaid::-3`.',
  ),
})
  .describe(
    'The segment definition, if the report needs to be segmented. A Segment is a subset of the Analytics data. For example, of the entire set of users, one Segment might be users from a particular country or city.',
  )
  .configure({ ref: 'Segment' })

export type Segment = typeof SegmentSchema.infer

export const ReportRequestSchema = type({
  'cohortGroup?': CohortGroupSchema.describe(
    'Cohort group associated with this request. If there is a cohort group in the request the `ga:cohort` dimension must be present. Every [ReportRequest](#ReportRequest) within a `batchGet` method must contain the same `cohortGroup` definition.',
  ),
  'dateRanges?': type(DateRangeSchema)
    .array()
    .describe(
      'Date ranges in the request. The request can have a maximum of 2 date ranges. The response will contain a set of metric values for each combination of the dimensions for each date range in the request. So, if there are two date ranges, there will be two set of metric values, one for the original date range and one for the second date range. The `reportRequest.dateRanges` field should not be specified for cohorts or Lifetime value requests. If a date range is not provided, the default date range is (startDate: current date - 7 days, endDate: current date - 1 day). Every [ReportRequest](#ReportRequest) within a `batchGet` method must contain the same `dateRanges` definition.',
    ),
  'dimensionFilterClauses?': type(DimensionFilterClauseSchema)
    .array()
    .describe(
      'The dimension filter clauses for filtering Dimension Values. They are logically combined with the `AND` operator. Note that filtering occurs before any dimensions are aggregated, so that the returned metrics represent the total for only the relevant dimensions.',
    ),
  'dimensions?': type(DimensionSchema)
    .array()
    .describe('The dimensions requested. Requests can have a total of 9 dimensions.'),
  'filtersExpression?': type('string').describe(
    'Dimension or metric filters that restrict the data returned for your request. To use the `filtersExpression`, supply a dimension or metric on which to filter, followed by the filter expression. For example, the following expression selects `ga:browser` dimension which starts with Firefox; `ga:browser=~^Firefox`. For more information on dimensions and metric filters, see [Filters reference](https://developers.google.com/analytics/devguides/reporting/core/v3/reference#filters).',
  ),
  'hideTotals?': type('boolean').describe(
    'If set to true, hides the total of all metrics for all the matching rows, for every date range. The default false and will return the totals.',
  ),
  'hideValueRanges?': type('boolean').describe(
    'If set to true, hides the minimum and maximum across all matching rows. The default is false and the value ranges are returned.',
  ),
  'includeEmptyRows?': type('boolean').describe(
    'If set to false, the response does not include rows if all the retrieved metrics are equal to zero. The default is false which will exclude these rows.',
  ),
  'metricFilterClauses?': type(MetricFilterClauseSchema)
    .array()
    .describe(
      'The metric filter clauses. They are logically combined with the `AND` operator. Metric filters look at only the first date range and not the comparing date range. Note that filtering on metrics occurs after the metrics are aggregated.',
    ),
  'metrics?': type(MetricSchema)
    .array()
    .describe(
      'The metrics requested. Requests must specify at least one metric. Requests can have a total of 10 metrics.',
    ),
  'orderBys?': type(OrderBySchema)
    .array()
    .describe(
      'Sort order on output rows. To compare two rows, the elements of the following are applied in order until a difference is found. All date ranges in the output get the same row order.',
    ),
  'pageSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "Page size is for paging and specifies the maximum number of returned rows. Page size should be >= 0. A query returns the default of 1,000 rows. The Analytics Core Reporting API returns a maximum of 100,000 rows per request, no matter how many you ask for. It can also return fewer rows than requested, if there aren't as many dimension segments as you expect. For instance, there are fewer than 300 possible values for `ga:country`, so when segmenting only by country, you can't get more than 300 rows, even if you set `pageSize` to a higher value.",
  ),
  'pageToken?': type('string').describe(
    'A continuation token to get the next page of the results. Adding this to the request will return the rows after the pageToken. The pageToken should be the value returned in the nextPageToken parameter in the response to the GetReports request.',
  ),
  'pivots?': type(PivotSchema)
    .array()
    .describe('The pivot definitions. Requests can have a maximum of 2 pivots.'),
  'samplingLevel?': type("'SAMPLING_UNSPECIFIED' | 'DEFAULT' | 'SMALL' | 'LARGE'").describe(
    'The desired report [sample](https://support.google.com/analytics/answer/2637192) size. If the the `samplingLevel` field is unspecified the `DEFAULT` sampling level is used. Every [ReportRequest](#ReportRequest) within a `batchGet` method must contain the same `samplingLevel` definition. See [developer guide](/analytics/devguides/reporting/core/v4/basics#sampling) for details.',
  ),
  'segments?': type(SegmentSchema)
    .array()
    .describe(
      'Segment the data returned for the request. A segment definition helps look at a subset of the segment request. A request can contain up to four segments. Every [ReportRequest](#ReportRequest) within a `batchGet` method must contain the same `segments` definition. Requests with segments must have the `ga:segment` dimension.',
    ),
  'viewId?': type('string').describe(
    'The Analytics [view ID](https://support.google.com/analytics/answer/1009618) from which to retrieve data. Every [ReportRequest](#ReportRequest) within a `batchGet` method must contain the same `viewId`.',
  ),
})
  .describe('The main request class which specifies the Reporting API request.')
  .configure({ ref: 'ReportRequest' })

export type ReportRequest = typeof ReportRequestSchema.infer

export const GetReportsRequestSchema = type({
  'reportRequests?': type(ReportRequestSchema)
    .array()
    .describe(
      'Requests, each request will have a separate response. There can be a maximum of 5 requests. All requests should have the same `dateRanges`, `viewId`, `segments`, `samplingLevel`, and `cohortGroup`.',
    ),
  'useResourceQuotas?': type('boolean').describe(
    'Enables [resource based quotas](/analytics/devguides/reporting/core/v4/limits-quotas#analytics_reporting_api_v4), (defaults to `False`). If this field is set to `True` the per view (profile) quotas are governed by the computational cost of the request. Note that using cost based quotas will higher enable sampling rates. (10 Million for `SMALL`, 100M for `LARGE`. See the [limits and quotas documentation](/analytics/devguides/reporting/core/v4/limits-quotas#analytics_reporting_api_v4) for details.',
  ),
})
  .describe('The batch request containing multiple report request.')
  .configure({ ref: 'GetReportsRequest' })

export type GetReportsRequest = typeof GetReportsRequestSchema.infer

export const ReportRowSchema = type({
  'dimensions?': type('string[]').describe('List of requested dimensions.'),
  'metrics?': type(DateRangeValuesSchema)
    .array()
    .describe('List of metrics for each requested DateRange.'),
})
  .describe('A row in the report.')
  .configure({ ref: 'ReportRow' })

export type ReportRow = typeof ReportRowSchema.infer

export const ReportDataSchema = type({
  'dataLastRefreshed?': type('string').describe(
    'The last time the data in the report was refreshed. All the hits received before this timestamp are included in the calculation of the report.',
  ),
  'emptyReason?': type('string').describe(
    'If empty reason is specified, the report is empty for this reason.',
  ),
  'isDataGolden?': type('boolean').describe(
    'Indicates if response to this request is golden or not. Data is golden when the exact same request will not produce any new results if asked at a later point in time.',
  ),
  'maximums?': type(DateRangeValuesSchema)
    .array()
    .describe(
      'Minimum and maximum values seen over all matching rows. These are both empty when `hideValueRanges` in the request is false, or when rowCount is zero.',
    ),
  'minimums?': type(DateRangeValuesSchema)
    .array()
    .describe(
      'Minimum and maximum values seen over all matching rows. These are both empty when `hideValueRanges` in the request is false, or when rowCount is zero.',
    ),
  'rowCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of matching rows for this query.',
  ),
  'rows?': type(ReportRowSchema)
    .array()
    .describe("There's one ReportRow for every unique combination of dimensions."),
  'samplesReadCounts?': type('string[]').describe(
    'If the results are [sampled](https://support.google.com/analytics/answer/2637192), this returns the total number of samples read, one entry per date range. If the results are not sampled this field will not be defined. See [developer guide](/analytics/devguides/reporting/core/v4/basics#sampling) for details.',
  ),
  'samplingSpaceSizes?': type('string[]').describe(
    'If the results are [sampled](https://support.google.com/analytics/answer/2637192), this returns the total number of samples present, one entry per date range. If the results are not sampled this field will not be defined. See [developer guide](/analytics/devguides/reporting/core/v4/basics#sampling) for details.',
  ),
  'totals?': type(DateRangeValuesSchema)
    .array()
    .describe(
      'For each requested date range, for the set of all rows that match the query, every requested value format gets a total. The total for a value format is computed by first totaling the metrics mentioned in the value format and then evaluating the value format as a scalar expression. E.g., The "totals" for `3 / (ga:sessions + 2)` we compute `3 / ((sum of all relevant ga:sessions) + 2)`. Totals are computed before pagination.',
    ),
})
  .describe('The data part of the report.')
  .configure({ ref: 'ReportData' })

export type ReportData = typeof ReportDataSchema.infer

export const ReportSchema = type({
  'columnHeader?': ColumnHeaderSchema.describe('The column headers.'),
  'data?': ReportDataSchema.describe('Response data.'),
  'nextPageToken?': type('string').describe(
    'Page token to retrieve the next page of results in the list.',
  ),
})
  .describe('The data response corresponding to the request.')
  .configure({ ref: 'Report' })

export type Report = typeof ReportSchema.infer

export const ResourceQuotasRemainingSchema = type({
  'dailyQuotaTokensRemaining?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Daily resource quota remaining remaining.'),
  'hourlyQuotaTokensRemaining?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Hourly resource quota tokens remaining.'),
})
  .describe('The resource quota tokens remaining for the property after the request is completed.')
  .configure({ ref: 'ResourceQuotasRemaining' })

export type ResourceQuotasRemaining = typeof ResourceQuotasRemainingSchema.infer

export const GetReportsResponseSchema = type({
  'queryCost?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The amount of resource quota tokens deducted to execute the query. Includes all responses.',
  ),
  'reports?': type(ReportSchema)
    .array()
    .describe('Responses corresponding to each of the request.'),
  'resourceQuotasRemaining?': ResourceQuotasRemainingSchema.describe(
    'The amount of resource quota remaining for the property.',
  ),
})
  .describe(
    'The main response class which holds the reports from the Reporting API `batchGet` call.',
  )
  .configure({ ref: 'GetReportsResponse' })

export type GetReportsResponse = typeof GetReportsResponseSchema.infer

export const UserSchema = type({
  'type?': type("'USER_ID_TYPE_UNSPECIFIED' | 'USER_ID' | 'CLIENT_ID'").describe(
    'Type of the user in the request. The field `userId` is associated with this type.',
  ),
  'userId?': type('string').describe(
    'Unique Id of the user for which the data is being requested.',
  ),
})
  .describe('Contains information to identify a particular user uniquely.')
  .configure({ ref: 'User' })

export type User = typeof UserSchema.infer

export const SearchUserActivityRequestSchema = type({
  'activityTypes?': type(
    "'ACTIVITY_TYPE_UNSPECIFIED' | 'PAGEVIEW' | 'SCREENVIEW' | 'GOAL' | 'ECOMMERCE' | 'EVENT'",
  )
    .array()
    .describe(
      'Set of all activity types being requested. Only acvities matching these types will be returned in the response. If empty, all activies will be returned.',
    ),
  'dateRange?': DateRangeSchema.describe(
    'Date range for which to retrieve the user activity. If a date range is not provided, the default date range is (startDate: current date - 7 days, endDate: current date - 1 day).',
  ),
  'pageSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "Page size is for paging and specifies the maximum number of returned rows. Page size should be > 0. If the value is 0 or if the field isn't specified, the request returns the default of 1000 rows per page.",
  ),
  'pageToken?': type('string').describe(
    'A continuation token to get the next page of the results. Adding this to the request will return the rows after the pageToken. The pageToken should be the value returned in the nextPageToken parameter in the response to the [SearchUserActivityRequest](#SearchUserActivityRequest) request.',
  ),
  'user?': UserSchema.describe(
    'Required. Unique user Id to query for. Every [SearchUserActivityRequest](#SearchUserActivityRequest) must contain this field.',
  ),
  'viewId?': type('string').describe(
    'Required. The Analytics [view ID](https://support.google.com/analytics/answer/1009618) from which to retrieve data. Every [SearchUserActivityRequest](#SearchUserActivityRequest) must contain the `viewId`.',
  ),
})
  .describe('The request to fetch User Report from Reporting API `userActivity:get` call.')
  .configure({ ref: 'SearchUserActivityRequest' })

export type SearchUserActivityRequest = typeof SearchUserActivityRequestSchema.infer

export const UserActivitySessionSchema = type({
  'activities?': type(ActivitySchema)
    .array()
    .describe('Represents a detailed view into each of the activity in this session.'),
  'dataSource?': type('string').describe(
    'The data source of a hit. By default, hits sent from analytics.js are reported as "web" and hits sent from the mobile SDKs are reported as "app". These values can be overridden in the Measurement Protocol.',
  ),
  'deviceCategory?': type('string').describe('The type of device used: "mobile", "tablet" etc.'),
  'platform?': type('string').describe(
    'Platform on which the activity happened: "android", "ios" etc.',
  ),
  'sessionDate?': type('string').describe('Date of this session in ISO-8601 format.'),
  'sessionId?': type('string').describe('Unique ID of the session.'),
})
  .describe(
    'This represents a user session performed on a specific device at a certain time over a period of time.',
  )
  .configure({ ref: 'UserActivitySession' })

export type UserActivitySession = typeof UserActivitySessionSchema.infer

export const SearchUserActivityResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'This token should be passed to [SearchUserActivityRequest](#SearchUserActivityRequest) to retrieve the next page.',
  ),
  'sampleRate?': type('number').describe(
    'This field represents the [sampling rate](https://support.google.com/analytics/answer/2637192) for the given request and is a number between 0.0 to 1.0. See [developer guide](/analytics/devguides/reporting/core/v4/basics#sampling) for details.',
  ),
  'sessions?': type(UserActivitySessionSchema)
    .array()
    .describe('Each record represents a session (device details, duration, etc).'),
  'totalRows?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total rows returned by this query (across different pages).',
  ),
})
  .describe('The response from `userActivity:get` call.')
  .configure({ ref: 'SearchUserActivityResponse' })

export type SearchUserActivityResponse = typeof SearchUserActivityResponseSchema.infer

export const XgafvParamsSchema = resolver(type("'1' | '2'"))
export const AccessTokenParamsSchema = resolver(type('string'))
export const AltParamsSchema = resolver(type("'json' | 'media' | 'proto'"))
export const CallbackParamsSchema = resolver(type('string'))
export const FieldsParamsSchema = resolver(type('string'))
export const KeyParamsSchema = resolver(type('string'))
export const OauthTokenParamsSchema = resolver(type('string'))
export const PrettyPrintParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const QuotaUserParamsSchema = resolver(type('string'))
export const UploadTypeParamsSchema = resolver(type('string'))
export const UploadProtocolParamsSchema = resolver(type('string'))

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
