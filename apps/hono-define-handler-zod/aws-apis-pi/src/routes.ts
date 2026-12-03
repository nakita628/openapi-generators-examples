import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ISOTimestampSchema = z.iso.datetime({ offset: true })

export type ISOTimestamp = z.infer<typeof ISOTimestampSchema>

export const RequestStringSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(0)
  .max(256)

export type RequestString = z.infer<typeof RequestStringSchema>

export const DimensionMapSchema = z.record(z.string(), RequestStringSchema)

export type DimensionMap = z.infer<typeof DimensionMapSchema>

export const ResponsePartitionKeySchema = z
  .object({
    Dimensions: z.intersection(
      DimensionMapSchema,
      z
        .any()
        .meta({ description: 'A dimension map that contains the dimensions for this partition.' }),
    ),
  })
  .meta({
    description:
      'If <code>PartitionBy</code> was specified in a <code>DescribeDimensionKeys</code> request, the dimensions are returned in an array. Each element in the array specifies one dimension. ',
  })

export type ResponsePartitionKey = z.infer<typeof ResponsePartitionKeySchema>

export const ResponsePartitionKeyListSchema = z.array(ResponsePartitionKeySchema)

export type ResponsePartitionKeyList = z.infer<typeof ResponsePartitionKeyListSchema>

export const DoubleSchema = z.number()

export type Double = z.infer<typeof DoubleSchema>

export const AdditionalMetricsMapSchema = z.record(z.string(), DoubleSchema)

export type AdditionalMetricsMap = z.infer<typeof AdditionalMetricsMapSchema>

export const MetricValuesListSchema = z.array(DoubleSchema)

export type MetricValuesList = z.infer<typeof MetricValuesListSchema>

export const DimensionKeyDescriptionSchema = z
  .object({
    Dimensions: z
      .intersection(
        DimensionMapSchema,
        z.any().meta({ description: 'A map of name-value pairs for the dimensions in the group.' }),
      )
      .exactOptional(),
    Total: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description:
              'The aggregated metric value for the dimensions, over the requested time range.',
          }),
      )
      .exactOptional(),
    AdditionalMetrics: z
      .intersection(
        AdditionalMetricsMapSchema,
        z.any().meta({ description: 'A map that contains the value for each additional metric.' }),
      )
      .exactOptional(),
    Partitions: z
      .intersection(
        MetricValuesListSchema,
        z
          .any()
          .meta({
            description:
              'If <code>PartitionBy</code> was specified, <code>PartitionKeys</code> contains the dimensions that were.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that includes the requested dimension key values and aggregated metric values within a dimension group.',
  })

export type DimensionKeyDescription = z.infer<typeof DimensionKeyDescriptionSchema>

export const DimensionKeyDescriptionListSchema = z.array(DimensionKeyDescriptionSchema)

export type DimensionKeyDescriptionList = z.infer<typeof DimensionKeyDescriptionListSchema>

export const NextTokenSchema = z
  .string()
  .regex(/[\s\S]*/)
  .min(1)
  .max(8192)

export type NextToken = z.infer<typeof NextTokenSchema>

export const DescribeDimensionKeysResponseSchema = z.object({
  AlignedStartTime: z
    .intersection(
      ISOTimestampSchema,
      z
        .any()
        .meta({
          description:
            'The start time for the returned dimension keys, after alignment to a granular boundary (as specified by <code>PeriodInSeconds</code>). <code>AlignedStartTime</code> will be less than or equal to the value of the user-specified <code>StartTime</code>. ',
        }),
    )
    .exactOptional(),
  AlignedEndTime: z
    .intersection(
      ISOTimestampSchema,
      z
        .any()
        .meta({
          description:
            'The end time for the returned dimension keys, after alignment to a granular boundary (as specified by <code>PeriodInSeconds</code>). <code>AlignedEndTime</code> will be greater than or equal to the value of the user-specified <code>Endtime</code>. ',
        }),
    )
    .exactOptional(),
  PartitionKeys: z
    .intersection(
      ResponsePartitionKeyListSchema,
      z
        .any()
        .meta({
          description:
            'If <code>PartitionBy</code> was present in the request, <code>PartitionKeys</code> contains the breakdown of dimension keys by the specified partitions. ',
        }),
    )
    .exactOptional(),
  Keys: z
    .intersection(
      DimensionKeyDescriptionListSchema,
      z.any().meta({ description: 'The dimension keys that were requested.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'A pagination token that indicates the response didn’t return all available records because <code>MaxRecords</code> was specified in the previous request. To get the remaining records, specify <code>NextToken</code> in a separate request with this value. ',
        }),
    )
    .exactOptional(),
})

export type DescribeDimensionKeysResponse = z.infer<typeof DescribeDimensionKeysResponseSchema>

export const ServiceTypeSchema = z.enum(['RDS', 'DOCDB'])

export type ServiceType = z.infer<typeof ServiceTypeSchema>

export const IntegerSchema = z.int()

export type Integer = z.infer<typeof IntegerSchema>

export const RequestStringListSchema = z.array(RequestStringSchema).min(1).max(10)

export type RequestStringList = z.infer<typeof RequestStringListSchema>

export const LimitSchema = z.int().min(1).max(25)

export type Limit = z.infer<typeof LimitSchema>

export const DimensionGroupSchema = z
  .object({
    Group: z.intersection(
      RequestStringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the dimension group. Valid values are as follows:</p> <ul> <li> <p> <code>db</code> - The name of the database to which the client is connected. The following values are permitted:</p> <ul> <li> <p>Aurora PostgreSQL</p> </li> <li> <p>Amazon RDS PostgreSQL</p> </li> <li> <p>Aurora MySQL</p> </li> <li> <p>Amazon RDS MySQL</p> </li> <li> <p>Amazon RDS MariaDB</p> </li> <li> <p>Amazon DocumentDB</p> </li> </ul> </li> <li> <p> <code>db.application</code> - The name of the application that is connected to the database. The following values are permitted:</p> <ul> <li> <p>Aurora PostgreSQL</p> </li> <li> <p>Amazon RDS PostgreSQL</p> </li> <li> <p>Amazon DocumentDB</p> </li> </ul> </li> <li> <p> <code>db.host</code> - The host name of the connected client (all engines).</p> </li> <li> <p> <code>db.query</code> - The query that is currently running (only Amazon DocumentDB).</p> </li> <li> <p> <code>db.query_tokenized</code> - The digest query (only Amazon DocumentDB).</p> </li> <li> <p> <code>db.session_type</code> - The type of the current session (only Aurora PostgreSQL and RDS PostgreSQL).</p> </li> <li> <p> <code>db.sql</code> - The text of the SQL statement that is currently running (all engines except Amazon DocumentDB).</p> </li> <li> <p> <code>db.sql_tokenized</code> - The SQL digest (all engines except Amazon DocumentDB).</p> </li> <li> <p> <code>db.user</code> - The user logged in to the database (all engines except Amazon DocumentDB).</p> </li> <li> <p> <code>db.wait_event</code> - The event for which the database backend is waiting (all engines except Amazon DocumentDB).</p> </li> <li> <p> <code>db.wait_event_type</code> - The type of event for which the database backend is waiting (all engines except Amazon DocumentDB).</p> </li> <li> <p> <code>db.wait_state</code> - The event for which the database backend is waiting (only Amazon DocumentDB).</p> </li> </ul>',
        }),
    ),
    Dimensions: z
      .intersection(
        RequestStringListSchema,
        z
          .any()
          .meta({
            description:
              "<p>A list of specific dimensions from a dimension group. If this parameter is not present, then it signifies that all of the dimensions in the group were requested, or are present in the response.</p> <p>Valid values for elements in the <code>Dimensions</code> array are:</p> <ul> <li> <p> <code>db.application.name</code> - The name of the application that is connected to the database. Valid values are as follows: </p> <ul> <li> <p>Aurora PostgreSQL</p> </li> <li> <p>Amazon RDS PostgreSQL</p> </li> <li> <p>Amazon DocumentDB</p> </li> </ul> </li> <li> <p> <code>db.host.id</code> - The host ID of the connected client (all engines).</p> </li> <li> <p> <code>db.host.name</code> - The host name of the connected client (all engines).</p> </li> <li> <p> <code>db.name</code> - The name of the database to which the client is connected. Valid values are as follows:</p> <ul> <li> <p>Aurora PostgreSQL</p> </li> <li> <p>Amazon RDS PostgreSQL</p> </li> <li> <p>Aurora MySQL</p> </li> <li> <p>Amazon RDS MySQL</p> </li> <li> <p>Amazon RDS MariaDB</p> </li> <li> <p>Amazon DocumentDB</p> </li> </ul> </li> <li> <p> <code>db.query.id</code> - The query ID generated by Performance Insights (only Amazon DocumentDB).</p> </li> <li> <p> <code>db.query.db_id</code> - The query ID generated by the database (only Amazon DocumentDB).</p> </li> <li> <p> <code>db.query.statement</code> - The text of the query that is being run (only Amazon DocumentDB).</p> </li> <li> <p> <code>db.query.tokenized_id</code> </p> </li> <li> <p> <code>db.query.tokenized.id</code> - The query digest ID generated by Performance Insights (only Amazon DocumentDB).</p> </li> <li> <p> <code>db.query.tokenized.db_id</code> - The query digest ID generated by Performance Insights (only Amazon DocumentDB).</p> </li> <li> <p> <code>db.query.tokenized.statement</code> - The text of the query digest (only Amazon DocumentDB).</p> </li> <li> <p> <code>db.session_type.name</code> - The type of the current session (only Amazon DocumentDB).</p> </li> <li> <p> <code>db.sql.id</code> - The hash of the full, non-tokenized SQL statement generated by Performance Insights (all engines except Amazon DocumentDB).</p> </li> <li> <p> <code>db.sql.db_id</code> - Either the SQL ID generated by the database engine, or a value generated by Performance Insights that begins with <code>pi-</code> (all engines except Amazon DocumentDB).</p> </li> <li> <p> <code>db.sql.statement</code> - The full text of the SQL statement that is running, as in <code>SELECT * FROM employees</code> (all engines except Amazon DocumentDB)</p> </li> <li> <p> <code>db.sql.tokenized_id</code> </p> </li> <li> <p> <code>db.sql_tokenized.id</code> - The hash of the SQL digest generated by Performance Insights (all engines except Amazon DocumentDB). In the console, <code>db.sql_tokenized.id</code> is called the Support ID because Amazon Web Services Support can look at this data to help you troubleshoot database issues.</p> </li> <li> <p> <code>db.sql_tokenized.db_id</code> - Either the native database ID used to refer to the SQL statement, or a synthetic ID such as <code>pi-2372568224</code> that Performance Insights generates if the native database ID isn't available (all engines except Amazon DocumentDB).</p> </li> <li> <p> <code>db.sql_tokenized.statement</code> - The text of the SQL digest, as in <code>SELECT * FROM employees WHERE employee_id = ?</code> (all engines except Amazon DocumentDB)</p> </li> <li> <p> <code>db.user.id</code> - The ID of the user logged in to the database (all engines except Amazon DocumentDB).</p> </li> <li> <p> <code>db.user.name</code> - The name of the user logged in to the database (all engines except Amazon DocumentDB).</p> </li> <li> <p> <code>db.wait_event.name</code> - The event for which the backend is waiting (all engines except Amazon DocumentDB).</p> </li> <li> <p> <code>db.wait_event.type</code> - The type of event for which the backend is waiting (all engines except Amazon DocumentDB).</p> </li> <li> <p> <code>db.wait_event_type.name</code> - The name of the event type for which the backend is waiting (all engines except Amazon DocumentDB).</p> </li> <li> <p> <code>db.wait_state.name</code> - The event for which the backend is waiting (only Amazon DocumentDB).</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    Limit: z
      .intersection(
        LimitSchema,
        z
          .any()
          .meta({ description: 'The maximum number of items to fetch for this dimension group.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A logical grouping of Performance Insights metrics for a related subject area. For example, the <code>db.sql</code> dimension group consists of the following dimensions:</p> <ul> <li> <p> <code>db.sql.id</code> - The hash of a running SQL statement, generated by Performance Insights.</p> </li> <li> <p> <code>db.sql.db_id</code> - Either the SQL ID generated by the database engine, or a value generated by Performance Insights that begins with <code>pi-</code>.</p> </li> <li> <p> <code>db.sql.statement</code> - The full text of the SQL statement that is running, for example, <code>SELECT * FROM employees</code>.</p> </li> <li> <p> <code>db.sql_tokenized.id</code> - The hash of the SQL digest generated by Performance Insights.</p> </li> </ul> <note> <p>Each response element returns a maximum of 500 bytes. For larger elements, such as SQL statements, only the first 500 bytes are returned.</p> </note>',
  })

export type DimensionGroup = z.infer<typeof DimensionGroupSchema>

export const AdditionalMetricsListSchema = z.array(RequestStringSchema).min(1).max(30)

export type AdditionalMetricsList = z.infer<typeof AdditionalMetricsListSchema>

export const MetricQueryFilterMapSchema = z.record(z.string(), RequestStringSchema)

export type MetricQueryFilterMap = z.infer<typeof MetricQueryFilterMapSchema>

export const MaxResultsSchema = z.int().min(0).max(25)

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const DescribeDimensionKeysRequestSchema = z.object({
  ServiceType: z.intersection(
    ServiceTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The Amazon Web Services service for which Performance Insights will return metrics. Valid values are as follows:</p> <ul> <li> <p> <code>RDS</code> </p> </li> <li> <p> <code>DOCDB</code> </p> </li> </ul>',
      }),
  ),
  Identifier: z.intersection(
    RequestStringSchema,
    z
      .any()
      .meta({
        description:
          '<p>An immutable, Amazon Web Services Region-unique identifier for a data source. Performance Insights gathers metrics from this data source.</p> <p>To use an Amazon RDS instance as a data source, you specify its <code>DbiResourceId</code> value. For example, specify <code>db-FAIHNTYBKTGAUSUZQYPDS2GW4A</code>. </p>',
      }),
  ),
  StartTime: z.intersection(
    ISOTimestampSchema,
    z
      .any()
      .meta({
        description:
          '<p>The date and time specifying the beginning of the requested time series data. You must specify a <code>StartTime</code> within the past 7 days. The value specified is <i>inclusive</i>, which means that data points equal to or greater than <code>StartTime</code> are returned. </p> <p>The value for <code>StartTime</code> must be earlier than the value for <code>EndTime</code>. </p>',
      }),
  ),
  EndTime: z.intersection(
    ISOTimestampSchema,
    z
      .any()
      .meta({
        description:
          '<p>The date and time specifying the end of the requested time series data. The value specified is <i>exclusive</i>, which means that data points less than (but not equal to) <code>EndTime</code> are returned.</p> <p>The value for <code>EndTime</code> must be later than the value for <code>StartTime</code>.</p>',
      }),
  ),
  Metric: z.intersection(
    RequestStringSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of a Performance Insights metric to be measured.</p> <p>Valid values for <code>Metric</code> are:</p> <ul> <li> <p> <code>db.load.avg</code> - A scaled representation of the number of active sessions for the database engine. </p> </li> <li> <p> <code>db.sampledload.avg</code> - The raw number of active sessions for the database engine. </p> </li> </ul> <p>If the number of active sessions is less than an internal Performance Insights threshold, <code>db.load.avg</code> and <code>db.sampledload.avg</code> are the same value. If the number of active sessions is greater than the internal threshold, Performance Insights samples the active sessions, with <code>db.load.avg</code> showing the scaled values, <code>db.sampledload.avg</code> showing the raw values, and <code>db.sampledload.avg</code> less than <code>db.load.avg</code>. For most use cases, you can query <code>db.load.avg</code> only. </p>',
      }),
  ),
  PeriodInSeconds: z
    .intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            "<p>The granularity, in seconds, of the data points returned from Performance Insights. A period can be as short as one second, or as long as one day (86400 seconds). Valid values are: </p> <ul> <li> <p> <code>1</code> (one second)</p> </li> <li> <p> <code>60</code> (one minute)</p> </li> <li> <p> <code>300</code> (five minutes)</p> </li> <li> <p> <code>3600</code> (one hour)</p> </li> <li> <p> <code>86400</code> (twenty-four hours)</p> </li> </ul> <p>If you don't specify <code>PeriodInSeconds</code>, then Performance Insights chooses a value for you, with a goal of returning roughly 100-200 data points in the response. </p>",
        }),
    )
    .exactOptional(),
  GroupBy: z.intersection(
    DimensionGroupSchema,
    z
      .any()
      .meta({
        description:
          'A specification for how to aggregate the data points from a query result. You must specify a valid dimension group. Performance Insights returns all dimensions within this group, unless you provide the names of specific dimensions within this group. You can also request that Performance Insights return a limited number of values for a dimension. ',
      }),
  ),
  AdditionalMetrics: z
    .intersection(
      AdditionalMetricsListSchema,
      z
        .any()
        .meta({
          description:
            'Additional metrics for the top <code>N</code> dimension keys. If the specified dimension group in the <code>GroupBy</code> parameter is <code>db.sql_tokenized</code>, you can specify per-SQL metrics to get the values for the top <code>N</code> SQL digests. The response syntax is as follows: <code>"AdditionalMetrics" : { "<i>string</i>" : "<i>string</i>" }</code>. ',
        }),
    )
    .exactOptional(),
  PartitionBy: z
    .intersection(
      DimensionGroupSchema,
      z
        .any()
        .meta({
          description:
            'For each dimension specified in <code>GroupBy</code>, specify a secondary dimension to further subdivide the partition keys in the response. ',
        }),
    )
    .exactOptional(),
  Filter: z
    .intersection(
      MetricQueryFilterMapSchema,
      z
        .any()
        .meta({
          description:
            '<p>One or more filters to apply in the request. Restrictions:</p> <ul> <li> <p>Any number of filters by the same dimension, as specified in the <code>GroupBy</code> or <code>Partition</code> parameters.</p> </li> <li> <p>A single filter for any other dimension in this dimension group.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of items to return in the response. If more items exist than the specified <code>MaxRecords</code> value, a pagination token is included in the response so that the remaining results can be retrieved. ',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the token, up to the value specified by <code>MaxRecords</code>.',
        }),
    )
    .exactOptional(),
})

export type DescribeDimensionKeysRequest = z.infer<typeof DescribeDimensionKeysRequestSchema>

export const InvalidArgumentExceptionSchema = z.any()

export type InvalidArgumentException = z.infer<typeof InvalidArgumentExceptionSchema>

export const InternalServiceErrorSchema = z.any()

export type InternalServiceError = z.infer<typeof InternalServiceErrorSchema>

export const NotAuthorizedExceptionSchema = z.any()

export type NotAuthorizedException = z.infer<typeof NotAuthorizedExceptionSchema>

export const StringSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(0)
  .max(256)

export type String = z.infer<typeof StringSchema>

export const DetailStatusSchema = z.enum(['AVAILABLE', 'PROCESSING', 'UNAVAILABLE'])

export type DetailStatus = z.infer<typeof DetailStatusSchema>

export const DimensionKeyDetailSchema = z
  .object({
    Value: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The value of the dimension detail data. Depending on the return status, this value is either the full or truncated SQL query for the following dimensions:</p> <ul> <li> <p> <code>db.query.statement</code> (Amazon DocumentDB)</p> </li> <li> <p> <code>db.sql.statement</code> (Amazon RDS and Aurora)</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Dimension: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The full name of the dimension. The full name includes the group name and key name. The following values are valid:</p> <ul> <li> <p> <code>db.query.statement</code> (Amazon DocumentDB)</p> </li> <li> <p> <code>db.sql.statement</code> (Amazon RDS and Aurora)</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        DetailStatusSchema,
        z
          .any()
          .meta({
            description:
              "<p>The status of the dimension detail data. Possible values include the following:</p> <ul> <li> <p> <code>AVAILABLE</code> - The dimension detail data is ready to be retrieved.</p> </li> <li> <p> <code>PROCESSING</code> - The dimension detail data isn't ready to be retrieved because more processing time is required. If the requested detail data has the status <code>PROCESSING</code>, Performance Insights returns the truncated query.</p> </li> <li> <p> <code>UNAVAILABLE</code> - The dimension detail data could not be collected successfully.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object that describes the details for a specified dimension.' })

export type DimensionKeyDetail = z.infer<typeof DimensionKeyDetailSchema>

export const DimensionKeyDetailListSchema = z.array(DimensionKeyDetailSchema)

export type DimensionKeyDetailList = z.infer<typeof DimensionKeyDetailListSchema>

export const GetDimensionKeyDetailsResponseSchema = z.object({
  Dimensions: z
    .intersection(
      DimensionKeyDetailListSchema,
      z.any().meta({ description: 'The details for the requested dimensions.' }),
    )
    .exactOptional(),
})

export type GetDimensionKeyDetailsResponse = z.infer<typeof GetDimensionKeyDetailsResponseSchema>

export const IdentifierStringSchema = z
  .string()
  .regex(/^db-[a-zA-Z0-9-]*$/)
  .min(0)
  .max(256)

export type IdentifierString = z.infer<typeof IdentifierStringSchema>

export const RequestedDimensionListSchema = z.array(RequestStringSchema).min(1).max(10)

export type RequestedDimensionList = z.infer<typeof RequestedDimensionListSchema>

export const GetDimensionKeyDetailsRequestSchema = z.object({
  ServiceType: z.intersection(
    ServiceTypeSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Web Services service for which Performance Insights returns data. The only valid value is <code>RDS</code>.',
      }),
  ),
  Identifier: z.intersection(
    IdentifierStringSchema,
    z
      .any()
      .meta({
        description:
          'The ID for a data source from which to gather dimension data. This ID must be immutable and unique within an Amazon Web Services Region. When a DB instance is the data source, specify its <code>DbiResourceId</code> value. For example, specify <code>db-ABCDEFGHIJKLMNOPQRSTU1VW2X</code>. ',
      }),
  ),
  Group: z.intersection(
    RequestStringSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the dimension group. Performance Insights searches the specified group for the dimension group ID. The following group name values are valid:</p> <ul> <li> <p> <code>db.query</code> (Amazon DocumentDB only)</p> </li> <li> <p> <code>db.sql</code> (Amazon RDS and Aurora only)</p> </li> </ul>',
      }),
  ),
  GroupIdentifier: z.intersection(
    RequestStringSchema,
    z
      .any()
      .meta({
        description:
          '<p>The ID of the dimension group from which to retrieve dimension details. For dimension group <code>db.sql</code>, the group ID is <code>db.sql.id</code>. The following group ID values are valid:</p> <ul> <li> <p> <code>db.sql.id</code> for dimension group <code>db.sql</code> (Aurora and RDS only)</p> </li> <li> <p> <code>db.query.id</code> for dimension group <code>db.query</code> (DocumentDB only)</p> </li> </ul>',
      }),
  ),
  RequestedDimensions: z
    .intersection(
      RequestedDimensionListSchema,
      z
        .any()
        .meta({
          description:
            "<p>A list of dimensions to retrieve the detail data for within the given dimension group. If you don't specify this parameter, Performance Insights returns all dimension data within the specified dimension group. Specify dimension names for the following dimension groups:</p> <ul> <li> <p> <code>db.sql</code> - Specify either the full dimension name <code>db.sql.statement</code> or the short dimension name <code>statement</code> (Aurora and RDS only).</p> </li> <li> <p> <code>db.query</code> - Specify either the full dimension name <code>db.query.statement</code> or the short dimension name <code>statement</code> (DocumentDB only).</p> </li> </ul>",
        }),
    )
    .exactOptional(),
})

export type GetDimensionKeyDetailsRequest = z.infer<typeof GetDimensionKeyDetailsRequestSchema>

export const FeatureStatusSchema = z.enum([
  'ENABLED',
  'DISABLED',
  'UNSUPPORTED',
  'ENABLED_PENDING_REBOOT',
  'DISABLED_PENDING_REBOOT',
  'UNKNOWN',
])

export type FeatureStatus = z.infer<typeof FeatureStatusSchema>

export const FeatureMetadataSchema = z
  .object({
    Status: z
      .intersection(
        FeatureStatusSchema,
        z
          .any()
          .meta({
            description:
              "<p>The status of the feature on the DB instance. Possible values include the following:</p> <ul> <li> <p> <code>ENABLED</code> - The feature is enabled on the instance.</p> </li> <li> <p> <code>DISABLED</code> - The feature is disabled on the instance.</p> </li> <li> <p> <code>UNSUPPORTED</code> - The feature isn't supported on the instance.</p> </li> <li> <p> <code>ENABLED_PENDING_REBOOT</code> - The feature is enabled on the instance but requires a reboot to take effect.</p> </li> <li> <p> <code>DISABLED_PENDING_REBOOT</code> - The feature is disabled on the instance but requires a reboot to take effect.</p> </li> <li> <p> <code>UNKNOWN</code> - The feature status couldn't be determined.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The metadata for a feature. For example, the metadata might indicate that a feature is turned on or off on a specific DB instance.',
  })

export type FeatureMetadata = z.infer<typeof FeatureMetadataSchema>

export const FeatureMetadataMapSchema = z.record(z.string(), FeatureMetadataSchema)

export type FeatureMetadataMap = z.infer<typeof FeatureMetadataMapSchema>

export const GetResourceMetadataResponseSchema = z.object({
  Identifier: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'An immutable identifier for a data source that is unique for an Amazon Web Services Region. Performance Insights gathers metrics from this data source. To use a DB instance as a data source, specify its <code>DbiResourceId</code> value. For example, specify <code>db-ABCDEFGHIJKLMNOPQRSTU1VW2X</code>. ',
        }),
    )
    .exactOptional(),
  Features: z
    .intersection(
      FeatureMetadataMapSchema,
      z
        .any()
        .meta({
          description:
            'The metadata for different features. For example, the metadata might indicate that a feature is turned on or off on a specific DB instance.',
        }),
    )
    .exactOptional(),
})

export type GetResourceMetadataResponse = z.infer<typeof GetResourceMetadataResponseSchema>

export const GetResourceMetadataRequestSchema = z.object({
  ServiceType: z.intersection(
    ServiceTypeSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Web Services service for which Performance Insights returns metrics.',
      }),
  ),
  Identifier: z.intersection(
    RequestStringSchema,
    z
      .any()
      .meta({
        description:
          'An immutable identifier for a data source that is unique for an Amazon Web Services Region. Performance Insights gathers metrics from this data source. To use a DB instance as a data source, specify its <code>DbiResourceId</code> value. For example, specify <code>db-ABCDEFGHIJKLMNOPQRSTU1VW2X</code>. ',
      }),
  ),
})

export type GetResourceMetadataRequest = z.infer<typeof GetResourceMetadataRequestSchema>

export const ResponseResourceMetricKeySchema = z
  .object({
    Metric: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of a Performance Insights metric to be measured.</p> <p>Valid values for <code>Metric</code> are:</p> <ul> <li> <p> <code>db.load.avg</code> - A scaled representation of the number of active sessions for the database engine.</p> </li> <li> <p> <code>db.sampledload.avg</code> - The raw number of active sessions for the database engine.</p> </li> <li> <p>The counter metrics listed in <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_PerfInsights_Counters.html#USER_PerfInsights_Counters.OS">Performance Insights operating system counters</a> in the <i>Amazon Aurora User Guide</i>.</p> </li> </ul> <p>If the number of active sessions is less than an internal Performance Insights threshold, <code>db.load.avg</code> and <code>db.sampledload.avg</code> are the same value. If the number of active sessions is greater than the internal threshold, Performance Insights samples the active sessions, with <code>db.load.avg</code> showing the scaled values, <code>db.sampledload.avg</code> showing the raw values, and <code>db.sampledload.avg</code> less than <code>db.load.avg</code>. For most use cases, you can query <code>db.load.avg</code> only. </p>',
        }),
    ),
    Dimensions: z
      .intersection(
        DimensionMapSchema,
        z.any().meta({ description: 'The valid dimensions for the metric.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object describing a Performance Insights metric and one or more dimensions for that metric.',
  })

export type ResponseResourceMetricKey = z.infer<typeof ResponseResourceMetricKeySchema>

export const DataPointSchema = z
  .object({
    Timestamp: z.intersection(
      ISOTimestampSchema,
      z
        .any()
        .meta({
          description:
            'The time, in epoch format, associated with a particular <code>Value</code>.',
        }),
    ),
    Value: z.intersection(
      DoubleSchema,
      z
        .any()
        .meta({
          description: 'The actual value associated with a particular <code>Timestamp</code>.',
        }),
    ),
  })
  .meta({
    description:
      'A timestamp, and a single numerical value, which together represent a measurement at a particular point in time.',
  })

export type DataPoint = z.infer<typeof DataPointSchema>

export const DataPointsListSchema = z.array(DataPointSchema)

export type DataPointsList = z.infer<typeof DataPointsListSchema>

export const MetricKeyDataPointsSchema = z
  .object({
    Key: z
      .intersection(
        ResponseResourceMetricKeySchema,
        z.any().meta({ description: 'The dimensions to which the data points apply.' }),
      )
      .exactOptional(),
    DataPoints: z
      .intersection(
        DataPointsListSchema,
        z
          .any()
          .meta({
            description:
              'An array of timestamp-value pairs, representing measurements over a period of time.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A time-ordered series of data points, corresponding to a dimension of a Performance Insights metric.',
  })

export type MetricKeyDataPoints = z.infer<typeof MetricKeyDataPointsSchema>

export const MetricKeyDataPointsListSchema = z.array(MetricKeyDataPointsSchema)

export type MetricKeyDataPointsList = z.infer<typeof MetricKeyDataPointsListSchema>

export const GetResourceMetricsResponseSchema = z.object({
  AlignedStartTime: z
    .intersection(
      ISOTimestampSchema,
      z
        .any()
        .meta({
          description:
            'The start time for the returned metrics, after alignment to a granular boundary (as specified by <code>PeriodInSeconds</code>). <code>AlignedStartTime</code> will be less than or equal to the value of the user-specified <code>StartTime</code>.',
        }),
    )
    .exactOptional(),
  AlignedEndTime: z
    .intersection(
      ISOTimestampSchema,
      z
        .any()
        .meta({
          description:
            'The end time for the returned metrics, after alignment to a granular boundary (as specified by <code>PeriodInSeconds</code>). <code>AlignedEndTime</code> will be greater than or equal to the value of the user-specified <code>Endtime</code>.',
        }),
    )
    .exactOptional(),
  Identifier: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'An immutable identifier for a data source that is unique for an Amazon Web Services Region. Performance Insights gathers metrics from this data source. In the console, the identifier is shown as <i>ResourceID</i>. When you call <code>DescribeDBInstances</code>, the identifier is returned as <code>DbiResourceId</code>.',
        }),
    )
    .exactOptional(),
  MetricList: z
    .intersection(
      MetricKeyDataPointsListSchema,
      z
        .any()
        .meta({
          description:
            'An array of metric results, where each array element contains all of the data points for a particular dimension.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the token, up to the value specified by <code>MaxRecords</code>. ',
        }),
    )
    .exactOptional(),
})

export type GetResourceMetricsResponse = z.infer<typeof GetResourceMetricsResponseSchema>

export const MetricQuerySchema = z
  .object({
    Metric: z.intersection(
      RequestStringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of a Performance Insights metric to be measured.</p> <p>Valid values for <code>Metric</code> are:</p> <ul> <li> <p> <code>db.load.avg</code> - A scaled representation of the number of active sessions for the database engine.</p> </li> <li> <p> <code>db.sampledload.avg</code> - The raw number of active sessions for the database engine.</p> </li> <li> <p>The counter metrics listed in <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_PerfInsights_Counters.html#USER_PerfInsights_Counters.OS">Performance Insights operating system counters</a> in the <i>Amazon Aurora User Guide</i>.</p> </li> </ul> <p>If the number of active sessions is less than an internal Performance Insights threshold, <code>db.load.avg</code> and <code>db.sampledload.avg</code> are the same value. If the number of active sessions is greater than the internal threshold, Performance Insights samples the active sessions, with <code>db.load.avg</code> showing the scaled values, <code>db.sampledload.avg</code> showing the raw values, and <code>db.sampledload.avg</code> less than <code>db.load.avg</code>. For most use cases, you can query <code>db.load.avg</code> only.</p>',
        }),
    ),
    GroupBy: z
      .intersection(
        DimensionGroupSchema,
        z
          .any()
          .meta({
            description:
              'A specification for how to aggregate the data points from a query result. You must specify a valid dimension group. Performance Insights will return all of the dimensions within that group, unless you provide the names of specific dimensions within that group. You can also request that Performance Insights return a limited number of values for a dimension.',
          }),
      )
      .exactOptional(),
    Filter: z
      .intersection(
        MetricQueryFilterMapSchema,
        z
          .any()
          .meta({
            description:
              '<p>One or more filters to apply in the request. Restrictions:</p> <ul> <li> <p>Any number of filters by the same dimension, as specified in the <code>GroupBy</code> parameter.</p> </li> <li> <p>A single filter for any other dimension in this dimension group.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A single query to be processed. You must provide the metric to query. If no other parameters are specified, Performance Insights returns all data points for the specified metric. Optionally, you can request that the data points be aggregated by dimension group (<code>GroupBy</code>), and return only those data points that match your criteria (<code>Filter</code>).',
  })

export type MetricQuery = z.infer<typeof MetricQuerySchema>

export const MetricQueryListSchema = z.array(MetricQuerySchema).min(1).max(15)

export type MetricQueryList = z.infer<typeof MetricQueryListSchema>

export const PeriodAlignmentSchema = z.enum(['END_TIME', 'START_TIME'])

export type PeriodAlignment = z.infer<typeof PeriodAlignmentSchema>

export const GetResourceMetricsRequestSchema = z.object({
  ServiceType: z.intersection(
    ServiceTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The Amazon Web Services service for which Performance Insights returns metrics. Valid values are as follows:</p> <ul> <li> <p> <code>RDS</code> </p> </li> <li> <p> <code>DOCDB</code> </p> </li> </ul>',
      }),
  ),
  Identifier: z.intersection(
    RequestStringSchema,
    z
      .any()
      .meta({
        description:
          '<p>An immutable identifier for a data source that is unique for an Amazon Web Services Region. Performance Insights gathers metrics from this data source. In the console, the identifier is shown as <i>ResourceID</i>. When you call <code>DescribeDBInstances</code>, the identifier is returned as <code>DbiResourceId</code>.</p> <p>To use a DB instance as a data source, specify its <code>DbiResourceId</code> value. For example, specify <code>db-ABCDEFGHIJKLMNOPQRSTU1VW2X</code>.</p>',
      }),
  ),
  MetricQueries: z.intersection(
    MetricQueryListSchema,
    z
      .any()
      .meta({
        description:
          'An array of one or more queries to perform. Each query must specify a Performance Insights metric, and can optionally specify aggregation and filtering criteria.',
      }),
  ),
  StartTime: z.intersection(
    ISOTimestampSchema,
    z
      .any()
      .meta({
        description:
          "<p>The date and time specifying the beginning of the requested time series query range. You can't specify a <code>StartTime</code> that is earlier than 7 days ago. By default, Performance Insights has 7 days of retention, but you can extend this range up to 2 years. The value specified is <i>inclusive</i>. Thus, the command returns data points equal to or greater than <code>StartTime</code>.</p> <p>The value for <code>StartTime</code> must be earlier than the value for <code>EndTime</code>.</p>",
      }),
  ),
  EndTime: z.intersection(
    ISOTimestampSchema,
    z
      .any()
      .meta({
        description:
          '<p>The date and time specifying the end of the requested time series query range. The value specified is <i>exclusive</i>. Thus, the command returns data points less than (but not equal to) <code>EndTime</code>.</p> <p>The value for <code>EndTime</code> must be later than the value for <code>StartTime</code>.</p>',
      }),
  ),
  PeriodInSeconds: z
    .intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            "<p>The granularity, in seconds, of the data points returned from Performance Insights. A period can be as short as one second, or as long as one day (86400 seconds). Valid values are:</p> <ul> <li> <p> <code>1</code> (one second)</p> </li> <li> <p> <code>60</code> (one minute)</p> </li> <li> <p> <code>300</code> (five minutes)</p> </li> <li> <p> <code>3600</code> (one hour)</p> </li> <li> <p> <code>86400</code> (twenty-four hours)</p> </li> </ul> <p>If you don't specify <code>PeriodInSeconds</code>, then Performance Insights will choose a value for you, with a goal of returning roughly 100-200 data points in the response.</p>",
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of items to return in the response. If more items exist than the specified <code>MaxRecords</code> value, a pagination token is included in the response so that the remaining results can be retrieved. ',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the token, up to the value specified by <code>MaxRecords</code>.',
        }),
    )
    .exactOptional(),
  PeriodAlignment: z
    .intersection(
      PeriodAlignmentSchema,
      z
        .any()
        .meta({
          description:
            'The returned timestamp which is the start or end time of the time periods. The default value is <code>END_TIME</code>.',
        }),
    )
    .exactOptional(),
})

export type GetResourceMetricsRequest = z.infer<typeof GetResourceMetricsRequestSchema>

export const DimensionDetailSchema = z
  .object({
    Identifier: z
      .intersection(StringSchema, z.any().meta({ description: 'The identifier of a dimension.' }))
      .exactOptional(),
  })
  .meta({ description: 'The information about a dimension.' })

export type DimensionDetail = z.infer<typeof DimensionDetailSchema>

export const DimensionDetailListSchema = z.array(DimensionDetailSchema)

export type DimensionDetailList = z.infer<typeof DimensionDetailListSchema>

export const DimensionGroupDetailSchema = z
  .object({
    Group: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the dimension group.' }))
      .exactOptional(),
    Dimensions: z
      .intersection(
        DimensionDetailListSchema,
        z.any().meta({ description: 'The dimensions within a dimension group.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about dimensions within a dimension group.' })

export type DimensionGroupDetail = z.infer<typeof DimensionGroupDetailSchema>

export const DimensionGroupDetailListSchema = z.array(DimensionGroupDetailSchema)

export type DimensionGroupDetailList = z.infer<typeof DimensionGroupDetailListSchema>

export const MetricDimensionGroupsSchema = z
  .object({
    Metric: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The metric type to which the dimension information belongs.' }),
      )
      .exactOptional(),
    Groups: z
      .intersection(
        DimensionGroupDetailListSchema,
        z.any().meta({ description: 'The available dimension groups for a metric type.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The available dimension information for a metric type.' })

export type MetricDimensionGroups = z.infer<typeof MetricDimensionGroupsSchema>

export const MetricDimensionsListSchema = z.array(MetricDimensionGroupsSchema)

export type MetricDimensionsList = z.infer<typeof MetricDimensionsListSchema>

export const ListAvailableResourceDimensionsResponseSchema = z.object({
  MetricDimensions: z
    .intersection(
      MetricDimensionsListSchema,
      z
        .any()
        .meta({ description: 'The dimension information returned for requested metric types.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the token, up to the value specified by <code>MaxRecords</code>.',
        }),
    )
    .exactOptional(),
})

export type ListAvailableResourceDimensionsResponse = z.infer<
  typeof ListAvailableResourceDimensionsResponseSchema
>

export const DimensionsMetricListSchema = z.array(RequestStringSchema).min(1).max(5)

export type DimensionsMetricList = z.infer<typeof DimensionsMetricListSchema>

export const ListAvailableResourceDimensionsRequestSchema = z.object({
  ServiceType: z.intersection(
    ServiceTypeSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Web Services service for which Performance Insights returns metrics.',
      }),
  ),
  Identifier: z.intersection(
    RequestStringSchema,
    z
      .any()
      .meta({
        description:
          'An immutable identifier for a data source that is unique within an Amazon Web Services Region. Performance Insights gathers metrics from this data source. To use an Amazon RDS DB instance as a data source, specify its <code>DbiResourceId</code> value. For example, specify <code>db-ABCDEFGHIJKLMNOPQRSTU1VWZ</code>. ',
      }),
  ),
  Metrics: z.intersection(
    DimensionsMetricListSchema,
    z
      .any()
      .meta({
        description:
          'The types of metrics for which to retrieve dimensions. Valid values include <code>db.load</code>.',
      }),
  ),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of items to return in the response. If more items exist than the specified <code>MaxRecords</code> value, a pagination token is included in the response so that the remaining results can be retrieved.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the token, up to the value specified by <code>MaxRecords</code>. ',
        }),
    )
    .exactOptional(),
})

export type ListAvailableResourceDimensionsRequest = z.infer<
  typeof ListAvailableResourceDimensionsRequestSchema
>

export const DescriptionSchema = z.string().min(1).max(2048)

export type Description = z.infer<typeof DescriptionSchema>

export const ResponseResourceMetricSchema = z
  .object({
    Metric: z
      .intersection(StringSchema, z.any().meta({ description: 'The full name of the metric.' }))
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'The description of the metric.' }),
      )
      .exactOptional(),
    Unit: z
      .intersection(StringSchema, z.any().meta({ description: 'The unit of the metric.' }))
      .exactOptional(),
  })
  .meta({
    description: 'An object that contains the full name, description, and unit of a metric. ',
  })

export type ResponseResourceMetric = z.infer<typeof ResponseResourceMetricSchema>

export const ResponseResourceMetricListSchema = z.array(ResponseResourceMetricSchema)

export type ResponseResourceMetricList = z.infer<typeof ResponseResourceMetricListSchema>

export const ListAvailableResourceMetricsResponseSchema = z.object({
  Metrics: z
    .intersection(
      ResponseResourceMetricListSchema,
      z
        .any()
        .meta({
          description:
            'An array of metrics available to query. Each array element contains the full name, description, and unit of the metric. ',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'A pagination token that indicates the response didn’t return all available records because <code>MaxRecords</code> was specified in the previous request. To get the remaining records, specify <code>NextToken</code> in a separate request with this value. ',
        }),
    )
    .exactOptional(),
})

export type ListAvailableResourceMetricsResponse = z.infer<
  typeof ListAvailableResourceMetricsResponseSchema
>

export const MetricTypeListSchema = z.array(RequestStringSchema)

export type MetricTypeList = z.infer<typeof MetricTypeListSchema>

export const ListAvailableResourceMetricsRequestSchema = z.object({
  ServiceType: z.intersection(
    ServiceTypeSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Web Services service for which Performance Insights returns metrics.',
      }),
  ),
  Identifier: z.intersection(
    RequestStringSchema,
    z
      .any()
      .meta({
        description:
          'An immutable identifier for a data source that is unique within an Amazon Web Services Region. Performance Insights gathers metrics from this data source. To use an Amazon RDS DB instance as a data source, specify its <code>DbiResourceId</code> value. For example, specify <code>db-ABCDEFGHIJKLMNOPQRSTU1VWZ</code>. ',
      }),
  ),
  MetricTypes: z.intersection(
    MetricTypeListSchema,
    z
      .any()
      .meta({
        description:
          '<p>The types of metrics to return in the response. Valid values in the array include the following:</p> <ul> <li> <p> <code>os</code> (OS counter metrics) - All engines</p> </li> <li> <p> <code>db</code> (DB load metrics) - All engines except for Amazon DocumentDB</p> </li> <li> <p> <code>db.sql.stats</code> (per-SQL metrics) - All engines except for Amazon DocumentDB</p> </li> <li> <p> <code>db.sql_tokenized.stats</code> (per-SQL digest metrics) - All engines except for Amazon DocumentDB</p> </li> </ul>',
      }),
  ),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the token, up to the value specified by <code>MaxRecords</code>. ',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of items to return. If the <code>MaxRecords</code> value is less than the number of existing items, the response includes a pagination token. ',
        }),
    )
    .exactOptional(),
})

export type ListAvailableResourceMetricsRequest = z.infer<
  typeof ListAvailableResourceMetricsRequestSchema
>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetPerformanceInsightsv20180227DescribeDimensionKeysHandler = defineHandler(
  {
    query: z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('PerformanceInsightsv20180227.DescribeDimensionKeys'),
    }),
    json: DescribeDimensionKeysRequestSchema,
    response: DescribeDimensionKeysResponseSchema,
  },
)

export const postXAmzTargetPerformanceInsightsv20180227GetDimensionKeyDetailsHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('PerformanceInsightsv20180227.GetDimensionKeyDetails'),
    }),
    json: GetDimensionKeyDetailsRequestSchema,
    response: GetDimensionKeyDetailsResponseSchema,
  })

export const postXAmzTargetPerformanceInsightsv20180227GetResourceMetadataHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('PerformanceInsightsv20180227.GetResourceMetadata'),
  }),
  json: GetResourceMetadataRequestSchema,
  response: GetResourceMetadataResponseSchema,
})

export const postXAmzTargetPerformanceInsightsv20180227GetResourceMetricsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('PerformanceInsightsv20180227.GetResourceMetrics'),
  }),
  json: GetResourceMetricsRequestSchema,
  response: GetResourceMetricsResponseSchema,
})

export const postXAmzTargetPerformanceInsightsv20180227ListAvailableResourceDimensionsHandler =
  defineHandler({
    query: z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('PerformanceInsightsv20180227.ListAvailableResourceDimensions'),
    }),
    json: ListAvailableResourceDimensionsRequestSchema,
    response: ListAvailableResourceDimensionsResponseSchema,
  })

export const postXAmzTargetPerformanceInsightsv20180227ListAvailableResourceMetricsHandler =
  defineHandler({
    query: z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('PerformanceInsightsv20180227.ListAvailableResourceMetrics'),
    }),
    json: ListAvailableResourceMetricsRequestSchema,
    response: ListAvailableResourceMetricsResponseSchema,
  })
