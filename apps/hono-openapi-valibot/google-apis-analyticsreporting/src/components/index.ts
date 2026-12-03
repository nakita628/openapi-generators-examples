import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const ScreenviewDataSchema = v.pipe(
  v.partial(
    v.object({
      appName: v.pipe(v.string(), v.description('The application name.')),
      mobileDeviceBranding: v.pipe(
        v.string(),
        v.description('Mobile manufacturer or branded name. Eg: "Google", "Apple" etc.'),
      ),
      mobileDeviceModel: v.pipe(
        v.string(),
        v.description('Mobile device model. Eg: "Pixel", "iPhone" etc.'),
      ),
      screenName: v.pipe(v.string(), v.description('The name of the screen.')),
    }),
  ),
  v.metadata({ ref: 'ScreenviewData' }),
)

export type ScreenviewData = v.InferOutput<typeof ScreenviewDataSchema>

export const CustomDimensionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        index: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Slot number of custom dimension.'),
        ),
        value: v.pipe(
          v.string(),
          v.description(
            'Value of the custom dimension. Default value (i.e. empty string) indicates clearing sesion/visitor scope custom dimension value.',
          ),
        ),
      }),
    ),
    v.description('Custom dimension.'),
  ),
  v.metadata({ ref: 'CustomDimension' }),
)

export type CustomDimension = v.InferOutput<typeof CustomDimensionSchema>

export const ProductDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        itemRevenue: v.pipe(
          v.number(),
          v.description('The total revenue from purchased product items.'),
        ),
        productName: v.pipe(
          v.string(),
          v.description(
            'The product name, supplied by the e-commerce tracking application, for the purchased items.',
          ),
        ),
        productQuantity: v.pipe(
          v.string(),
          v.description('Total number of this product units in the transaction.'),
        ),
        productSku: v.pipe(v.string(), v.description('Unique code that represents the product.')),
      }),
    ),
    v.description('Details of the products in an e-commerce transaction.'),
  ),
  v.metadata({ ref: 'ProductData' }),
)

export type ProductData = v.InferOutput<typeof ProductDataSchema>

export const TransactionDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        transactionId: v.pipe(
          v.string(),
          v.description(
            'The transaction ID, supplied by the e-commerce tracking method, for the purchase in the shopping cart.',
          ),
        ),
        transactionRevenue: v.pipe(
          v.number(),
          v.description('The total sale revenue (excluding shipping and tax) of the transaction.'),
        ),
        transactionShipping: v.pipe(v.number(), v.description('Total cost of shipping.')),
        transactionTax: v.pipe(v.number(), v.description('Total tax for the transaction.')),
      }),
    ),
    v.description(
      'Represents details collected when the visitor performs a transaction on the page.',
    ),
  ),
  v.metadata({ ref: 'TransactionData' }),
)

export type TransactionData = v.InferOutput<typeof TransactionDataSchema>

export const EcommerceDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        actionType: v.pipe(
          v.picklist([
            'UNKNOWN',
            'CLICK',
            'DETAILS_VIEW',
            'ADD_TO_CART',
            'REMOVE_FROM_CART',
            'CHECKOUT',
            'PAYMENT',
            'REFUND',
            'CHECKOUT_OPTION',
          ]),
          v.description('Action associated with this e-commerce action.'),
        ),
        ecommerceType: v.pipe(
          v.picklist(['ECOMMERCE_TYPE_UNSPECIFIED', 'CLASSIC', 'ENHANCED']),
          v.description('The type of this e-commerce activity.'),
        ),
        products: v.pipe(
          v.array(ProductDataSchema),
          v.description('Details of the products in this transaction.'),
        ),
        transaction: v.pipe(
          TransactionDataSchema,
          v.description('Transaction details of this e-commerce action.'),
        ),
      }),
    ),
    v.description('E-commerce details associated with the user activity.'),
  ),
  v.metadata({ ref: 'EcommerceData' }),
)

export type EcommerceData = v.InferOutput<typeof EcommerceDataSchema>

export const EventDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        eventAction: v.pipe(
          v.string(),
          v.description("Type of interaction with the object. Eg: 'play'."),
        ),
        eventCategory: v.pipe(
          v.string(),
          v.description("The object on the page that was interacted with. Eg: 'Video'."),
        ),
        eventCount: v.pipe(v.string(), v.description('Number of such events in this activity.')),
        eventLabel: v.pipe(v.string(), v.description('Label attached with the event.')),
        eventValue: v.pipe(v.string(), v.description('Numeric value associated with the event.')),
      }),
    ),
    v.description('Represents all the details pertaining to an event.'),
  ),
  v.metadata({ ref: 'EventData' }),
)

export type EventData = v.InferOutput<typeof EventDataSchema>

export const GoalDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        goalCompletionLocation: v.pipe(
          v.string(),
          v.description('URL of the page where this goal was completed.'),
        ),
        goalCompletions: v.pipe(
          v.string(),
          v.description('Total number of goal completions in this activity.'),
        ),
        goalIndex: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('This identifies the goal as configured for the profile.'),
        ),
        goalName: v.pipe(v.string(), v.description('Name of the goal.')),
        goalPreviousStep1: v.pipe(
          v.string(),
          v.description('URL of the page one step prior to the goal completion.'),
        ),
        goalPreviousStep2: v.pipe(
          v.string(),
          v.description('URL of the page two steps prior to the goal completion.'),
        ),
        goalPreviousStep3: v.pipe(
          v.string(),
          v.description('URL of the page three steps prior to the goal completion.'),
        ),
        goalValue: v.pipe(v.number(), v.description('Value in this goal.')),
      }),
    ),
    v.description('Represents all the details pertaining to a goal.'),
  ),
  v.metadata({ ref: 'GoalData' }),
)

export type GoalData = v.InferOutput<typeof GoalDataSchema>

export const GoalSetDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        goals: v.pipe(
          v.array(GoalDataSchema),
          v.description('All the goals that were reached in the current activity.'),
        ),
      }),
    ),
    v.description('Represents a set of goals that were reached in an activity.'),
  ),
  v.metadata({ ref: 'GoalSetData' }),
)

export type GoalSetData = v.InferOutput<typeof GoalSetDataSchema>

export const PageviewDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        pagePath: v.pipe(v.string(), v.description('The URL of the page that the visitor viewed.')),
        pageTitle: v.pipe(
          v.string(),
          v.description('The title of the page that the visitor viewed.'),
        ),
      }),
    ),
    v.description('Represents details collected when the visitor views a page.'),
  ),
  v.metadata({ ref: 'PageviewData' }),
)

export type PageviewData = v.InferOutput<typeof PageviewDataSchema>

export const ActivitySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        activityTime: v.pipe(
          v.string(),
          v.description(
            'Timestamp of the activity. If activities for a visit cross midnight and occur in two separate dates, then two sessions (one per date) share the session identifier. For example, say session ID 113472 has activity within 2019-08-20, and session ID 243742 has activity within 2019-08-25 and 2019-08-26. Session ID 113472 is one session, and session ID 243742 is two sessions.',
          ),
        ),
        activityType: v.pipe(
          v.picklist([
            'ACTIVITY_TYPE_UNSPECIFIED',
            'PAGEVIEW',
            'SCREENVIEW',
            'GOAL',
            'ECOMMERCE',
            'EVENT',
          ]),
          v.description('Type of this activity.'),
        ),
        appview: v.pipe(
          ScreenviewDataSchema,
          v.description('This will be set if `activity_type` equals `SCREEN_VIEW`.'),
        ),
        campaign: v.pipe(
          v.string(),
          v.description(
            'For manual campaign tracking, it is the value of the utm_campaign campaign tracking parameter. For AdWords autotagging, it is the name(s) of the online ad campaign(s) you use for the property. If you use neither, its value is (not set).',
          ),
        ),
        channelGrouping: v.pipe(
          v.string(),
          v.description(
            "The Channel Group associated with an end user's session for this View (defined by the View's Channel Groupings).",
          ),
        ),
        customDimension: v.pipe(
          v.array(CustomDimensionSchema),
          v.description('A list of all custom dimensions associated with this activity.'),
        ),
        ecommerce: v.pipe(
          EcommerceDataSchema,
          v.description('This will be set if `activity_type` equals `ECOMMERCE`.'),
        ),
        event: v.pipe(
          EventDataSchema,
          v.description(
            'This field contains all the details pertaining to an event and will be set if `activity_type` equals `EVENT`.',
          ),
        ),
        goals: v.pipe(
          GoalSetDataSchema,
          v.description(
            'This field contains a list of all the goals that were reached in this activity when `activity_type` equals `GOAL`.',
          ),
        ),
        hostname: v.pipe(
          v.string(),
          v.description('The hostname from which the tracking request was made.'),
        ),
        keyword: v.pipe(
          v.string(),
          v.description(
            'For manual campaign tracking, it is the value of the utm_term campaign tracking parameter. For AdWords traffic, it contains the best matching targeting criteria. For the display network, where multiple targeting criteria could have caused the ad to show up, it returns the best matching targeting criteria as selected by Ads. This could be display_keyword, site placement, boomuserlist, user_interest, age, or gender. Otherwise its value is (not set).',
          ),
        ),
        landingPagePath: v.pipe(
          v.string(),
          v.description("The first page in users' sessions, or the landing page."),
        ),
        medium: v.pipe(
          v.string(),
          v.description(
            'The type of referrals. For manual campaign tracking, it is the value of the utm_medium campaign tracking parameter. For AdWords autotagging, it is cpc. If users came from a search engine detected by Google Analytics, it is organic. If the referrer is not a search engine, it is referral. If users came directly to the property and document.referrer is empty, its value is (none).',
          ),
        ),
        pageview: v.pipe(
          PageviewDataSchema,
          v.description(
            'This will be set if `activity_type` equals `PAGEVIEW`. This field contains all the details about the visitor and the page that was visited.',
          ),
        ),
        source: v.pipe(
          v.string(),
          v.description(
            'The source of referrals. For manual campaign tracking, it is the value of the utm_source campaign tracking parameter. For AdWords autotagging, it is google. If you use neither, it is the domain of the source (e.g., document.referrer) referring the users. It may also contain a port address. If users arrived without a referrer, its value is (direct).',
          ),
        ),
      }),
    ),
    v.description(
      "An Activity represents data for an activity of a user. Note that an Activity is different from a hit. A hit might result in multiple Activity's. For example, if a hit includes a transaction and a goal completion, there will be two Activity protos for this hit, one for ECOMMERCE and one for GOAL. Conversely, multiple hits can also construct one Activity. In classic e-commerce, data for one transaction might be sent through multiple hits. These hits will be merged into one ECOMMERCE Activity.",
    ),
  ),
  v.metadata({ ref: 'Activity' }),
)

export type Activity = v.InferOutput<typeof ActivitySchema>

export const DateRangeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        endDate: v.pipe(
          v.string(),
          v.description('The end date for the query in the format `YYYY-MM-DD`.'),
        ),
        startDate: v.pipe(
          v.string(),
          v.description('The start date for the query in the format `YYYY-MM-DD`.'),
        ),
      }),
    ),
    v.description(
      'A contiguous set of days: startDate, startDate + 1 day, ..., endDate. The start and end dates are specified in [ISO8601](https://en.wikipedia.org/wiki/ISO_8601) date format `YYYY-MM-DD`.',
    ),
  ),
  v.metadata({ ref: 'DateRange' }),
)

export type DateRange = v.InferOutput<typeof DateRangeSchema>

export const CohortSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dateRange: v.pipe(
          DateRangeSchema,
          v.description(
            'This is used for `FIRST_VISIT_DATE` cohort, the cohort selects users whose first visit date is between start date and end date defined in the DateRange. The date ranges should be aligned for cohort requests. If the request contains `ga:cohortNthDay` it should be exactly one day long, if `ga:cohortNthWeek` it should be aligned to the week boundary (starting at Sunday and ending Saturday), and for `ga:cohortNthMonth` the date range should be aligned to the month (starting at the first and ending on the last day of the month). For LTV requests there are no such restrictions. You do not need to supply a date range for the `reportsRequest.dateRanges` field.',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'A unique name for the cohort. If not defined name will be auto-generated with values cohort_[1234...].',
          ),
        ),
        type: v.pipe(
          v.picklist(['UNSPECIFIED_COHORT_TYPE', 'FIRST_VISIT_DATE']),
          v.description(
            'Type of the cohort. The only supported type as of now is `FIRST_VISIT_DATE`. If this field is unspecified the cohort is treated as `FIRST_VISIT_DATE` type cohort.',
          ),
        ),
      }),
    ),
    v.description(
      'Defines a cohort. A cohort is a group of users who share a common characteristic. For example, all users with the same acquisition date belong to the same cohort.',
    ),
  ),
  v.metadata({ ref: 'Cohort' }),
)

export type Cohort = v.InferOutput<typeof CohortSchema>

export const CohortGroupSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cohorts: v.pipe(v.array(CohortSchema), v.description('The definition for the cohort.')),
        lifetimeValue: v.pipe(
          v.boolean(),
          v.description(
            'Enable Life Time Value (LTV). LTV measures lifetime value for users acquired through different channels. Please see: [Cohort Analysis](https://support.google.com/analytics/answer/6074676) and [Lifetime Value](https://support.google.com/analytics/answer/6182550) If the value of lifetimeValue is false: - The metric values are similar to the values in the web interface cohort report. - The cohort definition date ranges must be aligned to the calendar week and month. i.e. while requesting `ga:cohortNthWeek` the `startDate` in the cohort definition should be a Sunday and the `endDate` should be the following Saturday, and for `ga:cohortNthMonth`, the `startDate` should be the 1st of the month and `endDate` should be the last day of the month. When the lifetimeValue is true: - The metric values will correspond to the values in the web interface LifeTime value report. - The Lifetime Value report shows you how user value (Revenue) and engagement (Appviews, Goal Completions, Sessions, and Session Duration) grow during the 90 days after a user is acquired. - The metrics are calculated as a cumulative average per user per the time increment. - The cohort definition date ranges need not be aligned to the calendar week and month boundaries. - The `viewId` must be an [app view ID](https://support.google.com/analytics/answer/2649553#WebVersusAppViews)',
          ),
        ),
      }),
    ),
    v.description(
      'Defines a cohort group. For example: "cohortGroup": { "cohorts": [{ "name": "cohort 1", "type": "FIRST_VISIT_DATE", "dateRange": { "startDate": "2015-08-01", "endDate": "2015-08-01" } },{ "name": "cohort 2" "type": "FIRST_VISIT_DATE" "dateRange": { "startDate": "2015-07-01", "endDate": "2015-07-01" } }] }',
    ),
  ),
  v.metadata({ ref: 'CohortGroup' }),
)

export type CohortGroup = v.InferOutput<typeof CohortGroupSchema>

export const MetricHeaderEntrySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(v.string(), v.description('The name of the header.')),
        type: v.pipe(
          v.picklist([
            'METRIC_TYPE_UNSPECIFIED',
            'INTEGER',
            'FLOAT',
            'CURRENCY',
            'PERCENT',
            'TIME',
          ]),
          v.description('The type of the metric, for example `INTEGER`.'),
        ),
      }),
    ),
    v.description('Header for the metrics.'),
  ),
  v.metadata({ ref: 'MetricHeaderEntry' }),
)

export type MetricHeaderEntry = v.InferOutput<typeof MetricHeaderEntrySchema>

export const PivotHeaderEntrySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dimensionNames: v.pipe(
          v.array(v.string()),
          v.description('The name of the dimensions in the pivot response.'),
        ),
        dimensionValues: v.pipe(
          v.array(v.string()),
          v.description('The values for the dimensions in the pivot.'),
        ),
        metric: v.pipe(
          MetricHeaderEntrySchema,
          v.description('The metric header for the metric in the pivot.'),
        ),
      }),
    ),
    v.description(
      'The headers for the each of the metric column corresponding to the metrics requested in the pivots section of the response.',
    ),
  ),
  v.metadata({ ref: 'PivotHeaderEntry' }),
)

export type PivotHeaderEntry = v.InferOutput<typeof PivotHeaderEntrySchema>

export const PivotHeaderSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        pivotHeaderEntries: v.pipe(
          v.array(PivotHeaderEntrySchema),
          v.description('A single pivot section header.'),
        ),
        totalPivotGroupsCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The total number of groups for this pivot.'),
        ),
      }),
    ),
    v.description('The headers for each of the pivot sections defined in the request.'),
  ),
  v.metadata({ ref: 'PivotHeader' }),
)

export type PivotHeader = v.InferOutput<typeof PivotHeaderSchema>

export const MetricHeaderSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        metricHeaderEntries: v.pipe(
          v.array(MetricHeaderEntrySchema),
          v.description('Headers for the metrics in the response.'),
        ),
        pivotHeaders: v.pipe(
          v.array(PivotHeaderSchema),
          v.description('Headers for the pivots in the response.'),
        ),
      }),
    ),
    v.description('The headers for the metrics.'),
  ),
  v.metadata({ ref: 'MetricHeader' }),
)

export type MetricHeader = v.InferOutput<typeof MetricHeaderSchema>

export const ColumnHeaderSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dimensions: v.pipe(
          v.array(v.string()),
          v.description('The dimension names in the response.'),
        ),
        metricHeader: v.pipe(
          MetricHeaderSchema,
          v.description('Metric headers for the metrics in the response.'),
        ),
      }),
    ),
    v.description('Column headers.'),
  ),
  v.metadata({ ref: 'ColumnHeader' }),
)

export type ColumnHeader = v.InferOutput<typeof ColumnHeaderSchema>

export const PivotValueRegionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        values: v.pipe(
          v.array(v.string()),
          v.description('The values of the metrics in each of the pivot regions.'),
        ),
      }),
    ),
    v.description('The metric values in the pivot region.'),
  ),
  v.metadata({ ref: 'PivotValueRegion' }),
)

export type PivotValueRegion = v.InferOutput<typeof PivotValueRegionSchema>

export const DateRangeValuesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        pivotValueRegions: v.pipe(
          v.array(PivotValueRegionSchema),
          v.description('The values of each pivot region.'),
        ),
        values: v.pipe(
          v.array(v.string()),
          v.description('Each value corresponds to each Metric in the request.'),
        ),
      }),
    ),
    v.description(
      'Used to return a list of metrics for a single DateRange / dimension combination',
    ),
  ),
  v.metadata({ ref: 'DateRangeValues' }),
)

export type DateRangeValues = v.InferOutput<typeof DateRangeValuesSchema>

export const DimensionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        histogramBuckets: v.pipe(
          v.array(v.string()),
          v.description(
            'If non-empty, we place dimension values into buckets after string to int64. Dimension values that are not the string representation of an integral value will be converted to zero. The bucket values have to be in increasing order. Each bucket is closed on the lower end, and open on the upper end. The "first" bucket includes all values less than the first boundary, the "last" bucket includes all values up to infinity. Dimension values that fall in a bucket get transformed to a new dimension value. For example, if one gives a list of "0, 1, 3, 4, 7", then we return the following buckets: - bucket #1: values < 0, dimension value "<0" - bucket #2: values in [0,1), dimension value "0" - bucket #3: values in [1,3), dimension value "1-2" - bucket #4: values in [3,4), dimension value "3" - bucket #5: values in [4,7), dimension value "4-6" - bucket #6: values >= 7, dimension value "7+" NOTE: If you are applying histogram mutation on any dimension, and using that dimension in sort, you will want to use the sort type `HISTOGRAM_BUCKET` for that purpose. Without that the dimension values will be sorted according to dictionary (lexicographic) order. For example the ascending dictionary order is: "<50", "1001+", "121-1000", "50-120" And the ascending `HISTOGRAM_BUCKET` order is: "<50", "50-120", "121-1000", "1001+" The client has to explicitly request `"orderType": "HISTOGRAM_BUCKET"` for a histogram-mutated dimension.',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description('Name of the dimension to fetch, for example `ga:browser`.'),
        ),
      }),
    ),
    v.description(
      '[Dimensions](https://support.google.com/analytics/answer/1033861) are attributes of your data. For example, the dimension `ga:city` indicates the city, for example, "Paris" or "New York", from which a session originates.',
    ),
  ),
  v.metadata({ ref: 'Dimension' }),
)

export type Dimension = v.InferOutput<typeof DimensionSchema>

export const DimensionFilterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        caseSensitive: v.pipe(
          v.boolean(),
          v.description('Should the match be case sensitive? Default is false.'),
        ),
        dimensionName: v.pipe(
          v.string(),
          v.description('The dimension to filter on. A DimensionFilter must contain a dimension.'),
        ),
        expressions: v.pipe(
          v.array(v.string()),
          v.description(
            'Strings or regular expression to match against. Only the first value of the list is used for comparison unless the operator is `IN_LIST`. If `IN_LIST` operator, then the entire list is used to filter the dimensions as explained in the description of the `IN_LIST` operator.',
          ),
        ),
        not: v.pipe(
          v.boolean(),
          v.description(
            'Logical `NOT` operator. If this boolean is set to true, then the matching dimension values will be excluded in the report. The default is false.',
          ),
        ),
        operator: v.pipe(
          v.picklist([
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
          ]),
          v.description('How to match the dimension to the expression. The default is REGEXP.'),
        ),
      }),
    ),
    v.description('Dimension filter specifies the filtering options on a dimension.'),
  ),
  v.metadata({ ref: 'DimensionFilter' }),
)

export type DimensionFilter = v.InferOutput<typeof DimensionFilterSchema>

export const DimensionFilterClauseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        filters: v.pipe(
          v.array(DimensionFilterSchema),
          v.description(
            'The repeated set of filters. They are logically combined based on the operator specified.',
          ),
        ),
        operator: v.pipe(
          v.picklist(['OPERATOR_UNSPECIFIED', 'OR', 'AND']),
          v.description(
            'The operator for combining multiple dimension filters. If unspecified, it is treated as an `OR`.',
          ),
        ),
      }),
    ),
    v.description(
      'A group of dimension filters. Set the operator value to specify how the filters are logically combined.',
    ),
  ),
  v.metadata({ ref: 'DimensionFilterClause' }),
)

export type DimensionFilterClause = v.InferOutput<typeof DimensionFilterClauseSchema>

export const SegmentDimensionFilterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        caseSensitive: v.pipe(
          v.boolean(),
          v.description('Should the match be case sensitive, ignored for `IN_LIST` operator.'),
        ),
        dimensionName: v.pipe(
          v.string(),
          v.description('Name of the dimension for which the filter is being applied.'),
        ),
        expressions: v.pipe(
          v.array(v.string()),
          v.description(
            'The list of expressions, only the first element is used for all operators',
          ),
        ),
        maxComparisonValue: v.pipe(
          v.string(),
          v.description('Maximum comparison values for `BETWEEN` match type.'),
        ),
        minComparisonValue: v.pipe(
          v.string(),
          v.description('Minimum comparison values for `BETWEEN` match type.'),
        ),
        operator: v.pipe(
          v.picklist([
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
          ]),
          v.description('The operator to use to match the dimension with the expressions.'),
        ),
      }),
    ),
    v.description('Dimension filter specifies the filtering options on a dimension.'),
  ),
  v.metadata({ ref: 'SegmentDimensionFilter' }),
)

export type SegmentDimensionFilter = v.InferOutput<typeof SegmentDimensionFilterSchema>

export const SegmentMetricFilterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        comparisonValue: v.pipe(
          v.string(),
          v.description(
            'The value to compare against. If the operator is `BETWEEN`, this value is treated as minimum comparison value.',
          ),
        ),
        maxComparisonValue: v.pipe(
          v.string(),
          v.description('Max comparison value is only used for `BETWEEN` operator.'),
        ),
        metricName: v.pipe(
          v.string(),
          v.description(
            'The metric that will be filtered on. A `metricFilter` must contain a metric name.',
          ),
        ),
        operator: v.pipe(
          v.picklist(['UNSPECIFIED_OPERATOR', 'LESS_THAN', 'GREATER_THAN', 'EQUAL', 'BETWEEN']),
          v.description(
            'Specifies is the operation to perform to compare the metric. The default is `EQUAL`.',
          ),
        ),
        scope: v.pipe(
          v.picklist(['UNSPECIFIED_SCOPE', 'PRODUCT', 'HIT', 'SESSION', 'USER']),
          v.description(
            'Scope for a metric defines the level at which that metric is defined. The specified metric scope must be equal to or greater than its primary scope as defined in the data model. The primary scope is defined by if the segment is selecting users or sessions.',
          ),
        ),
      }),
    ),
    v.description('Metric filter to be used in a segment filter clause.'),
  ),
  v.metadata({ ref: 'SegmentMetricFilter' }),
)

export type SegmentMetricFilter = v.InferOutput<typeof SegmentMetricFilterSchema>

export const SegmentFilterClauseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dimensionFilter: v.pipe(
          SegmentDimensionFilterSchema,
          v.description('Dimension Filter for the segment definition.'),
        ),
        metricFilter: v.pipe(
          SegmentMetricFilterSchema,
          v.description('Metric Filter for the segment definition.'),
        ),
        not: v.pipe(v.boolean(), v.description('Matches the complement (`!`) of the filter.')),
      }),
    ),
    v.description(
      'Filter Clause to be used in a segment definition, can be wither a metric or a dimension filter.',
    ),
  ),
  v.metadata({ ref: 'SegmentFilterClause' }),
)

export type SegmentFilterClause = v.InferOutput<typeof SegmentFilterClauseSchema>

export const OrFiltersForSegmentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        segmentFilterClauses: v.pipe(
          v.array(SegmentFilterClauseSchema),
          v.description('List of segment filters to be combined with a `OR` operator.'),
        ),
      }),
    ),
    v.description(
      'A list of segment filters in the `OR` group are combined with the logical OR operator.',
    ),
  ),
  v.metadata({ ref: 'OrFiltersForSegment' }),
)

export type OrFiltersForSegment = v.InferOutput<typeof OrFiltersForSegmentSchema>

export const SegmentSequenceStepSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        matchType: v.pipe(
          v.picklist(['UNSPECIFIED_MATCH_TYPE', 'PRECEDES', 'IMMEDIATELY_PRECEDES']),
          v.description(
            'Specifies if the step immediately precedes or can be any time before the next step.',
          ),
        ),
        orFiltersForSegment: v.pipe(
          v.array(OrFiltersForSegmentSchema),
          v.description(
            'A sequence is specified with a list of Or grouped filters which are combined with `AND` operator.',
          ),
        ),
      }),
    ),
    v.description('A segment sequence definition.'),
  ),
  v.metadata({ ref: 'SegmentSequenceStep' }),
)

export type SegmentSequenceStep = v.InferOutput<typeof SegmentSequenceStepSchema>

export const SequenceSegmentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        firstStepShouldMatchFirstHit: v.pipe(
          v.boolean(),
          v.description(
            'If set, first step condition must match the first hit of the visitor (in the date range).',
          ),
        ),
        segmentSequenceSteps: v.pipe(
          v.array(SegmentSequenceStepSchema),
          v.description('The list of steps in the sequence.'),
        ),
      }),
    ),
    v.description(
      'Sequence conditions consist of one or more steps, where each step is defined by one or more dimension/metric conditions. Multiple steps can be combined with special sequence operators.',
    ),
  ),
  v.metadata({ ref: 'SequenceSegment' }),
)

export type SequenceSegment = v.InferOutput<typeof SequenceSegmentSchema>

export const SimpleSegmentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        orFiltersForSegment: v.pipe(
          v.array(OrFiltersForSegmentSchema),
          v.description(
            'A list of segment filters groups which are combined with logical `AND` operator.',
          ),
        ),
      }),
    ),
    v.description(
      'A Simple segment conditions consist of one or more dimension/metric conditions that can be combined.',
    ),
  ),
  v.metadata({ ref: 'SimpleSegment' }),
)

export type SimpleSegment = v.InferOutput<typeof SimpleSegmentSchema>

export const SegmentFilterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        not: v.pipe(
          v.boolean(),
          v.description(
            'If true, match the complement of simple or sequence segment. For example, to match all visits not from "New York", we can define the segment as follows: "sessionSegment": { "segmentFilters": [{ "simpleSegment" :{ "orFiltersForSegment": [{ "segmentFilterClauses":[{ "dimensionFilter": { "dimensionName": "ga:city", "expressions": ["New York"] } }] }] }, "not": "True" }] },',
          ),
        ),
        sequenceSegment: v.pipe(
          SequenceSegmentSchema,
          v.description(
            'Sequence conditions consist of one or more steps, where each step is defined by one or more dimension/metric conditions. Multiple steps can be combined with special sequence operators.',
          ),
        ),
        simpleSegment: v.pipe(
          SimpleSegmentSchema,
          v.description(
            'A Simple segment conditions consist of one or more dimension/metric conditions that can be combined',
          ),
        ),
      }),
    ),
    v.description(
      'SegmentFilter defines the segment to be either a simple or a sequence segment. A simple segment condition contains dimension and metric conditions to select the sessions or users. A sequence segment condition can be used to select users or sessions based on sequential conditions.',
    ),
  ),
  v.metadata({ ref: 'SegmentFilter' }),
)

export type SegmentFilter = v.InferOutput<typeof SegmentFilterSchema>

export const SegmentDefinitionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        segmentFilters: v.pipe(
          v.array(SegmentFilterSchema),
          v.description(
            'A segment is defined by a set of segment filters which are combined together with a logical `AND` operation.',
          ),
        ),
      }),
    ),
    v.description(
      'SegmentDefinition defines the segment to be a set of SegmentFilters which are combined together with a logical `AND` operation.',
    ),
  ),
  v.metadata({ ref: 'SegmentDefinition' }),
)

export type SegmentDefinition = v.InferOutput<typeof SegmentDefinitionSchema>

export const DynamicSegmentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(v.string(), v.description('The name of the dynamic segment.')),
        sessionSegment: v.pipe(
          SegmentDefinitionSchema,
          v.description('Session Segment to select sessions to include in the segment.'),
        ),
        userSegment: v.pipe(
          SegmentDefinitionSchema,
          v.description('User Segment to select users to include in the segment.'),
        ),
      }),
    ),
    v.description(
      'Dynamic segment definition for defining the segment within the request. A segment can select users, sessions or both.',
    ),
  ),
  v.metadata({ ref: 'DynamicSegment' }),
)

export type DynamicSegment = v.InferOutput<typeof DynamicSegmentSchema>

export const MetricFilterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        comparisonValue: v.pipe(v.string(), v.description('The value to compare against.')),
        metricName: v.pipe(
          v.string(),
          v.description(
            'The metric that will be filtered on. A metricFilter must contain a metric name. A metric name can be an alias earlier defined as a metric or it can also be a metric expression.',
          ),
        ),
        not: v.pipe(
          v.boolean(),
          v.description(
            'Logical `NOT` operator. If this boolean is set to true, then the matching metric values will be excluded in the report. The default is false.',
          ),
        ),
        operator: v.pipe(
          v.picklist(['OPERATOR_UNSPECIFIED', 'EQUAL', 'LESS_THAN', 'GREATER_THAN', 'IS_MISSING']),
          v.description(
            'Is the metric `EQUAL`, `LESS_THAN` or `GREATER_THAN` the comparisonValue, the default is `EQUAL`. If the operator is `IS_MISSING`, checks if the metric is missing and would ignore the comparisonValue.',
          ),
        ),
      }),
    ),
    v.description('MetricFilter specifies the filter on a metric.'),
  ),
  v.metadata({ ref: 'MetricFilter' }),
)

export type MetricFilter = v.InferOutput<typeof MetricFilterSchema>

export const MetricFilterClauseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        filters: v.pipe(
          v.array(MetricFilterSchema),
          v.description(
            'The repeated set of filters. They are logically combined based on the operator specified.',
          ),
        ),
        operator: v.pipe(
          v.picklist(['OPERATOR_UNSPECIFIED', 'OR', 'AND']),
          v.description(
            'The operator for combining multiple metric filters. If unspecified, it is treated as an `OR`.',
          ),
        ),
      }),
    ),
    v.description(
      'Represents a group of metric filters. Set the operator value to specify how the filters are logically combined.',
    ),
  ),
  v.metadata({ ref: 'MetricFilterClause' }),
)

export type MetricFilterClause = v.InferOutput<typeof MetricFilterClauseSchema>

export const MetricSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        alias: v.pipe(
          v.string(),
          v.description(
            'An alias for the metric expression is an alternate name for the expression. The alias can be used for filtering and sorting. This field is optional and is useful if the expression is not a single metric but a complex expression which cannot be used in filtering and sorting. The alias is also used in the response column header.',
          ),
        ),
        expression: v.pipe(
          v.string(),
          v.description(
            'A metric expression in the request. An expression is constructed from one or more metrics and numbers. Accepted operators include: Plus (+), Minus (-), Negation (Unary -), Divided by (/), Multiplied by (*), Parenthesis, Positive cardinal numbers (0-9), can include decimals and is limited to 1024 characters. Example `ga:totalRefunds/ga:users`, in most cases the metric expression is just a single metric name like `ga:users`. Adding mixed `MetricType` (E.g., `CURRENCY` + `PERCENTAGE`) metrics will result in unexpected results.',
          ),
        ),
        formattingType: v.pipe(
          v.picklist([
            'METRIC_TYPE_UNSPECIFIED',
            'INTEGER',
            'FLOAT',
            'CURRENCY',
            'PERCENT',
            'TIME',
          ]),
          v.description(
            'Specifies how the metric expression should be formatted, for example `INTEGER`.',
          ),
        ),
      }),
    ),
    v.description(
      '[Metrics](https://support.google.com/analytics/answer/1033861) are the quantitative measurements. For example, the metric `ga:users` indicates the total number of users for the requested time period.',
    ),
  ),
  v.metadata({ ref: 'Metric' }),
)

export type Metric = v.InferOutput<typeof MetricSchema>

export const OrderBySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fieldName: v.pipe(
          v.string(),
          v.description(
            'The field which to sort by. The default sort order is ascending. Example: `ga:browser`. Note, that you can only specify one field for sort here. For example, `ga:browser, ga:city` is not valid.',
          ),
        ),
        orderType: v.pipe(
          v.picklist([
            'ORDER_TYPE_UNSPECIFIED',
            'VALUE',
            'DELTA',
            'SMART',
            'HISTOGRAM_BUCKET',
            'DIMENSION_AS_INTEGER',
          ]),
          v.description('The order type. The default orderType is `VALUE`.'),
        ),
        sortOrder: v.pipe(
          v.picklist(['SORT_ORDER_UNSPECIFIED', 'ASCENDING', 'DESCENDING']),
          v.description('The sorting order for the field.'),
        ),
      }),
    ),
    v.description('Specifies the sorting options.'),
  ),
  v.metadata({ ref: 'OrderBy' }),
)

export type OrderBy = v.InferOutput<typeof OrderBySchema>

export const PivotSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dimensionFilterClauses: v.pipe(
          v.array(DimensionFilterClauseSchema),
          v.description(
            'DimensionFilterClauses are logically combined with an `AND` operator: only data that is included by all these DimensionFilterClauses contributes to the values in this pivot region. Dimension filters can be used to restrict the columns shown in the pivot region. For example if you have `ga:browser` as the requested dimension in the pivot region, and you specify key filters to restrict `ga:browser` to only "IE" or "Firefox", then only those two browsers would show up as columns.',
          ),
        ),
        dimensions: v.pipe(
          v.array(DimensionSchema),
          v.description(
            'A list of dimensions to show as pivot columns. A Pivot can have a maximum of 4 dimensions. Pivot dimensions are part of the restriction on the total number of dimensions allowed in the request.',
          ),
        ),
        maxGroupCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Specifies the maximum number of groups to return. The default value is 10, also the maximum value is 1,000.',
          ),
        ),
        metrics: v.pipe(
          v.array(MetricSchema),
          v.description(
            'The pivot metrics. Pivot metrics are part of the restriction on total number of metrics allowed in the request.',
          ),
        ),
        startGroup: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'If k metrics were requested, then the response will contain some data-dependent multiple of k columns in the report. E.g., if you pivoted on the dimension `ga:browser` then you\'d get k columns for "Firefox", k columns for "IE", k columns for "Chrome", etc. The ordering of the groups of columns is determined by descending order of "total" for the first of the k values. Ties are broken by lexicographic ordering of the first pivot dimension, then lexicographic ordering of the second pivot dimension, and so on. E.g., if the totals for the first value for Firefox, IE, and Chrome were 8, 2, 8, respectively, the order of columns would be Chrome, Firefox, IE. The following let you choose which of the groups of k columns are included in the response.',
          ),
        ),
      }),
    ),
    v.description(
      'The Pivot describes the pivot section in the request. The Pivot helps rearrange the information in the table for certain reports by pivoting your data on a second dimension.',
    ),
  ),
  v.metadata({ ref: 'Pivot' }),
)

export type Pivot = v.InferOutput<typeof PivotSchema>

export const SegmentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dynamicSegment: v.pipe(
          DynamicSegmentSchema,
          v.description('A dynamic segment definition in the request.'),
        ),
        segmentId: v.pipe(
          v.string(),
          v.description('The segment ID of a built-in or custom segment, for example `gaid::-3`.'),
        ),
      }),
    ),
    v.description(
      'The segment definition, if the report needs to be segmented. A Segment is a subset of the Analytics data. For example, of the entire set of users, one Segment might be users from a particular country or city.',
    ),
  ),
  v.metadata({ ref: 'Segment' }),
)

export type Segment = v.InferOutput<typeof SegmentSchema>

export const ReportRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cohortGroup: v.pipe(
          CohortGroupSchema,
          v.description(
            'Cohort group associated with this request. If there is a cohort group in the request the `ga:cohort` dimension must be present. Every [ReportRequest](#ReportRequest) within a `batchGet` method must contain the same `cohortGroup` definition.',
          ),
        ),
        dateRanges: v.pipe(
          v.array(DateRangeSchema),
          v.description(
            'Date ranges in the request. The request can have a maximum of 2 date ranges. The response will contain a set of metric values for each combination of the dimensions for each date range in the request. So, if there are two date ranges, there will be two set of metric values, one for the original date range and one for the second date range. The `reportRequest.dateRanges` field should not be specified for cohorts or Lifetime value requests. If a date range is not provided, the default date range is (startDate: current date - 7 days, endDate: current date - 1 day). Every [ReportRequest](#ReportRequest) within a `batchGet` method must contain the same `dateRanges` definition.',
          ),
        ),
        dimensionFilterClauses: v.pipe(
          v.array(DimensionFilterClauseSchema),
          v.description(
            'The dimension filter clauses for filtering Dimension Values. They are logically combined with the `AND` operator. Note that filtering occurs before any dimensions are aggregated, so that the returned metrics represent the total for only the relevant dimensions.',
          ),
        ),
        dimensions: v.pipe(
          v.array(DimensionSchema),
          v.description('The dimensions requested. Requests can have a total of 9 dimensions.'),
        ),
        filtersExpression: v.pipe(
          v.string(),
          v.description(
            'Dimension or metric filters that restrict the data returned for your request. To use the `filtersExpression`, supply a dimension or metric on which to filter, followed by the filter expression. For example, the following expression selects `ga:browser` dimension which starts with Firefox; `ga:browser=~^Firefox`. For more information on dimensions and metric filters, see [Filters reference](https://developers.google.com/analytics/devguides/reporting/core/v3/reference#filters).',
          ),
        ),
        hideTotals: v.pipe(
          v.boolean(),
          v.description(
            'If set to true, hides the total of all metrics for all the matching rows, for every date range. The default false and will return the totals.',
          ),
        ),
        hideValueRanges: v.pipe(
          v.boolean(),
          v.description(
            'If set to true, hides the minimum and maximum across all matching rows. The default is false and the value ranges are returned.',
          ),
        ),
        includeEmptyRows: v.pipe(
          v.boolean(),
          v.description(
            'If set to false, the response does not include rows if all the retrieved metrics are equal to zero. The default is false which will exclude these rows.',
          ),
        ),
        metricFilterClauses: v.pipe(
          v.array(MetricFilterClauseSchema),
          v.description(
            'The metric filter clauses. They are logically combined with the `AND` operator. Metric filters look at only the first date range and not the comparing date range. Note that filtering on metrics occurs after the metrics are aggregated.',
          ),
        ),
        metrics: v.pipe(
          v.array(MetricSchema),
          v.description(
            'The metrics requested. Requests must specify at least one metric. Requests can have a total of 10 metrics.',
          ),
        ),
        orderBys: v.pipe(
          v.array(OrderBySchema),
          v.description(
            'Sort order on output rows. To compare two rows, the elements of the following are applied in order until a difference is found. All date ranges in the output get the same row order.',
          ),
        ),
        pageSize: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            "Page size is for paging and specifies the maximum number of returned rows. Page size should be >= 0. A query returns the default of 1,000 rows. The Analytics Core Reporting API returns a maximum of 100,000 rows per request, no matter how many you ask for. It can also return fewer rows than requested, if there aren't as many dimension segments as you expect. For instance, there are fewer than 300 possible values for `ga:country`, so when segmenting only by country, you can't get more than 300 rows, even if you set `pageSize` to a higher value.",
          ),
        ),
        pageToken: v.pipe(
          v.string(),
          v.description(
            'A continuation token to get the next page of the results. Adding this to the request will return the rows after the pageToken. The pageToken should be the value returned in the nextPageToken parameter in the response to the GetReports request.',
          ),
        ),
        pivots: v.pipe(
          v.array(PivotSchema),
          v.description('The pivot definitions. Requests can have a maximum of 2 pivots.'),
        ),
        samplingLevel: v.pipe(
          v.picklist(['SAMPLING_UNSPECIFIED', 'DEFAULT', 'SMALL', 'LARGE']),
          v.description(
            'The desired report [sample](https://support.google.com/analytics/answer/2637192) size. If the the `samplingLevel` field is unspecified the `DEFAULT` sampling level is used. Every [ReportRequest](#ReportRequest) within a `batchGet` method must contain the same `samplingLevel` definition. See [developer guide](/analytics/devguides/reporting/core/v4/basics#sampling) for details.',
          ),
        ),
        segments: v.pipe(
          v.array(SegmentSchema),
          v.description(
            'Segment the data returned for the request. A segment definition helps look at a subset of the segment request. A request can contain up to four segments. Every [ReportRequest](#ReportRequest) within a `batchGet` method must contain the same `segments` definition. Requests with segments must have the `ga:segment` dimension.',
          ),
        ),
        viewId: v.pipe(
          v.string(),
          v.description(
            'The Analytics [view ID](https://support.google.com/analytics/answer/1009618) from which to retrieve data. Every [ReportRequest](#ReportRequest) within a `batchGet` method must contain the same `viewId`.',
          ),
        ),
      }),
    ),
    v.description('The main request class which specifies the Reporting API request.'),
  ),
  v.metadata({ ref: 'ReportRequest' }),
)

export type ReportRequest = v.InferOutput<typeof ReportRequestSchema>

export const GetReportsRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        reportRequests: v.pipe(
          v.array(ReportRequestSchema),
          v.description(
            'Requests, each request will have a separate response. There can be a maximum of 5 requests. All requests should have the same `dateRanges`, `viewId`, `segments`, `samplingLevel`, and `cohortGroup`.',
          ),
        ),
        useResourceQuotas: v.pipe(
          v.boolean(),
          v.description(
            'Enables [resource based quotas](/analytics/devguides/reporting/core/v4/limits-quotas#analytics_reporting_api_v4), (defaults to `False`). If this field is set to `True` the per view (profile) quotas are governed by the computational cost of the request. Note that using cost based quotas will higher enable sampling rates. (10 Million for `SMALL`, 100M for `LARGE`. See the [limits and quotas documentation](/analytics/devguides/reporting/core/v4/limits-quotas#analytics_reporting_api_v4) for details.',
          ),
        ),
      }),
    ),
    v.description('The batch request containing multiple report request.'),
  ),
  v.metadata({ ref: 'GetReportsRequest' }),
)

export type GetReportsRequest = v.InferOutput<typeof GetReportsRequestSchema>

export const ReportRowSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dimensions: v.pipe(v.array(v.string()), v.description('List of requested dimensions.')),
        metrics: v.pipe(
          v.array(DateRangeValuesSchema),
          v.description('List of metrics for each requested DateRange.'),
        ),
      }),
    ),
    v.description('A row in the report.'),
  ),
  v.metadata({ ref: 'ReportRow' }),
)

export type ReportRow = v.InferOutput<typeof ReportRowSchema>

export const ReportDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dataLastRefreshed: v.pipe(
          v.string(),
          v.description(
            'The last time the data in the report was refreshed. All the hits received before this timestamp are included in the calculation of the report.',
          ),
        ),
        emptyReason: v.pipe(
          v.string(),
          v.description('If empty reason is specified, the report is empty for this reason.'),
        ),
        isDataGolden: v.pipe(
          v.boolean(),
          v.description(
            'Indicates if response to this request is golden or not. Data is golden when the exact same request will not produce any new results if asked at a later point in time.',
          ),
        ),
        maximums: v.pipe(
          v.array(DateRangeValuesSchema),
          v.description(
            'Minimum and maximum values seen over all matching rows. These are both empty when `hideValueRanges` in the request is false, or when rowCount is zero.',
          ),
        ),
        minimums: v.pipe(
          v.array(DateRangeValuesSchema),
          v.description(
            'Minimum and maximum values seen over all matching rows. These are both empty when `hideValueRanges` in the request is false, or when rowCount is zero.',
          ),
        ),
        rowCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Total number of matching rows for this query.'),
        ),
        rows: v.pipe(
          v.array(ReportRowSchema),
          v.description("There's one ReportRow for every unique combination of dimensions."),
        ),
        samplesReadCounts: v.pipe(
          v.array(v.string()),
          v.description(
            'If the results are [sampled](https://support.google.com/analytics/answer/2637192), this returns the total number of samples read, one entry per date range. If the results are not sampled this field will not be defined. See [developer guide](/analytics/devguides/reporting/core/v4/basics#sampling) for details.',
          ),
        ),
        samplingSpaceSizes: v.pipe(
          v.array(v.string()),
          v.description(
            'If the results are [sampled](https://support.google.com/analytics/answer/2637192), this returns the total number of samples present, one entry per date range. If the results are not sampled this field will not be defined. See [developer guide](/analytics/devguides/reporting/core/v4/basics#sampling) for details.',
          ),
        ),
        totals: v.pipe(
          v.array(DateRangeValuesSchema),
          v.description(
            'For each requested date range, for the set of all rows that match the query, every requested value format gets a total. The total for a value format is computed by first totaling the metrics mentioned in the value format and then evaluating the value format as a scalar expression. E.g., The "totals" for `3 / (ga:sessions + 2)` we compute `3 / ((sum of all relevant ga:sessions) + 2)`. Totals are computed before pagination.',
          ),
        ),
      }),
    ),
    v.description('The data part of the report.'),
  ),
  v.metadata({ ref: 'ReportData' }),
)

export type ReportData = v.InferOutput<typeof ReportDataSchema>

export const ReportSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        columnHeader: v.pipe(ColumnHeaderSchema, v.description('The column headers.')),
        data: v.pipe(ReportDataSchema, v.description('Response data.')),
        nextPageToken: v.pipe(
          v.string(),
          v.description('Page token to retrieve the next page of results in the list.'),
        ),
      }),
    ),
    v.description('The data response corresponding to the request.'),
  ),
  v.metadata({ ref: 'Report' }),
)

export type Report = v.InferOutput<typeof ReportSchema>

export const ResourceQuotasRemainingSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dailyQuotaTokensRemaining: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Daily resource quota remaining remaining.'),
        ),
        hourlyQuotaTokensRemaining: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Hourly resource quota tokens remaining.'),
        ),
      }),
    ),
    v.description(
      'The resource quota tokens remaining for the property after the request is completed.',
    ),
  ),
  v.metadata({ ref: 'ResourceQuotasRemaining' }),
)

export type ResourceQuotasRemaining = v.InferOutput<typeof ResourceQuotasRemainingSchema>

export const GetReportsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        queryCost: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The amount of resource quota tokens deducted to execute the query. Includes all responses.',
          ),
        ),
        reports: v.pipe(
          v.array(ReportSchema),
          v.description('Responses corresponding to each of the request.'),
        ),
        resourceQuotasRemaining: v.pipe(
          ResourceQuotasRemainingSchema,
          v.description('The amount of resource quota remaining for the property.'),
        ),
      }),
    ),
    v.description(
      'The main response class which holds the reports from the Reporting API `batchGet` call.',
    ),
  ),
  v.metadata({ ref: 'GetReportsResponse' }),
)

export type GetReportsResponse = v.InferOutput<typeof GetReportsResponseSchema>

export const UserSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        type: v.pipe(
          v.picklist(['USER_ID_TYPE_UNSPECIFIED', 'USER_ID', 'CLIENT_ID']),
          v.description(
            'Type of the user in the request. The field `userId` is associated with this type.',
          ),
        ),
        userId: v.pipe(
          v.string(),
          v.description('Unique Id of the user for which the data is being requested.'),
        ),
      }),
    ),
    v.description('Contains information to identify a particular user uniquely.'),
  ),
  v.metadata({ ref: 'User' }),
)

export type User = v.InferOutput<typeof UserSchema>

export const SearchUserActivityRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        activityTypes: v.pipe(
          v.array(
            v.picklist([
              'ACTIVITY_TYPE_UNSPECIFIED',
              'PAGEVIEW',
              'SCREENVIEW',
              'GOAL',
              'ECOMMERCE',
              'EVENT',
            ]),
          ),
          v.description(
            'Set of all activity types being requested. Only acvities matching these types will be returned in the response. If empty, all activies will be returned.',
          ),
        ),
        dateRange: v.pipe(
          DateRangeSchema,
          v.description(
            'Date range for which to retrieve the user activity. If a date range is not provided, the default date range is (startDate: current date - 7 days, endDate: current date - 1 day).',
          ),
        ),
        pageSize: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            "Page size is for paging and specifies the maximum number of returned rows. Page size should be > 0. If the value is 0 or if the field isn't specified, the request returns the default of 1000 rows per page.",
          ),
        ),
        pageToken: v.pipe(
          v.string(),
          v.description(
            'A continuation token to get the next page of the results. Adding this to the request will return the rows after the pageToken. The pageToken should be the value returned in the nextPageToken parameter in the response to the [SearchUserActivityRequest](#SearchUserActivityRequest) request.',
          ),
        ),
        user: v.pipe(
          UserSchema,
          v.description(
            'Required. Unique user Id to query for. Every [SearchUserActivityRequest](#SearchUserActivityRequest) must contain this field.',
          ),
        ),
        viewId: v.pipe(
          v.string(),
          v.description(
            'Required. The Analytics [view ID](https://support.google.com/analytics/answer/1009618) from which to retrieve data. Every [SearchUserActivityRequest](#SearchUserActivityRequest) must contain the `viewId`.',
          ),
        ),
      }),
    ),
    v.description('The request to fetch User Report from Reporting API `userActivity:get` call.'),
  ),
  v.metadata({ ref: 'SearchUserActivityRequest' }),
)

export type SearchUserActivityRequest = v.InferOutput<typeof SearchUserActivityRequestSchema>

export const UserActivitySessionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        activities: v.pipe(
          v.array(ActivitySchema),
          v.description('Represents a detailed view into each of the activity in this session.'),
        ),
        dataSource: v.pipe(
          v.string(),
          v.description(
            'The data source of a hit. By default, hits sent from analytics.js are reported as "web" and hits sent from the mobile SDKs are reported as "app". These values can be overridden in the Measurement Protocol.',
          ),
        ),
        deviceCategory: v.pipe(
          v.string(),
          v.description('The type of device used: "mobile", "tablet" etc.'),
        ),
        platform: v.pipe(
          v.string(),
          v.description('Platform on which the activity happened: "android", "ios" etc.'),
        ),
        sessionDate: v.pipe(v.string(), v.description('Date of this session in ISO-8601 format.')),
        sessionId: v.pipe(v.string(), v.description('Unique ID of the session.')),
      }),
    ),
    v.description(
      'This represents a user session performed on a specific device at a certain time over a period of time.',
    ),
  ),
  v.metadata({ ref: 'UserActivitySession' }),
)

export type UserActivitySession = v.InferOutput<typeof UserActivitySessionSchema>

export const SearchUserActivityResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        nextPageToken: v.pipe(
          v.string(),
          v.description(
            'This token should be passed to [SearchUserActivityRequest](#SearchUserActivityRequest) to retrieve the next page.',
          ),
        ),
        sampleRate: v.pipe(
          v.number(),
          v.description(
            'This field represents the [sampling rate](https://support.google.com/analytics/answer/2637192) for the given request and is a number between 0.0 to 1.0. See [developer guide](/analytics/devguides/reporting/core/v4/basics#sampling) for details.',
          ),
        ),
        sessions: v.pipe(
          v.array(UserActivitySessionSchema),
          v.description('Each record represents a session (device details, duration, etc).'),
        ),
        totalRows: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Total rows returned by this query (across different pages).'),
        ),
      }),
    ),
    v.description('The response from `userActivity:get` call.'),
  ),
  v.metadata({ ref: 'SearchUserActivityResponse' }),
)

export type SearchUserActivityResponse = v.InferOutput<typeof SearchUserActivityResponseSchema>

export const XgafvParamsSchema = resolver(v.picklist(['1', '2']))
export const AccessTokenParamsSchema = resolver(v.string())
export const AltParamsSchema = resolver(v.picklist(['json', 'media', 'proto']))
export const CallbackParamsSchema = resolver(v.string())
export const FieldsParamsSchema = resolver(v.string())
export const KeyParamsSchema = resolver(v.string())
export const OauthTokenParamsSchema = resolver(v.string())
export const PrettyPrintParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const QuotaUserParamsSchema = resolver(v.string())
export const UploadTypeParamsSchema = resolver(v.string())
export const UploadProtocolParamsSchema = resolver(v.string())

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
