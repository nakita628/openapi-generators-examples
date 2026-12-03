import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const ISOTimestampSchema = Type.String({ ref: 'ISOTimestamp', format: 'date-time' })

export type ISOTimestamp = Static<typeof ISOTimestampSchema>

export const RequestStringSchema = Type.String({
  ref: 'RequestString',
  pattern: '.*\\S.*',
  minLength: 0,
  maxLength: 256,
})

export type RequestString = Static<typeof RequestStringSchema>

export const DimensionMapSchema = Type.Record(Type.String(), RequestStringSchema, {
  ref: 'DimensionMap',
})

export type DimensionMap = Static<typeof DimensionMapSchema>

export const ResponsePartitionKeySchema = Type.Object(
  {
    Dimensions: Type.Intersect([
      DimensionMapSchema,
      Type.Any({ description: 'A dimension map that contains the dimensions for this partition.' }),
    ]),
  },
  {
    ref: 'ResponsePartitionKey',
    description:
      'If <code>PartitionBy</code> was specified in a <code>DescribeDimensionKeys</code> request, the dimensions are returned in an array. Each element in the array specifies one dimension. ',
  },
)

export type ResponsePartitionKey = Static<typeof ResponsePartitionKeySchema>

export const ResponsePartitionKeyListSchema = Type.Array(ResponsePartitionKeySchema, {
  ref: 'ResponsePartitionKeyList',
})

export type ResponsePartitionKeyList = Static<typeof ResponsePartitionKeyListSchema>

export const DoubleSchema = Type.Number({ ref: 'Double' })

export type Double = Static<typeof DoubleSchema>

export const AdditionalMetricsMapSchema = Type.Record(Type.String(), DoubleSchema, {
  ref: 'AdditionalMetricsMap',
})

export type AdditionalMetricsMap = Static<typeof AdditionalMetricsMapSchema>

export const MetricValuesListSchema = Type.Array(DoubleSchema, { ref: 'MetricValuesList' })

export type MetricValuesList = Static<typeof MetricValuesListSchema>

export const DimensionKeyDescriptionSchema = Type.Object(
  {
    Dimensions: Type.Optional(
      Type.Intersect([
        DimensionMapSchema,
        Type.Any({ description: 'A map of name-value pairs for the dimensions in the group.' }),
      ]),
    ),
    Total: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description:
            'The aggregated metric value for the dimensions, over the requested time range.',
        }),
      ]),
    ),
    AdditionalMetrics: Type.Optional(
      Type.Intersect([
        AdditionalMetricsMapSchema,
        Type.Any({ description: 'A map that contains the value for each additional metric.' }),
      ]),
    ),
    Partitions: Type.Optional(
      Type.Intersect([
        MetricValuesListSchema,
        Type.Any({
          description:
            'If <code>PartitionBy</code> was specified, <code>PartitionKeys</code> contains the dimensions that were.',
        }),
      ]),
    ),
  },
  {
    ref: 'DimensionKeyDescription',
    description:
      'An object that includes the requested dimension key values and aggregated metric values within a dimension group.',
  },
)

export type DimensionKeyDescription = Static<typeof DimensionKeyDescriptionSchema>

export const DimensionKeyDescriptionListSchema = Type.Array(DimensionKeyDescriptionSchema, {
  ref: 'DimensionKeyDescriptionList',
})

export type DimensionKeyDescriptionList = Static<typeof DimensionKeyDescriptionListSchema>

export const NextTokenSchema = Type.String({
  ref: 'NextToken',
  pattern: '[\\s\\S]*',
  minLength: 1,
  maxLength: 8192,
})

export type NextToken = Static<typeof NextTokenSchema>

export const DescribeDimensionKeysResponseSchema = Type.Object(
  {
    AlignedStartTime: Type.Optional(
      Type.Intersect([
        ISOTimestampSchema,
        Type.Any({
          description:
            'The start time for the returned dimension keys, after alignment to a granular boundary (as specified by <code>PeriodInSeconds</code>). <code>AlignedStartTime</code> will be less than or equal to the value of the user-specified <code>StartTime</code>. ',
        }),
      ]),
    ),
    AlignedEndTime: Type.Optional(
      Type.Intersect([
        ISOTimestampSchema,
        Type.Any({
          description:
            'The end time for the returned dimension keys, after alignment to a granular boundary (as specified by <code>PeriodInSeconds</code>). <code>AlignedEndTime</code> will be greater than or equal to the value of the user-specified <code>Endtime</code>. ',
        }),
      ]),
    ),
    PartitionKeys: Type.Optional(
      Type.Intersect([
        ResponsePartitionKeyListSchema,
        Type.Any({
          description:
            'If <code>PartitionBy</code> was present in the request, <code>PartitionKeys</code> contains the breakdown of dimension keys by the specified partitions. ',
        }),
      ]),
    ),
    Keys: Type.Optional(
      Type.Intersect([
        DimensionKeyDescriptionListSchema,
        Type.Any({ description: 'The dimension keys that were requested.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A pagination token that indicates the response didn’t return all available records because <code>MaxRecords</code> was specified in the previous request. To get the remaining records, specify <code>NextToken</code> in a separate request with this value. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeDimensionKeysResponse' },
)

export type DescribeDimensionKeysResponse = Static<typeof DescribeDimensionKeysResponseSchema>

export const ServiceTypeSchema = Type.Union([Type.Literal('RDS'), Type.Literal('DOCDB')], {
  ref: 'ServiceType',
})

export type ServiceType = Static<typeof ServiceTypeSchema>

export const IntegerSchema = Type.Integer({ ref: 'Integer' })

export type Integer = Static<typeof IntegerSchema>

export const RequestStringListSchema = Type.Array(RequestStringSchema, {
  ref: 'RequestStringList',
  minItems: 1,
  maxItems: 10,
})

export type RequestStringList = Static<typeof RequestStringListSchema>

export const LimitSchema = Type.Integer({ ref: 'Limit', minimum: 1, maximum: 25 })

export type Limit = Static<typeof LimitSchema>

export const DimensionGroupSchema = Type.Object(
  {
    Group: Type.Intersect([
      RequestStringSchema,
      Type.Any({
        description:
          '<p>The name of the dimension group. Valid values are as follows:</p> <ul> <li> <p> <code>db</code> - The name of the database to which the client is connected. The following values are permitted:</p> <ul> <li> <p>Aurora PostgreSQL</p> </li> <li> <p>Amazon RDS PostgreSQL</p> </li> <li> <p>Aurora MySQL</p> </li> <li> <p>Amazon RDS MySQL</p> </li> <li> <p>Amazon RDS MariaDB</p> </li> <li> <p>Amazon DocumentDB</p> </li> </ul> </li> <li> <p> <code>db.application</code> - The name of the application that is connected to the database. The following values are permitted:</p> <ul> <li> <p>Aurora PostgreSQL</p> </li> <li> <p>Amazon RDS PostgreSQL</p> </li> <li> <p>Amazon DocumentDB</p> </li> </ul> </li> <li> <p> <code>db.host</code> - The host name of the connected client (all engines).</p> </li> <li> <p> <code>db.query</code> - The query that is currently running (only Amazon DocumentDB).</p> </li> <li> <p> <code>db.query_tokenized</code> - The digest query (only Amazon DocumentDB).</p> </li> <li> <p> <code>db.session_type</code> - The type of the current session (only Aurora PostgreSQL and RDS PostgreSQL).</p> </li> <li> <p> <code>db.sql</code> - The text of the SQL statement that is currently running (all engines except Amazon DocumentDB).</p> </li> <li> <p> <code>db.sql_tokenized</code> - The SQL digest (all engines except Amazon DocumentDB).</p> </li> <li> <p> <code>db.user</code> - The user logged in to the database (all engines except Amazon DocumentDB).</p> </li> <li> <p> <code>db.wait_event</code> - The event for which the database backend is waiting (all engines except Amazon DocumentDB).</p> </li> <li> <p> <code>db.wait_event_type</code> - The type of event for which the database backend is waiting (all engines except Amazon DocumentDB).</p> </li> <li> <p> <code>db.wait_state</code> - The event for which the database backend is waiting (only Amazon DocumentDB).</p> </li> </ul>',
      }),
    ]),
    Dimensions: Type.Optional(
      Type.Intersect([
        RequestStringListSchema,
        Type.Any({
          description:
            "<p>A list of specific dimensions from a dimension group. If this parameter is not present, then it signifies that all of the dimensions in the group were requested, or are present in the response.</p> <p>Valid values for elements in the <code>Dimensions</code> array are:</p> <ul> <li> <p> <code>db.application.name</code> - The name of the application that is connected to the database. Valid values are as follows: </p> <ul> <li> <p>Aurora PostgreSQL</p> </li> <li> <p>Amazon RDS PostgreSQL</p> </li> <li> <p>Amazon DocumentDB</p> </li> </ul> </li> <li> <p> <code>db.host.id</code> - The host ID of the connected client (all engines).</p> </li> <li> <p> <code>db.host.name</code> - The host name of the connected client (all engines).</p> </li> <li> <p> <code>db.name</code> - The name of the database to which the client is connected. Valid values are as follows:</p> <ul> <li> <p>Aurora PostgreSQL</p> </li> <li> <p>Amazon RDS PostgreSQL</p> </li> <li> <p>Aurora MySQL</p> </li> <li> <p>Amazon RDS MySQL</p> </li> <li> <p>Amazon RDS MariaDB</p> </li> <li> <p>Amazon DocumentDB</p> </li> </ul> </li> <li> <p> <code>db.query.id</code> - The query ID generated by Performance Insights (only Amazon DocumentDB).</p> </li> <li> <p> <code>db.query.db_id</code> - The query ID generated by the database (only Amazon DocumentDB).</p> </li> <li> <p> <code>db.query.statement</code> - The text of the query that is being run (only Amazon DocumentDB).</p> </li> <li> <p> <code>db.query.tokenized_id</code> </p> </li> <li> <p> <code>db.query.tokenized.id</code> - The query digest ID generated by Performance Insights (only Amazon DocumentDB).</p> </li> <li> <p> <code>db.query.tokenized.db_id</code> - The query digest ID generated by Performance Insights (only Amazon DocumentDB).</p> </li> <li> <p> <code>db.query.tokenized.statement</code> - The text of the query digest (only Amazon DocumentDB).</p> </li> <li> <p> <code>db.session_type.name</code> - The type of the current session (only Amazon DocumentDB).</p> </li> <li> <p> <code>db.sql.id</code> - The hash of the full, non-tokenized SQL statement generated by Performance Insights (all engines except Amazon DocumentDB).</p> </li> <li> <p> <code>db.sql.db_id</code> - Either the SQL ID generated by the database engine, or a value generated by Performance Insights that begins with <code>pi-</code> (all engines except Amazon DocumentDB).</p> </li> <li> <p> <code>db.sql.statement</code> - The full text of the SQL statement that is running, as in <code>SELECT * FROM employees</code> (all engines except Amazon DocumentDB)</p> </li> <li> <p> <code>db.sql.tokenized_id</code> </p> </li> <li> <p> <code>db.sql_tokenized.id</code> - The hash of the SQL digest generated by Performance Insights (all engines except Amazon DocumentDB). In the console, <code>db.sql_tokenized.id</code> is called the Support ID because Amazon Web Services Support can look at this data to help you troubleshoot database issues.</p> </li> <li> <p> <code>db.sql_tokenized.db_id</code> - Either the native database ID used to refer to the SQL statement, or a synthetic ID such as <code>pi-2372568224</code> that Performance Insights generates if the native database ID isn't available (all engines except Amazon DocumentDB).</p> </li> <li> <p> <code>db.sql_tokenized.statement</code> - The text of the SQL digest, as in <code>SELECT * FROM employees WHERE employee_id = ?</code> (all engines except Amazon DocumentDB)</p> </li> <li> <p> <code>db.user.id</code> - The ID of the user logged in to the database (all engines except Amazon DocumentDB).</p> </li> <li> <p> <code>db.user.name</code> - The name of the user logged in to the database (all engines except Amazon DocumentDB).</p> </li> <li> <p> <code>db.wait_event.name</code> - The event for which the backend is waiting (all engines except Amazon DocumentDB).</p> </li> <li> <p> <code>db.wait_event.type</code> - The type of event for which the backend is waiting (all engines except Amazon DocumentDB).</p> </li> <li> <p> <code>db.wait_event_type.name</code> - The name of the event type for which the backend is waiting (all engines except Amazon DocumentDB).</p> </li> <li> <p> <code>db.wait_state.name</code> - The event for which the backend is waiting (only Amazon DocumentDB).</p> </li> </ul>",
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        LimitSchema,
        Type.Any({ description: 'The maximum number of items to fetch for this dimension group.' }),
      ]),
    ),
  },
  {
    ref: 'DimensionGroup',
    description:
      '<p>A logical grouping of Performance Insights metrics for a related subject area. For example, the <code>db.sql</code> dimension group consists of the following dimensions:</p> <ul> <li> <p> <code>db.sql.id</code> - The hash of a running SQL statement, generated by Performance Insights.</p> </li> <li> <p> <code>db.sql.db_id</code> - Either the SQL ID generated by the database engine, or a value generated by Performance Insights that begins with <code>pi-</code>.</p> </li> <li> <p> <code>db.sql.statement</code> - The full text of the SQL statement that is running, for example, <code>SELECT * FROM employees</code>.</p> </li> <li> <p> <code>db.sql_tokenized.id</code> - The hash of the SQL digest generated by Performance Insights.</p> </li> </ul> <note> <p>Each response element returns a maximum of 500 bytes. For larger elements, such as SQL statements, only the first 500 bytes are returned.</p> </note>',
  },
)

export type DimensionGroup = Static<typeof DimensionGroupSchema>

export const AdditionalMetricsListSchema = Type.Array(RequestStringSchema, {
  ref: 'AdditionalMetricsList',
  minItems: 1,
  maxItems: 30,
})

export type AdditionalMetricsList = Static<typeof AdditionalMetricsListSchema>

export const MetricQueryFilterMapSchema = Type.Record(Type.String(), RequestStringSchema, {
  ref: 'MetricQueryFilterMap',
})

export type MetricQueryFilterMap = Static<typeof MetricQueryFilterMapSchema>

export const MaxResultsSchema = Type.Integer({ ref: 'MaxResults', minimum: 0, maximum: 25 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const DescribeDimensionKeysRequestSchema = Type.Object(
  {
    ServiceType: Type.Intersect([
      ServiceTypeSchema,
      Type.Any({
        description:
          '<p>The Amazon Web Services service for which Performance Insights will return metrics. Valid values are as follows:</p> <ul> <li> <p> <code>RDS</code> </p> </li> <li> <p> <code>DOCDB</code> </p> </li> </ul>',
      }),
    ]),
    Identifier: Type.Intersect([
      RequestStringSchema,
      Type.Any({
        description:
          '<p>An immutable, Amazon Web Services Region-unique identifier for a data source. Performance Insights gathers metrics from this data source.</p> <p>To use an Amazon RDS instance as a data source, you specify its <code>DbiResourceId</code> value. For example, specify <code>db-FAIHNTYBKTGAUSUZQYPDS2GW4A</code>. </p>',
      }),
    ]),
    StartTime: Type.Intersect([
      ISOTimestampSchema,
      Type.Any({
        description:
          '<p>The date and time specifying the beginning of the requested time series data. You must specify a <code>StartTime</code> within the past 7 days. The value specified is <i>inclusive</i>, which means that data points equal to or greater than <code>StartTime</code> are returned. </p> <p>The value for <code>StartTime</code> must be earlier than the value for <code>EndTime</code>. </p>',
      }),
    ]),
    EndTime: Type.Intersect([
      ISOTimestampSchema,
      Type.Any({
        description:
          '<p>The date and time specifying the end of the requested time series data. The value specified is <i>exclusive</i>, which means that data points less than (but not equal to) <code>EndTime</code> are returned.</p> <p>The value for <code>EndTime</code> must be later than the value for <code>StartTime</code>.</p>',
      }),
    ]),
    Metric: Type.Intersect([
      RequestStringSchema,
      Type.Any({
        description:
          '<p>The name of a Performance Insights metric to be measured.</p> <p>Valid values for <code>Metric</code> are:</p> <ul> <li> <p> <code>db.load.avg</code> - A scaled representation of the number of active sessions for the database engine. </p> </li> <li> <p> <code>db.sampledload.avg</code> - The raw number of active sessions for the database engine. </p> </li> </ul> <p>If the number of active sessions is less than an internal Performance Insights threshold, <code>db.load.avg</code> and <code>db.sampledload.avg</code> are the same value. If the number of active sessions is greater than the internal threshold, Performance Insights samples the active sessions, with <code>db.load.avg</code> showing the scaled values, <code>db.sampledload.avg</code> showing the raw values, and <code>db.sampledload.avg</code> less than <code>db.load.avg</code>. For most use cases, you can query <code>db.load.avg</code> only. </p>',
      }),
    ]),
    PeriodInSeconds: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            "<p>The granularity, in seconds, of the data points returned from Performance Insights. A period can be as short as one second, or as long as one day (86400 seconds). Valid values are: </p> <ul> <li> <p> <code>1</code> (one second)</p> </li> <li> <p> <code>60</code> (one minute)</p> </li> <li> <p> <code>300</code> (five minutes)</p> </li> <li> <p> <code>3600</code> (one hour)</p> </li> <li> <p> <code>86400</code> (twenty-four hours)</p> </li> </ul> <p>If you don't specify <code>PeriodInSeconds</code>, then Performance Insights chooses a value for you, with a goal of returning roughly 100-200 data points in the response. </p>",
        }),
      ]),
    ),
    GroupBy: Type.Intersect([
      DimensionGroupSchema,
      Type.Any({
        description:
          'A specification for how to aggregate the data points from a query result. You must specify a valid dimension group. Performance Insights returns all dimensions within this group, unless you provide the names of specific dimensions within this group. You can also request that Performance Insights return a limited number of values for a dimension. ',
      }),
    ]),
    AdditionalMetrics: Type.Optional(
      Type.Intersect([
        AdditionalMetricsListSchema,
        Type.Any({
          description:
            'Additional metrics for the top <code>N</code> dimension keys. If the specified dimension group in the <code>GroupBy</code> parameter is <code>db.sql_tokenized</code>, you can specify per-SQL metrics to get the values for the top <code>N</code> SQL digests. The response syntax is as follows: <code>"AdditionalMetrics" : { "<i>string</i>" : "<i>string</i>" }</code>. ',
        }),
      ]),
    ),
    PartitionBy: Type.Optional(
      Type.Intersect([
        DimensionGroupSchema,
        Type.Any({
          description:
            'For each dimension specified in <code>GroupBy</code>, specify a secondary dimension to further subdivide the partition keys in the response. ',
        }),
      ]),
    ),
    Filter: Type.Optional(
      Type.Intersect([
        MetricQueryFilterMapSchema,
        Type.Any({
          description:
            '<p>One or more filters to apply in the request. Restrictions:</p> <ul> <li> <p>Any number of filters by the same dimension, as specified in the <code>GroupBy</code> or <code>Partition</code> parameters.</p> </li> <li> <p>A single filter for any other dimension in this dimension group.</p> </li> </ul>',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of items to return in the response. If more items exist than the specified <code>MaxRecords</code> value, a pagination token is included in the response so that the remaining results can be retrieved. ',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the token, up to the value specified by <code>MaxRecords</code>.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeDimensionKeysRequest' },
)

export type DescribeDimensionKeysRequest = Static<typeof DescribeDimensionKeysRequestSchema>

export const InvalidArgumentExceptionSchema = Type.Any({ ref: 'InvalidArgumentException' })

export type InvalidArgumentException = Static<typeof InvalidArgumentExceptionSchema>

export const InternalServiceErrorSchema = Type.Any({ ref: 'InternalServiceError' })

export type InternalServiceError = Static<typeof InternalServiceErrorSchema>

export const NotAuthorizedExceptionSchema = Type.Any({ ref: 'NotAuthorizedException' })

export type NotAuthorizedException = Static<typeof NotAuthorizedExceptionSchema>

export const StringSchema = Type.String({
  ref: 'String',
  pattern: '.*\\S.*',
  minLength: 0,
  maxLength: 256,
})

export type String = Static<typeof StringSchema>

export const DetailStatusSchema = Type.Union(
  [Type.Literal('AVAILABLE'), Type.Literal('PROCESSING'), Type.Literal('UNAVAILABLE')],
  { ref: 'DetailStatus' },
)

export type DetailStatus = Static<typeof DetailStatusSchema>

export const DimensionKeyDetailSchema = Type.Object(
  {
    Value: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The value of the dimension detail data. Depending on the return status, this value is either the full or truncated SQL query for the following dimensions:</p> <ul> <li> <p> <code>db.query.statement</code> (Amazon DocumentDB)</p> </li> <li> <p> <code>db.sql.statement</code> (Amazon RDS and Aurora)</p> </li> </ul>',
        }),
      ]),
    ),
    Dimension: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The full name of the dimension. The full name includes the group name and key name. The following values are valid:</p> <ul> <li> <p> <code>db.query.statement</code> (Amazon DocumentDB)</p> </li> <li> <p> <code>db.sql.statement</code> (Amazon RDS and Aurora)</p> </li> </ul>',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        DetailStatusSchema,
        Type.Any({
          description:
            "<p>The status of the dimension detail data. Possible values include the following:</p> <ul> <li> <p> <code>AVAILABLE</code> - The dimension detail data is ready to be retrieved.</p> </li> <li> <p> <code>PROCESSING</code> - The dimension detail data isn't ready to be retrieved because more processing time is required. If the requested detail data has the status <code>PROCESSING</code>, Performance Insights returns the truncated query.</p> </li> <li> <p> <code>UNAVAILABLE</code> - The dimension detail data could not be collected successfully.</p> </li> </ul>",
        }),
      ]),
    ),
  },
  {
    ref: 'DimensionKeyDetail',
    description: 'An object that describes the details for a specified dimension.',
  },
)

export type DimensionKeyDetail = Static<typeof DimensionKeyDetailSchema>

export const DimensionKeyDetailListSchema = Type.Array(DimensionKeyDetailSchema, {
  ref: 'DimensionKeyDetailList',
})

export type DimensionKeyDetailList = Static<typeof DimensionKeyDetailListSchema>

export const GetDimensionKeyDetailsResponseSchema = Type.Object(
  {
    Dimensions: Type.Optional(
      Type.Intersect([
        DimensionKeyDetailListSchema,
        Type.Any({ description: 'The details for the requested dimensions.' }),
      ]),
    ),
  },
  { ref: 'GetDimensionKeyDetailsResponse' },
)

export type GetDimensionKeyDetailsResponse = Static<typeof GetDimensionKeyDetailsResponseSchema>

export const IdentifierStringSchema = Type.String({
  ref: 'IdentifierString',
  pattern: '^db-[a-zA-Z0-9-]*$',
  minLength: 0,
  maxLength: 256,
})

export type IdentifierString = Static<typeof IdentifierStringSchema>

export const RequestedDimensionListSchema = Type.Array(RequestStringSchema, {
  ref: 'RequestedDimensionList',
  minItems: 1,
  maxItems: 10,
})

export type RequestedDimensionList = Static<typeof RequestedDimensionListSchema>

export const GetDimensionKeyDetailsRequestSchema = Type.Object(
  {
    ServiceType: Type.Intersect([
      ServiceTypeSchema,
      Type.Any({
        description:
          'The Amazon Web Services service for which Performance Insights returns data. The only valid value is <code>RDS</code>.',
      }),
    ]),
    Identifier: Type.Intersect([
      IdentifierStringSchema,
      Type.Any({
        description:
          'The ID for a data source from which to gather dimension data. This ID must be immutable and unique within an Amazon Web Services Region. When a DB instance is the data source, specify its <code>DbiResourceId</code> value. For example, specify <code>db-ABCDEFGHIJKLMNOPQRSTU1VW2X</code>. ',
      }),
    ]),
    Group: Type.Intersect([
      RequestStringSchema,
      Type.Any({
        description:
          '<p>The name of the dimension group. Performance Insights searches the specified group for the dimension group ID. The following group name values are valid:</p> <ul> <li> <p> <code>db.query</code> (Amazon DocumentDB only)</p> </li> <li> <p> <code>db.sql</code> (Amazon RDS and Aurora only)</p> </li> </ul>',
      }),
    ]),
    GroupIdentifier: Type.Intersect([
      RequestStringSchema,
      Type.Any({
        description:
          '<p>The ID of the dimension group from which to retrieve dimension details. For dimension group <code>db.sql</code>, the group ID is <code>db.sql.id</code>. The following group ID values are valid:</p> <ul> <li> <p> <code>db.sql.id</code> for dimension group <code>db.sql</code> (Aurora and RDS only)</p> </li> <li> <p> <code>db.query.id</code> for dimension group <code>db.query</code> (DocumentDB only)</p> </li> </ul>',
      }),
    ]),
    RequestedDimensions: Type.Optional(
      Type.Intersect([
        RequestedDimensionListSchema,
        Type.Any({
          description:
            "<p>A list of dimensions to retrieve the detail data for within the given dimension group. If you don't specify this parameter, Performance Insights returns all dimension data within the specified dimension group. Specify dimension names for the following dimension groups:</p> <ul> <li> <p> <code>db.sql</code> - Specify either the full dimension name <code>db.sql.statement</code> or the short dimension name <code>statement</code> (Aurora and RDS only).</p> </li> <li> <p> <code>db.query</code> - Specify either the full dimension name <code>db.query.statement</code> or the short dimension name <code>statement</code> (DocumentDB only).</p> </li> </ul>",
        }),
      ]),
    ),
  },
  { ref: 'GetDimensionKeyDetailsRequest' },
)

export type GetDimensionKeyDetailsRequest = Static<typeof GetDimensionKeyDetailsRequestSchema>

export const FeatureStatusSchema = Type.Union(
  [
    Type.Literal('ENABLED'),
    Type.Literal('DISABLED'),
    Type.Literal('UNSUPPORTED'),
    Type.Literal('ENABLED_PENDING_REBOOT'),
    Type.Literal('DISABLED_PENDING_REBOOT'),
    Type.Literal('UNKNOWN'),
  ],
  { ref: 'FeatureStatus' },
)

export type FeatureStatus = Static<typeof FeatureStatusSchema>

export const FeatureMetadataSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.Intersect([
        FeatureStatusSchema,
        Type.Any({
          description:
            "<p>The status of the feature on the DB instance. Possible values include the following:</p> <ul> <li> <p> <code>ENABLED</code> - The feature is enabled on the instance.</p> </li> <li> <p> <code>DISABLED</code> - The feature is disabled on the instance.</p> </li> <li> <p> <code>UNSUPPORTED</code> - The feature isn't supported on the instance.</p> </li> <li> <p> <code>ENABLED_PENDING_REBOOT</code> - The feature is enabled on the instance but requires a reboot to take effect.</p> </li> <li> <p> <code>DISABLED_PENDING_REBOOT</code> - The feature is disabled on the instance but requires a reboot to take effect.</p> </li> <li> <p> <code>UNKNOWN</code> - The feature status couldn't be determined.</p> </li> </ul>",
        }),
      ]),
    ),
  },
  {
    ref: 'FeatureMetadata',
    description:
      'The metadata for a feature. For example, the metadata might indicate that a feature is turned on or off on a specific DB instance.',
  },
)

export type FeatureMetadata = Static<typeof FeatureMetadataSchema>

export const FeatureMetadataMapSchema = Type.Record(Type.String(), FeatureMetadataSchema, {
  ref: 'FeatureMetadataMap',
})

export type FeatureMetadataMap = Static<typeof FeatureMetadataMapSchema>

export const GetResourceMetadataResponseSchema = Type.Object(
  {
    Identifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An immutable identifier for a data source that is unique for an Amazon Web Services Region. Performance Insights gathers metrics from this data source. To use a DB instance as a data source, specify its <code>DbiResourceId</code> value. For example, specify <code>db-ABCDEFGHIJKLMNOPQRSTU1VW2X</code>. ',
        }),
      ]),
    ),
    Features: Type.Optional(
      Type.Intersect([
        FeatureMetadataMapSchema,
        Type.Any({
          description:
            'The metadata for different features. For example, the metadata might indicate that a feature is turned on or off on a specific DB instance.',
        }),
      ]),
    ),
  },
  { ref: 'GetResourceMetadataResponse' },
)

export type GetResourceMetadataResponse = Static<typeof GetResourceMetadataResponseSchema>

export const GetResourceMetadataRequestSchema = Type.Object(
  {
    ServiceType: Type.Intersect([
      ServiceTypeSchema,
      Type.Any({
        description:
          'The Amazon Web Services service for which Performance Insights returns metrics.',
      }),
    ]),
    Identifier: Type.Intersect([
      RequestStringSchema,
      Type.Any({
        description:
          'An immutable identifier for a data source that is unique for an Amazon Web Services Region. Performance Insights gathers metrics from this data source. To use a DB instance as a data source, specify its <code>DbiResourceId</code> value. For example, specify <code>db-ABCDEFGHIJKLMNOPQRSTU1VW2X</code>. ',
      }),
    ]),
  },
  { ref: 'GetResourceMetadataRequest' },
)

export type GetResourceMetadataRequest = Static<typeof GetResourceMetadataRequestSchema>

export const ResponseResourceMetricKeySchema = Type.Object(
  {
    Metric: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The name of a Performance Insights metric to be measured.</p> <p>Valid values for <code>Metric</code> are:</p> <ul> <li> <p> <code>db.load.avg</code> - A scaled representation of the number of active sessions for the database engine.</p> </li> <li> <p> <code>db.sampledload.avg</code> - The raw number of active sessions for the database engine.</p> </li> <li> <p>The counter metrics listed in <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_PerfInsights_Counters.html#USER_PerfInsights_Counters.OS">Performance Insights operating system counters</a> in the <i>Amazon Aurora User Guide</i>.</p> </li> </ul> <p>If the number of active sessions is less than an internal Performance Insights threshold, <code>db.load.avg</code> and <code>db.sampledload.avg</code> are the same value. If the number of active sessions is greater than the internal threshold, Performance Insights samples the active sessions, with <code>db.load.avg</code> showing the scaled values, <code>db.sampledload.avg</code> showing the raw values, and <code>db.sampledload.avg</code> less than <code>db.load.avg</code>. For most use cases, you can query <code>db.load.avg</code> only. </p>',
      }),
    ]),
    Dimensions: Type.Optional(
      Type.Intersect([
        DimensionMapSchema,
        Type.Any({ description: 'The valid dimensions for the metric.' }),
      ]),
    ),
  },
  {
    ref: 'ResponseResourceMetricKey',
    description:
      'An object describing a Performance Insights metric and one or more dimensions for that metric.',
  },
)

export type ResponseResourceMetricKey = Static<typeof ResponseResourceMetricKeySchema>

export const DataPointSchema = Type.Object(
  {
    Timestamp: Type.Intersect([
      ISOTimestampSchema,
      Type.Any({
        description: 'The time, in epoch format, associated with a particular <code>Value</code>.',
      }),
    ]),
    Value: Type.Intersect([
      DoubleSchema,
      Type.Any({
        description: 'The actual value associated with a particular <code>Timestamp</code>.',
      }),
    ]),
  },
  {
    ref: 'DataPoint',
    description:
      'A timestamp, and a single numerical value, which together represent a measurement at a particular point in time.',
  },
)

export type DataPoint = Static<typeof DataPointSchema>

export const DataPointsListSchema = Type.Array(DataPointSchema, { ref: 'DataPointsList' })

export type DataPointsList = Static<typeof DataPointsListSchema>

export const MetricKeyDataPointsSchema = Type.Object(
  {
    Key: Type.Optional(
      Type.Intersect([
        ResponseResourceMetricKeySchema,
        Type.Any({ description: 'The dimensions to which the data points apply.' }),
      ]),
    ),
    DataPoints: Type.Optional(
      Type.Intersect([
        DataPointsListSchema,
        Type.Any({
          description:
            'An array of timestamp-value pairs, representing measurements over a period of time.',
        }),
      ]),
    ),
  },
  {
    ref: 'MetricKeyDataPoints',
    description:
      'A time-ordered series of data points, corresponding to a dimension of a Performance Insights metric.',
  },
)

export type MetricKeyDataPoints = Static<typeof MetricKeyDataPointsSchema>

export const MetricKeyDataPointsListSchema = Type.Array(MetricKeyDataPointsSchema, {
  ref: 'MetricKeyDataPointsList',
})

export type MetricKeyDataPointsList = Static<typeof MetricKeyDataPointsListSchema>

export const GetResourceMetricsResponseSchema = Type.Object(
  {
    AlignedStartTime: Type.Optional(
      Type.Intersect([
        ISOTimestampSchema,
        Type.Any({
          description:
            'The start time for the returned metrics, after alignment to a granular boundary (as specified by <code>PeriodInSeconds</code>). <code>AlignedStartTime</code> will be less than or equal to the value of the user-specified <code>StartTime</code>.',
        }),
      ]),
    ),
    AlignedEndTime: Type.Optional(
      Type.Intersect([
        ISOTimestampSchema,
        Type.Any({
          description:
            'The end time for the returned metrics, after alignment to a granular boundary (as specified by <code>PeriodInSeconds</code>). <code>AlignedEndTime</code> will be greater than or equal to the value of the user-specified <code>Endtime</code>.',
        }),
      ]),
    ),
    Identifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An immutable identifier for a data source that is unique for an Amazon Web Services Region. Performance Insights gathers metrics from this data source. In the console, the identifier is shown as <i>ResourceID</i>. When you call <code>DescribeDBInstances</code>, the identifier is returned as <code>DbiResourceId</code>.',
        }),
      ]),
    ),
    MetricList: Type.Optional(
      Type.Intersect([
        MetricKeyDataPointsListSchema,
        Type.Any({
          description:
            'An array of metric results, where each array element contains all of the data points for a particular dimension.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the token, up to the value specified by <code>MaxRecords</code>. ',
        }),
      ]),
    ),
  },
  { ref: 'GetResourceMetricsResponse' },
)

export type GetResourceMetricsResponse = Static<typeof GetResourceMetricsResponseSchema>

export const MetricQuerySchema = Type.Object(
  {
    Metric: Type.Intersect([
      RequestStringSchema,
      Type.Any({
        description:
          '<p>The name of a Performance Insights metric to be measured.</p> <p>Valid values for <code>Metric</code> are:</p> <ul> <li> <p> <code>db.load.avg</code> - A scaled representation of the number of active sessions for the database engine.</p> </li> <li> <p> <code>db.sampledload.avg</code> - The raw number of active sessions for the database engine.</p> </li> <li> <p>The counter metrics listed in <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_PerfInsights_Counters.html#USER_PerfInsights_Counters.OS">Performance Insights operating system counters</a> in the <i>Amazon Aurora User Guide</i>.</p> </li> </ul> <p>If the number of active sessions is less than an internal Performance Insights threshold, <code>db.load.avg</code> and <code>db.sampledload.avg</code> are the same value. If the number of active sessions is greater than the internal threshold, Performance Insights samples the active sessions, with <code>db.load.avg</code> showing the scaled values, <code>db.sampledload.avg</code> showing the raw values, and <code>db.sampledload.avg</code> less than <code>db.load.avg</code>. For most use cases, you can query <code>db.load.avg</code> only.</p>',
      }),
    ]),
    GroupBy: Type.Optional(
      Type.Intersect([
        DimensionGroupSchema,
        Type.Any({
          description:
            'A specification for how to aggregate the data points from a query result. You must specify a valid dimension group. Performance Insights will return all of the dimensions within that group, unless you provide the names of specific dimensions within that group. You can also request that Performance Insights return a limited number of values for a dimension.',
        }),
      ]),
    ),
    Filter: Type.Optional(
      Type.Intersect([
        MetricQueryFilterMapSchema,
        Type.Any({
          description:
            '<p>One or more filters to apply in the request. Restrictions:</p> <ul> <li> <p>Any number of filters by the same dimension, as specified in the <code>GroupBy</code> parameter.</p> </li> <li> <p>A single filter for any other dimension in this dimension group.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'MetricQuery',
    description:
      'A single query to be processed. You must provide the metric to query. If no other parameters are specified, Performance Insights returns all data points for the specified metric. Optionally, you can request that the data points be aggregated by dimension group (<code>GroupBy</code>), and return only those data points that match your criteria (<code>Filter</code>).',
  },
)

export type MetricQuery = Static<typeof MetricQuerySchema>

export const MetricQueryListSchema = Type.Array(MetricQuerySchema, {
  ref: 'MetricQueryList',
  minItems: 1,
  maxItems: 15,
})

export type MetricQueryList = Static<typeof MetricQueryListSchema>

export const PeriodAlignmentSchema = Type.Union(
  [Type.Literal('END_TIME'), Type.Literal('START_TIME')],
  { ref: 'PeriodAlignment' },
)

export type PeriodAlignment = Static<typeof PeriodAlignmentSchema>

export const GetResourceMetricsRequestSchema = Type.Object(
  {
    ServiceType: Type.Intersect([
      ServiceTypeSchema,
      Type.Any({
        description:
          '<p>The Amazon Web Services service for which Performance Insights returns metrics. Valid values are as follows:</p> <ul> <li> <p> <code>RDS</code> </p> </li> <li> <p> <code>DOCDB</code> </p> </li> </ul>',
      }),
    ]),
    Identifier: Type.Intersect([
      RequestStringSchema,
      Type.Any({
        description:
          '<p>An immutable identifier for a data source that is unique for an Amazon Web Services Region. Performance Insights gathers metrics from this data source. In the console, the identifier is shown as <i>ResourceID</i>. When you call <code>DescribeDBInstances</code>, the identifier is returned as <code>DbiResourceId</code>.</p> <p>To use a DB instance as a data source, specify its <code>DbiResourceId</code> value. For example, specify <code>db-ABCDEFGHIJKLMNOPQRSTU1VW2X</code>.</p>',
      }),
    ]),
    MetricQueries: Type.Intersect([
      MetricQueryListSchema,
      Type.Any({
        description:
          'An array of one or more queries to perform. Each query must specify a Performance Insights metric, and can optionally specify aggregation and filtering criteria.',
      }),
    ]),
    StartTime: Type.Intersect([
      ISOTimestampSchema,
      Type.Any({
        description:
          "<p>The date and time specifying the beginning of the requested time series query range. You can't specify a <code>StartTime</code> that is earlier than 7 days ago. By default, Performance Insights has 7 days of retention, but you can extend this range up to 2 years. The value specified is <i>inclusive</i>. Thus, the command returns data points equal to or greater than <code>StartTime</code>.</p> <p>The value for <code>StartTime</code> must be earlier than the value for <code>EndTime</code>.</p>",
      }),
    ]),
    EndTime: Type.Intersect([
      ISOTimestampSchema,
      Type.Any({
        description:
          '<p>The date and time specifying the end of the requested time series query range. The value specified is <i>exclusive</i>. Thus, the command returns data points less than (but not equal to) <code>EndTime</code>.</p> <p>The value for <code>EndTime</code> must be later than the value for <code>StartTime</code>.</p>',
      }),
    ]),
    PeriodInSeconds: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            "<p>The granularity, in seconds, of the data points returned from Performance Insights. A period can be as short as one second, or as long as one day (86400 seconds). Valid values are:</p> <ul> <li> <p> <code>1</code> (one second)</p> </li> <li> <p> <code>60</code> (one minute)</p> </li> <li> <p> <code>300</code> (five minutes)</p> </li> <li> <p> <code>3600</code> (one hour)</p> </li> <li> <p> <code>86400</code> (twenty-four hours)</p> </li> </ul> <p>If you don't specify <code>PeriodInSeconds</code>, then Performance Insights will choose a value for you, with a goal of returning roughly 100-200 data points in the response.</p>",
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of items to return in the response. If more items exist than the specified <code>MaxRecords</code> value, a pagination token is included in the response so that the remaining results can be retrieved. ',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the token, up to the value specified by <code>MaxRecords</code>.',
        }),
      ]),
    ),
    PeriodAlignment: Type.Optional(
      Type.Intersect([
        PeriodAlignmentSchema,
        Type.Any({
          description:
            'The returned timestamp which is the start or end time of the time periods. The default value is <code>END_TIME</code>.',
        }),
      ]),
    ),
  },
  { ref: 'GetResourceMetricsRequest' },
)

export type GetResourceMetricsRequest = Static<typeof GetResourceMetricsRequestSchema>

export const DimensionDetailSchema = Type.Object(
  {
    Identifier: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The identifier of a dimension.' })]),
    ),
  },
  { ref: 'DimensionDetail', description: 'The information about a dimension.' },
)

export type DimensionDetail = Static<typeof DimensionDetailSchema>

export const DimensionDetailListSchema = Type.Array(DimensionDetailSchema, {
  ref: 'DimensionDetailList',
})

export type DimensionDetailList = Static<typeof DimensionDetailListSchema>

export const DimensionGroupDetailSchema = Type.Object(
  {
    Group: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the dimension group.' })]),
    ),
    Dimensions: Type.Optional(
      Type.Intersect([
        DimensionDetailListSchema,
        Type.Any({ description: 'The dimensions within a dimension group.' }),
      ]),
    ),
  },
  {
    ref: 'DimensionGroupDetail',
    description: 'Information about dimensions within a dimension group.',
  },
)

export type DimensionGroupDetail = Static<typeof DimensionGroupDetailSchema>

export const DimensionGroupDetailListSchema = Type.Array(DimensionGroupDetailSchema, {
  ref: 'DimensionGroupDetailList',
})

export type DimensionGroupDetailList = Static<typeof DimensionGroupDetailListSchema>

export const MetricDimensionGroupsSchema = Type.Object(
  {
    Metric: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The metric type to which the dimension information belongs.' }),
      ]),
    ),
    Groups: Type.Optional(
      Type.Intersect([
        DimensionGroupDetailListSchema,
        Type.Any({ description: 'The available dimension groups for a metric type.' }),
      ]),
    ),
  },
  {
    ref: 'MetricDimensionGroups',
    description: 'The available dimension information for a metric type.',
  },
)

export type MetricDimensionGroups = Static<typeof MetricDimensionGroupsSchema>

export const MetricDimensionsListSchema = Type.Array(MetricDimensionGroupsSchema, {
  ref: 'MetricDimensionsList',
})

export type MetricDimensionsList = Static<typeof MetricDimensionsListSchema>

export const ListAvailableResourceDimensionsResponseSchema = Type.Object(
  {
    MetricDimensions: Type.Optional(
      Type.Intersect([
        MetricDimensionsListSchema,
        Type.Any({ description: 'The dimension information returned for requested metric types.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the token, up to the value specified by <code>MaxRecords</code>.',
        }),
      ]),
    ),
  },
  { ref: 'ListAvailableResourceDimensionsResponse' },
)

export type ListAvailableResourceDimensionsResponse = Static<
  typeof ListAvailableResourceDimensionsResponseSchema
>

export const DimensionsMetricListSchema = Type.Array(RequestStringSchema, {
  ref: 'DimensionsMetricList',
  minItems: 1,
  maxItems: 5,
})

export type DimensionsMetricList = Static<typeof DimensionsMetricListSchema>

export const ListAvailableResourceDimensionsRequestSchema = Type.Object(
  {
    ServiceType: Type.Intersect([
      ServiceTypeSchema,
      Type.Any({
        description:
          'The Amazon Web Services service for which Performance Insights returns metrics.',
      }),
    ]),
    Identifier: Type.Intersect([
      RequestStringSchema,
      Type.Any({
        description:
          'An immutable identifier for a data source that is unique within an Amazon Web Services Region. Performance Insights gathers metrics from this data source. To use an Amazon RDS DB instance as a data source, specify its <code>DbiResourceId</code> value. For example, specify <code>db-ABCDEFGHIJKLMNOPQRSTU1VWZ</code>. ',
      }),
    ]),
    Metrics: Type.Intersect([
      DimensionsMetricListSchema,
      Type.Any({
        description:
          'The types of metrics for which to retrieve dimensions. Valid values include <code>db.load</code>.',
      }),
    ]),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of items to return in the response. If more items exist than the specified <code>MaxRecords</code> value, a pagination token is included in the response so that the remaining results can be retrieved.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the token, up to the value specified by <code>MaxRecords</code>. ',
        }),
      ]),
    ),
  },
  { ref: 'ListAvailableResourceDimensionsRequest' },
)

export type ListAvailableResourceDimensionsRequest = Static<
  typeof ListAvailableResourceDimensionsRequestSchema
>

export const DescriptionSchema = Type.String({ ref: 'Description', minLength: 1, maxLength: 2048 })

export type Description = Static<typeof DescriptionSchema>

export const ResponseResourceMetricSchema = Type.Object(
  {
    Metric: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The full name of the metric.' })]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description of the metric.' }),
      ]),
    ),
    Unit: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The unit of the metric.' })]),
    ),
  },
  {
    ref: 'ResponseResourceMetric',
    description: 'An object that contains the full name, description, and unit of a metric. ',
  },
)

export type ResponseResourceMetric = Static<typeof ResponseResourceMetricSchema>

export const ResponseResourceMetricListSchema = Type.Array(ResponseResourceMetricSchema, {
  ref: 'ResponseResourceMetricList',
})

export type ResponseResourceMetricList = Static<typeof ResponseResourceMetricListSchema>

export const ListAvailableResourceMetricsResponseSchema = Type.Object(
  {
    Metrics: Type.Optional(
      Type.Intersect([
        ResponseResourceMetricListSchema,
        Type.Any({
          description:
            'An array of metrics available to query. Each array element contains the full name, description, and unit of the metric. ',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A pagination token that indicates the response didn’t return all available records because <code>MaxRecords</code> was specified in the previous request. To get the remaining records, specify <code>NextToken</code> in a separate request with this value. ',
        }),
      ]),
    ),
  },
  { ref: 'ListAvailableResourceMetricsResponse' },
)

export type ListAvailableResourceMetricsResponse = Static<
  typeof ListAvailableResourceMetricsResponseSchema
>

export const MetricTypeListSchema = Type.Array(RequestStringSchema, { ref: 'MetricTypeList' })

export type MetricTypeList = Static<typeof MetricTypeListSchema>

export const ListAvailableResourceMetricsRequestSchema = Type.Object(
  {
    ServiceType: Type.Intersect([
      ServiceTypeSchema,
      Type.Any({
        description:
          'The Amazon Web Services service for which Performance Insights returns metrics.',
      }),
    ]),
    Identifier: Type.Intersect([
      RequestStringSchema,
      Type.Any({
        description:
          'An immutable identifier for a data source that is unique within an Amazon Web Services Region. Performance Insights gathers metrics from this data source. To use an Amazon RDS DB instance as a data source, specify its <code>DbiResourceId</code> value. For example, specify <code>db-ABCDEFGHIJKLMNOPQRSTU1VWZ</code>. ',
      }),
    ]),
    MetricTypes: Type.Intersect([
      MetricTypeListSchema,
      Type.Any({
        description:
          '<p>The types of metrics to return in the response. Valid values in the array include the following:</p> <ul> <li> <p> <code>os</code> (OS counter metrics) - All engines</p> </li> <li> <p> <code>db</code> (DB load metrics) - All engines except for Amazon DocumentDB</p> </li> <li> <p> <code>db.sql.stats</code> (per-SQL metrics) - All engines except for Amazon DocumentDB</p> </li> <li> <p> <code>db.sql_tokenized.stats</code> (per-SQL digest metrics) - All engines except for Amazon DocumentDB</p> </li> </ul>',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the token, up to the value specified by <code>MaxRecords</code>. ',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of items to return. If the <code>MaxRecords</code> value is less than the number of existing items, the response includes a pagination token. ',
        }),
      ]),
    ),
  },
  { ref: 'ListAvailableResourceMetricsRequest' },
)

export type ListAvailableResourceMetricsRequest = Static<
  typeof ListAvailableResourceMetricsRequestSchema
>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
