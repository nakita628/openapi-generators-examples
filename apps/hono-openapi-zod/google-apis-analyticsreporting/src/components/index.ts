import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const ScreenviewDataSchema = z
  .object({
    appName: z.string().meta({ description: 'The application name.' }).exactOptional(),
    mobileDeviceBranding: z
      .string()
      .meta({ description: 'Mobile manufacturer or branded name. Eg: "Google", "Apple" etc.' })
      .exactOptional(),
    mobileDeviceModel: z
      .string()
      .meta({ description: 'Mobile device model. Eg: "Pixel", "iPhone" etc.' })
      .exactOptional(),
    screenName: z.string().meta({ description: 'The name of the screen.' }).exactOptional(),
  })
  .meta({ ref: 'ScreenviewData' })

export type ScreenviewData = z.infer<typeof ScreenviewDataSchema>

export const CustomDimensionSchema = z
  .object({
    index: z.int32().meta({ description: 'Slot number of custom dimension.' }).exactOptional(),
    value: z
      .string()
      .meta({
        description:
          'Value of the custom dimension. Default value (i.e. empty string) indicates clearing sesion/visitor scope custom dimension value.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Custom dimension.' })
  .meta({ ref: 'CustomDimension' })

export type CustomDimension = z.infer<typeof CustomDimensionSchema>

export const ProductDataSchema = z
  .object({
    itemRevenue: z
      .number()
      .meta({ description: 'The total revenue from purchased product items.' })
      .exactOptional(),
    productName: z
      .string()
      .meta({
        description:
          'The product name, supplied by the e-commerce tracking application, for the purchased items.',
      })
      .exactOptional(),
    productQuantity: z
      .string()
      .meta({ description: 'Total number of this product units in the transaction.' })
      .exactOptional(),
    productSku: z
      .string()
      .meta({ description: 'Unique code that represents the product.' })
      .exactOptional(),
  })
  .meta({ description: 'Details of the products in an e-commerce transaction.' })
  .meta({ ref: 'ProductData' })

export type ProductData = z.infer<typeof ProductDataSchema>

export const TransactionDataSchema = z
  .object({
    transactionId: z
      .string()
      .meta({
        description:
          'The transaction ID, supplied by the e-commerce tracking method, for the purchase in the shopping cart.',
      })
      .exactOptional(),
    transactionRevenue: z
      .number()
      .meta({
        description: 'The total sale revenue (excluding shipping and tax) of the transaction.',
      })
      .exactOptional(),
    transactionShipping: z
      .number()
      .meta({ description: 'Total cost of shipping.' })
      .exactOptional(),
    transactionTax: z
      .number()
      .meta({ description: 'Total tax for the transaction.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents details collected when the visitor performs a transaction on the page.',
  })
  .meta({ ref: 'TransactionData' })

export type TransactionData = z.infer<typeof TransactionDataSchema>

export const EcommerceDataSchema = z
  .object({
    actionType: z
      .enum([
        'UNKNOWN',
        'CLICK',
        'DETAILS_VIEW',
        'ADD_TO_CART',
        'REMOVE_FROM_CART',
        'CHECKOUT',
        'PAYMENT',
        'REFUND',
        'CHECKOUT_OPTION',
      ])
      .meta({ description: 'Action associated with this e-commerce action.' })
      .exactOptional(),
    ecommerceType: z
      .enum(['ECOMMERCE_TYPE_UNSPECIFIED', 'CLASSIC', 'ENHANCED'])
      .meta({ description: 'The type of this e-commerce activity.' })
      .exactOptional(),
    products: z
      .array(ProductDataSchema)
      .meta({ description: 'Details of the products in this transaction.' })
      .exactOptional(),
    transaction: TransactionDataSchema.meta({
      description: 'Transaction details of this e-commerce action.',
    }).exactOptional(),
  })
  .meta({ description: 'E-commerce details associated with the user activity.' })
  .meta({ ref: 'EcommerceData' })

export type EcommerceData = z.infer<typeof EcommerceDataSchema>

export const EventDataSchema = z
  .object({
    eventAction: z
      .string()
      .meta({ description: "Type of interaction with the object. Eg: 'play'." })
      .exactOptional(),
    eventCategory: z
      .string()
      .meta({ description: "The object on the page that was interacted with. Eg: 'Video'." })
      .exactOptional(),
    eventCount: z
      .string()
      .meta({ description: 'Number of such events in this activity.' })
      .exactOptional(),
    eventLabel: z.string().meta({ description: 'Label attached with the event.' }).exactOptional(),
    eventValue: z
      .string()
      .meta({ description: 'Numeric value associated with the event.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents all the details pertaining to an event.' })
  .meta({ ref: 'EventData' })

export type EventData = z.infer<typeof EventDataSchema>

export const GoalDataSchema = z
  .object({
    goalCompletionLocation: z
      .string()
      .meta({ description: 'URL of the page where this goal was completed.' })
      .exactOptional(),
    goalCompletions: z
      .string()
      .meta({ description: 'Total number of goal completions in this activity.' })
      .exactOptional(),
    goalIndex: z
      .int32()
      .meta({ description: 'This identifies the goal as configured for the profile.' })
      .exactOptional(),
    goalName: z.string().meta({ description: 'Name of the goal.' }).exactOptional(),
    goalPreviousStep1: z
      .string()
      .meta({ description: 'URL of the page one step prior to the goal completion.' })
      .exactOptional(),
    goalPreviousStep2: z
      .string()
      .meta({ description: 'URL of the page two steps prior to the goal completion.' })
      .exactOptional(),
    goalPreviousStep3: z
      .string()
      .meta({ description: 'URL of the page three steps prior to the goal completion.' })
      .exactOptional(),
    goalValue: z.number().meta({ description: 'Value in this goal.' }).exactOptional(),
  })
  .meta({ description: 'Represents all the details pertaining to a goal.' })
  .meta({ ref: 'GoalData' })

export type GoalData = z.infer<typeof GoalDataSchema>

export const GoalSetDataSchema = z
  .object({
    goals: z
      .array(GoalDataSchema)
      .meta({ description: 'All the goals that were reached in the current activity.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents a set of goals that were reached in an activity.' })
  .meta({ ref: 'GoalSetData' })

export type GoalSetData = z.infer<typeof GoalSetDataSchema>

export const PageviewDataSchema = z
  .object({
    pagePath: z
      .string()
      .meta({ description: 'The URL of the page that the visitor viewed.' })
      .exactOptional(),
    pageTitle: z
      .string()
      .meta({ description: 'The title of the page that the visitor viewed.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents details collected when the visitor views a page.' })
  .meta({ ref: 'PageviewData' })

export type PageviewData = z.infer<typeof PageviewDataSchema>

export const ActivitySchema = z
  .object({
    activityTime: z
      .string()
      .meta({
        description:
          'Timestamp of the activity. If activities for a visit cross midnight and occur in two separate dates, then two sessions (one per date) share the session identifier. For example, say session ID 113472 has activity within 2019-08-20, and session ID 243742 has activity within 2019-08-25 and 2019-08-26. Session ID 113472 is one session, and session ID 243742 is two sessions.',
      })
      .exactOptional(),
    activityType: z
      .enum(['ACTIVITY_TYPE_UNSPECIFIED', 'PAGEVIEW', 'SCREENVIEW', 'GOAL', 'ECOMMERCE', 'EVENT'])
      .meta({ description: 'Type of this activity.' })
      .exactOptional(),
    appview: ScreenviewDataSchema.meta({
      description: 'This will be set if `activity_type` equals `SCREEN_VIEW`.',
    }).exactOptional(),
    campaign: z
      .string()
      .meta({
        description:
          'For manual campaign tracking, it is the value of the utm_campaign campaign tracking parameter. For AdWords autotagging, it is the name(s) of the online ad campaign(s) you use for the property. If you use neither, its value is (not set).',
      })
      .exactOptional(),
    channelGrouping: z
      .string()
      .meta({
        description:
          "The Channel Group associated with an end user's session for this View (defined by the View's Channel Groupings).",
      })
      .exactOptional(),
    customDimension: z
      .array(CustomDimensionSchema)
      .meta({ description: 'A list of all custom dimensions associated with this activity.' })
      .exactOptional(),
    ecommerce: EcommerceDataSchema.meta({
      description: 'This will be set if `activity_type` equals `ECOMMERCE`.',
    }).exactOptional(),
    event: EventDataSchema.meta({
      description:
        'This field contains all the details pertaining to an event and will be set if `activity_type` equals `EVENT`.',
    }).exactOptional(),
    goals: GoalSetDataSchema.meta({
      description:
        'This field contains a list of all the goals that were reached in this activity when `activity_type` equals `GOAL`.',
    }).exactOptional(),
    hostname: z
      .string()
      .meta({ description: 'The hostname from which the tracking request was made.' })
      .exactOptional(),
    keyword: z
      .string()
      .meta({
        description:
          'For manual campaign tracking, it is the value of the utm_term campaign tracking parameter. For AdWords traffic, it contains the best matching targeting criteria. For the display network, where multiple targeting criteria could have caused the ad to show up, it returns the best matching targeting criteria as selected by Ads. This could be display_keyword, site placement, boomuserlist, user_interest, age, or gender. Otherwise its value is (not set).',
      })
      .exactOptional(),
    landingPagePath: z
      .string()
      .meta({ description: "The first page in users' sessions, or the landing page." })
      .exactOptional(),
    medium: z
      .string()
      .meta({
        description:
          'The type of referrals. For manual campaign tracking, it is the value of the utm_medium campaign tracking parameter. For AdWords autotagging, it is cpc. If users came from a search engine detected by Google Analytics, it is organic. If the referrer is not a search engine, it is referral. If users came directly to the property and document.referrer is empty, its value is (none).',
      })
      .exactOptional(),
    pageview: PageviewDataSchema.meta({
      description:
        'This will be set if `activity_type` equals `PAGEVIEW`. This field contains all the details about the visitor and the page that was visited.',
    }).exactOptional(),
    source: z
      .string()
      .meta({
        description:
          'The source of referrals. For manual campaign tracking, it is the value of the utm_source campaign tracking parameter. For AdWords autotagging, it is google. If you use neither, it is the domain of the source (e.g., document.referrer) referring the users. It may also contain a port address. If users arrived without a referrer, its value is (direct).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "An Activity represents data for an activity of a user. Note that an Activity is different from a hit. A hit might result in multiple Activity's. For example, if a hit includes a transaction and a goal completion, there will be two Activity protos for this hit, one for ECOMMERCE and one for GOAL. Conversely, multiple hits can also construct one Activity. In classic e-commerce, data for one transaction might be sent through multiple hits. These hits will be merged into one ECOMMERCE Activity.",
  })
  .meta({ ref: 'Activity' })

export type Activity = z.infer<typeof ActivitySchema>

export const DateRangeSchema = z
  .object({
    endDate: z
      .string()
      .meta({ description: 'The end date for the query in the format `YYYY-MM-DD`.' })
      .exactOptional(),
    startDate: z
      .string()
      .meta({ description: 'The start date for the query in the format `YYYY-MM-DD`.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A contiguous set of days: startDate, startDate + 1 day, ..., endDate. The start and end dates are specified in [ISO8601](https://en.wikipedia.org/wiki/ISO_8601) date format `YYYY-MM-DD`.',
  })
  .meta({ ref: 'DateRange' })

export type DateRange = z.infer<typeof DateRangeSchema>

export const CohortSchema = z
  .object({
    dateRange: DateRangeSchema.meta({
      description:
        'This is used for `FIRST_VISIT_DATE` cohort, the cohort selects users whose first visit date is between start date and end date defined in the DateRange. The date ranges should be aligned for cohort requests. If the request contains `ga:cohortNthDay` it should be exactly one day long, if `ga:cohortNthWeek` it should be aligned to the week boundary (starting at Sunday and ending Saturday), and for `ga:cohortNthMonth` the date range should be aligned to the month (starting at the first and ending on the last day of the month). For LTV requests there are no such restrictions. You do not need to supply a date range for the `reportsRequest.dateRanges` field.',
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'A unique name for the cohort. If not defined name will be auto-generated with values cohort_[1234...].',
      })
      .exactOptional(),
    type: z
      .enum(['UNSPECIFIED_COHORT_TYPE', 'FIRST_VISIT_DATE'])
      .meta({
        description:
          'Type of the cohort. The only supported type as of now is `FIRST_VISIT_DATE`. If this field is unspecified the cohort is treated as `FIRST_VISIT_DATE` type cohort.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Defines a cohort. A cohort is a group of users who share a common characteristic. For example, all users with the same acquisition date belong to the same cohort.',
  })
  .meta({ ref: 'Cohort' })

export type Cohort = z.infer<typeof CohortSchema>

export const CohortGroupSchema = z
  .object({
    cohorts: z
      .array(CohortSchema)
      .meta({ description: 'The definition for the cohort.' })
      .exactOptional(),
    lifetimeValue: z
      .boolean()
      .meta({
        description:
          'Enable Life Time Value (LTV). LTV measures lifetime value for users acquired through different channels. Please see: [Cohort Analysis](https://support.google.com/analytics/answer/6074676) and [Lifetime Value](https://support.google.com/analytics/answer/6182550) If the value of lifetimeValue is false: - The metric values are similar to the values in the web interface cohort report. - The cohort definition date ranges must be aligned to the calendar week and month. i.e. while requesting `ga:cohortNthWeek` the `startDate` in the cohort definition should be a Sunday and the `endDate` should be the following Saturday, and for `ga:cohortNthMonth`, the `startDate` should be the 1st of the month and `endDate` should be the last day of the month. When the lifetimeValue is true: - The metric values will correspond to the values in the web interface LifeTime value report. - The Lifetime Value report shows you how user value (Revenue) and engagement (Appviews, Goal Completions, Sessions, and Session Duration) grow during the 90 days after a user is acquired. - The metrics are calculated as a cumulative average per user per the time increment. - The cohort definition date ranges need not be aligned to the calendar week and month boundaries. - The `viewId` must be an [app view ID](https://support.google.com/analytics/answer/2649553#WebVersusAppViews)',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Defines a cohort group. For example: "cohortGroup": { "cohorts": [{ "name": "cohort 1", "type": "FIRST_VISIT_DATE", "dateRange": { "startDate": "2015-08-01", "endDate": "2015-08-01" } },{ "name": "cohort 2" "type": "FIRST_VISIT_DATE" "dateRange": { "startDate": "2015-07-01", "endDate": "2015-07-01" } }] }',
  })
  .meta({ ref: 'CohortGroup' })

export type CohortGroup = z.infer<typeof CohortGroupSchema>

export const MetricHeaderEntrySchema = z
  .object({
    name: z.string().meta({ description: 'The name of the header.' }).exactOptional(),
    type: z
      .enum(['METRIC_TYPE_UNSPECIFIED', 'INTEGER', 'FLOAT', 'CURRENCY', 'PERCENT', 'TIME'])
      .meta({ description: 'The type of the metric, for example `INTEGER`.' })
      .exactOptional(),
  })
  .meta({ description: 'Header for the metrics.' })
  .meta({ ref: 'MetricHeaderEntry' })

export type MetricHeaderEntry = z.infer<typeof MetricHeaderEntrySchema>

export const PivotHeaderEntrySchema = z
  .object({
    dimensionNames: z
      .array(z.string())
      .meta({ description: 'The name of the dimensions in the pivot response.' })
      .exactOptional(),
    dimensionValues: z
      .array(z.string())
      .meta({ description: 'The values for the dimensions in the pivot.' })
      .exactOptional(),
    metric: MetricHeaderEntrySchema.meta({
      description: 'The metric header for the metric in the pivot.',
    }).exactOptional(),
  })
  .meta({
    description:
      'The headers for the each of the metric column corresponding to the metrics requested in the pivots section of the response.',
  })
  .meta({ ref: 'PivotHeaderEntry' })

export type PivotHeaderEntry = z.infer<typeof PivotHeaderEntrySchema>

export const PivotHeaderSchema = z
  .object({
    pivotHeaderEntries: z
      .array(PivotHeaderEntrySchema)
      .meta({ description: 'A single pivot section header.' })
      .exactOptional(),
    totalPivotGroupsCount: z
      .int32()
      .meta({ description: 'The total number of groups for this pivot.' })
      .exactOptional(),
  })
  .meta({ description: 'The headers for each of the pivot sections defined in the request.' })
  .meta({ ref: 'PivotHeader' })

export type PivotHeader = z.infer<typeof PivotHeaderSchema>

export const MetricHeaderSchema = z
  .object({
    metricHeaderEntries: z
      .array(MetricHeaderEntrySchema)
      .meta({ description: 'Headers for the metrics in the response.' })
      .exactOptional(),
    pivotHeaders: z
      .array(PivotHeaderSchema)
      .meta({ description: 'Headers for the pivots in the response.' })
      .exactOptional(),
  })
  .meta({ description: 'The headers for the metrics.' })
  .meta({ ref: 'MetricHeader' })

export type MetricHeader = z.infer<typeof MetricHeaderSchema>

export const ColumnHeaderSchema = z
  .object({
    dimensions: z
      .array(z.string())
      .meta({ description: 'The dimension names in the response.' })
      .exactOptional(),
    metricHeader: MetricHeaderSchema.meta({
      description: 'Metric headers for the metrics in the response.',
    }).exactOptional(),
  })
  .meta({ description: 'Column headers.' })
  .meta({ ref: 'ColumnHeader' })

export type ColumnHeader = z.infer<typeof ColumnHeaderSchema>

export const PivotValueRegionSchema = z
  .object({
    values: z
      .array(z.string())
      .meta({ description: 'The values of the metrics in each of the pivot regions.' })
      .exactOptional(),
  })
  .meta({ description: 'The metric values in the pivot region.' })
  .meta({ ref: 'PivotValueRegion' })

export type PivotValueRegion = z.infer<typeof PivotValueRegionSchema>

export const DateRangeValuesSchema = z
  .object({
    pivotValueRegions: z
      .array(PivotValueRegionSchema)
      .meta({ description: 'The values of each pivot region.' })
      .exactOptional(),
    values: z
      .array(z.string())
      .meta({ description: 'Each value corresponds to each Metric in the request.' })
      .exactOptional(),
  })
  .meta({
    description: 'Used to return a list of metrics for a single DateRange / dimension combination',
  })
  .meta({ ref: 'DateRangeValues' })

export type DateRangeValues = z.infer<typeof DateRangeValuesSchema>

export const DimensionSchema = z
  .object({
    histogramBuckets: z
      .array(z.string())
      .meta({
        description:
          'If non-empty, we place dimension values into buckets after string to int64. Dimension values that are not the string representation of an integral value will be converted to zero. The bucket values have to be in increasing order. Each bucket is closed on the lower end, and open on the upper end. The "first" bucket includes all values less than the first boundary, the "last" bucket includes all values up to infinity. Dimension values that fall in a bucket get transformed to a new dimension value. For example, if one gives a list of "0, 1, 3, 4, 7", then we return the following buckets: - bucket #1: values < 0, dimension value "<0" - bucket #2: values in [0,1), dimension value "0" - bucket #3: values in [1,3), dimension value "1-2" - bucket #4: values in [3,4), dimension value "3" - bucket #5: values in [4,7), dimension value "4-6" - bucket #6: values >= 7, dimension value "7+" NOTE: If you are applying histogram mutation on any dimension, and using that dimension in sort, you will want to use the sort type `HISTOGRAM_BUCKET` for that purpose. Without that the dimension values will be sorted according to dictionary (lexicographic) order. For example the ascending dictionary order is: "<50", "1001+", "121-1000", "50-120" And the ascending `HISTOGRAM_BUCKET` order is: "<50", "50-120", "121-1000", "1001+" The client has to explicitly request `"orderType": "HISTOGRAM_BUCKET"` for a histogram-mutated dimension.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Name of the dimension to fetch, for example `ga:browser`.' })
      .exactOptional(),
  })
  .meta({
    description:
      '[Dimensions](https://support.google.com/analytics/answer/1033861) are attributes of your data. For example, the dimension `ga:city` indicates the city, for example, "Paris" or "New York", from which a session originates.',
  })
  .meta({ ref: 'Dimension' })

export type Dimension = z.infer<typeof DimensionSchema>

export const DimensionFilterSchema = z
  .object({
    caseSensitive: z
      .boolean()
      .meta({ description: 'Should the match be case sensitive? Default is false.' })
      .exactOptional(),
    dimensionName: z
      .string()
      .meta({
        description: 'The dimension to filter on. A DimensionFilter must contain a dimension.',
      })
      .exactOptional(),
    expressions: z
      .array(z.string())
      .meta({
        description:
          'Strings or regular expression to match against. Only the first value of the list is used for comparison unless the operator is `IN_LIST`. If `IN_LIST` operator, then the entire list is used to filter the dimensions as explained in the description of the `IN_LIST` operator.',
      })
      .exactOptional(),
    not: z
      .boolean()
      .meta({
        description:
          'Logical `NOT` operator. If this boolean is set to true, then the matching dimension values will be excluded in the report. The default is false.',
      })
      .exactOptional(),
    operator: z
      .enum([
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
      ])
      .meta({ description: 'How to match the dimension to the expression. The default is REGEXP.' })
      .exactOptional(),
  })
  .meta({ description: 'Dimension filter specifies the filtering options on a dimension.' })
  .meta({ ref: 'DimensionFilter' })

export type DimensionFilter = z.infer<typeof DimensionFilterSchema>

export const DimensionFilterClauseSchema = z
  .object({
    filters: z
      .array(DimensionFilterSchema)
      .meta({
        description:
          'The repeated set of filters. They are logically combined based on the operator specified.',
      })
      .exactOptional(),
    operator: z
      .enum(['OPERATOR_UNSPECIFIED', 'OR', 'AND'])
      .meta({
        description:
          'The operator for combining multiple dimension filters. If unspecified, it is treated as an `OR`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A group of dimension filters. Set the operator value to specify how the filters are logically combined.',
  })
  .meta({ ref: 'DimensionFilterClause' })

export type DimensionFilterClause = z.infer<typeof DimensionFilterClauseSchema>

export const SegmentDimensionFilterSchema = z
  .object({
    caseSensitive: z
      .boolean()
      .meta({ description: 'Should the match be case sensitive, ignored for `IN_LIST` operator.' })
      .exactOptional(),
    dimensionName: z
      .string()
      .meta({ description: 'Name of the dimension for which the filter is being applied.' })
      .exactOptional(),
    expressions: z
      .array(z.string())
      .meta({
        description: 'The list of expressions, only the first element is used for all operators',
      })
      .exactOptional(),
    maxComparisonValue: z
      .string()
      .meta({ description: 'Maximum comparison values for `BETWEEN` match type.' })
      .exactOptional(),
    minComparisonValue: z
      .string()
      .meta({ description: 'Minimum comparison values for `BETWEEN` match type.' })
      .exactOptional(),
    operator: z
      .enum([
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
      ])
      .meta({ description: 'The operator to use to match the dimension with the expressions.' })
      .exactOptional(),
  })
  .meta({ description: 'Dimension filter specifies the filtering options on a dimension.' })
  .meta({ ref: 'SegmentDimensionFilter' })

export type SegmentDimensionFilter = z.infer<typeof SegmentDimensionFilterSchema>

export const SegmentMetricFilterSchema = z
  .object({
    comparisonValue: z
      .string()
      .meta({
        description:
          'The value to compare against. If the operator is `BETWEEN`, this value is treated as minimum comparison value.',
      })
      .exactOptional(),
    maxComparisonValue: z
      .string()
      .meta({ description: 'Max comparison value is only used for `BETWEEN` operator.' })
      .exactOptional(),
    metricName: z
      .string()
      .meta({
        description:
          'The metric that will be filtered on. A `metricFilter` must contain a metric name.',
      })
      .exactOptional(),
    operator: z
      .enum(['UNSPECIFIED_OPERATOR', 'LESS_THAN', 'GREATER_THAN', 'EQUAL', 'BETWEEN'])
      .meta({
        description:
          'Specifies is the operation to perform to compare the metric. The default is `EQUAL`.',
      })
      .exactOptional(),
    scope: z
      .enum(['UNSPECIFIED_SCOPE', 'PRODUCT', 'HIT', 'SESSION', 'USER'])
      .meta({
        description:
          'Scope for a metric defines the level at which that metric is defined. The specified metric scope must be equal to or greater than its primary scope as defined in the data model. The primary scope is defined by if the segment is selecting users or sessions.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Metric filter to be used in a segment filter clause.' })
  .meta({ ref: 'SegmentMetricFilter' })

export type SegmentMetricFilter = z.infer<typeof SegmentMetricFilterSchema>

export const SegmentFilterClauseSchema = z
  .object({
    dimensionFilter: SegmentDimensionFilterSchema.meta({
      description: 'Dimension Filter for the segment definition.',
    }).exactOptional(),
    metricFilter: SegmentMetricFilterSchema.meta({
      description: 'Metric Filter for the segment definition.',
    }).exactOptional(),
    not: z
      .boolean()
      .meta({ description: 'Matches the complement (`!`) of the filter.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Filter Clause to be used in a segment definition, can be wither a metric or a dimension filter.',
  })
  .meta({ ref: 'SegmentFilterClause' })

export type SegmentFilterClause = z.infer<typeof SegmentFilterClauseSchema>

export const OrFiltersForSegmentSchema = z
  .object({
    segmentFilterClauses: z
      .array(SegmentFilterClauseSchema)
      .meta({ description: 'List of segment filters to be combined with a `OR` operator.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A list of segment filters in the `OR` group are combined with the logical OR operator.',
  })
  .meta({ ref: 'OrFiltersForSegment' })

export type OrFiltersForSegment = z.infer<typeof OrFiltersForSegmentSchema>

export const SegmentSequenceStepSchema = z
  .object({
    matchType: z
      .enum(['UNSPECIFIED_MATCH_TYPE', 'PRECEDES', 'IMMEDIATELY_PRECEDES'])
      .meta({
        description:
          'Specifies if the step immediately precedes or can be any time before the next step.',
      })
      .exactOptional(),
    orFiltersForSegment: z
      .array(OrFiltersForSegmentSchema)
      .meta({
        description:
          'A sequence is specified with a list of Or grouped filters which are combined with `AND` operator.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A segment sequence definition.' })
  .meta({ ref: 'SegmentSequenceStep' })

export type SegmentSequenceStep = z.infer<typeof SegmentSequenceStepSchema>

export const SequenceSegmentSchema = z
  .object({
    firstStepShouldMatchFirstHit: z
      .boolean()
      .meta({
        description:
          'If set, first step condition must match the first hit of the visitor (in the date range).',
      })
      .exactOptional(),
    segmentSequenceSteps: z
      .array(SegmentSequenceStepSchema)
      .meta({ description: 'The list of steps in the sequence.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Sequence conditions consist of one or more steps, where each step is defined by one or more dimension/metric conditions. Multiple steps can be combined with special sequence operators.',
  })
  .meta({ ref: 'SequenceSegment' })

export type SequenceSegment = z.infer<typeof SequenceSegmentSchema>

export const SimpleSegmentSchema = z
  .object({
    orFiltersForSegment: z
      .array(OrFiltersForSegmentSchema)
      .meta({
        description:
          'A list of segment filters groups which are combined with logical `AND` operator.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A Simple segment conditions consist of one or more dimension/metric conditions that can be combined.',
  })
  .meta({ ref: 'SimpleSegment' })

export type SimpleSegment = z.infer<typeof SimpleSegmentSchema>

export const SegmentFilterSchema = z
  .object({
    not: z
      .boolean()
      .meta({
        description:
          'If true, match the complement of simple or sequence segment. For example, to match all visits not from "New York", we can define the segment as follows: "sessionSegment": { "segmentFilters": [{ "simpleSegment" :{ "orFiltersForSegment": [{ "segmentFilterClauses":[{ "dimensionFilter": { "dimensionName": "ga:city", "expressions": ["New York"] } }] }] }, "not": "True" }] },',
      })
      .exactOptional(),
    sequenceSegment: SequenceSegmentSchema.meta({
      description:
        'Sequence conditions consist of one or more steps, where each step is defined by one or more dimension/metric conditions. Multiple steps can be combined with special sequence operators.',
    }).exactOptional(),
    simpleSegment: SimpleSegmentSchema.meta({
      description:
        'A Simple segment conditions consist of one or more dimension/metric conditions that can be combined',
    }).exactOptional(),
  })
  .meta({
    description:
      'SegmentFilter defines the segment to be either a simple or a sequence segment. A simple segment condition contains dimension and metric conditions to select the sessions or users. A sequence segment condition can be used to select users or sessions based on sequential conditions.',
  })
  .meta({ ref: 'SegmentFilter' })

export type SegmentFilter = z.infer<typeof SegmentFilterSchema>

export const SegmentDefinitionSchema = z
  .object({
    segmentFilters: z
      .array(SegmentFilterSchema)
      .meta({
        description:
          'A segment is defined by a set of segment filters which are combined together with a logical `AND` operation.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'SegmentDefinition defines the segment to be a set of SegmentFilters which are combined together with a logical `AND` operation.',
  })
  .meta({ ref: 'SegmentDefinition' })

export type SegmentDefinition = z.infer<typeof SegmentDefinitionSchema>

export const DynamicSegmentSchema = z
  .object({
    name: z.string().meta({ description: 'The name of the dynamic segment.' }).exactOptional(),
    sessionSegment: SegmentDefinitionSchema.meta({
      description: 'Session Segment to select sessions to include in the segment.',
    }).exactOptional(),
    userSegment: SegmentDefinitionSchema.meta({
      description: 'User Segment to select users to include in the segment.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Dynamic segment definition for defining the segment within the request. A segment can select users, sessions or both.',
  })
  .meta({ ref: 'DynamicSegment' })

export type DynamicSegment = z.infer<typeof DynamicSegmentSchema>

export const MetricFilterSchema = z
  .object({
    comparisonValue: z
      .string()
      .meta({ description: 'The value to compare against.' })
      .exactOptional(),
    metricName: z
      .string()
      .meta({
        description:
          'The metric that will be filtered on. A metricFilter must contain a metric name. A metric name can be an alias earlier defined as a metric or it can also be a metric expression.',
      })
      .exactOptional(),
    not: z
      .boolean()
      .meta({
        description:
          'Logical `NOT` operator. If this boolean is set to true, then the matching metric values will be excluded in the report. The default is false.',
      })
      .exactOptional(),
    operator: z
      .enum(['OPERATOR_UNSPECIFIED', 'EQUAL', 'LESS_THAN', 'GREATER_THAN', 'IS_MISSING'])
      .meta({
        description:
          'Is the metric `EQUAL`, `LESS_THAN` or `GREATER_THAN` the comparisonValue, the default is `EQUAL`. If the operator is `IS_MISSING`, checks if the metric is missing and would ignore the comparisonValue.',
      })
      .exactOptional(),
  })
  .meta({ description: 'MetricFilter specifies the filter on a metric.' })
  .meta({ ref: 'MetricFilter' })

export type MetricFilter = z.infer<typeof MetricFilterSchema>

export const MetricFilterClauseSchema = z
  .object({
    filters: z
      .array(MetricFilterSchema)
      .meta({
        description:
          'The repeated set of filters. They are logically combined based on the operator specified.',
      })
      .exactOptional(),
    operator: z
      .enum(['OPERATOR_UNSPECIFIED', 'OR', 'AND'])
      .meta({
        description:
          'The operator for combining multiple metric filters. If unspecified, it is treated as an `OR`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a group of metric filters. Set the operator value to specify how the filters are logically combined.',
  })
  .meta({ ref: 'MetricFilterClause' })

export type MetricFilterClause = z.infer<typeof MetricFilterClauseSchema>

export const MetricSchema = z
  .object({
    alias: z
      .string()
      .meta({
        description:
          'An alias for the metric expression is an alternate name for the expression. The alias can be used for filtering and sorting. This field is optional and is useful if the expression is not a single metric but a complex expression which cannot be used in filtering and sorting. The alias is also used in the response column header.',
      })
      .exactOptional(),
    expression: z
      .string()
      .meta({
        description:
          'A metric expression in the request. An expression is constructed from one or more metrics and numbers. Accepted operators include: Plus (+), Minus (-), Negation (Unary -), Divided by (/), Multiplied by (*), Parenthesis, Positive cardinal numbers (0-9), can include decimals and is limited to 1024 characters. Example `ga:totalRefunds/ga:users`, in most cases the metric expression is just a single metric name like `ga:users`. Adding mixed `MetricType` (E.g., `CURRENCY` + `PERCENTAGE`) metrics will result in unexpected results.',
      })
      .exactOptional(),
    formattingType: z
      .enum(['METRIC_TYPE_UNSPECIFIED', 'INTEGER', 'FLOAT', 'CURRENCY', 'PERCENT', 'TIME'])
      .meta({
        description:
          'Specifies how the metric expression should be formatted, for example `INTEGER`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      '[Metrics](https://support.google.com/analytics/answer/1033861) are the quantitative measurements. For example, the metric `ga:users` indicates the total number of users for the requested time period.',
  })
  .meta({ ref: 'Metric' })

export type Metric = z.infer<typeof MetricSchema>

export const OrderBySchema = z
  .object({
    fieldName: z
      .string()
      .meta({
        description:
          'The field which to sort by. The default sort order is ascending. Example: `ga:browser`. Note, that you can only specify one field for sort here. For example, `ga:browser, ga:city` is not valid.',
      })
      .exactOptional(),
    orderType: z
      .enum([
        'ORDER_TYPE_UNSPECIFIED',
        'VALUE',
        'DELTA',
        'SMART',
        'HISTOGRAM_BUCKET',
        'DIMENSION_AS_INTEGER',
      ])
      .meta({ description: 'The order type. The default orderType is `VALUE`.' })
      .exactOptional(),
    sortOrder: z
      .enum(['SORT_ORDER_UNSPECIFIED', 'ASCENDING', 'DESCENDING'])
      .meta({ description: 'The sorting order for the field.' })
      .exactOptional(),
  })
  .meta({ description: 'Specifies the sorting options.' })
  .meta({ ref: 'OrderBy' })

export type OrderBy = z.infer<typeof OrderBySchema>

export const PivotSchema = z
  .object({
    dimensionFilterClauses: z
      .array(DimensionFilterClauseSchema)
      .meta({
        description:
          'DimensionFilterClauses are logically combined with an `AND` operator: only data that is included by all these DimensionFilterClauses contributes to the values in this pivot region. Dimension filters can be used to restrict the columns shown in the pivot region. For example if you have `ga:browser` as the requested dimension in the pivot region, and you specify key filters to restrict `ga:browser` to only "IE" or "Firefox", then only those two browsers would show up as columns.',
      })
      .exactOptional(),
    dimensions: z
      .array(DimensionSchema)
      .meta({
        description:
          'A list of dimensions to show as pivot columns. A Pivot can have a maximum of 4 dimensions. Pivot dimensions are part of the restriction on the total number of dimensions allowed in the request.',
      })
      .exactOptional(),
    maxGroupCount: z
      .int32()
      .meta({
        description:
          'Specifies the maximum number of groups to return. The default value is 10, also the maximum value is 1,000.',
      })
      .exactOptional(),
    metrics: z
      .array(MetricSchema)
      .meta({
        description:
          'The pivot metrics. Pivot metrics are part of the restriction on total number of metrics allowed in the request.',
      })
      .exactOptional(),
    startGroup: z
      .int32()
      .meta({
        description:
          'If k metrics were requested, then the response will contain some data-dependent multiple of k columns in the report. E.g., if you pivoted on the dimension `ga:browser` then you\'d get k columns for "Firefox", k columns for "IE", k columns for "Chrome", etc. The ordering of the groups of columns is determined by descending order of "total" for the first of the k values. Ties are broken by lexicographic ordering of the first pivot dimension, then lexicographic ordering of the second pivot dimension, and so on. E.g., if the totals for the first value for Firefox, IE, and Chrome were 8, 2, 8, respectively, the order of columns would be Chrome, Firefox, IE. The following let you choose which of the groups of k columns are included in the response.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The Pivot describes the pivot section in the request. The Pivot helps rearrange the information in the table for certain reports by pivoting your data on a second dimension.',
  })
  .meta({ ref: 'Pivot' })

export type Pivot = z.infer<typeof PivotSchema>

export const SegmentSchema = z
  .object({
    dynamicSegment: DynamicSegmentSchema.meta({
      description: 'A dynamic segment definition in the request.',
    }).exactOptional(),
    segmentId: z
      .string()
      .meta({
        description: 'The segment ID of a built-in or custom segment, for example `gaid::-3`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The segment definition, if the report needs to be segmented. A Segment is a subset of the Analytics data. For example, of the entire set of users, one Segment might be users from a particular country or city.',
  })
  .meta({ ref: 'Segment' })

export type Segment = z.infer<typeof SegmentSchema>

export const ReportRequestSchema = z
  .object({
    cohortGroup: CohortGroupSchema.meta({
      description:
        'Cohort group associated with this request. If there is a cohort group in the request the `ga:cohort` dimension must be present. Every [ReportRequest](#ReportRequest) within a `batchGet` method must contain the same `cohortGroup` definition.',
    }).exactOptional(),
    dateRanges: z
      .array(DateRangeSchema)
      .meta({
        description:
          'Date ranges in the request. The request can have a maximum of 2 date ranges. The response will contain a set of metric values for each combination of the dimensions for each date range in the request. So, if there are two date ranges, there will be two set of metric values, one for the original date range and one for the second date range. The `reportRequest.dateRanges` field should not be specified for cohorts or Lifetime value requests. If a date range is not provided, the default date range is (startDate: current date - 7 days, endDate: current date - 1 day). Every [ReportRequest](#ReportRequest) within a `batchGet` method must contain the same `dateRanges` definition.',
      })
      .exactOptional(),
    dimensionFilterClauses: z
      .array(DimensionFilterClauseSchema)
      .meta({
        description:
          'The dimension filter clauses for filtering Dimension Values. They are logically combined with the `AND` operator. Note that filtering occurs before any dimensions are aggregated, so that the returned metrics represent the total for only the relevant dimensions.',
      })
      .exactOptional(),
    dimensions: z
      .array(DimensionSchema)
      .meta({ description: 'The dimensions requested. Requests can have a total of 9 dimensions.' })
      .exactOptional(),
    filtersExpression: z
      .string()
      .meta({
        description:
          'Dimension or metric filters that restrict the data returned for your request. To use the `filtersExpression`, supply a dimension or metric on which to filter, followed by the filter expression. For example, the following expression selects `ga:browser` dimension which starts with Firefox; `ga:browser=~^Firefox`. For more information on dimensions and metric filters, see [Filters reference](https://developers.google.com/analytics/devguides/reporting/core/v3/reference#filters).',
      })
      .exactOptional(),
    hideTotals: z
      .boolean()
      .meta({
        description:
          'If set to true, hides the total of all metrics for all the matching rows, for every date range. The default false and will return the totals.',
      })
      .exactOptional(),
    hideValueRanges: z
      .boolean()
      .meta({
        description:
          'If set to true, hides the minimum and maximum across all matching rows. The default is false and the value ranges are returned.',
      })
      .exactOptional(),
    includeEmptyRows: z
      .boolean()
      .meta({
        description:
          'If set to false, the response does not include rows if all the retrieved metrics are equal to zero. The default is false which will exclude these rows.',
      })
      .exactOptional(),
    metricFilterClauses: z
      .array(MetricFilterClauseSchema)
      .meta({
        description:
          'The metric filter clauses. They are logically combined with the `AND` operator. Metric filters look at only the first date range and not the comparing date range. Note that filtering on metrics occurs after the metrics are aggregated.',
      })
      .exactOptional(),
    metrics: z
      .array(MetricSchema)
      .meta({
        description:
          'The metrics requested. Requests must specify at least one metric. Requests can have a total of 10 metrics.',
      })
      .exactOptional(),
    orderBys: z
      .array(OrderBySchema)
      .meta({
        description:
          'Sort order on output rows. To compare two rows, the elements of the following are applied in order until a difference is found. All date ranges in the output get the same row order.',
      })
      .exactOptional(),
    pageSize: z
      .int32()
      .meta({
        description:
          "Page size is for paging and specifies the maximum number of returned rows. Page size should be >= 0. A query returns the default of 1,000 rows. The Analytics Core Reporting API returns a maximum of 100,000 rows per request, no matter how many you ask for. It can also return fewer rows than requested, if there aren't as many dimension segments as you expect. For instance, there are fewer than 300 possible values for `ga:country`, so when segmenting only by country, you can't get more than 300 rows, even if you set `pageSize` to a higher value.",
      })
      .exactOptional(),
    pageToken: z
      .string()
      .meta({
        description:
          'A continuation token to get the next page of the results. Adding this to the request will return the rows after the pageToken. The pageToken should be the value returned in the nextPageToken parameter in the response to the GetReports request.',
      })
      .exactOptional(),
    pivots: z
      .array(PivotSchema)
      .meta({ description: 'The pivot definitions. Requests can have a maximum of 2 pivots.' })
      .exactOptional(),
    samplingLevel: z
      .enum(['SAMPLING_UNSPECIFIED', 'DEFAULT', 'SMALL', 'LARGE'])
      .meta({
        description:
          'The desired report [sample](https://support.google.com/analytics/answer/2637192) size. If the the `samplingLevel` field is unspecified the `DEFAULT` sampling level is used. Every [ReportRequest](#ReportRequest) within a `batchGet` method must contain the same `samplingLevel` definition. See [developer guide](/analytics/devguides/reporting/core/v4/basics#sampling) for details.',
      })
      .exactOptional(),
    segments: z
      .array(SegmentSchema)
      .meta({
        description:
          'Segment the data returned for the request. A segment definition helps look at a subset of the segment request. A request can contain up to four segments. Every [ReportRequest](#ReportRequest) within a `batchGet` method must contain the same `segments` definition. Requests with segments must have the `ga:segment` dimension.',
      })
      .exactOptional(),
    viewId: z
      .string()
      .meta({
        description:
          'The Analytics [view ID](https://support.google.com/analytics/answer/1009618) from which to retrieve data. Every [ReportRequest](#ReportRequest) within a `batchGet` method must contain the same `viewId`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The main request class which specifies the Reporting API request.' })
  .meta({ ref: 'ReportRequest' })

export type ReportRequest = z.infer<typeof ReportRequestSchema>

export const GetReportsRequestSchema = z
  .object({
    reportRequests: z
      .array(ReportRequestSchema)
      .meta({
        description:
          'Requests, each request will have a separate response. There can be a maximum of 5 requests. All requests should have the same `dateRanges`, `viewId`, `segments`, `samplingLevel`, and `cohortGroup`.',
      })
      .exactOptional(),
    useResourceQuotas: z
      .boolean()
      .meta({
        description:
          'Enables [resource based quotas](/analytics/devguides/reporting/core/v4/limits-quotas#analytics_reporting_api_v4), (defaults to `False`). If this field is set to `True` the per view (profile) quotas are governed by the computational cost of the request. Note that using cost based quotas will higher enable sampling rates. (10 Million for `SMALL`, 100M for `LARGE`. See the [limits and quotas documentation](/analytics/devguides/reporting/core/v4/limits-quotas#analytics_reporting_api_v4) for details.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The batch request containing multiple report request.' })
  .meta({ ref: 'GetReportsRequest' })

export type GetReportsRequest = z.infer<typeof GetReportsRequestSchema>

export const ReportRowSchema = z
  .object({
    dimensions: z
      .array(z.string())
      .meta({ description: 'List of requested dimensions.' })
      .exactOptional(),
    metrics: z
      .array(DateRangeValuesSchema)
      .meta({ description: 'List of metrics for each requested DateRange.' })
      .exactOptional(),
  })
  .meta({ description: 'A row in the report.' })
  .meta({ ref: 'ReportRow' })

export type ReportRow = z.infer<typeof ReportRowSchema>

export const ReportDataSchema = z
  .object({
    dataLastRefreshed: z
      .string()
      .meta({
        description:
          'The last time the data in the report was refreshed. All the hits received before this timestamp are included in the calculation of the report.',
      })
      .exactOptional(),
    emptyReason: z
      .string()
      .meta({ description: 'If empty reason is specified, the report is empty for this reason.' })
      .exactOptional(),
    isDataGolden: z
      .boolean()
      .meta({
        description:
          'Indicates if response to this request is golden or not. Data is golden when the exact same request will not produce any new results if asked at a later point in time.',
      })
      .exactOptional(),
    maximums: z
      .array(DateRangeValuesSchema)
      .meta({
        description:
          'Minimum and maximum values seen over all matching rows. These are both empty when `hideValueRanges` in the request is false, or when rowCount is zero.',
      })
      .exactOptional(),
    minimums: z
      .array(DateRangeValuesSchema)
      .meta({
        description:
          'Minimum and maximum values seen over all matching rows. These are both empty when `hideValueRanges` in the request is false, or when rowCount is zero.',
      })
      .exactOptional(),
    rowCount: z
      .int32()
      .meta({ description: 'Total number of matching rows for this query.' })
      .exactOptional(),
    rows: z
      .array(ReportRowSchema)
      .meta({ description: "There's one ReportRow for every unique combination of dimensions." })
      .exactOptional(),
    samplesReadCounts: z
      .array(z.string())
      .meta({
        description:
          'If the results are [sampled](https://support.google.com/analytics/answer/2637192), this returns the total number of samples read, one entry per date range. If the results are not sampled this field will not be defined. See [developer guide](/analytics/devguides/reporting/core/v4/basics#sampling) for details.',
      })
      .exactOptional(),
    samplingSpaceSizes: z
      .array(z.string())
      .meta({
        description:
          'If the results are [sampled](https://support.google.com/analytics/answer/2637192), this returns the total number of samples present, one entry per date range. If the results are not sampled this field will not be defined. See [developer guide](/analytics/devguides/reporting/core/v4/basics#sampling) for details.',
      })
      .exactOptional(),
    totals: z
      .array(DateRangeValuesSchema)
      .meta({
        description:
          'For each requested date range, for the set of all rows that match the query, every requested value format gets a total. The total for a value format is computed by first totaling the metrics mentioned in the value format and then evaluating the value format as a scalar expression. E.g., The "totals" for `3 / (ga:sessions + 2)` we compute `3 / ((sum of all relevant ga:sessions) + 2)`. Totals are computed before pagination.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The data part of the report.' })
  .meta({ ref: 'ReportData' })

export type ReportData = z.infer<typeof ReportDataSchema>

export const ReportSchema = z
  .object({
    columnHeader: ColumnHeaderSchema.meta({ description: 'The column headers.' }).exactOptional(),
    data: ReportDataSchema.meta({ description: 'Response data.' }).exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'Page token to retrieve the next page of results in the list.' })
      .exactOptional(),
  })
  .meta({ description: 'The data response corresponding to the request.' })
  .meta({ ref: 'Report' })

export type Report = z.infer<typeof ReportSchema>

export const ResourceQuotasRemainingSchema = z
  .object({
    dailyQuotaTokensRemaining: z
      .int32()
      .meta({ description: 'Daily resource quota remaining remaining.' })
      .exactOptional(),
    hourlyQuotaTokensRemaining: z
      .int32()
      .meta({ description: 'Hourly resource quota tokens remaining.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The resource quota tokens remaining for the property after the request is completed.',
  })
  .meta({ ref: 'ResourceQuotasRemaining' })

export type ResourceQuotasRemaining = z.infer<typeof ResourceQuotasRemainingSchema>

export const GetReportsResponseSchema = z
  .object({
    queryCost: z
      .int32()
      .meta({
        description:
          'The amount of resource quota tokens deducted to execute the query. Includes all responses.',
      })
      .exactOptional(),
    reports: z
      .array(ReportSchema)
      .meta({ description: 'Responses corresponding to each of the request.' })
      .exactOptional(),
    resourceQuotasRemaining: ResourceQuotasRemainingSchema.meta({
      description: 'The amount of resource quota remaining for the property.',
    }).exactOptional(),
  })
  .meta({
    description:
      'The main response class which holds the reports from the Reporting API `batchGet` call.',
  })
  .meta({ ref: 'GetReportsResponse' })

export type GetReportsResponse = z.infer<typeof GetReportsResponseSchema>

export const UserSchema = z
  .object({
    type: z
      .enum(['USER_ID_TYPE_UNSPECIFIED', 'USER_ID', 'CLIENT_ID'])
      .meta({
        description:
          'Type of the user in the request. The field `userId` is associated with this type.',
      })
      .exactOptional(),
    userId: z
      .string()
      .meta({ description: 'Unique Id of the user for which the data is being requested.' })
      .exactOptional(),
  })
  .meta({ description: 'Contains information to identify a particular user uniquely.' })
  .meta({ ref: 'User' })

export type User = z.infer<typeof UserSchema>

export const SearchUserActivityRequestSchema = z
  .object({
    activityTypes: z
      .array(
        z.enum([
          'ACTIVITY_TYPE_UNSPECIFIED',
          'PAGEVIEW',
          'SCREENVIEW',
          'GOAL',
          'ECOMMERCE',
          'EVENT',
        ]),
      )
      .meta({
        description:
          'Set of all activity types being requested. Only acvities matching these types will be returned in the response. If empty, all activies will be returned.',
      })
      .exactOptional(),
    dateRange: DateRangeSchema.meta({
      description:
        'Date range for which to retrieve the user activity. If a date range is not provided, the default date range is (startDate: current date - 7 days, endDate: current date - 1 day).',
    }).exactOptional(),
    pageSize: z
      .int32()
      .meta({
        description:
          "Page size is for paging and specifies the maximum number of returned rows. Page size should be > 0. If the value is 0 or if the field isn't specified, the request returns the default of 1000 rows per page.",
      })
      .exactOptional(),
    pageToken: z
      .string()
      .meta({
        description:
          'A continuation token to get the next page of the results. Adding this to the request will return the rows after the pageToken. The pageToken should be the value returned in the nextPageToken parameter in the response to the [SearchUserActivityRequest](#SearchUserActivityRequest) request.',
      })
      .exactOptional(),
    user: UserSchema.meta({
      description:
        'Required. Unique user Id to query for. Every [SearchUserActivityRequest](#SearchUserActivityRequest) must contain this field.',
    }).exactOptional(),
    viewId: z
      .string()
      .meta({
        description:
          'Required. The Analytics [view ID](https://support.google.com/analytics/answer/1009618) from which to retrieve data. Every [SearchUserActivityRequest](#SearchUserActivityRequest) must contain the `viewId`.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'The request to fetch User Report from Reporting API `userActivity:get` call.',
  })
  .meta({ ref: 'SearchUserActivityRequest' })

export type SearchUserActivityRequest = z.infer<typeof SearchUserActivityRequestSchema>

export const UserActivitySessionSchema = z
  .object({
    activities: z
      .array(ActivitySchema)
      .meta({
        description: 'Represents a detailed view into each of the activity in this session.',
      })
      .exactOptional(),
    dataSource: z
      .string()
      .meta({
        description:
          'The data source of a hit. By default, hits sent from analytics.js are reported as "web" and hits sent from the mobile SDKs are reported as "app". These values can be overridden in the Measurement Protocol.',
      })
      .exactOptional(),
    deviceCategory: z
      .string()
      .meta({ description: 'The type of device used: "mobile", "tablet" etc.' })
      .exactOptional(),
    platform: z
      .string()
      .meta({ description: 'Platform on which the activity happened: "android", "ios" etc.' })
      .exactOptional(),
    sessionDate: z
      .string()
      .meta({ description: 'Date of this session in ISO-8601 format.' })
      .exactOptional(),
    sessionId: z.string().meta({ description: 'Unique ID of the session.' }).exactOptional(),
  })
  .meta({
    description:
      'This represents a user session performed on a specific device at a certain time over a period of time.',
  })
  .meta({ ref: 'UserActivitySession' })

export type UserActivitySession = z.infer<typeof UserActivitySessionSchema>

export const SearchUserActivityResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'This token should be passed to [SearchUserActivityRequest](#SearchUserActivityRequest) to retrieve the next page.',
      })
      .exactOptional(),
    sampleRate: z
      .number()
      .meta({
        description:
          'This field represents the [sampling rate](https://support.google.com/analytics/answer/2637192) for the given request and is a number between 0.0 to 1.0. See [developer guide](/analytics/devguides/reporting/core/v4/basics#sampling) for details.',
      })
      .exactOptional(),
    sessions: z
      .array(UserActivitySessionSchema)
      .meta({ description: 'Each record represents a session (device details, duration, etc).' })
      .exactOptional(),
    totalRows: z
      .int32()
      .meta({ description: 'Total rows returned by this query (across different pages).' })
      .exactOptional(),
  })
  .meta({ description: 'The response from `userActivity:get` call.' })
  .meta({ ref: 'SearchUserActivityResponse' })

export type SearchUserActivityResponse = z.infer<typeof SearchUserActivityResponseSchema>

export const XgafvParamsSchema = resolver(z.enum(['1', '2']))
export const AccessTokenParamsSchema = resolver(z.string())
export const AltParamsSchema = resolver(z.enum(['json', 'media', 'proto']))
export const CallbackParamsSchema = resolver(z.string())
export const FieldsParamsSchema = resolver(z.string())
export const KeyParamsSchema = resolver(z.string())
export const OauthTokenParamsSchema = resolver(z.string())
export const PrettyPrintParamsSchema = resolver(z.stringbool())
export const QuotaUserParamsSchema = resolver(z.string())
export const UploadTypeParamsSchema = resolver(z.string())
export const UploadProtocolParamsSchema = resolver(z.string())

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
