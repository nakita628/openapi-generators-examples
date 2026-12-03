import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const BenchmarkMetadataSchema = type({
  'average?': type('string').describe(
    "This field returns the average value for the group, as defined by the specified basis. When the benchmark basis is set to PEER_BENCHMARK, the value returned in this field is the benchmark value to which the seller's metric value is compared to determine the seller's rating for the customer service metric.",
  ),
}).describe(
  "This complex type defines the fields that comprise the benchmark against which the seller's performance is compared. The comparison determines the seller's rating for the metric.",
)

export type BenchmarkMetadata = typeof BenchmarkMetadataSchema.infer

export const CycleSchema = type({
  'cycleType?': type('string').describe(
    "The cycle type, either CURRENT or PROJECTED. CURRENT means the profile's metrics values are from the most recent official eBay monthly standards evaluation. PROJECTED means the profile values were determined when the profile was requested. For implementation help, refer to <a href='https://developer.ebay.com/devzone/rest/api-ref/analytics/types/CycleTypeEnum.html'>eBay API documentation</a>",
  ),
  'evaluationDate?': type('string').describe(
    'The date and time at which the standard compliance values were determined for the profile. The time stamp is formatted as an ISO 8601 string, which is based on the 24-hour Universal Coordinated Time (UTC) clock. Format: [YYYY]-[MM]-[DD]T[hh]:[mm]:[ss].[sss]Z Example: 2018-08-04T07:09:00.000Z',
  ),
  'evaluationMonth?': type('string').describe(
    'The month in which the currently effective seller level was computed. The value is always formatted as YYYY-MM. If the cycle is CURRENT, this value is the month and year the of the last eBay compliance evaluation. If this is for a PROJECTED cycle, the value is the month and year of the next scheduled evaluation. Because eBay does official evaluations around the 20th of each month, a PROJECTED value may indicate either the current or the next month.',
  ),
}).describe('A complex type that describes a program cycle.')

export type Cycle = typeof CycleSchema.infer

export const DefinitionSchema = type({
  'dataType?': type('string').describe(
    "Indicates the data type of the returned dimension. For example, if the dimension is day, the data type is DATE. For implementation help, refer to <a href='https://developer.ebay.com/devzone/rest/api-ref/analytics/types/DataTypeEnum.html'>eBay API documentation</a>",
  ),
  'key?': type('string').describe(
    'The value the dimension or metric parameter as submitted in the request.',
  ),
  'localizedName?': type('string').describe(
    'The localized name of the metric or dimension (translated into the language specified in the Accept-Language HTTP request header). For example, if Accept-Language is set to de-DE, the value &quot;day&quot; in the dimension container is returned as &quot;tag&quot;, and a metric of TRANSACTION is returned as &quot;Transaktionsanzahl&quot;.',
  ),
}).describe('A complex type that defines a dimension key and metrics in a traffic report.')

export type Definition = typeof DefinitionSchema.infer

export const DimensionSchema = type({
  'dimensionKey?': type('string').describe(
    "dimensionKey defines the basis against which the seller's customer service metric is measured. The value of this field gets set according to the value of the customer_service_metric_type input parameter. The following input configurations return the responses shown: ITEM_NOT_AS_DESCRIBED &ndash; Returns benchmark ratings based on L1 listing categories, so the result shows metrics where the dimensionKey is set to LISTING_CATEGORY. ITEM_NOT_RECEIVED &ndash; Returns benchmark ratings based on world shipping regions, so the result shows metrics where the dimensionKey is set to SHIPPING_REGION. The shipping region is indicated by the associated value field. For specifics on world shipping regions, see the FAQ section on the following page: Monitor your service metrics For implementation help, refer to <a href='https://developer.ebay.com/devzone/rest/api-ref/analytics/types/DimensionTypeEnum.html'>eBay API documentation</a>",
  ),
  'name?': type('string').describe(
    'The dimension name returned in this field depends on the dimensionKey: If dimensionKey is set to SHIPPING_REGION, this field is set to one of following values, which represent established shipping corridors: Domestic International: Mature region International: Emerging region If dimensionKey is set to LISTING_CATEGORY, this field is set to the name of the primary (L1) category in which the items being rated were listed.',
  ),
  'value?': type('string').describe(
    'The value returned in this field depends on the dimensionKey. If dimensionKey equals LISTING_CATEGORY, the value returned in this field is the category ID of the primary (L1) category in which the items being rated were listed. If dimensionKey equals SHIPPING_REGION, one of the following values is returned: DOMESTIC INTERNATIONAL_MATURED_REGION INTERNATIONAL_EMERGING_REGION',
  ),
}).describe(
  'The fields in this complex type define the dimension, or attributes, by which the associated customer service metric and benchmark data is measured. The value of dimensionKey gets set according to the configuration of the input request. The name and value pair further define dimension under the key.',
)

export type Dimension = typeof DimensionSchema.infer

export const MetricBenchmarkSchema = type({
  'adjustment?': type('string').describe(
    "If this field is present, it indicates that the rating given to the seller was &quot;adjusted&quot; for one reason or another. If eBay determines that the normal rating of a seller is impacted by circumstances beyond their control, they can issue an override to adjust the rating given to the seller. For implementation help, refer to <a href='https://developer.ebay.com/devzone/rest/api-ref/analytics/types/RatingAdjustmentTypeEnum.html'>eBay API documentation</a>",
  ),
  'basis?': type('string').describe(
    "This field returns the &quot;basis&quot; by which the benchmark is calculated for the customer service metric type. Currently, the only supported basis is PEER_BENCHMARK. For implementation help, refer to <a href='https://developer.ebay.com/devzone/rest/api-ref/analytics/types/BenchmarkTypeEnum.html'>eBay API documentation</a>",
  ),
  'metadata?': BenchmarkMetadataSchema.describe('This field contains the benchmark data.'),
  'rating?': type('string').describe(
    "This field returns seller's rating for the customer service metric. The rating is set to a value that equals the relative deviation between the seller's metric value and the benchmark value for the customer service metric. Deviation values range from LOW to VERY HIGH, and the lower the deviation, the better the seller rating. For implementation help, refer to <a href='https://developer.ebay.com/devzone/rest/api-ref/analytics/types/RatingTypeEnum.html'>eBay API documentation</a>",
  ),
}).describe(
  "This complex type defines the benchmark data, which includes the average value of the metric for the group (the benchmark) and the seller's overall rating when compared to the benchmark.",
)

export type MetricBenchmark = typeof MetricBenchmarkSchema.infer

export const DistributionSchema = type({
  'name?': type('string').describe('The name of a distribution in which the seller is active.'),
  'value?': type('string').describe(
    'This field contains the number of transactions the seller had in the distribution (identified by the associated name field) during the metric evaluationCycle.',
  ),
}).describe(
  'This complex type defines of a piece of data that is grouped by the associated basis. It contains the name for the data set and its associated value.',
)

export type Distribution = typeof DistributionSchema.infer

export const MetricDistributionSchema = type({
  'basis?': type('string').describe(
    'This field returns the basis, or the method, by which the metric rating is calculated.',
  ),
  'data?': type(DistributionSchema)
    .array()
    .describe(
      'This field returns a list of name/value pairs, where the name indicates the distribution being rated and the value indicates the count of seller transactions that meet the distribution criteria.',
    ),
}).describe('This complex data type describes the metric distribution by basis.')

export type MetricDistribution = typeof MetricDistributionSchema.infer

export const MetricSchema = type({
  'benchmark?': MetricBenchmarkSchema.describe(
    "This complex type defines a set of benchmark data, which includes the average rating for the group included in the benchmark evaluation and the seller's calculated customer service metric rating for the benchmark. This container is returned only if the associated metricKey value is RATE.",
  ),
  'distributions?': type(MetricDistributionSchema)
    .array()
    .describe(
      'Returned when metricKey equals COUNT, this field returns an array of seller data where each set of data is grouped according by an overarching basis. When the seller distribution is returned, the numeric value of the associated value container equals the sum of the transactions where the seller meets the criteria of the customer service metric type for the given dimension during the evaluationCycle.',
    ),
  'metricKey?': type('string').describe(
    'This field indicates the customer service metric being returned in the associated metrics container. The field is set as follows: TRANSACTION_COUNT &ndash; When set to this value, the associated value field equals the total number of transactions completed in the seller group for the metric in the given dimension during the associated evaluationCycle. COUNT &ndash; When set to this value, the associated value field is set to the total number of transactions the seller completed that meet the criteria of the customer service metric type for the given dimension that occurred during the evaluationCycle. RATE &ndash; When set to this value, the value of the associated value field is the rate of the customer service metric type in the given dimension during the associated evaluationCycle. Specifically, when metricKey is set to RATE, the associated value field is set to the value of metricKey TRANSACTION_COUNT divided by the value of metricKey COUNT. The returned benchmark.rating for the seller is based on this calculated value.',
  ),
  'value?': type('string').describe(
    "This field is set to the seller's numeric rating for the associated metricKey for the given dimension during the evaluationCycle. To determine the seller's rating for this metric, the value of this field is compared to the average metric value of the group.",
  ),
}).describe(
  'This complex data type defines the details of the customer service metric and benchmark data related to the associated dimension.',
)

export type Metric = typeof MetricSchema.infer

export const DimensionMetricSchema = type({
  'dimension?': DimensionSchema.describe(
    "This type defines the &quot;dimension,&quot; or attributes, against which the associated customer service metric values and benchmark ratings are based. The dimensionKey value is set according to the customer_service_metric_type request parameter and the values in the associated name/value pairs relate to the dimensionKey that's being used to calculate the benchmark rating.",
  ),
  'metrics?': type(MetricSchema)
    .array()
    .describe(
      'This is a list of Metric elements where each element contains data and information related to the transactions grouped by the associated dimension.',
    ),
}).describe(
  'This complex type defines a the customer service metrics and seller benchmark performance related to a given dimension.',
)

export type DimensionMetric = typeof DimensionMetricSchema.infer

export const ErrorParameterSchema = type({
  'name?': type('string').describe('Name of the entity that threw the error.'),
  'value?': type('string').describe('A description of the error.'),
}).describe('A complex type that defines an error and error message.')

export type ErrorParameter = typeof ErrorParameterSchema.infer

export const ErrorSchema = type({
  'category?': type('string').describe(
    'Identifies whether the error was in the REQUEST or happened when running the APPLICATION.',
  ),
  'domain?': type('string').describe(
    'The primary system where the error occurred. This is relevant for application errors. For Analytics errors, it always has the value API_ANALYTICS.',
  ),
  'errorId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'A positive integer that uniquely identifies the specific error condition that occurred. Your application can use error codes as identifiers in your customized error-handling algorithms. Traffic report error IDs range from 50001 to 50500.',
  ),
  'inputRefIds?': type('string[]').describe(
    "Identifies specific request elements associated with the error, if any. inputRefId's response is format specific. For JSON, use JSONPath notation.",
  ),
  'longMessage?': type('string').describe(
    'A more detailed explanation of the error than given in the message error field.',
  ),
  'message?': type('string').describe(
    "Information on how to correct the problem, in the end user's terms and language where applicable. Its value is at most 50 characters long. If applicable, the value is localized in the end user's requested locale.",
  ),
  'outputRefIds?': type('string[]').describe(
    'Identifies specific response elements associated with the error, if any. Path format is the same as inputRefId.',
  ),
  'parameters?': type(ErrorParameterSchema)
    .array()
    .describe(
      'This optional list of name/value pairs that contain context-specific ErrorParameter objects, with each item in the list being a parameter (or input field name) that caused an error condition. Each ErrorParameter object consists of two fields, a name and a value.',
    ),
  'subdomain?': type('string').describe(
    'If present, indicates which subsystem in which the error occurred.',
  ),
}).describe('Type that defines the fields that can be returned in an error.')

export type Error = typeof ErrorSchema.infer

export const EvaluationCycleSchema = type({
  'endDate?': type('string').describe(
    'End date and time of the transaction lookback range. All timestamps are based on Mountain Standard Time (MST). The timestamp is formatted as an ISO 8601 string, which is based on the 24-hour Coordinated Universal Time (UTC) clock.',
  ),
  'evaluationDate?': type('string').describe(
    'The ISO-8601 date and time at which the seller was evaluated for this customer service metric rating.',
  ),
  'evaluationType?': type('string').describe(
    "This field specifies the transaction lookback period used for the evaluation. The evaluation_type value specified in the request is returned in this field. There are two possible values: CURRENT &ndash; A monthly evaluation that occurs on the 20th of every month. PROJECTED &ndash; A daily evaluation that provides a projection of how the seller is currently performing with regards to the upcoming evaluation period. For implementation help, refer to <a href='https://developer.ebay.com/devzone/rest/api-ref/analytics/types/EvaluationTypeEnum.html'>eBay API documentation</a>",
  ),
  'startDate?': type('string').describe(
    'The start date and time of the transaction lookback range. All timestamps are based on Mountain Standard Time (MST). The timestamp is formatted as an ISO 8601 string, which is based on the 24-hour Coordinated Universal Time (UTC) clock. Format: [YYYY]-[MM]-[DD]T[hh]:[mm]:[ss].[sss]Z Example: 2018-08-04T07:09:00.000Z',
  ),
}).describe(
  'This complex type describes the start and end dates of the of the time period over which the associated benchmark is computed. All timestamps are based on Mountain Standard Time (MST). The timestamp is formatted as an ISO 8601 string, which is based on the 24-hour Coordinated Universal Time (UTC) clock.',
)

export type EvaluationCycle = typeof EvaluationCycleSchema.infer

export const StandardsProfileSchema = type({
  'cycle?': CycleSchema.describe(
    "A complex type that specifies the profile's evaluation cycle (CURRENT or PROJECTED), the date the evaluation was calculated, and the month to which the evaluation pertains. Each program has at least one cycle, but a program can include both cycle types.",
  ),
  'defaultProgram?': type('boolean').describe(
    "If set to true, this flag indicates this is the default program for the seller. Except for sellers in China, a seller's default program is the marketplace where they registered with eBay. Seller's in China select their default program when they register.",
  ),
  'evaluationReason?': type('string').describe(
    "Specifies how the overall seller level was calculated. In the event of special circumstances (as determined by eBay), eBay may override the calculated seller level. In general, such overrides protect a seller's level. The usual value for both cycle types is &quot;Seller level generated by standards monthly evaluation cycle.&quot;",
  ),
  'metrics?': type(MetricSchema)
    .array()
    .describe(
      "A list of the metrics upon which a seller's profile is evaluated. Each program's applicable metrics and requirements are listed at eBay Top Rated seller program standards.",
    ),
  'program?': type('string').describe(
    "Indicates the program used to generate the profile data. Values can be PROGRAM_DE, PROGRAM_UK, PROGRAM_US, or PROGRAM_GLOBAL. For implementation help, refer to <a href='https://developer.ebay.com/devzone/rest/api-ref/analytics/types/ProgramEnum.html'>eBay API documentation</a>",
  ),
  'standardsLevel?': type('string').describe(
    "The overall standards level of the seller, one of TOP_RATED, ABOVE_STANDARD, or BELOW_STANDARD. For implementation help, refer to <a href='https://developer.ebay.com/devzone/rest/api-ref/analytics/types/StandardsLevelEnum.html'>eBay API documentation</a>",
  ),
}).describe('A complex type that defines a seller profile.')

export type StandardsProfile = typeof StandardsProfileSchema.infer

export const FindSellerStandardsProfilesResponseSchema = type({
  'standardsProfiles?': type(StandardsProfileSchema)
    .array()
    .describe(
      "A list of the seller's standards profiles. A &quot;standards profile&quot; is a set of eBay seller standards categories and the values related to the associated seller. Profiles are distinguished by a combination of cycle and program values. The &quot;program&quot; value specifies the region to which the data is from. The &quot;cycle&quot; value specifies whether the values were determined just now, or if the values are from the last official eBay seller standards evaluation.",
    ),
}).describe('The response container for a list of seller profiles.')

export type FindSellerStandardsProfilesResponse =
  typeof FindSellerStandardsProfilesResponseSchema.infer

export const GetCustomerServiceMetricResponseSchema = type({
  'dimensionMetrics?': type(DimensionMetricSchema)
    .array()
    .describe(
      "This container provides a seller's customer service metric performance for a given dimension. In the getCustomerServiceMetric request, specify values for the following request parameters to control the returned dimension and the associated metric values: customer_service_metric_type evaluation_type evaluation_marketplace_id",
    ),
  'evaluationCycle?': EvaluationCycleSchema.describe(
    "This complex type defines the evaluation type (CURRENT or PROJECTED) and the transaction lookback period used to calculate the seller's customer service metric.",
  ),
  'marketplaceId?': type('string').describe(
    "The eBay marketplace ID of the marketplace upon which the customer service metric evaluation is based. The customer_service_metric resource supports a limited set of marketplaces. For a complete list of the supported marketplaces, please see the Service metrics policy page. For implementation help, refer to <a href='https://developer.ebay.com/devzone/rest/api-ref/analytics/types/MarketplaceIdEnum.html'>eBay API documentation</a>",
  ),
}).describe(
  'This complex data type defines the response data that is returned from a request to getCustomerServiceMetric. The dimensionMetrics object contains the details of the dimension being measured and the calculated customer service metric values. The evaluationCycle defines the period used to calculate the metric values. The marketplaceId is the eBay marketplace for which the metrics are being considered.',
)

export type GetCustomerServiceMetricResponse = typeof GetCustomerServiceMetricResponseSchema.infer

export const HeaderSchema = type({
  'dimensionKeys?': type(DefinitionSchema)
    .array()
    .describe(
      'A list of the dimension or metric keys returned in the report. The values for each are is returned in the associated key fields.',
    ),
  'metrics?': type(DefinitionSchema)
    .array()
    .describe(
      'The list of metrics returned in the report. The values for each are is returned in the associated key fields.',
    ),
}).describe(
  'Type that defines the headers for the dimension keys and metrics returned in the report.',
)

export type Header = typeof HeaderSchema.infer

export const MetadataHeaderSchema = type({
  'key?': type('string').describe(
    'The key value used for the report. For example: &quot;key&quot;: &quot;LISTING_ID&quot;',
  ),
  'metadataKeys?': type(DefinitionSchema)
    .array()
    .describe(
      'The list of dimension key values used for the report header. Each list element contains the key name, its data type, and its localized name. For example: &quot;metadataKeys&quot;: [ &nbsp;&nbsp;&quot;key&quot;: &quot;LISTING_TITLE&quot;, &nbsp;&nbsp;&quot;localizedName&quot;: &quot;Listing title&quot;, &nbsp;&nbsp;&quot;dataType&quot;: &quot;STRING&quot;',
    ),
}).describe('Type that defines the metadata header fields.')

export type MetadataHeader = typeof MetadataHeaderSchema.infer

export const ValueSchema = type({
  'applicable?': type('boolean').describe(
    'If set to true, this flag indicates the value in the value field is valid as computed. A value of false indicates one or more of the values used to calculate the value was invalid. The occurrence of this is a rare, however consider this case: suppose a buyer navigates to a View Item page at 11:59 pm (the end of the day) and purchases the item at 12:05am the next day. In this case, the item would have been purchased with 0 views for the day.',
  ),
  'value?': type({}).describe('The value of the report data.'),
}).describe('A complex type that contains a value, plus the veracity of that value.')

export type Value = typeof ValueSchema.infer

export const MetadataRecordSchema = type({
  'metadataValues?': type(ValueSchema)
    .array()
    .describe(
      'A list of data in a row returned in the traffic report. The data in each of the cells match the labels in headers of the report.',
    ),
  'value?': ValueSchema.describe(
    'The value of the key on which the report is based. For example, if the key is the listing ID, the value of this container could be: &quot;value&quot;: { &nbsp;&nbsp;&quot;value&quot;: &quot;142133954229&quot;, &nbsp;&nbsp;&quot;applicable&quot;: true }',
  ),
}).describe('A complex type that defines the data records returned in the report.')

export type MetadataRecord = typeof MetadataRecordSchema.infer

export const MetadataSchema = type({
  'metadataHeader?': MetadataHeaderSchema.describe(
    'The container that returns the dimensionKeys and metrics headers for the report.',
  ),
  'metadataRecords?': type(MetadataRecordSchema)
    .array()
    .describe('A list of the individual report records.'),
}).describe(
  'Type the defines the metadata information of the report. This includes the headers and the individual metadata records.',
)

export type Metadata = typeof MetadataSchema.infer

export const RecordSchema = type({
  'dimensionValues?': type(ValueSchema)
    .array()
    .describe(
      "A list where each element contains either the string DAY (if the dimension is DAY), or the listing ID for which the record's metric data is computed. A second array member, applicable, is always true for dimension values.",
    ),
  'metricValues?': type(ValueSchema)
    .array()
    .describe(
      "A list where each element contains a value field that indicates the record's value for the metric. Each element also contains an applicable field that indicates the veracity of the computed value. Note that there are no metric names or IDs associated with the values returned in this array. The metadata to which these values relate can be found in the key values . The order of the metric values in this array equals the order of the key values in metadataHeader.",
    ),
}).describe('Type that defines the fields of the individual record of the report.')

export type Record = typeof RecordSchema.infer

export const ReportSchema = type({
  'dimensionMetadata?': type(MetadataSchema)
    .array()
    .describe(
      'A complex type containing the header of the report and the type of data containted in the rows of the report.',
    ),
  'endDate?': type('string').describe(
    'The time stamp is formatted as an ISO 8601 string, which is based on the 24-hour Universal Coordinated Time (UTC) clock. If you specify an end date that is beyond the lastUpdatedDate value, eBay returns a report that contains data only up to the lastUpdateDate date. Format: [YYYY]-[MM]-[DD]T[hh]:[mm]:[ss].[sss]Z Example: 2018-08-20T07:09:00.000Z',
  ),
  'header?': HeaderSchema.describe('A complex type containing the header for the report.'),
  'lastUpdatedDate?': type('string').describe(
    'The date and time, in ISO 8601 format, that indicates the last time the data returned in the report was updated.',
  ),
  'records?': type(RecordSchema)
    .array()
    .describe('A complex type containing the individual data records for the traffic report.'),
  'startDate?': type('string').describe(
    'The start date of the date range used to calculate the report, in ISO 8601 format.',
  ),
  'warnings?': type(ErrorSchema)
    .array()
    .describe(
      'An array of any process errors or warnings that were generated during the processing of the call processing.',
    ),
}).describe('The complex type that defines that defines the report.')

export type Report = typeof ReportSchema.infer

export const ApiAuthSecurityScheme = {
  description:
    'The security definitions for this API. Please check individual operations for applicable scopes.',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://auth.ebay.com/oauth2/authorize',
      scopes: {
        'https://api.ebay.com/oauth/api_scope/sell.analytics.readonly':
          'View your selling analytics data, such as performance reports',
      },
      tokenUrl: 'https://api.ebay.com/identity/v1/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const getCustomerServiceMetricCustomerServiceMetricTypeEvaluationTypeHandler = defineHandler(
  {
    param: {
      '~standard': type({ customer_service_metric_type: 'string', evaluation_type: 'string' })[
        '~standard'
      ],
    },
    query: { '~standard': type({ evaluation_marketplace_id: 'string' })['~standard'] },
    response: { '~standard': GetCustomerServiceMetricResponseSchema['~standard'] },
  },
)

export const getSellerStandardsProfileHandler = defineHandler({
  response: { '~standard': FindSellerStandardsProfilesResponseSchema['~standard'] },
})

export const getSellerStandardsProfileProgramCycleHandler = defineHandler({
  param: { '~standard': type({ cycle: 'string', program: 'string' })['~standard'] },
  response: { '~standard': StandardsProfileSchema['~standard'] },
})

export const getTrafficReportHandler = defineHandler({
  query: {
    '~standard': type({
      'dimension?': 'string',
      'filter?': 'string',
      'metric?': 'string',
      'sort?': 'string',
    })['~standard'],
  },
  response: { '~standard': ReportSchema['~standard'] },
})
