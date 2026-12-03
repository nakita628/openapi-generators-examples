import * as v from 'valibot'

export const BenchmarkMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        average: v.pipe(
          v.string(),
          v.description(
            "This field returns the average value for the group, as defined by the specified basis. When the benchmark basis is set to PEER_BENCHMARK, the value returned in this field is the benchmark value to which the seller's metric value is compared to determine the seller's rating for the customer service metric.",
          ),
        ),
      }),
    ),
    v.description(
      "This complex type defines the fields that comprise the benchmark against which the seller's performance is compared. The comparison determines the seller's rating for the metric.",
    ),
  ),
  v.metadata({ ref: 'BenchmarkMetadata' }),
)

export type BenchmarkMetadata = v.InferOutput<typeof BenchmarkMetadataSchema>

export const CycleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cycleType: v.pipe(
          v.string(),
          v.description(
            "The cycle type, either CURRENT or PROJECTED. CURRENT means the profile's metrics values are from the most recent official eBay monthly standards evaluation. PROJECTED means the profile values were determined when the profile was requested. For implementation help, refer to <a href='https://developer.ebay.com/devzone/rest/api-ref/analytics/types/CycleTypeEnum.html'>eBay API documentation</a>",
          ),
        ),
        evaluationDate: v.pipe(
          v.string(),
          v.description(
            'The date and time at which the standard compliance values were determined for the profile. The time stamp is formatted as an ISO 8601 string, which is based on the 24-hour Universal Coordinated Time (UTC) clock. Format: [YYYY]-[MM]-[DD]T[hh]:[mm]:[ss].[sss]Z Example: 2018-08-04T07:09:00.000Z',
          ),
        ),
        evaluationMonth: v.pipe(
          v.string(),
          v.description(
            'The month in which the currently effective seller level was computed. The value is always formatted as YYYY-MM. If the cycle is CURRENT, this value is the month and year the of the last eBay compliance evaluation. If this is for a PROJECTED cycle, the value is the month and year of the next scheduled evaluation. Because eBay does official evaluations around the 20th of each month, a PROJECTED value may indicate either the current or the next month.',
          ),
        ),
      }),
    ),
    v.description('A complex type that describes a program cycle.'),
  ),
  v.metadata({ ref: 'Cycle' }),
)

export type Cycle = v.InferOutput<typeof CycleSchema>

export const DefinitionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dataType: v.pipe(
          v.string(),
          v.description(
            "Indicates the data type of the returned dimension. For example, if the dimension is day, the data type is DATE. For implementation help, refer to <a href='https://developer.ebay.com/devzone/rest/api-ref/analytics/types/DataTypeEnum.html'>eBay API documentation</a>",
          ),
        ),
        key: v.pipe(
          v.string(),
          v.description('The value the dimension or metric parameter as submitted in the request.'),
        ),
        localizedName: v.pipe(
          v.string(),
          v.description(
            'The localized name of the metric or dimension (translated into the language specified in the Accept-Language HTTP request header). For example, if Accept-Language is set to de-DE, the value &quot;day&quot; in the dimension container is returned as &quot;tag&quot;, and a metric of TRANSACTION is returned as &quot;Transaktionsanzahl&quot;.',
          ),
        ),
      }),
    ),
    v.description('A complex type that defines a dimension key and metrics in a traffic report.'),
  ),
  v.metadata({ ref: 'Definition' }),
)

export type Definition = v.InferOutput<typeof DefinitionSchema>

export const DimensionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dimensionKey: v.pipe(
          v.string(),
          v.description(
            "dimensionKey defines the basis against which the seller's customer service metric is measured. The value of this field gets set according to the value of the customer_service_metric_type input parameter. The following input configurations return the responses shown: ITEM_NOT_AS_DESCRIBED &ndash; Returns benchmark ratings based on L1 listing categories, so the result shows metrics where the dimensionKey is set to LISTING_CATEGORY. ITEM_NOT_RECEIVED &ndash; Returns benchmark ratings based on world shipping regions, so the result shows metrics where the dimensionKey is set to SHIPPING_REGION. The shipping region is indicated by the associated value field. For specifics on world shipping regions, see the FAQ section on the following page: Monitor your service metrics For implementation help, refer to <a href='https://developer.ebay.com/devzone/rest/api-ref/analytics/types/DimensionTypeEnum.html'>eBay API documentation</a>",
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The dimension name returned in this field depends on the dimensionKey: If dimensionKey is set to SHIPPING_REGION, this field is set to one of following values, which represent established shipping corridors: Domestic International: Mature region International: Emerging region If dimensionKey is set to LISTING_CATEGORY, this field is set to the name of the primary (L1) category in which the items being rated were listed.',
          ),
        ),
        value: v.pipe(
          v.string(),
          v.description(
            'The value returned in this field depends on the dimensionKey. If dimensionKey equals LISTING_CATEGORY, the value returned in this field is the category ID of the primary (L1) category in which the items being rated were listed. If dimensionKey equals SHIPPING_REGION, one of the following values is returned: DOMESTIC INTERNATIONAL_MATURED_REGION INTERNATIONAL_EMERGING_REGION',
          ),
        ),
      }),
    ),
    v.description(
      'The fields in this complex type define the dimension, or attributes, by which the associated customer service metric and benchmark data is measured. The value of dimensionKey gets set according to the configuration of the input request. The name and value pair further define dimension under the key.',
    ),
  ),
  v.metadata({ ref: 'Dimension' }),
)

export type Dimension = v.InferOutput<typeof DimensionSchema>

export const MetricBenchmarkSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        adjustment: v.pipe(
          v.string(),
          v.description(
            "If this field is present, it indicates that the rating given to the seller was &quot;adjusted&quot; for one reason or another. If eBay determines that the normal rating of a seller is impacted by circumstances beyond their control, they can issue an override to adjust the rating given to the seller. For implementation help, refer to <a href='https://developer.ebay.com/devzone/rest/api-ref/analytics/types/RatingAdjustmentTypeEnum.html'>eBay API documentation</a>",
          ),
        ),
        basis: v.pipe(
          v.string(),
          v.description(
            "This field returns the &quot;basis&quot; by which the benchmark is calculated for the customer service metric type. Currently, the only supported basis is PEER_BENCHMARK. For implementation help, refer to <a href='https://developer.ebay.com/devzone/rest/api-ref/analytics/types/BenchmarkTypeEnum.html'>eBay API documentation</a>",
          ),
        ),
        metadata: v.pipe(
          BenchmarkMetadataSchema,
          v.description('This field contains the benchmark data.'),
        ),
        rating: v.pipe(
          v.string(),
          v.description(
            "This field returns seller's rating for the customer service metric. The rating is set to a value that equals the relative deviation between the seller's metric value and the benchmark value for the customer service metric. Deviation values range from LOW to VERY HIGH, and the lower the deviation, the better the seller rating. For implementation help, refer to <a href='https://developer.ebay.com/devzone/rest/api-ref/analytics/types/RatingTypeEnum.html'>eBay API documentation</a>",
          ),
        ),
      }),
    ),
    v.description(
      "This complex type defines the benchmark data, which includes the average value of the metric for the group (the benchmark) and the seller's overall rating when compared to the benchmark.",
    ),
  ),
  v.metadata({ ref: 'MetricBenchmark' }),
)

export type MetricBenchmark = v.InferOutput<typeof MetricBenchmarkSchema>

export const DistributionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          v.string(),
          v.description('The name of a distribution in which the seller is active.'),
        ),
        value: v.pipe(
          v.string(),
          v.description(
            'This field contains the number of transactions the seller had in the distribution (identified by the associated name field) during the metric evaluationCycle.',
          ),
        ),
      }),
    ),
    v.description(
      'This complex type defines of a piece of data that is grouped by the associated basis. It contains the name for the data set and its associated value.',
    ),
  ),
  v.metadata({ ref: 'Distribution' }),
)

export type Distribution = v.InferOutput<typeof DistributionSchema>

export const MetricDistributionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        basis: v.pipe(
          v.string(),
          v.description(
            'This field returns the basis, or the method, by which the metric rating is calculated.',
          ),
        ),
        data: v.pipe(
          v.array(DistributionSchema),
          v.description(
            'This field returns a list of name/value pairs, where the name indicates the distribution being rated and the value indicates the count of seller transactions that meet the distribution criteria.',
          ),
        ),
      }),
    ),
    v.description('This complex data type describes the metric distribution by basis.'),
  ),
  v.metadata({ ref: 'MetricDistribution' }),
)

export type MetricDistribution = v.InferOutput<typeof MetricDistributionSchema>

export const MetricSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        benchmark: v.pipe(
          MetricBenchmarkSchema,
          v.description(
            "This complex type defines a set of benchmark data, which includes the average rating for the group included in the benchmark evaluation and the seller's calculated customer service metric rating for the benchmark. This container is returned only if the associated metricKey value is RATE.",
          ),
        ),
        distributions: v.pipe(
          v.array(MetricDistributionSchema),
          v.description(
            'Returned when metricKey equals COUNT, this field returns an array of seller data where each set of data is grouped according by an overarching basis. When the seller distribution is returned, the numeric value of the associated value container equals the sum of the transactions where the seller meets the criteria of the customer service metric type for the given dimension during the evaluationCycle.',
          ),
        ),
        metricKey: v.pipe(
          v.string(),
          v.description(
            'This field indicates the customer service metric being returned in the associated metrics container. The field is set as follows: TRANSACTION_COUNT &ndash; When set to this value, the associated value field equals the total number of transactions completed in the seller group for the metric in the given dimension during the associated evaluationCycle. COUNT &ndash; When set to this value, the associated value field is set to the total number of transactions the seller completed that meet the criteria of the customer service metric type for the given dimension that occurred during the evaluationCycle. RATE &ndash; When set to this value, the value of the associated value field is the rate of the customer service metric type in the given dimension during the associated evaluationCycle. Specifically, when metricKey is set to RATE, the associated value field is set to the value of metricKey TRANSACTION_COUNT divided by the value of metricKey COUNT. The returned benchmark.rating for the seller is based on this calculated value.',
          ),
        ),
        value: v.pipe(
          v.string(),
          v.description(
            "This field is set to the seller's numeric rating for the associated metricKey for the given dimension during the evaluationCycle. To determine the seller's rating for this metric, the value of this field is compared to the average metric value of the group.",
          ),
        ),
      }),
    ),
    v.description(
      'This complex data type defines the details of the customer service metric and benchmark data related to the associated dimension.',
    ),
  ),
  v.metadata({ ref: 'Metric' }),
)

export type Metric = v.InferOutput<typeof MetricSchema>

export const DimensionMetricSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dimension: v.pipe(
          DimensionSchema,
          v.description(
            "This type defines the &quot;dimension,&quot; or attributes, against which the associated customer service metric values and benchmark ratings are based. The dimensionKey value is set according to the customer_service_metric_type request parameter and the values in the associated name/value pairs relate to the dimensionKey that's being used to calculate the benchmark rating.",
          ),
        ),
        metrics: v.pipe(
          v.array(MetricSchema),
          v.description(
            'This is a list of Metric elements where each element contains data and information related to the transactions grouped by the associated dimension.',
          ),
        ),
      }),
    ),
    v.description(
      'This complex type defines a the customer service metrics and seller benchmark performance related to a given dimension.',
    ),
  ),
  v.metadata({ ref: 'DimensionMetric' }),
)

export type DimensionMetric = v.InferOutput<typeof DimensionMetricSchema>

export const ErrorParameterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(v.string(), v.description('Name of the entity that threw the error.')),
        value: v.pipe(v.string(), v.description('A description of the error.')),
      }),
    ),
    v.description('A complex type that defines an error and error message.'),
  ),
  v.metadata({ ref: 'ErrorParameter' }),
)

export type ErrorParameter = v.InferOutput<typeof ErrorParameterSchema>

export const ErrorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        category: v.pipe(
          v.string(),
          v.description(
            'Identifies whether the error was in the REQUEST or happened when running the APPLICATION.',
          ),
        ),
        domain: v.pipe(
          v.string(),
          v.description(
            'The primary system where the error occurred. This is relevant for application errors. For Analytics errors, it always has the value API_ANALYTICS.',
          ),
        ),
        errorId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'A positive integer that uniquely identifies the specific error condition that occurred. Your application can use error codes as identifiers in your customized error-handling algorithms. Traffic report error IDs range from 50001 to 50500.',
          ),
        ),
        inputRefIds: v.pipe(
          v.array(v.string()),
          v.description(
            "Identifies specific request elements associated with the error, if any. inputRefId's response is format specific. For JSON, use JSONPath notation.",
          ),
        ),
        longMessage: v.pipe(
          v.string(),
          v.description(
            'A more detailed explanation of the error than given in the message error field.',
          ),
        ),
        message: v.pipe(
          v.string(),
          v.description(
            "Information on how to correct the problem, in the end user's terms and language where applicable. Its value is at most 50 characters long. If applicable, the value is localized in the end user's requested locale.",
          ),
        ),
        outputRefIds: v.pipe(
          v.array(v.string()),
          v.description(
            'Identifies specific response elements associated with the error, if any. Path format is the same as inputRefId.',
          ),
        ),
        parameters: v.pipe(
          v.array(ErrorParameterSchema),
          v.description(
            'This optional list of name/value pairs that contain context-specific ErrorParameter objects, with each item in the list being a parameter (or input field name) that caused an error condition. Each ErrorParameter object consists of two fields, a name and a value.',
          ),
        ),
        subdomain: v.pipe(
          v.string(),
          v.description('If present, indicates which subsystem in which the error occurred.'),
        ),
      }),
    ),
    v.description('Type that defines the fields that can be returned in an error.'),
  ),
  v.metadata({ ref: 'Error' }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const EvaluationCycleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        endDate: v.pipe(
          v.string(),
          v.description(
            'End date and time of the transaction lookback range. All timestamps are based on Mountain Standard Time (MST). The timestamp is formatted as an ISO 8601 string, which is based on the 24-hour Coordinated Universal Time (UTC) clock.',
          ),
        ),
        evaluationDate: v.pipe(
          v.string(),
          v.description(
            'The ISO-8601 date and time at which the seller was evaluated for this customer service metric rating.',
          ),
        ),
        evaluationType: v.pipe(
          v.string(),
          v.description(
            "This field specifies the transaction lookback period used for the evaluation. The evaluation_type value specified in the request is returned in this field. There are two possible values: CURRENT &ndash; A monthly evaluation that occurs on the 20th of every month. PROJECTED &ndash; A daily evaluation that provides a projection of how the seller is currently performing with regards to the upcoming evaluation period. For implementation help, refer to <a href='https://developer.ebay.com/devzone/rest/api-ref/analytics/types/EvaluationTypeEnum.html'>eBay API documentation</a>",
          ),
        ),
        startDate: v.pipe(
          v.string(),
          v.description(
            'The start date and time of the transaction lookback range. All timestamps are based on Mountain Standard Time (MST). The timestamp is formatted as an ISO 8601 string, which is based on the 24-hour Coordinated Universal Time (UTC) clock. Format: [YYYY]-[MM]-[DD]T[hh]:[mm]:[ss].[sss]Z Example: 2018-08-04T07:09:00.000Z',
          ),
        ),
      }),
    ),
    v.description(
      'This complex type describes the start and end dates of the of the time period over which the associated benchmark is computed. All timestamps are based on Mountain Standard Time (MST). The timestamp is formatted as an ISO 8601 string, which is based on the 24-hour Coordinated Universal Time (UTC) clock.',
    ),
  ),
  v.metadata({ ref: 'EvaluationCycle' }),
)

export type EvaluationCycle = v.InferOutput<typeof EvaluationCycleSchema>

export const StandardsProfileSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cycle: v.pipe(
          CycleSchema,
          v.description(
            "A complex type that specifies the profile's evaluation cycle (CURRENT or PROJECTED), the date the evaluation was calculated, and the month to which the evaluation pertains. Each program has at least one cycle, but a program can include both cycle types.",
          ),
        ),
        defaultProgram: v.pipe(
          v.boolean(),
          v.description(
            "If set to true, this flag indicates this is the default program for the seller. Except for sellers in China, a seller's default program is the marketplace where they registered with eBay. Seller's in China select their default program when they register.",
          ),
        ),
        evaluationReason: v.pipe(
          v.string(),
          v.description(
            "Specifies how the overall seller level was calculated. In the event of special circumstances (as determined by eBay), eBay may override the calculated seller level. In general, such overrides protect a seller's level. The usual value for both cycle types is &quot;Seller level generated by standards monthly evaluation cycle.&quot;",
          ),
        ),
        metrics: v.pipe(
          v.array(MetricSchema),
          v.description(
            "A list of the metrics upon which a seller's profile is evaluated. Each program's applicable metrics and requirements are listed at eBay Top Rated seller program standards.",
          ),
        ),
        program: v.pipe(
          v.string(),
          v.description(
            "Indicates the program used to generate the profile data. Values can be PROGRAM_DE, PROGRAM_UK, PROGRAM_US, or PROGRAM_GLOBAL. For implementation help, refer to <a href='https://developer.ebay.com/devzone/rest/api-ref/analytics/types/ProgramEnum.html'>eBay API documentation</a>",
          ),
        ),
        standardsLevel: v.pipe(
          v.string(),
          v.description(
            "The overall standards level of the seller, one of TOP_RATED, ABOVE_STANDARD, or BELOW_STANDARD. For implementation help, refer to <a href='https://developer.ebay.com/devzone/rest/api-ref/analytics/types/StandardsLevelEnum.html'>eBay API documentation</a>",
          ),
        ),
      }),
    ),
    v.description('A complex type that defines a seller profile.'),
  ),
  v.metadata({ ref: 'StandardsProfile' }),
)

export type StandardsProfile = v.InferOutput<typeof StandardsProfileSchema>

export const FindSellerStandardsProfilesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        standardsProfiles: v.pipe(
          v.array(StandardsProfileSchema),
          v.description(
            "A list of the seller's standards profiles. A &quot;standards profile&quot; is a set of eBay seller standards categories and the values related to the associated seller. Profiles are distinguished by a combination of cycle and program values. The &quot;program&quot; value specifies the region to which the data is from. The &quot;cycle&quot; value specifies whether the values were determined just now, or if the values are from the last official eBay seller standards evaluation.",
          ),
        ),
      }),
    ),
    v.description('The response container for a list of seller profiles.'),
  ),
  v.metadata({ ref: 'FindSellerStandardsProfilesResponse' }),
)

export type FindSellerStandardsProfilesResponse = v.InferOutput<
  typeof FindSellerStandardsProfilesResponseSchema
>

export const GetCustomerServiceMetricResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dimensionMetrics: v.pipe(
          v.array(DimensionMetricSchema),
          v.description(
            "This container provides a seller's customer service metric performance for a given dimension. In the getCustomerServiceMetric request, specify values for the following request parameters to control the returned dimension and the associated metric values: customer_service_metric_type evaluation_type evaluation_marketplace_id",
          ),
        ),
        evaluationCycle: v.pipe(
          EvaluationCycleSchema,
          v.description(
            "This complex type defines the evaluation type (CURRENT or PROJECTED) and the transaction lookback period used to calculate the seller's customer service metric.",
          ),
        ),
        marketplaceId: v.pipe(
          v.string(),
          v.description(
            "The eBay marketplace ID of the marketplace upon which the customer service metric evaluation is based. The customer_service_metric resource supports a limited set of marketplaces. For a complete list of the supported marketplaces, please see the Service metrics policy page. For implementation help, refer to <a href='https://developer.ebay.com/devzone/rest/api-ref/analytics/types/MarketplaceIdEnum.html'>eBay API documentation</a>",
          ),
        ),
      }),
    ),
    v.description(
      'This complex data type defines the response data that is returned from a request to getCustomerServiceMetric. The dimensionMetrics object contains the details of the dimension being measured and the calculated customer service metric values. The evaluationCycle defines the period used to calculate the metric values. The marketplaceId is the eBay marketplace for which the metrics are being considered.',
    ),
  ),
  v.metadata({ ref: 'GetCustomerServiceMetricResponse' }),
)

export type GetCustomerServiceMetricResponse = v.InferOutput<
  typeof GetCustomerServiceMetricResponseSchema
>

export const HeaderSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dimensionKeys: v.pipe(
          v.array(DefinitionSchema),
          v.description(
            'A list of the dimension or metric keys returned in the report. The values for each are is returned in the associated key fields.',
          ),
        ),
        metrics: v.pipe(
          v.array(DefinitionSchema),
          v.description(
            'The list of metrics returned in the report. The values for each are is returned in the associated key fields.',
          ),
        ),
      }),
    ),
    v.description(
      'Type that defines the headers for the dimension keys and metrics returned in the report.',
    ),
  ),
  v.metadata({ ref: 'Header' }),
)

export type Header = v.InferOutput<typeof HeaderSchema>

export const MetadataHeaderSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        key: v.pipe(
          v.string(),
          v.description(
            'The key value used for the report. For example: &quot;key&quot;: &quot;LISTING_ID&quot;',
          ),
        ),
        metadataKeys: v.pipe(
          v.array(DefinitionSchema),
          v.description(
            'The list of dimension key values used for the report header. Each list element contains the key name, its data type, and its localized name. For example: &quot;metadataKeys&quot;: [ &nbsp;&nbsp;&quot;key&quot;: &quot;LISTING_TITLE&quot;, &nbsp;&nbsp;&quot;localizedName&quot;: &quot;Listing title&quot;, &nbsp;&nbsp;&quot;dataType&quot;: &quot;STRING&quot;',
          ),
        ),
      }),
    ),
    v.description('Type that defines the metadata header fields.'),
  ),
  v.metadata({ ref: 'MetadataHeader' }),
)

export type MetadataHeader = v.InferOutput<typeof MetadataHeaderSchema>

export const ValueSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        applicable: v.pipe(
          v.boolean(),
          v.description(
            'If set to true, this flag indicates the value in the value field is valid as computed. A value of false indicates one or more of the values used to calculate the value was invalid. The occurrence of this is a rare, however consider this case: suppose a buyer navigates to a View Item page at 11:59 pm (the end of the day) and purchases the item at 12:05am the next day. In this case, the item would have been purchased with 0 views for the day.',
          ),
        ),
        value: v.pipe(v.object({}), v.description('The value of the report data.')),
      }),
    ),
    v.description('A complex type that contains a value, plus the veracity of that value.'),
  ),
  v.metadata({ ref: 'Value' }),
)

export type Value = v.InferOutput<typeof ValueSchema>

export const MetadataRecordSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        metadataValues: v.pipe(
          v.array(ValueSchema),
          v.description(
            'A list of data in a row returned in the traffic report. The data in each of the cells match the labels in headers of the report.',
          ),
        ),
        value: v.pipe(
          ValueSchema,
          v.description(
            'The value of the key on which the report is based. For example, if the key is the listing ID, the value of this container could be: &quot;value&quot;: { &nbsp;&nbsp;&quot;value&quot;: &quot;142133954229&quot;, &nbsp;&nbsp;&quot;applicable&quot;: true }',
          ),
        ),
      }),
    ),
    v.description('A complex type that defines the data records returned in the report.'),
  ),
  v.metadata({ ref: 'MetadataRecord' }),
)

export type MetadataRecord = v.InferOutput<typeof MetadataRecordSchema>

export const MetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        metadataHeader: v.pipe(
          MetadataHeaderSchema,
          v.description(
            'The container that returns the dimensionKeys and metrics headers for the report.',
          ),
        ),
        metadataRecords: v.pipe(
          v.array(MetadataRecordSchema),
          v.description('A list of the individual report records.'),
        ),
      }),
    ),
    v.description(
      'Type the defines the metadata information of the report. This includes the headers and the individual metadata records.',
    ),
  ),
  v.metadata({ ref: 'Metadata' }),
)

export type Metadata = v.InferOutput<typeof MetadataSchema>

export const RecordSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dimensionValues: v.pipe(
          v.array(ValueSchema),
          v.description(
            "A list where each element contains either the string DAY (if the dimension is DAY), or the listing ID for which the record's metric data is computed. A second array member, applicable, is always true for dimension values.",
          ),
        ),
        metricValues: v.pipe(
          v.array(ValueSchema),
          v.description(
            "A list where each element contains a value field that indicates the record's value for the metric. Each element also contains an applicable field that indicates the veracity of the computed value. Note that there are no metric names or IDs associated with the values returned in this array. The metadata to which these values relate can be found in the key values . The order of the metric values in this array equals the order of the key values in metadataHeader.",
          ),
        ),
      }),
    ),
    v.description('Type that defines the fields of the individual record of the report.'),
  ),
  v.metadata({ ref: 'Record' }),
)

export type Record = v.InferOutput<typeof RecordSchema>

export const ReportSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dimensionMetadata: v.pipe(
          v.array(MetadataSchema),
          v.description(
            'A complex type containing the header of the report and the type of data containted in the rows of the report.',
          ),
        ),
        endDate: v.pipe(
          v.string(),
          v.description(
            'The time stamp is formatted as an ISO 8601 string, which is based on the 24-hour Universal Coordinated Time (UTC) clock. If you specify an end date that is beyond the lastUpdatedDate value, eBay returns a report that contains data only up to the lastUpdateDate date. Format: [YYYY]-[MM]-[DD]T[hh]:[mm]:[ss].[sss]Z Example: 2018-08-20T07:09:00.000Z',
          ),
        ),
        header: v.pipe(
          HeaderSchema,
          v.description('A complex type containing the header for the report.'),
        ),
        lastUpdatedDate: v.pipe(
          v.string(),
          v.description(
            'The date and time, in ISO 8601 format, that indicates the last time the data returned in the report was updated.',
          ),
        ),
        records: v.pipe(
          v.array(RecordSchema),
          v.description(
            'A complex type containing the individual data records for the traffic report.',
          ),
        ),
        startDate: v.pipe(
          v.string(),
          v.description(
            'The start date of the date range used to calculate the report, in ISO 8601 format.',
          ),
        ),
        warnings: v.pipe(
          v.array(ErrorSchema),
          v.description(
            'An array of any process errors or warnings that were generated during the processing of the call processing.',
          ),
        ),
      }),
    ),
    v.description('The complex type that defines that defines the report.'),
  ),
  v.metadata({ ref: 'Report' }),
)

export type Report = v.InferOutput<typeof ReportSchema>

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
