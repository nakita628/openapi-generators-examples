import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const ISOTimestampSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'ISOTimestamp' }),
)

export type ISOTimestamp = v.InferOutput<typeof ISOTimestampSchema>

export const RequestStringSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(0), v.maxCodePoints(256)),
  v.metadata({ ref: 'RequestString' }),
)

export type RequestString = v.InferOutput<typeof RequestStringSchema>

export const DimensionMapSchema = v.pipe(
  v.record(v.string(), RequestStringSchema),
  v.metadata({ ref: 'DimensionMap' }),
)

export type DimensionMap = v.InferOutput<typeof DimensionMapSchema>

export const ResponsePartitionKeySchema = v.pipe(
  v.pipe(
    v.object({
      Dimensions: v.intersect([
        DimensionMapSchema,
        v.pipe(
          v.any(),
          v.description('A dimension map that contains the dimensions for this partition.'),
        ),
      ]),
    }),
    v.description(
      'If <code>PartitionBy</code> was specified in a <code>DescribeDimensionKeys</code> request, the dimensions are returned in an array. Each element in the array specifies one dimension. ',
    ),
  ),
  v.metadata({ ref: 'ResponsePartitionKey' }),
)

export type ResponsePartitionKey = v.InferOutput<typeof ResponsePartitionKeySchema>

export const ResponsePartitionKeyListSchema = v.pipe(
  v.array(ResponsePartitionKeySchema),
  v.metadata({ ref: 'ResponsePartitionKeyList' }),
)

export type ResponsePartitionKeyList = v.InferOutput<typeof ResponsePartitionKeyListSchema>

export const DoubleSchema = v.pipe(v.number(), v.metadata({ ref: 'Double' }))

export type Double = v.InferOutput<typeof DoubleSchema>

export const AdditionalMetricsMapSchema = v.pipe(
  v.record(v.string(), DoubleSchema),
  v.metadata({ ref: 'AdditionalMetricsMap' }),
)

export type AdditionalMetricsMap = v.InferOutput<typeof AdditionalMetricsMapSchema>

export const MetricValuesListSchema = v.pipe(
  v.array(DoubleSchema),
  v.metadata({ ref: 'MetricValuesList' }),
)

export type MetricValuesList = v.InferOutput<typeof MetricValuesListSchema>

export const DimensionKeyDescriptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Dimensions: v.intersect([
          DimensionMapSchema,
          v.pipe(
            v.any(),
            v.description('A map of name-value pairs for the dimensions in the group.'),
          ),
        ]),
        Total: v.intersect([
          DoubleSchema,
          v.pipe(
            v.any(),
            v.description(
              'The aggregated metric value for the dimensions, over the requested time range.',
            ),
          ),
        ]),
        AdditionalMetrics: v.intersect([
          AdditionalMetricsMapSchema,
          v.pipe(
            v.any(),
            v.description('A map that contains the value for each additional metric.'),
          ),
        ]),
        Partitions: v.intersect([
          MetricValuesListSchema,
          v.pipe(
            v.any(),
            v.description(
              'If <code>PartitionBy</code> was specified, <code>PartitionKeys</code> contains the dimensions that were.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'An object that includes the requested dimension key values and aggregated metric values within a dimension group.',
    ),
  ),
  v.metadata({ ref: 'DimensionKeyDescription' }),
)

export type DimensionKeyDescription = v.InferOutput<typeof DimensionKeyDescriptionSchema>

export const DimensionKeyDescriptionListSchema = v.pipe(
  v.array(DimensionKeyDescriptionSchema),
  v.metadata({ ref: 'DimensionKeyDescriptionList' }),
)

export type DimensionKeyDescriptionList = v.InferOutput<typeof DimensionKeyDescriptionListSchema>

export const NextTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(1), v.maxCodePoints(8192)),
  v.metadata({ ref: 'NextToken' }),
)

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const DescribeDimensionKeysResponseSchema = v.pipe(
  v.partial(
    v.object({
      AlignedStartTime: v.intersect([
        ISOTimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The start time for the returned dimension keys, after alignment to a granular boundary (as specified by <code>PeriodInSeconds</code>). <code>AlignedStartTime</code> will be less than or equal to the value of the user-specified <code>StartTime</code>. ',
          ),
        ),
      ]),
      AlignedEndTime: v.intersect([
        ISOTimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The end time for the returned dimension keys, after alignment to a granular boundary (as specified by <code>PeriodInSeconds</code>). <code>AlignedEndTime</code> will be greater than or equal to the value of the user-specified <code>Endtime</code>. ',
          ),
        ),
      ]),
      PartitionKeys: v.intersect([
        ResponsePartitionKeyListSchema,
        v.pipe(
          v.any(),
          v.description(
            'If <code>PartitionBy</code> was present in the request, <code>PartitionKeys</code> contains the breakdown of dimension keys by the specified partitions. ',
          ),
        ),
      ]),
      Keys: v.intersect([
        DimensionKeyDescriptionListSchema,
        v.pipe(v.any(), v.description('The dimension keys that were requested.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A pagination token that indicates the response didn’t return all available records because <code>MaxRecords</code> was specified in the previous request. To get the remaining records, specify <code>NextToken</code> in a separate request with this value. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeDimensionKeysResponse' }),
)

export type DescribeDimensionKeysResponse = v.InferOutput<
  typeof DescribeDimensionKeysResponseSchema
>

export const ServiceTypeSchema = v.pipe(
  v.picklist(['RDS', 'DOCDB']),
  v.metadata({ ref: 'ServiceType' }),
)

export type ServiceType = v.InferOutput<typeof ServiceTypeSchema>

export const IntegerSchema = v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ ref: 'Integer' }))

export type Integer = v.InferOutput<typeof IntegerSchema>

export const RequestStringListSchema = v.pipe(
  v.pipe(v.array(RequestStringSchema), v.minLength(1), v.maxLength(10)),
  v.metadata({ ref: 'RequestStringList' }),
)

export type RequestStringList = v.InferOutput<typeof RequestStringListSchema>

export const LimitSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(25)),
  v.metadata({ ref: 'Limit' }),
)

export type Limit = v.InferOutput<typeof LimitSchema>

export const DimensionGroupSchema = v.pipe(
  v.pipe(
    v.object({
      Group: v.intersect([
        RequestStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the dimension group. Valid values are as follows:</p> <ul> <li> <p> <code>db</code> - The name of the database to which the client is connected. The following values are permitted:</p> <ul> <li> <p>Aurora PostgreSQL</p> </li> <li> <p>Amazon RDS PostgreSQL</p> </li> <li> <p>Aurora MySQL</p> </li> <li> <p>Amazon RDS MySQL</p> </li> <li> <p>Amazon RDS MariaDB</p> </li> <li> <p>Amazon DocumentDB</p> </li> </ul> </li> <li> <p> <code>db.application</code> - The name of the application that is connected to the database. The following values are permitted:</p> <ul> <li> <p>Aurora PostgreSQL</p> </li> <li> <p>Amazon RDS PostgreSQL</p> </li> <li> <p>Amazon DocumentDB</p> </li> </ul> </li> <li> <p> <code>db.host</code> - The host name of the connected client (all engines).</p> </li> <li> <p> <code>db.query</code> - The query that is currently running (only Amazon DocumentDB).</p> </li> <li> <p> <code>db.query_tokenized</code> - The digest query (only Amazon DocumentDB).</p> </li> <li> <p> <code>db.session_type</code> - The type of the current session (only Aurora PostgreSQL and RDS PostgreSQL).</p> </li> <li> <p> <code>db.sql</code> - The text of the SQL statement that is currently running (all engines except Amazon DocumentDB).</p> </li> <li> <p> <code>db.sql_tokenized</code> - The SQL digest (all engines except Amazon DocumentDB).</p> </li> <li> <p> <code>db.user</code> - The user logged in to the database (all engines except Amazon DocumentDB).</p> </li> <li> <p> <code>db.wait_event</code> - The event for which the database backend is waiting (all engines except Amazon DocumentDB).</p> </li> <li> <p> <code>db.wait_event_type</code> - The type of event for which the database backend is waiting (all engines except Amazon DocumentDB).</p> </li> <li> <p> <code>db.wait_state</code> - The event for which the database backend is waiting (only Amazon DocumentDB).</p> </li> </ul>',
          ),
        ),
      ]),
      Dimensions: v.optional(
        v.intersect([
          RequestStringListSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>A list of specific dimensions from a dimension group. If this parameter is not present, then it signifies that all of the dimensions in the group were requested, or are present in the response.</p> <p>Valid values for elements in the <code>Dimensions</code> array are:</p> <ul> <li> <p> <code>db.application.name</code> - The name of the application that is connected to the database. Valid values are as follows: </p> <ul> <li> <p>Aurora PostgreSQL</p> </li> <li> <p>Amazon RDS PostgreSQL</p> </li> <li> <p>Amazon DocumentDB</p> </li> </ul> </li> <li> <p> <code>db.host.id</code> - The host ID of the connected client (all engines).</p> </li> <li> <p> <code>db.host.name</code> - The host name of the connected client (all engines).</p> </li> <li> <p> <code>db.name</code> - The name of the database to which the client is connected. Valid values are as follows:</p> <ul> <li> <p>Aurora PostgreSQL</p> </li> <li> <p>Amazon RDS PostgreSQL</p> </li> <li> <p>Aurora MySQL</p> </li> <li> <p>Amazon RDS MySQL</p> </li> <li> <p>Amazon RDS MariaDB</p> </li> <li> <p>Amazon DocumentDB</p> </li> </ul> </li> <li> <p> <code>db.query.id</code> - The query ID generated by Performance Insights (only Amazon DocumentDB).</p> </li> <li> <p> <code>db.query.db_id</code> - The query ID generated by the database (only Amazon DocumentDB).</p> </li> <li> <p> <code>db.query.statement</code> - The text of the query that is being run (only Amazon DocumentDB).</p> </li> <li> <p> <code>db.query.tokenized_id</code> </p> </li> <li> <p> <code>db.query.tokenized.id</code> - The query digest ID generated by Performance Insights (only Amazon DocumentDB).</p> </li> <li> <p> <code>db.query.tokenized.db_id</code> - The query digest ID generated by Performance Insights (only Amazon DocumentDB).</p> </li> <li> <p> <code>db.query.tokenized.statement</code> - The text of the query digest (only Amazon DocumentDB).</p> </li> <li> <p> <code>db.session_type.name</code> - The type of the current session (only Amazon DocumentDB).</p> </li> <li> <p> <code>db.sql.id</code> - The hash of the full, non-tokenized SQL statement generated by Performance Insights (all engines except Amazon DocumentDB).</p> </li> <li> <p> <code>db.sql.db_id</code> - Either the SQL ID generated by the database engine, or a value generated by Performance Insights that begins with <code>pi-</code> (all engines except Amazon DocumentDB).</p> </li> <li> <p> <code>db.sql.statement</code> - The full text of the SQL statement that is running, as in <code>SELECT * FROM employees</code> (all engines except Amazon DocumentDB)</p> </li> <li> <p> <code>db.sql.tokenized_id</code> </p> </li> <li> <p> <code>db.sql_tokenized.id</code> - The hash of the SQL digest generated by Performance Insights (all engines except Amazon DocumentDB). In the console, <code>db.sql_tokenized.id</code> is called the Support ID because Amazon Web Services Support can look at this data to help you troubleshoot database issues.</p> </li> <li> <p> <code>db.sql_tokenized.db_id</code> - Either the native database ID used to refer to the SQL statement, or a synthetic ID such as <code>pi-2372568224</code> that Performance Insights generates if the native database ID isn't available (all engines except Amazon DocumentDB).</p> </li> <li> <p> <code>db.sql_tokenized.statement</code> - The text of the SQL digest, as in <code>SELECT * FROM employees WHERE employee_id = ?</code> (all engines except Amazon DocumentDB)</p> </li> <li> <p> <code>db.user.id</code> - The ID of the user logged in to the database (all engines except Amazon DocumentDB).</p> </li> <li> <p> <code>db.user.name</code> - The name of the user logged in to the database (all engines except Amazon DocumentDB).</p> </li> <li> <p> <code>db.wait_event.name</code> - The event for which the backend is waiting (all engines except Amazon DocumentDB).</p> </li> <li> <p> <code>db.wait_event.type</code> - The type of event for which the backend is waiting (all engines except Amazon DocumentDB).</p> </li> <li> <p> <code>db.wait_event_type.name</code> - The name of the event type for which the backend is waiting (all engines except Amazon DocumentDB).</p> </li> <li> <p> <code>db.wait_state.name</code> - The event for which the backend is waiting (only Amazon DocumentDB).</p> </li> </ul>",
            ),
          ),
        ]),
      ),
      Limit: v.optional(
        v.intersect([
          LimitSchema,
          v.pipe(
            v.any(),
            v.description('The maximum number of items to fetch for this dimension group.'),
          ),
        ]),
      ),
    }),
    v.description(
      '<p>A logical grouping of Performance Insights metrics for a related subject area. For example, the <code>db.sql</code> dimension group consists of the following dimensions:</p> <ul> <li> <p> <code>db.sql.id</code> - The hash of a running SQL statement, generated by Performance Insights.</p> </li> <li> <p> <code>db.sql.db_id</code> - Either the SQL ID generated by the database engine, or a value generated by Performance Insights that begins with <code>pi-</code>.</p> </li> <li> <p> <code>db.sql.statement</code> - The full text of the SQL statement that is running, for example, <code>SELECT * FROM employees</code>.</p> </li> <li> <p> <code>db.sql_tokenized.id</code> - The hash of the SQL digest generated by Performance Insights.</p> </li> </ul> <note> <p>Each response element returns a maximum of 500 bytes. For larger elements, such as SQL statements, only the first 500 bytes are returned.</p> </note>',
    ),
  ),
  v.metadata({ ref: 'DimensionGroup' }),
)

export type DimensionGroup = v.InferOutput<typeof DimensionGroupSchema>

export const AdditionalMetricsListSchema = v.pipe(
  v.pipe(v.array(RequestStringSchema), v.minLength(1), v.maxLength(30)),
  v.metadata({ ref: 'AdditionalMetricsList' }),
)

export type AdditionalMetricsList = v.InferOutput<typeof AdditionalMetricsListSchema>

export const MetricQueryFilterMapSchema = v.pipe(
  v.record(v.string(), RequestStringSchema),
  v.metadata({ ref: 'MetricQueryFilterMap' }),
)

export type MetricQueryFilterMap = v.InferOutput<typeof MetricQueryFilterMapSchema>

export const MaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(25)),
  v.metadata({ ref: 'MaxResults' }),
)

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const DescribeDimensionKeysRequestSchema = v.pipe(
  v.object({
    ServiceType: v.intersect([
      ServiceTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Web Services service for which Performance Insights will return metrics. Valid values are as follows:</p> <ul> <li> <p> <code>RDS</code> </p> </li> <li> <p> <code>DOCDB</code> </p> </li> </ul>',
        ),
      ),
    ]),
    Identifier: v.intersect([
      RequestStringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>An immutable, Amazon Web Services Region-unique identifier for a data source. Performance Insights gathers metrics from this data source.</p> <p>To use an Amazon RDS instance as a data source, you specify its <code>DbiResourceId</code> value. For example, specify <code>db-FAIHNTYBKTGAUSUZQYPDS2GW4A</code>. </p>',
        ),
      ),
    ]),
    StartTime: v.intersect([
      ISOTimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The date and time specifying the beginning of the requested time series data. You must specify a <code>StartTime</code> within the past 7 days. The value specified is <i>inclusive</i>, which means that data points equal to or greater than <code>StartTime</code> are returned. </p> <p>The value for <code>StartTime</code> must be earlier than the value for <code>EndTime</code>. </p>',
        ),
      ),
    ]),
    EndTime: v.intersect([
      ISOTimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The date and time specifying the end of the requested time series data. The value specified is <i>exclusive</i>, which means that data points less than (but not equal to) <code>EndTime</code> are returned.</p> <p>The value for <code>EndTime</code> must be later than the value for <code>StartTime</code>.</p>',
        ),
      ),
    ]),
    Metric: v.intersect([
      RequestStringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of a Performance Insights metric to be measured.</p> <p>Valid values for <code>Metric</code> are:</p> <ul> <li> <p> <code>db.load.avg</code> - A scaled representation of the number of active sessions for the database engine. </p> </li> <li> <p> <code>db.sampledload.avg</code> - The raw number of active sessions for the database engine. </p> </li> </ul> <p>If the number of active sessions is less than an internal Performance Insights threshold, <code>db.load.avg</code> and <code>db.sampledload.avg</code> are the same value. If the number of active sessions is greater than the internal threshold, Performance Insights samples the active sessions, with <code>db.load.avg</code> showing the scaled values, <code>db.sampledload.avg</code> showing the raw values, and <code>db.sampledload.avg</code> less than <code>db.load.avg</code>. For most use cases, you can query <code>db.load.avg</code> only. </p>',
        ),
      ),
    ]),
    PeriodInSeconds: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The granularity, in seconds, of the data points returned from Performance Insights. A period can be as short as one second, or as long as one day (86400 seconds). Valid values are: </p> <ul> <li> <p> <code>1</code> (one second)</p> </li> <li> <p> <code>60</code> (one minute)</p> </li> <li> <p> <code>300</code> (five minutes)</p> </li> <li> <p> <code>3600</code> (one hour)</p> </li> <li> <p> <code>86400</code> (twenty-four hours)</p> </li> </ul> <p>If you don't specify <code>PeriodInSeconds</code>, then Performance Insights chooses a value for you, with a goal of returning roughly 100-200 data points in the response. </p>",
          ),
        ),
      ]),
    ),
    GroupBy: v.intersect([
      DimensionGroupSchema,
      v.pipe(
        v.any(),
        v.description(
          'A specification for how to aggregate the data points from a query result. You must specify a valid dimension group. Performance Insights returns all dimensions within this group, unless you provide the names of specific dimensions within this group. You can also request that Performance Insights return a limited number of values for a dimension. ',
        ),
      ),
    ]),
    AdditionalMetrics: v.optional(
      v.intersect([
        AdditionalMetricsListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Additional metrics for the top <code>N</code> dimension keys. If the specified dimension group in the <code>GroupBy</code> parameter is <code>db.sql_tokenized</code>, you can specify per-SQL metrics to get the values for the top <code>N</code> SQL digests. The response syntax is as follows: <code>"AdditionalMetrics" : { "<i>string</i>" : "<i>string</i>" }</code>. ',
          ),
        ),
      ]),
    ),
    PartitionBy: v.optional(
      v.intersect([
        DimensionGroupSchema,
        v.pipe(
          v.any(),
          v.description(
            'For each dimension specified in <code>GroupBy</code>, specify a secondary dimension to further subdivide the partition keys in the response. ',
          ),
        ),
      ]),
    ),
    Filter: v.optional(
      v.intersect([
        MetricQueryFilterMapSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>One or more filters to apply in the request. Restrictions:</p> <ul> <li> <p>Any number of filters by the same dimension, as specified in the <code>GroupBy</code> or <code>Partition</code> parameters.</p> </li> <li> <p>A single filter for any other dimension in this dimension group.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    MaxResults: v.optional(
      v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of items to return in the response. If more items exist than the specified <code>MaxRecords</code> value, a pagination token is included in the response so that the remaining results can be retrieved. ',
          ),
        ),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the token, up to the value specified by <code>MaxRecords</code>.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'DescribeDimensionKeysRequest' }),
)

export type DescribeDimensionKeysRequest = v.InferOutput<typeof DescribeDimensionKeysRequestSchema>

export const InvalidArgumentExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidArgumentException' }),
)

export type InvalidArgumentException = v.InferOutput<typeof InvalidArgumentExceptionSchema>

export const InternalServiceErrorSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InternalServiceError' }),
)

export type InternalServiceError = v.InferOutput<typeof InternalServiceErrorSchema>

export const NotAuthorizedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'NotAuthorizedException' }),
)

export type NotAuthorizedException = v.InferOutput<typeof NotAuthorizedExceptionSchema>

export const StringSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(0), v.maxCodePoints(256)),
  v.metadata({ ref: 'String' }),
)

export type String = v.InferOutput<typeof StringSchema>

export const DetailStatusSchema = v.pipe(
  v.picklist(['AVAILABLE', 'PROCESSING', 'UNAVAILABLE']),
  v.metadata({ ref: 'DetailStatus' }),
)

export type DetailStatus = v.InferOutput<typeof DetailStatusSchema>

export const DimensionKeyDetailSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Value: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The value of the dimension detail data. Depending on the return status, this value is either the full or truncated SQL query for the following dimensions:</p> <ul> <li> <p> <code>db.query.statement</code> (Amazon DocumentDB)</p> </li> <li> <p> <code>db.sql.statement</code> (Amazon RDS and Aurora)</p> </li> </ul>',
            ),
          ),
        ]),
        Dimension: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The full name of the dimension. The full name includes the group name and key name. The following values are valid:</p> <ul> <li> <p> <code>db.query.statement</code> (Amazon DocumentDB)</p> </li> <li> <p> <code>db.sql.statement</code> (Amazon RDS and Aurora)</p> </li> </ul>',
            ),
          ),
        ]),
        Status: v.intersect([
          DetailStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The status of the dimension detail data. Possible values include the following:</p> <ul> <li> <p> <code>AVAILABLE</code> - The dimension detail data is ready to be retrieved.</p> </li> <li> <p> <code>PROCESSING</code> - The dimension detail data isn't ready to be retrieved because more processing time is required. If the requested detail data has the status <code>PROCESSING</code>, Performance Insights returns the truncated query.</p> </li> <li> <p> <code>UNAVAILABLE</code> - The dimension detail data could not be collected successfully.</p> </li> </ul>",
            ),
          ),
        ]),
      }),
    ),
    v.description('An object that describes the details for a specified dimension.'),
  ),
  v.metadata({ ref: 'DimensionKeyDetail' }),
)

export type DimensionKeyDetail = v.InferOutput<typeof DimensionKeyDetailSchema>

export const DimensionKeyDetailListSchema = v.pipe(
  v.array(DimensionKeyDetailSchema),
  v.metadata({ ref: 'DimensionKeyDetailList' }),
)

export type DimensionKeyDetailList = v.InferOutput<typeof DimensionKeyDetailListSchema>

export const GetDimensionKeyDetailsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Dimensions: v.intersect([
        DimensionKeyDetailListSchema,
        v.pipe(v.any(), v.description('The details for the requested dimensions.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetDimensionKeyDetailsResponse' }),
)

export type GetDimensionKeyDetailsResponse = v.InferOutput<
  typeof GetDimensionKeyDetailsResponseSchema
>

export const IdentifierStringSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^db-[a-zA-Z0-9-]*$/), v.minCodePoints(0), v.maxCodePoints(256)),
  v.metadata({ ref: 'IdentifierString' }),
)

export type IdentifierString = v.InferOutput<typeof IdentifierStringSchema>

export const RequestedDimensionListSchema = v.pipe(
  v.pipe(v.array(RequestStringSchema), v.minLength(1), v.maxLength(10)),
  v.metadata({ ref: 'RequestedDimensionList' }),
)

export type RequestedDimensionList = v.InferOutput<typeof RequestedDimensionListSchema>

export const GetDimensionKeyDetailsRequestSchema = v.pipe(
  v.object({
    ServiceType: v.intersect([
      ServiceTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Web Services service for which Performance Insights returns data. The only valid value is <code>RDS</code>.',
        ),
      ),
    ]),
    Identifier: v.intersect([
      IdentifierStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID for a data source from which to gather dimension data. This ID must be immutable and unique within an Amazon Web Services Region. When a DB instance is the data source, specify its <code>DbiResourceId</code> value. For example, specify <code>db-ABCDEFGHIJKLMNOPQRSTU1VW2X</code>. ',
        ),
      ),
    ]),
    Group: v.intersect([
      RequestStringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the dimension group. Performance Insights searches the specified group for the dimension group ID. The following group name values are valid:</p> <ul> <li> <p> <code>db.query</code> (Amazon DocumentDB only)</p> </li> <li> <p> <code>db.sql</code> (Amazon RDS and Aurora only)</p> </li> </ul>',
        ),
      ),
    ]),
    GroupIdentifier: v.intersect([
      RequestStringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The ID of the dimension group from which to retrieve dimension details. For dimension group <code>db.sql</code>, the group ID is <code>db.sql.id</code>. The following group ID values are valid:</p> <ul> <li> <p> <code>db.sql.id</code> for dimension group <code>db.sql</code> (Aurora and RDS only)</p> </li> <li> <p> <code>db.query.id</code> for dimension group <code>db.query</code> (DocumentDB only)</p> </li> </ul>',
        ),
      ),
    ]),
    RequestedDimensions: v.optional(
      v.intersect([
        RequestedDimensionListSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A list of dimensions to retrieve the detail data for within the given dimension group. If you don't specify this parameter, Performance Insights returns all dimension data within the specified dimension group. Specify dimension names for the following dimension groups:</p> <ul> <li> <p> <code>db.sql</code> - Specify either the full dimension name <code>db.sql.statement</code> or the short dimension name <code>statement</code> (Aurora and RDS only).</p> </li> <li> <p> <code>db.query</code> - Specify either the full dimension name <code>db.query.statement</code> or the short dimension name <code>statement</code> (DocumentDB only).</p> </li> </ul>",
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetDimensionKeyDetailsRequest' }),
)

export type GetDimensionKeyDetailsRequest = v.InferOutput<
  typeof GetDimensionKeyDetailsRequestSchema
>

export const FeatureStatusSchema = v.pipe(
  v.picklist([
    'ENABLED',
    'DISABLED',
    'UNSUPPORTED',
    'ENABLED_PENDING_REBOOT',
    'DISABLED_PENDING_REBOOT',
    'UNKNOWN',
  ]),
  v.metadata({ ref: 'FeatureStatus' }),
)

export type FeatureStatus = v.InferOutput<typeof FeatureStatusSchema>

export const FeatureMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Status: v.intersect([
          FeatureStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The status of the feature on the DB instance. Possible values include the following:</p> <ul> <li> <p> <code>ENABLED</code> - The feature is enabled on the instance.</p> </li> <li> <p> <code>DISABLED</code> - The feature is disabled on the instance.</p> </li> <li> <p> <code>UNSUPPORTED</code> - The feature isn't supported on the instance.</p> </li> <li> <p> <code>ENABLED_PENDING_REBOOT</code> - The feature is enabled on the instance but requires a reboot to take effect.</p> </li> <li> <p> <code>DISABLED_PENDING_REBOOT</code> - The feature is disabled on the instance but requires a reboot to take effect.</p> </li> <li> <p> <code>UNKNOWN</code> - The feature status couldn't be determined.</p> </li> </ul>",
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'The metadata for a feature. For example, the metadata might indicate that a feature is turned on or off on a specific DB instance.',
    ),
  ),
  v.metadata({ ref: 'FeatureMetadata' }),
)

export type FeatureMetadata = v.InferOutput<typeof FeatureMetadataSchema>

export const FeatureMetadataMapSchema = v.pipe(
  v.record(v.string(), FeatureMetadataSchema),
  v.metadata({ ref: 'FeatureMetadataMap' }),
)

export type FeatureMetadataMap = v.InferOutput<typeof FeatureMetadataMapSchema>

export const GetResourceMetadataResponseSchema = v.pipe(
  v.partial(
    v.object({
      Identifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An immutable identifier for a data source that is unique for an Amazon Web Services Region. Performance Insights gathers metrics from this data source. To use a DB instance as a data source, specify its <code>DbiResourceId</code> value. For example, specify <code>db-ABCDEFGHIJKLMNOPQRSTU1VW2X</code>. ',
          ),
        ),
      ]),
      Features: v.intersect([
        FeatureMetadataMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'The metadata for different features. For example, the metadata might indicate that a feature is turned on or off on a specific DB instance.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetResourceMetadataResponse' }),
)

export type GetResourceMetadataResponse = v.InferOutput<typeof GetResourceMetadataResponseSchema>

export const GetResourceMetadataRequestSchema = v.pipe(
  v.object({
    ServiceType: v.intersect([
      ServiceTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Web Services service for which Performance Insights returns metrics.',
        ),
      ),
    ]),
    Identifier: v.intersect([
      RequestStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'An immutable identifier for a data source that is unique for an Amazon Web Services Region. Performance Insights gathers metrics from this data source. To use a DB instance as a data source, specify its <code>DbiResourceId</code> value. For example, specify <code>db-ABCDEFGHIJKLMNOPQRSTU1VW2X</code>. ',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'GetResourceMetadataRequest' }),
)

export type GetResourceMetadataRequest = v.InferOutput<typeof GetResourceMetadataRequestSchema>

export const ResponseResourceMetricKeySchema = v.pipe(
  v.pipe(
    v.object({
      Metric: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of a Performance Insights metric to be measured.</p> <p>Valid values for <code>Metric</code> are:</p> <ul> <li> <p> <code>db.load.avg</code> - A scaled representation of the number of active sessions for the database engine.</p> </li> <li> <p> <code>db.sampledload.avg</code> - The raw number of active sessions for the database engine.</p> </li> <li> <p>The counter metrics listed in <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_PerfInsights_Counters.html#USER_PerfInsights_Counters.OS">Performance Insights operating system counters</a> in the <i>Amazon Aurora User Guide</i>.</p> </li> </ul> <p>If the number of active sessions is less than an internal Performance Insights threshold, <code>db.load.avg</code> and <code>db.sampledload.avg</code> are the same value. If the number of active sessions is greater than the internal threshold, Performance Insights samples the active sessions, with <code>db.load.avg</code> showing the scaled values, <code>db.sampledload.avg</code> showing the raw values, and <code>db.sampledload.avg</code> less than <code>db.load.avg</code>. For most use cases, you can query <code>db.load.avg</code> only. </p>',
          ),
        ),
      ]),
      Dimensions: v.optional(
        v.intersect([
          DimensionMapSchema,
          v.pipe(v.any(), v.description('The valid dimensions for the metric.')),
        ]),
      ),
    }),
    v.description(
      'An object describing a Performance Insights metric and one or more dimensions for that metric.',
    ),
  ),
  v.metadata({ ref: 'ResponseResourceMetricKey' }),
)

export type ResponseResourceMetricKey = v.InferOutput<typeof ResponseResourceMetricKeySchema>

export const DataPointSchema = v.pipe(
  v.pipe(
    v.object({
      Timestamp: v.intersect([
        ISOTimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time, in epoch format, associated with a particular <code>Value</code>.',
          ),
        ),
      ]),
      Value: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description('The actual value associated with a particular <code>Timestamp</code>.'),
        ),
      ]),
    }),
    v.description(
      'A timestamp, and a single numerical value, which together represent a measurement at a particular point in time.',
    ),
  ),
  v.metadata({ ref: 'DataPoint' }),
)

export type DataPoint = v.InferOutput<typeof DataPointSchema>

export const DataPointsListSchema = v.pipe(
  v.array(DataPointSchema),
  v.metadata({ ref: 'DataPointsList' }),
)

export type DataPointsList = v.InferOutput<typeof DataPointsListSchema>

export const MetricKeyDataPointsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Key: v.intersect([
          ResponseResourceMetricKeySchema,
          v.pipe(v.any(), v.description('The dimensions to which the data points apply.')),
        ]),
        DataPoints: v.intersect([
          DataPointsListSchema,
          v.pipe(
            v.any(),
            v.description(
              'An array of timestamp-value pairs, representing measurements over a period of time.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'A time-ordered series of data points, corresponding to a dimension of a Performance Insights metric.',
    ),
  ),
  v.metadata({ ref: 'MetricKeyDataPoints' }),
)

export type MetricKeyDataPoints = v.InferOutput<typeof MetricKeyDataPointsSchema>

export const MetricKeyDataPointsListSchema = v.pipe(
  v.array(MetricKeyDataPointsSchema),
  v.metadata({ ref: 'MetricKeyDataPointsList' }),
)

export type MetricKeyDataPointsList = v.InferOutput<typeof MetricKeyDataPointsListSchema>

export const GetResourceMetricsResponseSchema = v.pipe(
  v.partial(
    v.object({
      AlignedStartTime: v.intersect([
        ISOTimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The start time for the returned metrics, after alignment to a granular boundary (as specified by <code>PeriodInSeconds</code>). <code>AlignedStartTime</code> will be less than or equal to the value of the user-specified <code>StartTime</code>.',
          ),
        ),
      ]),
      AlignedEndTime: v.intersect([
        ISOTimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The end time for the returned metrics, after alignment to a granular boundary (as specified by <code>PeriodInSeconds</code>). <code>AlignedEndTime</code> will be greater than or equal to the value of the user-specified <code>Endtime</code>.',
          ),
        ),
      ]),
      Identifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An immutable identifier for a data source that is unique for an Amazon Web Services Region. Performance Insights gathers metrics from this data source. In the console, the identifier is shown as <i>ResourceID</i>. When you call <code>DescribeDBInstances</code>, the identifier is returned as <code>DbiResourceId</code>.',
          ),
        ),
      ]),
      MetricList: v.intersect([
        MetricKeyDataPointsListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of metric results, where each array element contains all of the data points for a particular dimension.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the token, up to the value specified by <code>MaxRecords</code>. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetResourceMetricsResponse' }),
)

export type GetResourceMetricsResponse = v.InferOutput<typeof GetResourceMetricsResponseSchema>

export const MetricQuerySchema = v.pipe(
  v.pipe(
    v.object({
      Metric: v.intersect([
        RequestStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of a Performance Insights metric to be measured.</p> <p>Valid values for <code>Metric</code> are:</p> <ul> <li> <p> <code>db.load.avg</code> - A scaled representation of the number of active sessions for the database engine.</p> </li> <li> <p> <code>db.sampledload.avg</code> - The raw number of active sessions for the database engine.</p> </li> <li> <p>The counter metrics listed in <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_PerfInsights_Counters.html#USER_PerfInsights_Counters.OS">Performance Insights operating system counters</a> in the <i>Amazon Aurora User Guide</i>.</p> </li> </ul> <p>If the number of active sessions is less than an internal Performance Insights threshold, <code>db.load.avg</code> and <code>db.sampledload.avg</code> are the same value. If the number of active sessions is greater than the internal threshold, Performance Insights samples the active sessions, with <code>db.load.avg</code> showing the scaled values, <code>db.sampledload.avg</code> showing the raw values, and <code>db.sampledload.avg</code> less than <code>db.load.avg</code>. For most use cases, you can query <code>db.load.avg</code> only.</p>',
          ),
        ),
      ]),
      GroupBy: v.optional(
        v.intersect([
          DimensionGroupSchema,
          v.pipe(
            v.any(),
            v.description(
              'A specification for how to aggregate the data points from a query result. You must specify a valid dimension group. Performance Insights will return all of the dimensions within that group, unless you provide the names of specific dimensions within that group. You can also request that Performance Insights return a limited number of values for a dimension.',
            ),
          ),
        ]),
      ),
      Filter: v.optional(
        v.intersect([
          MetricQueryFilterMapSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>One or more filters to apply in the request. Restrictions:</p> <ul> <li> <p>Any number of filters by the same dimension, as specified in the <code>GroupBy</code> parameter.</p> </li> <li> <p>A single filter for any other dimension in this dimension group.</p> </li> </ul>',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'A single query to be processed. You must provide the metric to query. If no other parameters are specified, Performance Insights returns all data points for the specified metric. Optionally, you can request that the data points be aggregated by dimension group (<code>GroupBy</code>), and return only those data points that match your criteria (<code>Filter</code>).',
    ),
  ),
  v.metadata({ ref: 'MetricQuery' }),
)

export type MetricQuery = v.InferOutput<typeof MetricQuerySchema>

export const MetricQueryListSchema = v.pipe(
  v.pipe(v.array(MetricQuerySchema), v.minLength(1), v.maxLength(15)),
  v.metadata({ ref: 'MetricQueryList' }),
)

export type MetricQueryList = v.InferOutput<typeof MetricQueryListSchema>

export const PeriodAlignmentSchema = v.pipe(
  v.picklist(['END_TIME', 'START_TIME']),
  v.metadata({ ref: 'PeriodAlignment' }),
)

export type PeriodAlignment = v.InferOutput<typeof PeriodAlignmentSchema>

export const GetResourceMetricsRequestSchema = v.pipe(
  v.object({
    ServiceType: v.intersect([
      ServiceTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Web Services service for which Performance Insights returns metrics. Valid values are as follows:</p> <ul> <li> <p> <code>RDS</code> </p> </li> <li> <p> <code>DOCDB</code> </p> </li> </ul>',
        ),
      ),
    ]),
    Identifier: v.intersect([
      RequestStringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>An immutable identifier for a data source that is unique for an Amazon Web Services Region. Performance Insights gathers metrics from this data source. In the console, the identifier is shown as <i>ResourceID</i>. When you call <code>DescribeDBInstances</code>, the identifier is returned as <code>DbiResourceId</code>.</p> <p>To use a DB instance as a data source, specify its <code>DbiResourceId</code> value. For example, specify <code>db-ABCDEFGHIJKLMNOPQRSTU1VW2X</code>.</p>',
        ),
      ),
    ]),
    MetricQueries: v.intersect([
      MetricQueryListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of one or more queries to perform. Each query must specify a Performance Insights metric, and can optionally specify aggregation and filtering criteria.',
        ),
      ),
    ]),
    StartTime: v.intersect([
      ISOTimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The date and time specifying the beginning of the requested time series query range. You can't specify a <code>StartTime</code> that is earlier than 7 days ago. By default, Performance Insights has 7 days of retention, but you can extend this range up to 2 years. The value specified is <i>inclusive</i>. Thus, the command returns data points equal to or greater than <code>StartTime</code>.</p> <p>The value for <code>StartTime</code> must be earlier than the value for <code>EndTime</code>.</p>",
        ),
      ),
    ]),
    EndTime: v.intersect([
      ISOTimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The date and time specifying the end of the requested time series query range. The value specified is <i>exclusive</i>. Thus, the command returns data points less than (but not equal to) <code>EndTime</code>.</p> <p>The value for <code>EndTime</code> must be later than the value for <code>StartTime</code>.</p>',
        ),
      ),
    ]),
    PeriodInSeconds: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The granularity, in seconds, of the data points returned from Performance Insights. A period can be as short as one second, or as long as one day (86400 seconds). Valid values are:</p> <ul> <li> <p> <code>1</code> (one second)</p> </li> <li> <p> <code>60</code> (one minute)</p> </li> <li> <p> <code>300</code> (five minutes)</p> </li> <li> <p> <code>3600</code> (one hour)</p> </li> <li> <p> <code>86400</code> (twenty-four hours)</p> </li> </ul> <p>If you don't specify <code>PeriodInSeconds</code>, then Performance Insights will choose a value for you, with a goal of returning roughly 100-200 data points in the response.</p>",
          ),
        ),
      ]),
    ),
    MaxResults: v.optional(
      v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of items to return in the response. If more items exist than the specified <code>MaxRecords</code> value, a pagination token is included in the response so that the remaining results can be retrieved. ',
          ),
        ),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the token, up to the value specified by <code>MaxRecords</code>.',
          ),
        ),
      ]),
    ),
    PeriodAlignment: v.optional(
      v.intersect([
        PeriodAlignmentSchema,
        v.pipe(
          v.any(),
          v.description(
            'The returned timestamp which is the start or end time of the time periods. The default value is <code>END_TIME</code>.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetResourceMetricsRequest' }),
)

export type GetResourceMetricsRequest = v.InferOutput<typeof GetResourceMetricsRequestSchema>

export const DimensionDetailSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Identifier: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The identifier of a dimension.')),
        ]),
      }),
    ),
    v.description('The information about a dimension.'),
  ),
  v.metadata({ ref: 'DimensionDetail' }),
)

export type DimensionDetail = v.InferOutput<typeof DimensionDetailSchema>

export const DimensionDetailListSchema = v.pipe(
  v.array(DimensionDetailSchema),
  v.metadata({ ref: 'DimensionDetailList' }),
)

export type DimensionDetailList = v.InferOutput<typeof DimensionDetailListSchema>

export const DimensionGroupDetailSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Group: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The name of the dimension group.')),
        ]),
        Dimensions: v.intersect([
          DimensionDetailListSchema,
          v.pipe(v.any(), v.description('The dimensions within a dimension group.')),
        ]),
      }),
    ),
    v.description('Information about dimensions within a dimension group.'),
  ),
  v.metadata({ ref: 'DimensionGroupDetail' }),
)

export type DimensionGroupDetail = v.InferOutput<typeof DimensionGroupDetailSchema>

export const DimensionGroupDetailListSchema = v.pipe(
  v.array(DimensionGroupDetailSchema),
  v.metadata({ ref: 'DimensionGroupDetailList' }),
)

export type DimensionGroupDetailList = v.InferOutput<typeof DimensionGroupDetailListSchema>

export const MetricDimensionGroupsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Metric: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The metric type to which the dimension information belongs.'),
          ),
        ]),
        Groups: v.intersect([
          DimensionGroupDetailListSchema,
          v.pipe(v.any(), v.description('The available dimension groups for a metric type.')),
        ]),
      }),
    ),
    v.description('The available dimension information for a metric type.'),
  ),
  v.metadata({ ref: 'MetricDimensionGroups' }),
)

export type MetricDimensionGroups = v.InferOutput<typeof MetricDimensionGroupsSchema>

export const MetricDimensionsListSchema = v.pipe(
  v.array(MetricDimensionGroupsSchema),
  v.metadata({ ref: 'MetricDimensionsList' }),
)

export type MetricDimensionsList = v.InferOutput<typeof MetricDimensionsListSchema>

export const ListAvailableResourceDimensionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      MetricDimensions: v.intersect([
        MetricDimensionsListSchema,
        v.pipe(
          v.any(),
          v.description('The dimension information returned for requested metric types.'),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the token, up to the value specified by <code>MaxRecords</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListAvailableResourceDimensionsResponse' }),
)

export type ListAvailableResourceDimensionsResponse = v.InferOutput<
  typeof ListAvailableResourceDimensionsResponseSchema
>

export const DimensionsMetricListSchema = v.pipe(
  v.pipe(v.array(RequestStringSchema), v.minLength(1), v.maxLength(5)),
  v.metadata({ ref: 'DimensionsMetricList' }),
)

export type DimensionsMetricList = v.InferOutput<typeof DimensionsMetricListSchema>

export const ListAvailableResourceDimensionsRequestSchema = v.pipe(
  v.object({
    ServiceType: v.intersect([
      ServiceTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Web Services service for which Performance Insights returns metrics.',
        ),
      ),
    ]),
    Identifier: v.intersect([
      RequestStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'An immutable identifier for a data source that is unique within an Amazon Web Services Region. Performance Insights gathers metrics from this data source. To use an Amazon RDS DB instance as a data source, specify its <code>DbiResourceId</code> value. For example, specify <code>db-ABCDEFGHIJKLMNOPQRSTU1VWZ</code>. ',
        ),
      ),
    ]),
    Metrics: v.intersect([
      DimensionsMetricListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The types of metrics for which to retrieve dimensions. Valid values include <code>db.load</code>.',
        ),
      ),
    ]),
    MaxResults: v.optional(
      v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of items to return in the response. If more items exist than the specified <code>MaxRecords</code> value, a pagination token is included in the response so that the remaining results can be retrieved.',
          ),
        ),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the token, up to the value specified by <code>MaxRecords</code>. ',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListAvailableResourceDimensionsRequest' }),
)

export type ListAvailableResourceDimensionsRequest = v.InferOutput<
  typeof ListAvailableResourceDimensionsRequestSchema
>

export const DescriptionSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
  v.metadata({ ref: 'Description' }),
)

export type Description = v.InferOutput<typeof DescriptionSchema>

export const ResponseResourceMetricSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Metric: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The full name of the metric.')),
        ]),
        Description: v.intersect([
          DescriptionSchema,
          v.pipe(v.any(), v.description('The description of the metric.')),
        ]),
        Unit: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The unit of the metric.')),
        ]),
      }),
    ),
    v.description('An object that contains the full name, description, and unit of a metric. '),
  ),
  v.metadata({ ref: 'ResponseResourceMetric' }),
)

export type ResponseResourceMetric = v.InferOutput<typeof ResponseResourceMetricSchema>

export const ResponseResourceMetricListSchema = v.pipe(
  v.array(ResponseResourceMetricSchema),
  v.metadata({ ref: 'ResponseResourceMetricList' }),
)

export type ResponseResourceMetricList = v.InferOutput<typeof ResponseResourceMetricListSchema>

export const ListAvailableResourceMetricsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Metrics: v.intersect([
        ResponseResourceMetricListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of metrics available to query. Each array element contains the full name, description, and unit of the metric. ',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A pagination token that indicates the response didn’t return all available records because <code>MaxRecords</code> was specified in the previous request. To get the remaining records, specify <code>NextToken</code> in a separate request with this value. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListAvailableResourceMetricsResponse' }),
)

export type ListAvailableResourceMetricsResponse = v.InferOutput<
  typeof ListAvailableResourceMetricsResponseSchema
>

export const MetricTypeListSchema = v.pipe(
  v.array(RequestStringSchema),
  v.metadata({ ref: 'MetricTypeList' }),
)

export type MetricTypeList = v.InferOutput<typeof MetricTypeListSchema>

export const ListAvailableResourceMetricsRequestSchema = v.pipe(
  v.object({
    ServiceType: v.intersect([
      ServiceTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Web Services service for which Performance Insights returns metrics.',
        ),
      ),
    ]),
    Identifier: v.intersect([
      RequestStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'An immutable identifier for a data source that is unique within an Amazon Web Services Region. Performance Insights gathers metrics from this data source. To use an Amazon RDS DB instance as a data source, specify its <code>DbiResourceId</code> value. For example, specify <code>db-ABCDEFGHIJKLMNOPQRSTU1VWZ</code>. ',
        ),
      ),
    ]),
    MetricTypes: v.intersect([
      MetricTypeListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The types of metrics to return in the response. Valid values in the array include the following:</p> <ul> <li> <p> <code>os</code> (OS counter metrics) - All engines</p> </li> <li> <p> <code>db</code> (DB load metrics) - All engines except for Amazon DocumentDB</p> </li> <li> <p> <code>db.sql.stats</code> (per-SQL metrics) - All engines except for Amazon DocumentDB</p> </li> <li> <p> <code>db.sql_tokenized.stats</code> (per-SQL digest metrics) - All engines except for Amazon DocumentDB</p> </li> </ul>',
        ),
      ),
    ]),
    NextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the token, up to the value specified by <code>MaxRecords</code>. ',
          ),
        ),
      ]),
    ),
    MaxResults: v.optional(
      v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of items to return. If the <code>MaxRecords</code> value is less than the number of existing items, the response includes a pagination token. ',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListAvailableResourceMetricsRequest' }),
)

export type ListAvailableResourceMetricsRequest = v.InferOutput<
  typeof ListAvailableResourceMetricsRequestSchema
>

export const XAmzContentSha256ParamsSchema = resolver(v.string())
export const XAmzDateParamsSchema = resolver(v.string())
export const XAmzAlgorithmParamsSchema = resolver(v.string())
export const XAmzCredentialParamsSchema = resolver(v.string())
export const XAmzSecurityTokenParamsSchema = resolver(v.string())
export const XAmzSignatureParamsSchema = resolver(v.string())
export const XAmzSignedHeadersParamsSchema = resolver(v.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
