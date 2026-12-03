import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ISOTimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type ISOTimestamp = typeof ISOTimestampSchema.infer

export const RequestStringSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type RequestString = typeof RequestStringSchema.infer

export const DimensionMapSchema = type({ '[string]': RequestStringSchema })

export type DimensionMap = typeof DimensionMapSchema.infer

export const ResponsePartitionKeySchema = type({
  Dimensions: type(DimensionMapSchema).and(
    type('unknown').describe('A dimension map that contains the dimensions for this partition.'),
  ),
}).describe(
  'If <code>PartitionBy</code> was specified in a <code>DescribeDimensionKeys</code> request, the dimensions are returned in an array. Each element in the array specifies one dimension. ',
)

export type ResponsePartitionKey = typeof ResponsePartitionKeySchema.infer

export const ResponsePartitionKeyListSchema = type(ResponsePartitionKeySchema).array()

export type ResponsePartitionKeyList = typeof ResponsePartitionKeyListSchema.infer

export const DoubleSchema = type('number')

export type Double = typeof DoubleSchema.infer

export const AdditionalMetricsMapSchema = type({ '[string]': DoubleSchema })

export type AdditionalMetricsMap = typeof AdditionalMetricsMapSchema.infer

export const MetricValuesListSchema = type(DoubleSchema).array()

export type MetricValuesList = typeof MetricValuesListSchema.infer

export const DimensionKeyDescriptionSchema = type({
  'Dimensions?': type(DimensionMapSchema).and(
    type('unknown').describe('A map of name-value pairs for the dimensions in the group.'),
  ),
  'Total?': type(DoubleSchema).and(
    type('unknown').describe(
      'The aggregated metric value for the dimensions, over the requested time range.',
    ),
  ),
  'AdditionalMetrics?': type(AdditionalMetricsMapSchema).and(
    type('unknown').describe('A map that contains the value for each additional metric.'),
  ),
  'Partitions?': type(MetricValuesListSchema).and(
    type('unknown').describe(
      'If <code>PartitionBy</code> was specified, <code>PartitionKeys</code> contains the dimensions that were.',
    ),
  ),
}).describe(
  'An object that includes the requested dimension key values and aggregated metric values within a dimension group.',
)

export type DimensionKeyDescription = typeof DimensionKeyDescriptionSchema.infer

export const DimensionKeyDescriptionListSchema = type(DimensionKeyDescriptionSchema).array()

export type DimensionKeyDescriptionList = typeof DimensionKeyDescriptionListSchema.infer

export const NextTokenSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 8192 || ctx.mustBe('at most 8192 characters'))

export type NextToken = typeof NextTokenSchema.infer

export const DescribeDimensionKeysResponseSchema = type({
  'AlignedStartTime?': type(ISOTimestampSchema).and(
    type('unknown').describe(
      'The start time for the returned dimension keys, after alignment to a granular boundary (as specified by <code>PeriodInSeconds</code>). <code>AlignedStartTime</code> will be less than or equal to the value of the user-specified <code>StartTime</code>. ',
    ),
  ),
  'AlignedEndTime?': type(ISOTimestampSchema).and(
    type('unknown').describe(
      'The end time for the returned dimension keys, after alignment to a granular boundary (as specified by <code>PeriodInSeconds</code>). <code>AlignedEndTime</code> will be greater than or equal to the value of the user-specified <code>Endtime</code>. ',
    ),
  ),
  'PartitionKeys?': type(ResponsePartitionKeyListSchema).and(
    type('unknown').describe(
      'If <code>PartitionBy</code> was present in the request, <code>PartitionKeys</code> contains the breakdown of dimension keys by the specified partitions. ',
    ),
  ),
  'Keys?': type(DimensionKeyDescriptionListSchema).and(
    type('unknown').describe('The dimension keys that were requested.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A pagination token that indicates the response didn’t return all available records because <code>MaxRecords</code> was specified in the previous request. To get the remaining records, specify <code>NextToken</code> in a separate request with this value. ',
    ),
  ),
})

export type DescribeDimensionKeysResponse = typeof DescribeDimensionKeysResponseSchema.infer

export const ServiceTypeSchema = type("'RDS' | 'DOCDB'")

export type ServiceType = typeof ServiceTypeSchema.infer

export const IntegerSchema = type('number.integer')

export type Integer = typeof IntegerSchema.infer

export const RequestStringListSchema = type(type(RequestStringSchema).array()).and(
  type('1 <= unknown[] <= 10'),
)

export type RequestStringList = typeof RequestStringListSchema.infer

export const LimitSchema = type('number.integer >= 1 & number.integer <= 25')

export type Limit = typeof LimitSchema.infer

export const DimensionGroupSchema = type({
  Group: type(RequestStringSchema).and(
    type('unknown').describe(
      '<p>The name of the dimension group. Valid values are as follows:</p> <ul> <li> <p> <code>db</code> - The name of the database to which the client is connected. The following values are permitted:</p> <ul> <li> <p>Aurora PostgreSQL</p> </li> <li> <p>Amazon RDS PostgreSQL</p> </li> <li> <p>Aurora MySQL</p> </li> <li> <p>Amazon RDS MySQL</p> </li> <li> <p>Amazon RDS MariaDB</p> </li> <li> <p>Amazon DocumentDB</p> </li> </ul> </li> <li> <p> <code>db.application</code> - The name of the application that is connected to the database. The following values are permitted:</p> <ul> <li> <p>Aurora PostgreSQL</p> </li> <li> <p>Amazon RDS PostgreSQL</p> </li> <li> <p>Amazon DocumentDB</p> </li> </ul> </li> <li> <p> <code>db.host</code> - The host name of the connected client (all engines).</p> </li> <li> <p> <code>db.query</code> - The query that is currently running (only Amazon DocumentDB).</p> </li> <li> <p> <code>db.query_tokenized</code> - The digest query (only Amazon DocumentDB).</p> </li> <li> <p> <code>db.session_type</code> - The type of the current session (only Aurora PostgreSQL and RDS PostgreSQL).</p> </li> <li> <p> <code>db.sql</code> - The text of the SQL statement that is currently running (all engines except Amazon DocumentDB).</p> </li> <li> <p> <code>db.sql_tokenized</code> - The SQL digest (all engines except Amazon DocumentDB).</p> </li> <li> <p> <code>db.user</code> - The user logged in to the database (all engines except Amazon DocumentDB).</p> </li> <li> <p> <code>db.wait_event</code> - The event for which the database backend is waiting (all engines except Amazon DocumentDB).</p> </li> <li> <p> <code>db.wait_event_type</code> - The type of event for which the database backend is waiting (all engines except Amazon DocumentDB).</p> </li> <li> <p> <code>db.wait_state</code> - The event for which the database backend is waiting (only Amazon DocumentDB).</p> </li> </ul>',
    ),
  ),
  'Dimensions?': type(RequestStringListSchema).and(
    type('unknown').describe(
      "<p>A list of specific dimensions from a dimension group. If this parameter is not present, then it signifies that all of the dimensions in the group were requested, or are present in the response.</p> <p>Valid values for elements in the <code>Dimensions</code> array are:</p> <ul> <li> <p> <code>db.application.name</code> - The name of the application that is connected to the database. Valid values are as follows: </p> <ul> <li> <p>Aurora PostgreSQL</p> </li> <li> <p>Amazon RDS PostgreSQL</p> </li> <li> <p>Amazon DocumentDB</p> </li> </ul> </li> <li> <p> <code>db.host.id</code> - The host ID of the connected client (all engines).</p> </li> <li> <p> <code>db.host.name</code> - The host name of the connected client (all engines).</p> </li> <li> <p> <code>db.name</code> - The name of the database to which the client is connected. Valid values are as follows:</p> <ul> <li> <p>Aurora PostgreSQL</p> </li> <li> <p>Amazon RDS PostgreSQL</p> </li> <li> <p>Aurora MySQL</p> </li> <li> <p>Amazon RDS MySQL</p> </li> <li> <p>Amazon RDS MariaDB</p> </li> <li> <p>Amazon DocumentDB</p> </li> </ul> </li> <li> <p> <code>db.query.id</code> - The query ID generated by Performance Insights (only Amazon DocumentDB).</p> </li> <li> <p> <code>db.query.db_id</code> - The query ID generated by the database (only Amazon DocumentDB).</p> </li> <li> <p> <code>db.query.statement</code> - The text of the query that is being run (only Amazon DocumentDB).</p> </li> <li> <p> <code>db.query.tokenized_id</code> </p> </li> <li> <p> <code>db.query.tokenized.id</code> - The query digest ID generated by Performance Insights (only Amazon DocumentDB).</p> </li> <li> <p> <code>db.query.tokenized.db_id</code> - The query digest ID generated by Performance Insights (only Amazon DocumentDB).</p> </li> <li> <p> <code>db.query.tokenized.statement</code> - The text of the query digest (only Amazon DocumentDB).</p> </li> <li> <p> <code>db.session_type.name</code> - The type of the current session (only Amazon DocumentDB).</p> </li> <li> <p> <code>db.sql.id</code> - The hash of the full, non-tokenized SQL statement generated by Performance Insights (all engines except Amazon DocumentDB).</p> </li> <li> <p> <code>db.sql.db_id</code> - Either the SQL ID generated by the database engine, or a value generated by Performance Insights that begins with <code>pi-</code> (all engines except Amazon DocumentDB).</p> </li> <li> <p> <code>db.sql.statement</code> - The full text of the SQL statement that is running, as in <code>SELECT * FROM employees</code> (all engines except Amazon DocumentDB)</p> </li> <li> <p> <code>db.sql.tokenized_id</code> </p> </li> <li> <p> <code>db.sql_tokenized.id</code> - The hash of the SQL digest generated by Performance Insights (all engines except Amazon DocumentDB). In the console, <code>db.sql_tokenized.id</code> is called the Support ID because Amazon Web Services Support can look at this data to help you troubleshoot database issues.</p> </li> <li> <p> <code>db.sql_tokenized.db_id</code> - Either the native database ID used to refer to the SQL statement, or a synthetic ID such as <code>pi-2372568224</code> that Performance Insights generates if the native database ID isn't available (all engines except Amazon DocumentDB).</p> </li> <li> <p> <code>db.sql_tokenized.statement</code> - The text of the SQL digest, as in <code>SELECT * FROM employees WHERE employee_id = ?</code> (all engines except Amazon DocumentDB)</p> </li> <li> <p> <code>db.user.id</code> - The ID of the user logged in to the database (all engines except Amazon DocumentDB).</p> </li> <li> <p> <code>db.user.name</code> - The name of the user logged in to the database (all engines except Amazon DocumentDB).</p> </li> <li> <p> <code>db.wait_event.name</code> - The event for which the backend is waiting (all engines except Amazon DocumentDB).</p> </li> <li> <p> <code>db.wait_event.type</code> - The type of event for which the backend is waiting (all engines except Amazon DocumentDB).</p> </li> <li> <p> <code>db.wait_event_type.name</code> - The name of the event type for which the backend is waiting (all engines except Amazon DocumentDB).</p> </li> <li> <p> <code>db.wait_state.name</code> - The event for which the backend is waiting (only Amazon DocumentDB).</p> </li> </ul>",
    ),
  ),
  'Limit?': type(LimitSchema).and(
    type('unknown').describe('The maximum number of items to fetch for this dimension group.'),
  ),
}).describe(
  '<p>A logical grouping of Performance Insights metrics for a related subject area. For example, the <code>db.sql</code> dimension group consists of the following dimensions:</p> <ul> <li> <p> <code>db.sql.id</code> - The hash of a running SQL statement, generated by Performance Insights.</p> </li> <li> <p> <code>db.sql.db_id</code> - Either the SQL ID generated by the database engine, or a value generated by Performance Insights that begins with <code>pi-</code>.</p> </li> <li> <p> <code>db.sql.statement</code> - The full text of the SQL statement that is running, for example, <code>SELECT * FROM employees</code>.</p> </li> <li> <p> <code>db.sql_tokenized.id</code> - The hash of the SQL digest generated by Performance Insights.</p> </li> </ul> <note> <p>Each response element returns a maximum of 500 bytes. For larger elements, such as SQL statements, only the first 500 bytes are returned.</p> </note>',
)

export type DimensionGroup = typeof DimensionGroupSchema.infer

export const AdditionalMetricsListSchema = type(type(RequestStringSchema).array()).and(
  type('1 <= unknown[] <= 30'),
)

export type AdditionalMetricsList = typeof AdditionalMetricsListSchema.infer

export const MetricQueryFilterMapSchema = type({ '[string]': RequestStringSchema })

export type MetricQueryFilterMap = typeof MetricQueryFilterMapSchema.infer

export const MaxResultsSchema = type('number.integer >= 0 & number.integer <= 25')

export type MaxResults = typeof MaxResultsSchema.infer

export const DescribeDimensionKeysRequestSchema = type({
  ServiceType: type(ServiceTypeSchema).and(
    type('unknown').describe(
      '<p>The Amazon Web Services service for which Performance Insights will return metrics. Valid values are as follows:</p> <ul> <li> <p> <code>RDS</code> </p> </li> <li> <p> <code>DOCDB</code> </p> </li> </ul>',
    ),
  ),
  Identifier: type(RequestStringSchema).and(
    type('unknown').describe(
      '<p>An immutable, Amazon Web Services Region-unique identifier for a data source. Performance Insights gathers metrics from this data source.</p> <p>To use an Amazon RDS instance as a data source, you specify its <code>DbiResourceId</code> value. For example, specify <code>db-FAIHNTYBKTGAUSUZQYPDS2GW4A</code>. </p>',
    ),
  ),
  StartTime: type(ISOTimestampSchema).and(
    type('unknown').describe(
      '<p>The date and time specifying the beginning of the requested time series data. You must specify a <code>StartTime</code> within the past 7 days. The value specified is <i>inclusive</i>, which means that data points equal to or greater than <code>StartTime</code> are returned. </p> <p>The value for <code>StartTime</code> must be earlier than the value for <code>EndTime</code>. </p>',
    ),
  ),
  EndTime: type(ISOTimestampSchema).and(
    type('unknown').describe(
      '<p>The date and time specifying the end of the requested time series data. The value specified is <i>exclusive</i>, which means that data points less than (but not equal to) <code>EndTime</code> are returned.</p> <p>The value for <code>EndTime</code> must be later than the value for <code>StartTime</code>.</p>',
    ),
  ),
  Metric: type(RequestStringSchema).and(
    type('unknown').describe(
      '<p>The name of a Performance Insights metric to be measured.</p> <p>Valid values for <code>Metric</code> are:</p> <ul> <li> <p> <code>db.load.avg</code> - A scaled representation of the number of active sessions for the database engine. </p> </li> <li> <p> <code>db.sampledload.avg</code> - The raw number of active sessions for the database engine. </p> </li> </ul> <p>If the number of active sessions is less than an internal Performance Insights threshold, <code>db.load.avg</code> and <code>db.sampledload.avg</code> are the same value. If the number of active sessions is greater than the internal threshold, Performance Insights samples the active sessions, with <code>db.load.avg</code> showing the scaled values, <code>db.sampledload.avg</code> showing the raw values, and <code>db.sampledload.avg</code> less than <code>db.load.avg</code>. For most use cases, you can query <code>db.load.avg</code> only. </p>',
    ),
  ),
  'PeriodInSeconds?': type(IntegerSchema).and(
    type('unknown').describe(
      "<p>The granularity, in seconds, of the data points returned from Performance Insights. A period can be as short as one second, or as long as one day (86400 seconds). Valid values are: </p> <ul> <li> <p> <code>1</code> (one second)</p> </li> <li> <p> <code>60</code> (one minute)</p> </li> <li> <p> <code>300</code> (five minutes)</p> </li> <li> <p> <code>3600</code> (one hour)</p> </li> <li> <p> <code>86400</code> (twenty-four hours)</p> </li> </ul> <p>If you don't specify <code>PeriodInSeconds</code>, then Performance Insights chooses a value for you, with a goal of returning roughly 100-200 data points in the response. </p>",
    ),
  ),
  GroupBy: type(DimensionGroupSchema).and(
    type('unknown').describe(
      'A specification for how to aggregate the data points from a query result. You must specify a valid dimension group. Performance Insights returns all dimensions within this group, unless you provide the names of specific dimensions within this group. You can also request that Performance Insights return a limited number of values for a dimension. ',
    ),
  ),
  'AdditionalMetrics?': type(AdditionalMetricsListSchema).and(
    type('unknown').describe(
      'Additional metrics for the top <code>N</code> dimension keys. If the specified dimension group in the <code>GroupBy</code> parameter is <code>db.sql_tokenized</code>, you can specify per-SQL metrics to get the values for the top <code>N</code> SQL digests. The response syntax is as follows: <code>"AdditionalMetrics" : { "<i>string</i>" : "<i>string</i>" }</code>. ',
    ),
  ),
  'PartitionBy?': type(DimensionGroupSchema).and(
    type('unknown').describe(
      'For each dimension specified in <code>GroupBy</code>, specify a secondary dimension to further subdivide the partition keys in the response. ',
    ),
  ),
  'Filter?': type(MetricQueryFilterMapSchema).and(
    type('unknown').describe(
      '<p>One or more filters to apply in the request. Restrictions:</p> <ul> <li> <p>Any number of filters by the same dimension, as specified in the <code>GroupBy</code> or <code>Partition</code> parameters.</p> </li> <li> <p>A single filter for any other dimension in this dimension group.</p> </li> </ul>',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of items to return in the response. If more items exist than the specified <code>MaxRecords</code> value, a pagination token is included in the response so that the remaining results can be retrieved. ',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the token, up to the value specified by <code>MaxRecords</code>.',
    ),
  ),
})

export type DescribeDimensionKeysRequest = typeof DescribeDimensionKeysRequestSchema.infer

export const InvalidArgumentExceptionSchema = type('unknown')

export type InvalidArgumentException = typeof InvalidArgumentExceptionSchema.infer

export const InternalServiceErrorSchema = type('unknown')

export type InternalServiceError = typeof InternalServiceErrorSchema.infer

export const NotAuthorizedExceptionSchema = type('unknown')

export type NotAuthorizedException = typeof NotAuthorizedExceptionSchema.infer

export const StringSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type String = typeof StringSchema.infer

export const DetailStatusSchema = type("'AVAILABLE' | 'PROCESSING' | 'UNAVAILABLE'")

export type DetailStatus = typeof DetailStatusSchema.infer

export const DimensionKeyDetailSchema = type({
  'Value?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The value of the dimension detail data. Depending on the return status, this value is either the full or truncated SQL query for the following dimensions:</p> <ul> <li> <p> <code>db.query.statement</code> (Amazon DocumentDB)</p> </li> <li> <p> <code>db.sql.statement</code> (Amazon RDS and Aurora)</p> </li> </ul>',
    ),
  ),
  'Dimension?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The full name of the dimension. The full name includes the group name and key name. The following values are valid:</p> <ul> <li> <p> <code>db.query.statement</code> (Amazon DocumentDB)</p> </li> <li> <p> <code>db.sql.statement</code> (Amazon RDS and Aurora)</p> </li> </ul>',
    ),
  ),
  'Status?': type(DetailStatusSchema).and(
    type('unknown').describe(
      "<p>The status of the dimension detail data. Possible values include the following:</p> <ul> <li> <p> <code>AVAILABLE</code> - The dimension detail data is ready to be retrieved.</p> </li> <li> <p> <code>PROCESSING</code> - The dimension detail data isn't ready to be retrieved because more processing time is required. If the requested detail data has the status <code>PROCESSING</code>, Performance Insights returns the truncated query.</p> </li> <li> <p> <code>UNAVAILABLE</code> - The dimension detail data could not be collected successfully.</p> </li> </ul>",
    ),
  ),
}).describe('An object that describes the details for a specified dimension.')

export type DimensionKeyDetail = typeof DimensionKeyDetailSchema.infer

export const DimensionKeyDetailListSchema = type(DimensionKeyDetailSchema).array()

export type DimensionKeyDetailList = typeof DimensionKeyDetailListSchema.infer

export const GetDimensionKeyDetailsResponseSchema = type({
  'Dimensions?': type(DimensionKeyDetailListSchema).and(
    type('unknown').describe('The details for the requested dimensions.'),
  ),
})

export type GetDimensionKeyDetailsResponse = typeof GetDimensionKeyDetailsResponseSchema.infer

export const IdentifierStringSchema = type('string')
  .and(/^db-[a-zA-Z0-9-]*$/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type IdentifierString = typeof IdentifierStringSchema.infer

export const RequestedDimensionListSchema = type(type(RequestStringSchema).array()).and(
  type('1 <= unknown[] <= 10'),
)

export type RequestedDimensionList = typeof RequestedDimensionListSchema.infer

export const GetDimensionKeyDetailsRequestSchema = type({
  ServiceType: type(ServiceTypeSchema).and(
    type('unknown').describe(
      'The Amazon Web Services service for which Performance Insights returns data. The only valid value is <code>RDS</code>.',
    ),
  ),
  Identifier: type(IdentifierStringSchema).and(
    type('unknown').describe(
      'The ID for a data source from which to gather dimension data. This ID must be immutable and unique within an Amazon Web Services Region. When a DB instance is the data source, specify its <code>DbiResourceId</code> value. For example, specify <code>db-ABCDEFGHIJKLMNOPQRSTU1VW2X</code>. ',
    ),
  ),
  Group: type(RequestStringSchema).and(
    type('unknown').describe(
      '<p>The name of the dimension group. Performance Insights searches the specified group for the dimension group ID. The following group name values are valid:</p> <ul> <li> <p> <code>db.query</code> (Amazon DocumentDB only)</p> </li> <li> <p> <code>db.sql</code> (Amazon RDS and Aurora only)</p> </li> </ul>',
    ),
  ),
  GroupIdentifier: type(RequestStringSchema).and(
    type('unknown').describe(
      '<p>The ID of the dimension group from which to retrieve dimension details. For dimension group <code>db.sql</code>, the group ID is <code>db.sql.id</code>. The following group ID values are valid:</p> <ul> <li> <p> <code>db.sql.id</code> for dimension group <code>db.sql</code> (Aurora and RDS only)</p> </li> <li> <p> <code>db.query.id</code> for dimension group <code>db.query</code> (DocumentDB only)</p> </li> </ul>',
    ),
  ),
  'RequestedDimensions?': type(RequestedDimensionListSchema).and(
    type('unknown').describe(
      "<p>A list of dimensions to retrieve the detail data for within the given dimension group. If you don't specify this parameter, Performance Insights returns all dimension data within the specified dimension group. Specify dimension names for the following dimension groups:</p> <ul> <li> <p> <code>db.sql</code> - Specify either the full dimension name <code>db.sql.statement</code> or the short dimension name <code>statement</code> (Aurora and RDS only).</p> </li> <li> <p> <code>db.query</code> - Specify either the full dimension name <code>db.query.statement</code> or the short dimension name <code>statement</code> (DocumentDB only).</p> </li> </ul>",
    ),
  ),
})

export type GetDimensionKeyDetailsRequest = typeof GetDimensionKeyDetailsRequestSchema.infer

export const FeatureStatusSchema = type(
  "'ENABLED' | 'DISABLED' | 'UNSUPPORTED' | 'ENABLED_PENDING_REBOOT' | 'DISABLED_PENDING_REBOOT' | 'UNKNOWN'",
)

export type FeatureStatus = typeof FeatureStatusSchema.infer

export const FeatureMetadataSchema = type({
  'Status?': type(FeatureStatusSchema).and(
    type('unknown').describe(
      "<p>The status of the feature on the DB instance. Possible values include the following:</p> <ul> <li> <p> <code>ENABLED</code> - The feature is enabled on the instance.</p> </li> <li> <p> <code>DISABLED</code> - The feature is disabled on the instance.</p> </li> <li> <p> <code>UNSUPPORTED</code> - The feature isn't supported on the instance.</p> </li> <li> <p> <code>ENABLED_PENDING_REBOOT</code> - The feature is enabled on the instance but requires a reboot to take effect.</p> </li> <li> <p> <code>DISABLED_PENDING_REBOOT</code> - The feature is disabled on the instance but requires a reboot to take effect.</p> </li> <li> <p> <code>UNKNOWN</code> - The feature status couldn't be determined.</p> </li> </ul>",
    ),
  ),
}).describe(
  'The metadata for a feature. For example, the metadata might indicate that a feature is turned on or off on a specific DB instance.',
)

export type FeatureMetadata = typeof FeatureMetadataSchema.infer

export const FeatureMetadataMapSchema = type({ '[string]': FeatureMetadataSchema })

export type FeatureMetadataMap = typeof FeatureMetadataMapSchema.infer

export const GetResourceMetadataResponseSchema = type({
  'Identifier?': type(StringSchema).and(
    type('unknown').describe(
      'An immutable identifier for a data source that is unique for an Amazon Web Services Region. Performance Insights gathers metrics from this data source. To use a DB instance as a data source, specify its <code>DbiResourceId</code> value. For example, specify <code>db-ABCDEFGHIJKLMNOPQRSTU1VW2X</code>. ',
    ),
  ),
  'Features?': type(FeatureMetadataMapSchema).and(
    type('unknown').describe(
      'The metadata for different features. For example, the metadata might indicate that a feature is turned on or off on a specific DB instance.',
    ),
  ),
})

export type GetResourceMetadataResponse = typeof GetResourceMetadataResponseSchema.infer

export const GetResourceMetadataRequestSchema = type({
  ServiceType: type(ServiceTypeSchema).and(
    type('unknown').describe(
      'The Amazon Web Services service for which Performance Insights returns metrics.',
    ),
  ),
  Identifier: type(RequestStringSchema).and(
    type('unknown').describe(
      'An immutable identifier for a data source that is unique for an Amazon Web Services Region. Performance Insights gathers metrics from this data source. To use a DB instance as a data source, specify its <code>DbiResourceId</code> value. For example, specify <code>db-ABCDEFGHIJKLMNOPQRSTU1VW2X</code>. ',
    ),
  ),
})

export type GetResourceMetadataRequest = typeof GetResourceMetadataRequestSchema.infer

export const ResponseResourceMetricKeySchema = type({
  Metric: type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of a Performance Insights metric to be measured.</p> <p>Valid values for <code>Metric</code> are:</p> <ul> <li> <p> <code>db.load.avg</code> - A scaled representation of the number of active sessions for the database engine.</p> </li> <li> <p> <code>db.sampledload.avg</code> - The raw number of active sessions for the database engine.</p> </li> <li> <p>The counter metrics listed in <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_PerfInsights_Counters.html#USER_PerfInsights_Counters.OS">Performance Insights operating system counters</a> in the <i>Amazon Aurora User Guide</i>.</p> </li> </ul> <p>If the number of active sessions is less than an internal Performance Insights threshold, <code>db.load.avg</code> and <code>db.sampledload.avg</code> are the same value. If the number of active sessions is greater than the internal threshold, Performance Insights samples the active sessions, with <code>db.load.avg</code> showing the scaled values, <code>db.sampledload.avg</code> showing the raw values, and <code>db.sampledload.avg</code> less than <code>db.load.avg</code>. For most use cases, you can query <code>db.load.avg</code> only. </p>',
    ),
  ),
  'Dimensions?': type(DimensionMapSchema).and(
    type('unknown').describe('The valid dimensions for the metric.'),
  ),
}).describe(
  'An object describing a Performance Insights metric and one or more dimensions for that metric.',
)

export type ResponseResourceMetricKey = typeof ResponseResourceMetricKeySchema.infer

export const DataPointSchema = type({
  Timestamp: type(ISOTimestampSchema).and(
    type('unknown').describe(
      'The time, in epoch format, associated with a particular <code>Value</code>.',
    ),
  ),
  Value: type(DoubleSchema).and(
    type('unknown').describe(
      'The actual value associated with a particular <code>Timestamp</code>.',
    ),
  ),
}).describe(
  'A timestamp, and a single numerical value, which together represent a measurement at a particular point in time.',
)

export type DataPoint = typeof DataPointSchema.infer

export const DataPointsListSchema = type(DataPointSchema).array()

export type DataPointsList = typeof DataPointsListSchema.infer

export const MetricKeyDataPointsSchema = type({
  'Key?': type(ResponseResourceMetricKeySchema).and(
    type('unknown').describe('The dimensions to which the data points apply.'),
  ),
  'DataPoints?': type(DataPointsListSchema).and(
    type('unknown').describe(
      'An array of timestamp-value pairs, representing measurements over a period of time.',
    ),
  ),
}).describe(
  'A time-ordered series of data points, corresponding to a dimension of a Performance Insights metric.',
)

export type MetricKeyDataPoints = typeof MetricKeyDataPointsSchema.infer

export const MetricKeyDataPointsListSchema = type(MetricKeyDataPointsSchema).array()

export type MetricKeyDataPointsList = typeof MetricKeyDataPointsListSchema.infer

export const GetResourceMetricsResponseSchema = type({
  'AlignedStartTime?': type(ISOTimestampSchema).and(
    type('unknown').describe(
      'The start time for the returned metrics, after alignment to a granular boundary (as specified by <code>PeriodInSeconds</code>). <code>AlignedStartTime</code> will be less than or equal to the value of the user-specified <code>StartTime</code>.',
    ),
  ),
  'AlignedEndTime?': type(ISOTimestampSchema).and(
    type('unknown').describe(
      'The end time for the returned metrics, after alignment to a granular boundary (as specified by <code>PeriodInSeconds</code>). <code>AlignedEndTime</code> will be greater than or equal to the value of the user-specified <code>Endtime</code>.',
    ),
  ),
  'Identifier?': type(StringSchema).and(
    type('unknown').describe(
      'An immutable identifier for a data source that is unique for an Amazon Web Services Region. Performance Insights gathers metrics from this data source. In the console, the identifier is shown as <i>ResourceID</i>. When you call <code>DescribeDBInstances</code>, the identifier is returned as <code>DbiResourceId</code>.',
    ),
  ),
  'MetricList?': type(MetricKeyDataPointsListSchema).and(
    type('unknown').describe(
      'An array of metric results, where each array element contains all of the data points for a particular dimension.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the token, up to the value specified by <code>MaxRecords</code>. ',
    ),
  ),
})

export type GetResourceMetricsResponse = typeof GetResourceMetricsResponseSchema.infer

export const MetricQuerySchema = type({
  Metric: type(RequestStringSchema).and(
    type('unknown').describe(
      '<p>The name of a Performance Insights metric to be measured.</p> <p>Valid values for <code>Metric</code> are:</p> <ul> <li> <p> <code>db.load.avg</code> - A scaled representation of the number of active sessions for the database engine.</p> </li> <li> <p> <code>db.sampledload.avg</code> - The raw number of active sessions for the database engine.</p> </li> <li> <p>The counter metrics listed in <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_PerfInsights_Counters.html#USER_PerfInsights_Counters.OS">Performance Insights operating system counters</a> in the <i>Amazon Aurora User Guide</i>.</p> </li> </ul> <p>If the number of active sessions is less than an internal Performance Insights threshold, <code>db.load.avg</code> and <code>db.sampledload.avg</code> are the same value. If the number of active sessions is greater than the internal threshold, Performance Insights samples the active sessions, with <code>db.load.avg</code> showing the scaled values, <code>db.sampledload.avg</code> showing the raw values, and <code>db.sampledload.avg</code> less than <code>db.load.avg</code>. For most use cases, you can query <code>db.load.avg</code> only.</p>',
    ),
  ),
  'GroupBy?': type(DimensionGroupSchema).and(
    type('unknown').describe(
      'A specification for how to aggregate the data points from a query result. You must specify a valid dimension group. Performance Insights will return all of the dimensions within that group, unless you provide the names of specific dimensions within that group. You can also request that Performance Insights return a limited number of values for a dimension.',
    ),
  ),
  'Filter?': type(MetricQueryFilterMapSchema).and(
    type('unknown').describe(
      '<p>One or more filters to apply in the request. Restrictions:</p> <ul> <li> <p>Any number of filters by the same dimension, as specified in the <code>GroupBy</code> parameter.</p> </li> <li> <p>A single filter for any other dimension in this dimension group.</p> </li> </ul>',
    ),
  ),
}).describe(
  'A single query to be processed. You must provide the metric to query. If no other parameters are specified, Performance Insights returns all data points for the specified metric. Optionally, you can request that the data points be aggregated by dimension group (<code>GroupBy</code>), and return only those data points that match your criteria (<code>Filter</code>).',
)

export type MetricQuery = typeof MetricQuerySchema.infer

export const MetricQueryListSchema = type(type(MetricQuerySchema).array()).and(
  type('1 <= unknown[] <= 15'),
)

export type MetricQueryList = typeof MetricQueryListSchema.infer

export const PeriodAlignmentSchema = type("'END_TIME' | 'START_TIME'")

export type PeriodAlignment = typeof PeriodAlignmentSchema.infer

export const GetResourceMetricsRequestSchema = type({
  ServiceType: type(ServiceTypeSchema).and(
    type('unknown').describe(
      '<p>The Amazon Web Services service for which Performance Insights returns metrics. Valid values are as follows:</p> <ul> <li> <p> <code>RDS</code> </p> </li> <li> <p> <code>DOCDB</code> </p> </li> </ul>',
    ),
  ),
  Identifier: type(RequestStringSchema).and(
    type('unknown').describe(
      '<p>An immutable identifier for a data source that is unique for an Amazon Web Services Region. Performance Insights gathers metrics from this data source. In the console, the identifier is shown as <i>ResourceID</i>. When you call <code>DescribeDBInstances</code>, the identifier is returned as <code>DbiResourceId</code>.</p> <p>To use a DB instance as a data source, specify its <code>DbiResourceId</code> value. For example, specify <code>db-ABCDEFGHIJKLMNOPQRSTU1VW2X</code>.</p>',
    ),
  ),
  MetricQueries: type(MetricQueryListSchema).and(
    type('unknown').describe(
      'An array of one or more queries to perform. Each query must specify a Performance Insights metric, and can optionally specify aggregation and filtering criteria.',
    ),
  ),
  StartTime: type(ISOTimestampSchema).and(
    type('unknown').describe(
      "<p>The date and time specifying the beginning of the requested time series query range. You can't specify a <code>StartTime</code> that is earlier than 7 days ago. By default, Performance Insights has 7 days of retention, but you can extend this range up to 2 years. The value specified is <i>inclusive</i>. Thus, the command returns data points equal to or greater than <code>StartTime</code>.</p> <p>The value for <code>StartTime</code> must be earlier than the value for <code>EndTime</code>.</p>",
    ),
  ),
  EndTime: type(ISOTimestampSchema).and(
    type('unknown').describe(
      '<p>The date and time specifying the end of the requested time series query range. The value specified is <i>exclusive</i>. Thus, the command returns data points less than (but not equal to) <code>EndTime</code>.</p> <p>The value for <code>EndTime</code> must be later than the value for <code>StartTime</code>.</p>',
    ),
  ),
  'PeriodInSeconds?': type(IntegerSchema).and(
    type('unknown').describe(
      "<p>The granularity, in seconds, of the data points returned from Performance Insights. A period can be as short as one second, or as long as one day (86400 seconds). Valid values are:</p> <ul> <li> <p> <code>1</code> (one second)</p> </li> <li> <p> <code>60</code> (one minute)</p> </li> <li> <p> <code>300</code> (five minutes)</p> </li> <li> <p> <code>3600</code> (one hour)</p> </li> <li> <p> <code>86400</code> (twenty-four hours)</p> </li> </ul> <p>If you don't specify <code>PeriodInSeconds</code>, then Performance Insights will choose a value for you, with a goal of returning roughly 100-200 data points in the response.</p>",
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of items to return in the response. If more items exist than the specified <code>MaxRecords</code> value, a pagination token is included in the response so that the remaining results can be retrieved. ',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the token, up to the value specified by <code>MaxRecords</code>.',
    ),
  ),
  'PeriodAlignment?': type(PeriodAlignmentSchema).and(
    type('unknown').describe(
      'The returned timestamp which is the start or end time of the time periods. The default value is <code>END_TIME</code>.',
    ),
  ),
})

export type GetResourceMetricsRequest = typeof GetResourceMetricsRequestSchema.infer

export const DimensionDetailSchema = type({
  'Identifier?': type(StringSchema).and(type('unknown').describe('The identifier of a dimension.')),
}).describe('The information about a dimension.')

export type DimensionDetail = typeof DimensionDetailSchema.infer

export const DimensionDetailListSchema = type(DimensionDetailSchema).array()

export type DimensionDetailList = typeof DimensionDetailListSchema.infer

export const DimensionGroupDetailSchema = type({
  'Group?': type(StringSchema).and(type('unknown').describe('The name of the dimension group.')),
  'Dimensions?': type(DimensionDetailListSchema).and(
    type('unknown').describe('The dimensions within a dimension group.'),
  ),
}).describe('Information about dimensions within a dimension group.')

export type DimensionGroupDetail = typeof DimensionGroupDetailSchema.infer

export const DimensionGroupDetailListSchema = type(DimensionGroupDetailSchema).array()

export type DimensionGroupDetailList = typeof DimensionGroupDetailListSchema.infer

export const MetricDimensionGroupsSchema = type({
  'Metric?': type(StringSchema).and(
    type('unknown').describe('The metric type to which the dimension information belongs.'),
  ),
  'Groups?': type(DimensionGroupDetailListSchema).and(
    type('unknown').describe('The available dimension groups for a metric type.'),
  ),
}).describe('The available dimension information for a metric type.')

export type MetricDimensionGroups = typeof MetricDimensionGroupsSchema.infer

export const MetricDimensionsListSchema = type(MetricDimensionGroupsSchema).array()

export type MetricDimensionsList = typeof MetricDimensionsListSchema.infer

export const ListAvailableResourceDimensionsResponseSchema = type({
  'MetricDimensions?': type(MetricDimensionsListSchema).and(
    type('unknown').describe('The dimension information returned for requested metric types.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the token, up to the value specified by <code>MaxRecords</code>.',
    ),
  ),
})

export type ListAvailableResourceDimensionsResponse =
  typeof ListAvailableResourceDimensionsResponseSchema.infer

export const DimensionsMetricListSchema = type(type(RequestStringSchema).array()).and(
  type('1 <= unknown[] <= 5'),
)

export type DimensionsMetricList = typeof DimensionsMetricListSchema.infer

export const ListAvailableResourceDimensionsRequestSchema = type({
  ServiceType: type(ServiceTypeSchema).and(
    type('unknown').describe(
      'The Amazon Web Services service for which Performance Insights returns metrics.',
    ),
  ),
  Identifier: type(RequestStringSchema).and(
    type('unknown').describe(
      'An immutable identifier for a data source that is unique within an Amazon Web Services Region. Performance Insights gathers metrics from this data source. To use an Amazon RDS DB instance as a data source, specify its <code>DbiResourceId</code> value. For example, specify <code>db-ABCDEFGHIJKLMNOPQRSTU1VWZ</code>. ',
    ),
  ),
  Metrics: type(DimensionsMetricListSchema).and(
    type('unknown').describe(
      'The types of metrics for which to retrieve dimensions. Valid values include <code>db.load</code>.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of items to return in the response. If more items exist than the specified <code>MaxRecords</code> value, a pagination token is included in the response so that the remaining results can be retrieved.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the token, up to the value specified by <code>MaxRecords</code>. ',
    ),
  ),
})

export type ListAvailableResourceDimensionsRequest =
  typeof ListAvailableResourceDimensionsRequestSchema.infer

export const DescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type Description = typeof DescriptionSchema.infer

export const ResponseResourceMetricSchema = type({
  'Metric?': type(StringSchema).and(type('unknown').describe('The full name of the metric.')),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the metric.'),
  ),
  'Unit?': type(StringSchema).and(type('unknown').describe('The unit of the metric.')),
}).describe('An object that contains the full name, description, and unit of a metric. ')

export type ResponseResourceMetric = typeof ResponseResourceMetricSchema.infer

export const ResponseResourceMetricListSchema = type(ResponseResourceMetricSchema).array()

export type ResponseResourceMetricList = typeof ResponseResourceMetricListSchema.infer

export const ListAvailableResourceMetricsResponseSchema = type({
  'Metrics?': type(ResponseResourceMetricListSchema).and(
    type('unknown').describe(
      'An array of metrics available to query. Each array element contains the full name, description, and unit of the metric. ',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A pagination token that indicates the response didn’t return all available records because <code>MaxRecords</code> was specified in the previous request. To get the remaining records, specify <code>NextToken</code> in a separate request with this value. ',
    ),
  ),
})

export type ListAvailableResourceMetricsResponse =
  typeof ListAvailableResourceMetricsResponseSchema.infer

export const MetricTypeListSchema = type(RequestStringSchema).array()

export type MetricTypeList = typeof MetricTypeListSchema.infer

export const ListAvailableResourceMetricsRequestSchema = type({
  ServiceType: type(ServiceTypeSchema).and(
    type('unknown').describe(
      'The Amazon Web Services service for which Performance Insights returns metrics.',
    ),
  ),
  Identifier: type(RequestStringSchema).and(
    type('unknown').describe(
      'An immutable identifier for a data source that is unique within an Amazon Web Services Region. Performance Insights gathers metrics from this data source. To use an Amazon RDS DB instance as a data source, specify its <code>DbiResourceId</code> value. For example, specify <code>db-ABCDEFGHIJKLMNOPQRSTU1VWZ</code>. ',
    ),
  ),
  MetricTypes: type(MetricTypeListSchema).and(
    type('unknown').describe(
      '<p>The types of metrics to return in the response. Valid values in the array include the following:</p> <ul> <li> <p> <code>os</code> (OS counter metrics) - All engines</p> </li> <li> <p> <code>db</code> (DB load metrics) - All engines except for Amazon DocumentDB</p> </li> <li> <p> <code>db.sql.stats</code> (per-SQL metrics) - All engines except for Amazon DocumentDB</p> </li> <li> <p> <code>db.sql_tokenized.stats</code> (per-SQL digest metrics) - All engines except for Amazon DocumentDB</p> </li> </ul>',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the token, up to the value specified by <code>MaxRecords</code>. ',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of items to return. If the <code>MaxRecords</code> value is less than the number of existing items, the response includes a pagination token. ',
    ),
  ),
})

export type ListAvailableResourceMetricsRequest =
  typeof ListAvailableResourceMetricsRequestSchema.infer

export const XAmzContentSha256ParamsSchema = type('string')
export const XAmzDateParamsSchema = type('string')
export const XAmzAlgorithmParamsSchema = type('string')
export const XAmzCredentialParamsSchema = type('string')
export const XAmzSecurityTokenParamsSchema = type('string')
export const XAmzSignatureParamsSchema = type('string')
export const XAmzSignedHeadersParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetPerformanceInsightsv20180227DescribeDimensionKeysHandler = defineHandler(
  {
    query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'PerformanceInsightsv20180227.DescribeDimensionKeys'",
      })['~standard'],
    },
    json: { '~standard': DescribeDimensionKeysRequestSchema['~standard'] },
    response: { '~standard': DescribeDimensionKeysResponseSchema['~standard'] },
  },
)

export const postXAmzTargetPerformanceInsightsv20180227GetDimensionKeyDetailsHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'PerformanceInsightsv20180227.GetDimensionKeyDetails'",
      })['~standard'],
    },
    json: { '~standard': GetDimensionKeyDetailsRequestSchema['~standard'] },
    response: { '~standard': GetDimensionKeyDetailsResponseSchema['~standard'] },
  })

export const postXAmzTargetPerformanceInsightsv20180227GetResourceMetadataHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'PerformanceInsightsv20180227.GetResourceMetadata'",
    })['~standard'],
  },
  json: { '~standard': GetResourceMetadataRequestSchema['~standard'] },
  response: { '~standard': GetResourceMetadataResponseSchema['~standard'] },
})

export const postXAmzTargetPerformanceInsightsv20180227GetResourceMetricsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'PerformanceInsightsv20180227.GetResourceMetrics'",
    })['~standard'],
  },
  json: { '~standard': GetResourceMetricsRequestSchema['~standard'] },
  response: { '~standard': GetResourceMetricsResponseSchema['~standard'] },
})

export const postXAmzTargetPerformanceInsightsv20180227ListAvailableResourceDimensionsHandler =
  defineHandler({
    query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'PerformanceInsightsv20180227.ListAvailableResourceDimensions'",
      })['~standard'],
    },
    json: { '~standard': ListAvailableResourceDimensionsRequestSchema['~standard'] },
    response: { '~standard': ListAvailableResourceDimensionsResponseSchema['~standard'] },
  })

export const postXAmzTargetPerformanceInsightsv20180227ListAvailableResourceMetricsHandler =
  defineHandler({
    query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'PerformanceInsightsv20180227.ListAvailableResourceMetrics'",
      })['~standard'],
    },
    json: { '~standard': ListAvailableResourceMetricsRequestSchema['~standard'] },
    response: { '~standard': ListAvailableResourceMetricsResponseSchema['~standard'] },
  })
