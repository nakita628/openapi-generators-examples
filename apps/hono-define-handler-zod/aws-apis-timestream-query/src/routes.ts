import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const StringSchema = z.string()

export type String = z.infer<typeof StringSchema>

export const CancelQueryResponseSchema = z.object({
  CancellationMessage: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            ' A <code>CancellationMessage</code> is returned when a <code>CancelQuery</code> request for the query specified by <code>QueryId</code> has already been issued. ',
        }),
    )
    .exactOptional(),
})

export type CancelQueryResponse = z.infer<typeof CancelQueryResponseSchema>

export const QueryIdSchema = z
  .string()
  .regex(/[a-zA-Z0-9]+/)
  .min(1)
  .max(64)

export type QueryId = z.infer<typeof QueryIdSchema>

export const CancelQueryRequestSchema = z.object({
  QueryId: z.intersection(
    QueryIdSchema,
    z
      .any()
      .meta({
        description:
          ' The ID of the query that needs to be cancelled. <code>QueryID</code> is returned as part of the query result. ',
      }),
  ),
})

export type CancelQueryRequest = z.infer<typeof CancelQueryRequestSchema>

export const AccessDeniedExceptionSchema = z.any()

export type AccessDeniedException = z.infer<typeof AccessDeniedExceptionSchema>

export const InternalServerExceptionSchema = z.any()

export type InternalServerException = z.infer<typeof InternalServerExceptionSchema>

export const ThrottlingExceptionSchema = z.any()

export type ThrottlingException = z.infer<typeof ThrottlingExceptionSchema>

export const ValidationExceptionSchema = z.any()

export type ValidationException = z.infer<typeof ValidationExceptionSchema>

export const InvalidEndpointExceptionSchema = z.any()

export type InvalidEndpointException = z.infer<typeof InvalidEndpointExceptionSchema>

export const AmazonResourceNameSchema = z.string().min(1).max(2048)

export type AmazonResourceName = z.infer<typeof AmazonResourceNameSchema>

export const CreateScheduledQueryResponseSchema = z.object({
  Arn: z.intersection(
    AmazonResourceNameSchema,
    z.any().meta({ description: 'ARN for the created scheduled query.' }),
  ),
})

export type CreateScheduledQueryResponse = z.infer<typeof CreateScheduledQueryResponseSchema>

export const ScheduledQueryNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9_.-]+/)
  .min(1)
  .max(64)

export type ScheduledQueryName = z.infer<typeof ScheduledQueryNameSchema>

export const QueryStringSchema = z.string().min(1).max(262144)

export type QueryString = z.infer<typeof QueryStringSchema>

export const ScheduleExpressionSchema = z.string().min(1).max(256)

export type ScheduleExpression = z.infer<typeof ScheduleExpressionSchema>

export const ScheduleConfigurationSchema = z
  .object({
    ScheduleExpression: z.intersection(
      ScheduleExpressionSchema,
      z
        .any()
        .meta({
          description:
            'An expression that denotes when to trigger the scheduled query run. This can be a cron expression or a rate expression. ',
        }),
    ),
  })
  .meta({ description: 'Configuration of the schedule of the query.' })

export type ScheduleConfiguration = z.infer<typeof ScheduleConfigurationSchema>

export const SnsConfigurationSchema = z
  .object({
    TopicArn: z.intersection(
      AmazonResourceNameSchema,
      z
        .any()
        .meta({
          description:
            'SNS topic ARN that the scheduled query status notifications will be sent to.',
        }),
    ),
  })
  .meta({ description: 'Details on SNS that are required to send the notification.' })

export type SnsConfiguration = z.infer<typeof SnsConfigurationSchema>

export const NotificationConfigurationSchema = z
  .object({
    SnsConfiguration: z.intersection(
      SnsConfigurationSchema,
      z.any().meta({ description: 'Details on SNS configuration. ' }),
    ),
  })
  .meta({
    description:
      'Notification configuration for a scheduled query. A notification is sent by Timestream when a scheduled query is created, its state is updated or when it is deleted. ',
  })

export type NotificationConfiguration = z.infer<typeof NotificationConfigurationSchema>

export const ResourceNameSchema = z.string()

export type ResourceName = z.infer<typeof ResourceNameSchema>

export const SchemaNameSchema = z.string()

export type SchemaName = z.infer<typeof SchemaNameSchema>

export const DimensionValueTypeSchema = z.literal('VARCHAR')

export type DimensionValueType = z.infer<typeof DimensionValueTypeSchema>

export const DimensionMappingSchema = z
  .object({
    Name: z.intersection(
      SchemaNameSchema,
      z.any().meta({ description: 'Column name from query result.' }),
    ),
    DimensionValueType: z.intersection(
      DimensionValueTypeSchema,
      z.any().meta({ description: 'Type for the dimension. ' }),
    ),
  })
  .meta({
    description:
      'This type is used to map column(s) from the query result to a dimension in the destination table.',
  })

export type DimensionMapping = z.infer<typeof DimensionMappingSchema>

export const DimensionMappingListSchema = z.array(DimensionMappingSchema)

export type DimensionMappingList = z.infer<typeof DimensionMappingListSchema>

export const ScalarMeasureValueTypeSchema = z.enum([
  'BIGINT',
  'BOOLEAN',
  'DOUBLE',
  'VARCHAR',
  'TIMESTAMP',
])

export type ScalarMeasureValueType = z.infer<typeof ScalarMeasureValueTypeSchema>

export const MultiMeasureAttributeMappingSchema = z
  .object({
    SourceColumn: z.intersection(
      SchemaNameSchema,
      z.any().meta({ description: 'Source column from where the attribute value is to be read.' }),
    ),
    TargetMultiMeasureAttributeName: z
      .intersection(
        SchemaNameSchema,
        z
          .any()
          .meta({
            description:
              'Custom name to be used for attribute name in derived table. If not provided, source column name would be used.',
          }),
      )
      .exactOptional(),
    MeasureValueType: z.intersection(
      ScalarMeasureValueTypeSchema,
      z.any().meta({ description: 'Type of the attribute to be read from the source column.' }),
    ),
  })
  .meta({ description: 'Attribute mapping for MULTI value measures.' })

export type MultiMeasureAttributeMapping = z.infer<typeof MultiMeasureAttributeMappingSchema>

export const MultiMeasureAttributeMappingListSchema = z
  .array(MultiMeasureAttributeMappingSchema)
  .min(1)

export type MultiMeasureAttributeMappingList = z.infer<
  typeof MultiMeasureAttributeMappingListSchema
>

export const MultiMeasureMappingsSchema = z
  .object({
    TargetMultiMeasureName: z
      .intersection(
        SchemaNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the target multi-measure name in the derived table. This input is required when measureNameColumn is not provided. If MeasureNameColumn is provided, then value from that column will be used as multi-measure name.',
          }),
      )
      .exactOptional(),
    MultiMeasureAttributeMappings: z.intersection(
      MultiMeasureAttributeMappingListSchema,
      z
        .any()
        .meta({
          description:
            'Required. Attribute mappings to be used for mapping query results to ingest data for multi-measure attributes.',
        }),
    ),
  })
  .meta({
    description:
      'Only one of MixedMeasureMappings or MultiMeasureMappings is to be provided. MultiMeasureMappings can be used to ingest data as multi measures in the derived table.',
  })

export type MultiMeasureMappings = z.infer<typeof MultiMeasureMappingsSchema>

export const MeasureValueTypeSchema = z.enum(['BIGINT', 'BOOLEAN', 'DOUBLE', 'VARCHAR', 'MULTI'])

export type MeasureValueType = z.infer<typeof MeasureValueTypeSchema>

export const MixedMeasureMappingSchema = z
  .object({
    MeasureName: z
      .intersection(
        SchemaNameSchema,
        z
          .any()
          .meta({
            description:
              'Refers to the value of measure_name in a result row. This field is required if MeasureNameColumn is provided.',
          }),
      )
      .exactOptional(),
    SourceColumn: z
      .intersection(
        SchemaNameSchema,
        z
          .any()
          .meta({
            description:
              'This field refers to the source column from which measure-value is to be read for result materialization.',
          }),
      )
      .exactOptional(),
    TargetMeasureName: z
      .intersection(
        SchemaNameSchema,
        z
          .any()
          .meta({
            description:
              'Target measure name to be used. If not provided, the target measure name by default would be measure-name if provided, or sourceColumn otherwise. ',
          }),
      )
      .exactOptional(),
    MeasureValueType: z.intersection(
      MeasureValueTypeSchema,
      z
        .any()
        .meta({
          description:
            'Type of the value that is to be read from sourceColumn. If the mapping is for MULTI, use MeasureValueType.MULTI.',
        }),
    ),
    MultiMeasureAttributeMappings: z
      .intersection(
        MultiMeasureAttributeMappingListSchema,
        z
          .any()
          .meta({
            description:
              'Required when measureValueType is MULTI. Attribute mappings for MULTI value measures.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'MixedMeasureMappings are mappings that can be used to ingest data into a mixture of narrow and multi measures in the derived table.',
  })

export type MixedMeasureMapping = z.infer<typeof MixedMeasureMappingSchema>

export const MixedMeasureMappingListSchema = z.array(MixedMeasureMappingSchema).min(1)

export type MixedMeasureMappingList = z.infer<typeof MixedMeasureMappingListSchema>

export const TimestreamConfigurationSchema = z
  .object({
    DatabaseName: z.intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description: 'Name of Timestream database to which the query result will be written.',
        }),
    ),
    TableName: z.intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description:
            'Name of Timestream table that the query result will be written to. The table should be within the same database that is provided in Timestream configuration.',
        }),
    ),
    TimeColumn: z.intersection(
      SchemaNameSchema,
      z
        .any()
        .meta({
          description:
            'Column from query result that should be used as the time column in destination table. Column type for this should be TIMESTAMP.',
        }),
    ),
    DimensionMappings: z.intersection(
      DimensionMappingListSchema,
      z
        .any()
        .meta({
          description:
            ' This is to allow mapping column(s) from the query result to the dimension in the destination table. ',
        }),
    ),
    MultiMeasureMappings: z
      .intersection(
        MultiMeasureMappingsSchema,
        z.any().meta({ description: 'Multi-measure mappings.' }),
      )
      .exactOptional(),
    MixedMeasureMappings: z
      .intersection(
        MixedMeasureMappingListSchema,
        z.any().meta({ description: 'Specifies how to map measures to multi-measure records.' }),
      )
      .exactOptional(),
    MeasureNameColumn: z
      .intersection(SchemaNameSchema, z.any().meta({ description: 'Name of the measure column.' }))
      .exactOptional(),
  })
  .meta({
    description:
      ' Configuration to write data into Timestream database and table. This configuration allows the user to map the query result select columns into the destination table columns. ',
  })

export type TimestreamConfiguration = z.infer<typeof TimestreamConfigurationSchema>

export const TargetConfigurationSchema = z
  .object({
    TimestreamConfiguration: z.intersection(
      TimestreamConfigurationSchema,
      z
        .any()
        .meta({
          description: 'Configuration needed to write data into the Timestream database and table.',
        }),
    ),
  })
  .meta({ description: 'Configuration used for writing the output of a query.' })

export type TargetConfiguration = z.infer<typeof TargetConfigurationSchema>

export const ClientTokenSchema = z.string().min(32).max(128)

export type ClientToken = z.infer<typeof ClientTokenSchema>

export const TagKeySchema = z.string().min(1).max(128)

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z.string().min(0).max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    Key: z.intersection(
      TagKeySchema,
      z.any().meta({ description: 'The key of the tag. Tag keys are case sensitive. ' }),
    ),
    Value: z.intersection(
      TagValueSchema,
      z
        .any()
        .meta({
          description: 'The value of the tag. Tag values are case sensitive and can be null. ',
        }),
    ),
  })
  .meta({
    description:
      'A tag is a label that you assign to a Timestream database and/or table. Each tag consists of a key and an optional value, both of which you define. Tags enable you to categorize databases and/or tables, for example, by purpose, owner, or environment. ',
  })

export type Tag = z.infer<typeof TagSchema>

export const TagListSchema = z.array(TagSchema).min(0).max(200)

export type TagList = z.infer<typeof TagListSchema>

export const StringValue2048Schema = z.string().min(1).max(2048)

export type StringValue2048 = z.infer<typeof StringValue2048Schema>

export const S3BucketNameSchema = z
  .string()
  .regex(/[a-z0-9][\.\-a-z0-9]{1,61}[a-z0-9]/)
  .min(3)
  .max(63)

export type S3BucketName = z.infer<typeof S3BucketNameSchema>

export const S3ObjectKeyPrefixSchema = z
  .string()
  .regex(/[a-zA-Z0-9|!\-_*'\(\)]([a-zA-Z0-9]|[!\-_*'\(\)\/.])+/)
  .min(1)
  .max(896)

export type S3ObjectKeyPrefix = z.infer<typeof S3ObjectKeyPrefixSchema>

export const S3EncryptionOptionSchema = z.enum(['SSE_S3', 'SSE_KMS'])

export type S3EncryptionOption = z.infer<typeof S3EncryptionOptionSchema>

export const S3ConfigurationSchema = z
  .object({
    BucketName: z.intersection(
      S3BucketNameSchema,
      z
        .any()
        .meta({ description: ' Name of the S3 bucket under which error reports will be created.' }),
    ),
    ObjectKeyPrefix: z
      .intersection(
        S3ObjectKeyPrefixSchema,
        z
          .any()
          .meta({
            description:
              ' Prefix for the error report key. Timestream by default adds the following prefix to the error report path. ',
          }),
      )
      .exactOptional(),
    EncryptionOption: z
      .intersection(
        S3EncryptionOptionSchema,
        z
          .any()
          .meta({
            description:
              ' Encryption at rest options for the error reports. If no encryption option is specified, Timestream will choose SSE_S3 as default. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Details on S3 location for error reports that result from running a query. ',
  })

export type S3Configuration = z.infer<typeof S3ConfigurationSchema>

export const ErrorReportConfigurationSchema = z
  .object({
    S3Configuration: z.intersection(
      S3ConfigurationSchema,
      z.any().meta({ description: 'The S3 configuration for the error reports.' }),
    ),
  })
  .meta({ description: 'Configuration required for error reporting.' })

export type ErrorReportConfiguration = z.infer<typeof ErrorReportConfigurationSchema>

export const CreateScheduledQueryRequestSchema = z.object({
  Name: z.intersection(
    ScheduledQueryNameSchema,
    z.any().meta({ description: 'Name of the scheduled query.' }),
  ),
  QueryString: z.intersection(
    QueryStringSchema,
    z
      .any()
      .meta({
        description:
          '<p>The query string to run. Parameter names can be specified in the query string <code>@</code> character followed by an identifier. The named Parameter <code>@scheduled_runtime</code> is reserved and can be used in the query to get the time at which the query is scheduled to run.</p> <p>The timestamp calculated according to the ScheduleConfiguration parameter, will be the value of <code>@scheduled_runtime</code> paramater for each query run. For example, consider an instance of a scheduled query executing on 2021-12-01 00:00:00. For this instance, the <code>@scheduled_runtime</code> parameter is initialized to the timestamp 2021-12-01 00:00:00 when invoking the query.</p>',
      }),
  ),
  ScheduleConfiguration: z.intersection(
    ScheduleConfigurationSchema,
    z.any().meta({ description: 'The schedule configuration for the query.' }),
  ),
  NotificationConfiguration: z.intersection(
    NotificationConfigurationSchema,
    z
      .any()
      .meta({
        description:
          'Notification configuration for the scheduled query. A notification is sent by Timestream when a query run finishes, when the state is updated or when you delete it. ',
      }),
  ),
  TargetConfiguration: z
    .intersection(
      TargetConfigurationSchema,
      z.any().meta({ description: 'Configuration used for writing the result of a query.' }),
    )
    .exactOptional(),
  ClientToken: z
    .intersection(
      ClientTokenSchema,
      z
        .any()
        .meta({
          description:
            '<p>Using a ClientToken makes the call to CreateScheduledQuery idempotent, in other words, making the same request repeatedly will produce the same result. Making multiple identical CreateScheduledQuery requests has the same effect as making a single request. </p> <ul> <li> <p> If CreateScheduledQuery is called without a <code>ClientToken</code>, the Query SDK generates a <code>ClientToken</code> on your behalf.</p> </li> <li> <p> After 8 hours, any request with the same <code>ClientToken</code> is treated as a new request. </p> </li> </ul>',
        }),
    )
    .exactOptional(),
  ScheduledQueryExecutionRoleArn: z.intersection(
    AmazonResourceNameSchema,
    z
      .any()
      .meta({
        description:
          'The ARN for the IAM role that Timestream will assume when running the scheduled query. ',
      }),
  ),
  Tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'A list of key-value pairs to label the scheduled query.' }),
    )
    .exactOptional(),
  KmsKeyId: z
    .intersection(
      StringValue2048Schema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon KMS key used to encrypt the scheduled query resource, at-rest. If the Amazon KMS key is not specified, the scheduled query resource will be encrypted with a Timestream owned Amazon KMS key. To specify a KMS key, use the key ID, key ARN, alias name, or alias ARN. When using an alias name, prefix the name with <i>alias/</i> </p> <p>If ErrorReportConfiguration uses <code>SSE_KMS</code> as encryption type, the same KmsKeyId is used to encrypt the error report at rest.</p>',
        }),
    )
    .exactOptional(),
  ErrorReportConfiguration: z.intersection(
    ErrorReportConfigurationSchema,
    z
      .any()
      .meta({
        description:
          'Configuration for error reporting. Error reports will be generated when a problem is encountered when writing the query results. ',
      }),
  ),
})

export type CreateScheduledQueryRequest = z.infer<typeof CreateScheduledQueryRequestSchema>

export const ConflictExceptionSchema = z.any()

export type ConflictException = z.infer<typeof ConflictExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = z.any()

export type ServiceQuotaExceededException = z.infer<typeof ServiceQuotaExceededExceptionSchema>

export const DeleteScheduledQueryRequestSchema = z.object({
  ScheduledQueryArn: z.intersection(
    AmazonResourceNameSchema,
    z.any().meta({ description: 'The ARN of the scheduled query. ' }),
  ),
})

export type DeleteScheduledQueryRequest = z.infer<typeof DeleteScheduledQueryRequestSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const LongSchema = z.int()

export type Long = z.infer<typeof LongSchema>

export const EndpointSchema = z
  .object({
    Address: z.intersection(StringSchema, z.any().meta({ description: 'An endpoint address.' })),
    CachePeriodInMinutes: z.intersection(
      LongSchema,
      z.any().meta({ description: 'The TTL for the endpoint, in minutes.' }),
    ),
  })
  .meta({
    description:
      'Represents an available endpoint against which to make API calls against, as well as the TTL for that endpoint.',
  })

export type Endpoint = z.infer<typeof EndpointSchema>

export const EndpointsSchema = z.array(EndpointSchema)

export type Endpoints = z.infer<typeof EndpointsSchema>

export const DescribeEndpointsResponseSchema = z.object({
  Endpoints: z.intersection(
    EndpointsSchema,
    z
      .any()
      .meta({
        description:
          'An <code>Endpoints</code> object is returned when a <code>DescribeEndpoints</code> request is made.',
      }),
  ),
})

export type DescribeEndpointsResponse = z.infer<typeof DescribeEndpointsResponseSchema>

export const DescribeEndpointsRequestSchema = z.object({})

export type DescribeEndpointsRequest = z.infer<typeof DescribeEndpointsRequestSchema>

export const TimeSchema = z.iso.datetime({ offset: true })

export type Time = z.infer<typeof TimeSchema>

export const ScheduledQueryStateSchema = z.enum(['ENABLED', 'DISABLED'])

export type ScheduledQueryState = z.infer<typeof ScheduledQueryStateSchema>

export const ScheduledQueryRunStatusSchema = z.enum([
  'AUTO_TRIGGER_SUCCESS',
  'AUTO_TRIGGER_FAILURE',
  'MANUAL_TRIGGER_SUCCESS',
  'MANUAL_TRIGGER_FAILURE',
])

export type ScheduledQueryRunStatus = z.infer<typeof ScheduledQueryRunStatusSchema>

export const ExecutionStatsSchema = z
  .object({
    ExecutionTimeInMillis: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'Total time, measured in milliseconds, that was needed for the scheduled query run to complete.',
          }),
      )
      .exactOptional(),
    DataWrites: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'Data writes metered for records ingested in a single scheduled query run.',
          }),
      )
      .exactOptional(),
    BytesMetered: z
      .intersection(
        LongSchema,
        z.any().meta({ description: 'Bytes metered for a single scheduled query run.' }),
      )
      .exactOptional(),
    RecordsIngested: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description: 'The number of records ingested for a single scheduled query run. ',
          }),
      )
      .exactOptional(),
    QueryResultRows: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'Number of rows present in the output from running a query before ingestion to destination data source.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Statistics for a single scheduled query run.' })

export type ExecutionStats = z.infer<typeof ExecutionStatsSchema>

export const S3ObjectKeySchema = z.string()

export type S3ObjectKey = z.infer<typeof S3ObjectKeySchema>

export const S3ReportLocationSchema = z
  .object({
    BucketName: z
      .intersection(S3BucketNameSchema, z.any().meta({ description: ' S3 bucket name. ' }))
      .exactOptional(),
    ObjectKey: z
      .intersection(S3ObjectKeySchema, z.any().meta({ description: 'S3 key. ' }))
      .exactOptional(),
  })
  .meta({ description: ' S3 report location for the scheduled query run.' })

export type S3ReportLocation = z.infer<typeof S3ReportLocationSchema>

export const ErrorReportLocationSchema = z
  .object({
    S3ReportLocation: z
      .intersection(
        S3ReportLocationSchema,
        z.any().meta({ description: 'The S3 location where error reports are written.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'This contains the location of the error report for a single scheduled query call. ',
  })

export type ErrorReportLocation = z.infer<typeof ErrorReportLocationSchema>

export const ErrorMessageSchema = z.string()

export type ErrorMessage = z.infer<typeof ErrorMessageSchema>

export const ScheduledQueryRunSummarySchema = z
  .object({
    InvocationTime: z
      .intersection(
        TimeSchema,
        z
          .any()
          .meta({
            description:
              'InvocationTime for this run. This is the time at which the query is scheduled to run. Parameter <code>@scheduled_runtime</code> can be used in the query to get the value. ',
          }),
      )
      .exactOptional(),
    TriggerTime: z
      .intersection(
        TimeSchema,
        z.any().meta({ description: 'The actual time when the query was run.' }),
      )
      .exactOptional(),
    RunStatus: z
      .intersection(
        ScheduledQueryRunStatusSchema,
        z.any().meta({ description: 'The status of a scheduled query run.' }),
      )
      .exactOptional(),
    ExecutionStats: z
      .intersection(
        ExecutionStatsSchema,
        z.any().meta({ description: 'Runtime statistics for a scheduled run.' }),
      )
      .exactOptional(),
    ErrorReportLocation: z
      .intersection(
        ErrorReportLocationSchema,
        z.any().meta({ description: 'S3 location for error report.' }),
      )
      .exactOptional(),
    FailureReason: z
      .intersection(
        ErrorMessageSchema,
        z
          .any()
          .meta({
            description:
              'Error message for the scheduled query in case of failure. You might have to look at the error report to get more detailed error reasons. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Run summary for the scheduled query' })

export type ScheduledQueryRunSummary = z.infer<typeof ScheduledQueryRunSummarySchema>

export const ScheduledQueryRunSummaryListSchema = z.array(ScheduledQueryRunSummarySchema)

export type ScheduledQueryRunSummaryList = z.infer<typeof ScheduledQueryRunSummaryListSchema>

export const ScheduledQueryDescriptionSchema = z
  .object({
    Arn: z.intersection(
      AmazonResourceNameSchema,
      z.any().meta({ description: 'Scheduled query ARN.' }),
    ),
    Name: z.intersection(
      ScheduledQueryNameSchema,
      z.any().meta({ description: 'Name of the scheduled query.' }),
    ),
    QueryString: z.intersection(
      QueryStringSchema,
      z.any().meta({ description: 'The query to be run.' }),
    ),
    CreationTime: z
      .intersection(
        TimeSchema,
        z.any().meta({ description: 'Creation time of the scheduled query.' }),
      )
      .exactOptional(),
    State: z.intersection(
      ScheduledQueryStateSchema,
      z.any().meta({ description: 'State of the scheduled query. ' }),
    ),
    PreviousInvocationTime: z
      .intersection(TimeSchema, z.any().meta({ description: 'Last time the query was run.' }))
      .exactOptional(),
    NextInvocationTime: z
      .intersection(
        TimeSchema,
        z.any().meta({ description: 'The next time the scheduled query is scheduled to run.' }),
      )
      .exactOptional(),
    ScheduleConfiguration: z.intersection(
      ScheduleConfigurationSchema,
      z.any().meta({ description: 'Schedule configuration.' }),
    ),
    NotificationConfiguration: z.intersection(
      NotificationConfigurationSchema,
      z.any().meta({ description: 'Notification configuration.' }),
    ),
    TargetConfiguration: z
      .intersection(
        TargetConfigurationSchema,
        z.any().meta({ description: 'Scheduled query target store configuration.' }),
      )
      .exactOptional(),
    ScheduledQueryExecutionRoleArn: z
      .intersection(
        AmazonResourceNameSchema,
        z.any().meta({ description: 'IAM role that Timestream uses to run the schedule query.' }),
      )
      .exactOptional(),
    KmsKeyId: z
      .intersection(
        StringValue2048Schema,
        z
          .any()
          .meta({
            description:
              'A customer provided KMS key used to encrypt the scheduled query resource.',
          }),
      )
      .exactOptional(),
    ErrorReportConfiguration: z
      .intersection(
        ErrorReportConfigurationSchema,
        z.any().meta({ description: 'Error-reporting configuration for the scheduled query.' }),
      )
      .exactOptional(),
    LastRunSummary: z
      .intersection(
        ScheduledQueryRunSummarySchema,
        z.any().meta({ description: 'Runtime summary for the last scheduled query run. ' }),
      )
      .exactOptional(),
    RecentlyFailedRuns: z
      .intersection(
        ScheduledQueryRunSummaryListSchema,
        z
          .any()
          .meta({ description: 'Runtime summary for the last five failed scheduled query runs.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Structure that describes scheduled query.' })

export type ScheduledQueryDescription = z.infer<typeof ScheduledQueryDescriptionSchema>

export const DescribeScheduledQueryResponseSchema = z.object({
  ScheduledQuery: z.intersection(
    ScheduledQueryDescriptionSchema,
    z.any().meta({ description: 'The scheduled query.' }),
  ),
})

export type DescribeScheduledQueryResponse = z.infer<typeof DescribeScheduledQueryResponseSchema>

export const DescribeScheduledQueryRequestSchema = z.object({
  ScheduledQueryArn: z.intersection(
    AmazonResourceNameSchema,
    z.any().meta({ description: 'The ARN of the scheduled query.' }),
  ),
})

export type DescribeScheduledQueryRequest = z.infer<typeof DescribeScheduledQueryRequestSchema>

export const ExecuteScheduledQueryRequestSchema = z.object({
  ScheduledQueryArn: z.intersection(
    AmazonResourceNameSchema,
    z.any().meta({ description: 'ARN of the scheduled query.' }),
  ),
  InvocationTime: z.intersection(
    TimeSchema,
    z
      .any()
      .meta({
        description:
          'The timestamp in UTC. Query will be run as if it was invoked at this timestamp. ',
      }),
  ),
  ClientToken: z
    .intersection(ClientTokenSchema, z.any().meta({ description: 'Not used. ' }))
    .exactOptional(),
})

export type ExecuteScheduledQueryRequest = z.infer<typeof ExecuteScheduledQueryRequestSchema>

export const TimestreamDestinationSchema = z
  .object({
    DatabaseName: z
      .intersection(ResourceNameSchema, z.any().meta({ description: 'Timestream database name. ' }))
      .exactOptional(),
    TableName: z
      .intersection(ResourceNameSchema, z.any().meta({ description: 'Timestream table name. ' }))
      .exactOptional(),
  })
  .meta({ description: 'Destination for scheduled query.' })

export type TimestreamDestination = z.infer<typeof TimestreamDestinationSchema>

export const TargetDestinationSchema = z
  .object({
    TimestreamDestination: z
      .intersection(
        TimestreamDestinationSchema,
        z
          .any()
          .meta({ description: 'Query result destination details for Timestream data source.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Destination details to write data for a target data source. Current supported data source is Timestream.',
  })

export type TargetDestination = z.infer<typeof TargetDestinationSchema>

export const ScheduledQuerySchema = z
  .object({
    Arn: z.intersection(
      AmazonResourceNameSchema,
      z.any().meta({ description: 'The Amazon Resource Name.' }),
    ),
    Name: z.intersection(
      ScheduledQueryNameSchema,
      z.any().meta({ description: 'The name of the scheduled query.' }),
    ),
    CreationTime: z
      .intersection(
        TimeSchema,
        z.any().meta({ description: 'The creation time of the scheduled query.' }),
      )
      .exactOptional(),
    State: z.intersection(
      ScheduledQueryStateSchema,
      z.any().meta({ description: 'State of scheduled query. ' }),
    ),
    PreviousInvocationTime: z
      .intersection(
        TimeSchema,
        z.any().meta({ description: 'The last time the scheduled query was run.' }),
      )
      .exactOptional(),
    NextInvocationTime: z
      .intersection(
        TimeSchema,
        z.any().meta({ description: 'The next time the scheduled query is to be run.' }),
      )
      .exactOptional(),
    ErrorReportConfiguration: z
      .intersection(
        ErrorReportConfigurationSchema,
        z.any().meta({ description: 'Configuration for scheduled query error reporting.' }),
      )
      .exactOptional(),
    TargetDestination: z
      .intersection(
        TargetDestinationSchema,
        z
          .any()
          .meta({
            description: 'Target data source where final scheduled query result will be written.',
          }),
      )
      .exactOptional(),
    LastRunStatus: z
      .intersection(
        ScheduledQueryRunStatusSchema,
        z.any().meta({ description: 'Status of the last scheduled query run.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Scheduled Query' })

export type ScheduledQuery = z.infer<typeof ScheduledQuerySchema>

export const ScheduledQueryListSchema = z.array(ScheduledQuerySchema)

export type ScheduledQueryList = z.infer<typeof ScheduledQueryListSchema>

export const NextScheduledQueriesResultsTokenSchema = z.string()

export type NextScheduledQueriesResultsToken = z.infer<
  typeof NextScheduledQueriesResultsTokenSchema
>

export const ListScheduledQueriesResponseSchema = z.object({
  ScheduledQueries: z.intersection(
    ScheduledQueryListSchema,
    z.any().meta({ description: 'A list of scheduled queries.' }),
  ),
  NextToken: z
    .intersection(
      NextScheduledQueriesResultsTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
        }),
    )
    .exactOptional(),
})

export type ListScheduledQueriesResponse = z.infer<typeof ListScheduledQueriesResponseSchema>

export const MaxScheduledQueriesResultsSchema = z.int().min(1).max(1000)

export type MaxScheduledQueriesResults = z.infer<typeof MaxScheduledQueriesResultsSchema>

export const ListScheduledQueriesRequestSchema = z.object({
  MaxResults: z
    .intersection(
      MaxScheduledQueriesResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of items to return in the output. If the total number of items available is more than the value specified, a <code>NextToken</code> is provided in the output. To resume pagination, provide the <code>NextToken</code> value as the argument to the subsequent call to <code>ListScheduledQueriesRequest</code>.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextScheduledQueriesResultsTokenSchema,
      z.any().meta({ description: ' A pagination token to resume pagination.' }),
    )
    .exactOptional(),
})

export type ListScheduledQueriesRequest = z.infer<typeof ListScheduledQueriesRequestSchema>

export const NextTagsForResourceResultsTokenSchema = z.string()

export type NextTagsForResourceResultsToken = z.infer<typeof NextTagsForResourceResultsTokenSchema>

export const ListTagsForResourceResponseSchema = z.object({
  Tags: z.intersection(
    TagListSchema,
    z.any().meta({ description: 'The tags currently associated with the Timestream resource. ' }),
  ),
  NextToken: z
    .intersection(
      NextTagsForResourceResultsTokenSchema,
      z
        .any()
        .meta({
          description:
            'A pagination token to resume pagination with a subsequent call to <code>ListTagsForResourceResponse</code>.',
        }),
    )
    .exactOptional(),
})

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const MaxTagsForResourceResultSchema = z.int().min(1).max(200)

export type MaxTagsForResourceResult = z.infer<typeof MaxTagsForResourceResultSchema>

export const ListTagsForResourceRequestSchema = z.object({
  ResourceARN: z.intersection(
    AmazonResourceNameSchema,
    z
      .any()
      .meta({
        description:
          'The Timestream resource with tags to be listed. This value is an Amazon Resource Name (ARN).',
      }),
  ),
  MaxResults: z
    .intersection(
      MaxTagsForResourceResultSchema,
      z.any().meta({ description: 'The maximum number of tags to return.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTagsForResourceResultsTokenSchema,
      z.any().meta({ description: 'A pagination token to resume pagination.' }),
    )
    .exactOptional(),
})

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const ScalarTypeSchema = z.enum([
  'VARCHAR',
  'BOOLEAN',
  'BIGINT',
  'DOUBLE',
  'TIMESTAMP',
  'DATE',
  'TIME',
  'INTERVAL_DAY_TO_SECOND',
  'INTERVAL_YEAR_TO_MONTH',
  'UNKNOWN',
  'INTEGER',
])

export type ScalarType = z.infer<typeof ScalarTypeSchema>

type TypeType = {
  ScalarType?: z.infer<typeof ScalarTypeSchema> & { [key: string]: unknown }
  ArrayColumnInfo?: z.infer<typeof ColumnInfoSchema> & { [key: string]: unknown }
  TimeSeriesMeasureValueColumnInfo?: z.infer<typeof ColumnInfoSchema> & { [key: string]: unknown }
  RowColumnInfo?: z.infer<typeof ColumnInfoListSchema> & { [key: string]: unknown }
}

export const TypeSchema: z.ZodType<TypeType> = z
  .object({
    ScalarType: z
      .intersection(
        ScalarTypeSchema,
        z
          .any()
          .meta({
            description:
              'Indicates if the column is of type string, integer, Boolean, double, timestamp, date, time. ',
          }),
      )
      .exactOptional(),
    ArrayColumnInfo: z
      .intersection(
        z.lazy(() => ColumnInfoSchema),
        z.any().meta({ description: 'Indicates if the column is an array.' }),
      )
      .exactOptional(),
    TimeSeriesMeasureValueColumnInfo: z
      .intersection(
        z.lazy(() => ColumnInfoSchema),
        z.any().meta({ description: 'Indicates if the column is a timeseries data type.' }),
      )
      .exactOptional(),
    RowColumnInfo: z
      .intersection(
        z.lazy(() => ColumnInfoListSchema),
        z.any().meta({ description: 'Indicates if the column is a row.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains the data type of a column in a query result set. The data type can be scalar or complex. The supported scalar data types are integers, Boolean, string, double, timestamp, date, time, and intervals. The supported complex data types are arrays, rows, and timeseries.',
  })

export type Type = z.infer<typeof TypeSchema>

type ColumnInfoType = {
  Name?: z.infer<typeof StringSchema> & { [key: string]: unknown }
  Type: z.infer<typeof TypeSchema> & { [key: string]: unknown }
}

export const ColumnInfoSchema: z.ZodType<ColumnInfoType> = z
  .object({
    Name: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' The name of the result set column. The name of the result set is available for columns of all data types except for arrays. ',
          }),
      )
      .exactOptional(),
    Type: z.intersection(
      z.lazy(() => TypeSchema),
      z
        .any()
        .meta({
          description:
            'The data type of the result set column. The data type can be a scalar or complex. Scalar data types are integers, strings, doubles, Booleans, and others. Complex data types are types such as arrays, rows, and others. ',
        }),
    ),
  })
  .meta({
    description:
      ' Contains the metadata for query results such as the column names, data types, and other attributes. ',
  })

export type ColumnInfo = z.infer<typeof ColumnInfoSchema>

type ColumnInfoListType = z.infer<typeof ColumnInfoSchema>[]

export const ColumnInfoListSchema: z.ZodType<ColumnInfoListType> = z.array(
  z.lazy(() => ColumnInfoSchema),
)

export type ColumnInfoList = z.infer<typeof ColumnInfoListSchema>

export const NullableBooleanSchema = z.boolean()

export type NullableBoolean = z.infer<typeof NullableBooleanSchema>

export const SelectColumnSchema = z
  .object({
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'Name of the column.' }))
      .exactOptional(),
    Type: TypeSchema.exactOptional(),
    DatabaseName: z
      .intersection(
        ResourceNameSchema,
        z.any().meta({ description: ' Database that has this column.' }),
      )
      .exactOptional(),
    TableName: z
      .intersection(
        ResourceNameSchema,
        z.any().meta({ description: 'Table within the database that has this column. ' }),
      )
      .exactOptional(),
    Aliased: z
      .intersection(
        NullableBooleanSchema,
        z
          .any()
          .meta({
            description: 'True, if the column name was aliased by the query. False otherwise.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Details of the column that is returned by the query. ' })

export type SelectColumn = z.infer<typeof SelectColumnSchema>

export const SelectColumnListSchema = z.array(SelectColumnSchema)

export type SelectColumnList = z.infer<typeof SelectColumnListSchema>

export const ParameterMappingSchema = z
  .object({
    Name: z.intersection(StringSchema, z.any().meta({ description: 'Parameter name.' })),
    Type: TypeSchema,
  })
  .meta({ description: 'Mapping for named parameters.' })

export type ParameterMapping = z.infer<typeof ParameterMappingSchema>

export const ParameterMappingListSchema = z.array(ParameterMappingSchema)

export type ParameterMappingList = z.infer<typeof ParameterMappingListSchema>

export const PrepareQueryResponseSchema = z.object({
  QueryString: z.intersection(
    QueryStringSchema,
    z.any().meta({ description: 'The query string that you want prepare.' }),
  ),
  Columns: z.intersection(
    SelectColumnListSchema,
    z
      .any()
      .meta({ description: 'A list of SELECT clause columns of the submitted query string. ' }),
  ),
  Parameters: z.intersection(
    ParameterMappingListSchema,
    z.any().meta({ description: 'A list of parameters used in the submitted query string. ' }),
  ),
})

export type PrepareQueryResponse = z.infer<typeof PrepareQueryResponseSchema>

export const PrepareQueryRequestSchema = z.object({
  QueryString: z.intersection(
    QueryStringSchema,
    z
      .any()
      .meta({
        description:
          'The Timestream query string that you want to use as a prepared statement. Parameter names can be specified in the query string <code>@</code> character followed by an identifier. ',
      }),
  ),
  ValidateOnly: z
    .intersection(
      NullableBooleanSchema,
      z
        .any()
        .meta({
          description:
            'By setting this value to <code>true</code>, Timestream will only validate that the query string is a valid Timestream query, and not store the prepared query for later use.',
        }),
    )
    .exactOptional(),
})

export type PrepareQueryRequest = z.infer<typeof PrepareQueryRequestSchema>

export const PaginationTokenSchema = z.string().min(1).max(2048)

export type PaginationToken = z.infer<typeof PaginationTokenSchema>

export const ScalarValueSchema = z.string()

export type ScalarValue = z.infer<typeof ScalarValueSchema>

export const TimestampSchema = z.string()

export type Timestamp = z.infer<typeof TimestampSchema>

type RowType = { Data: z.infer<typeof DatumListSchema> & { [key: string]: unknown } }

export const RowSchema: z.ZodType<RowType> = z
  .object({
    Data: z.intersection(
      z.lazy(() => DatumListSchema),
      z.any().meta({ description: 'List of data points in a single row of the result set.' }),
    ),
  })
  .meta({ description: 'Represents a single row in the query results.' })

export type Row = z.infer<typeof RowSchema>

type DatumListType = z.infer<typeof DatumSchema>[]

export const DatumListSchema: z.ZodType<DatumListType> = z.array(z.lazy(() => DatumSchema))

export type DatumList = z.infer<typeof DatumListSchema>

type DatumType = {
  ScalarValue?: z.infer<typeof ScalarValueSchema> & { [key: string]: unknown }
  TimeSeriesValue?: z.infer<typeof TimeSeriesDataPointListSchema> & { [key: string]: unknown }
  ArrayValue?: z.infer<typeof DatumListSchema> & { [key: string]: unknown }
  RowValue?: z.infer<typeof RowSchema> & { [key: string]: unknown }
  NullValue?: z.infer<typeof NullableBooleanSchema> & { [key: string]: unknown }
}

export const DatumSchema: z.ZodType<DatumType> = z
  .object({
    ScalarValue: z
      .intersection(
        ScalarValueSchema,
        z
          .any()
          .meta({
            description:
              ' Indicates if the data point is a scalar value such as integer, string, double, or Boolean. ',
          }),
      )
      .exactOptional(),
    TimeSeriesValue: z
      .intersection(
        z.lazy(() => TimeSeriesDataPointListSchema),
        z.any().meta({ description: ' Indicates if the data point is a timeseries data type. ' }),
      )
      .exactOptional(),
    ArrayValue: z
      .intersection(
        z.lazy(() => DatumListSchema),
        z.any().meta({ description: ' Indicates if the data point is an array. ' }),
      )
      .exactOptional(),
    RowValue: z
      .intersection(
        z.lazy(() => RowSchema),
        z.any().meta({ description: ' Indicates if the data point is a row. ' }),
      )
      .exactOptional(),
    NullValue: z
      .intersection(
        NullableBooleanSchema,
        z.any().meta({ description: ' Indicates if the data point is null. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: ' Datum represents a single data point in a query result. ' })

export type Datum = z.infer<typeof DatumSchema>

type TimeSeriesDataPointListType = z.infer<typeof TimeSeriesDataPointSchema>[]

export const TimeSeriesDataPointListSchema: z.ZodType<TimeSeriesDataPointListType> = z.array(
  z.lazy(() => TimeSeriesDataPointSchema),
)

export type TimeSeriesDataPointList = z.infer<typeof TimeSeriesDataPointListSchema>

type TimeSeriesDataPointType = {
  Time: z.infer<typeof TimestampSchema> & { [key: string]: unknown }
  Value: z.infer<typeof DatumSchema> & { [key: string]: unknown }
}

export const TimeSeriesDataPointSchema: z.ZodType<TimeSeriesDataPointType> = z
  .object({
    Time: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The timestamp when the measure value was collected.' }),
    ),
    Value: z.intersection(
      z.lazy(() => DatumSchema),
      z.any().meta({ description: 'The measure value for the data point.' }),
    ),
  })
  .meta({
    description:
      'The timeseries data type represents the values of a measure over time. A time series is an array of rows of timestamps and measure values, with rows sorted in ascending order of time. A TimeSeriesDataPoint is a single data point in the time series. It represents a tuple of (time, measure value) in a time series. ',
  })

export type TimeSeriesDataPoint = z.infer<typeof TimeSeriesDataPointSchema>

export const RowListSchema = z.array(RowSchema)

export type RowList = z.infer<typeof RowListSchema>

export const DoubleSchema = z.number()

export type Double = z.infer<typeof DoubleSchema>

export const QueryStatusSchema = z
  .object({
    ProgressPercentage: z
      .intersection(
        DoubleSchema,
        z.any().meta({ description: 'The progress of the query, expressed as a percentage.' }),
      )
      .exactOptional(),
    CumulativeBytesScanned: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'The amount of data scanned by the query in bytes. This is a cumulative sum and represents the total amount of bytes scanned since the query was started. ',
          }),
      )
      .exactOptional(),
    CumulativeBytesMetered: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'The amount of data scanned by the query in bytes that you will be charged for. This is a cumulative sum and represents the total amount of data that you will be charged for since the query was started. The charge is applied only once and is either applied when the query completes running or when the query is cancelled. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Information about the status of the query, including progress and bytes scanned.',
  })

export type QueryStatus = z.infer<typeof QueryStatusSchema>

export const QueryResponseSchema = z.object({
  QueryId: z.intersection(
    QueryIdSchema,
    z.any().meta({ description: ' A unique ID for the given query. ' }),
  ),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            ' A pagination token that can be used again on a <code>Query</code> call to get the next set of results. ',
        }),
    )
    .exactOptional(),
  Rows: z.intersection(
    RowListSchema,
    z.any().meta({ description: ' The result set rows returned by the query. ' }),
  ),
  ColumnInfo: z.intersection(
    ColumnInfoListSchema,
    z.any().meta({ description: ' The column data types of the returned result set. ' }),
  ),
  QueryStatus: z
    .intersection(
      QueryStatusSchema,
      z
        .any()
        .meta({
          description:
            'Information about the status of the query, including progress and bytes scanned.',
        }),
    )
    .exactOptional(),
})

export type QueryResponse = z.infer<typeof QueryResponseSchema>

export const ClientRequestTokenSchema = z.string().min(32).max(128)

export type ClientRequestToken = z.infer<typeof ClientRequestTokenSchema>

export const MaxQueryResultsSchema = z.int().min(1).max(1000)

export type MaxQueryResults = z.infer<typeof MaxQueryResultsSchema>

export const QueryRequestSchema = z.object({
  QueryString: z.intersection(
    QueryStringSchema,
    z.any().meta({ description: ' The query to be run by Timestream. ' }),
  ),
  ClientToken: z
    .intersection(
      ClientRequestTokenSchema,
      z
        .any()
        .meta({
          description:
            '<p> Unique, case-sensitive string of up to 64 ASCII characters specified when a <code>Query</code> request is made. Providing a <code>ClientToken</code> makes the call to <code>Query</code> <i>idempotent</i>. This means that running the same query repeatedly will produce the same result. In other words, making multiple identical <code>Query</code> requests has the same effect as making a single request. When using <code>ClientToken</code> in a query, note the following: </p> <ul> <li> <p> If the Query API is instantiated without a <code>ClientToken</code>, the Query SDK generates a <code>ClientToken</code> on your behalf.</p> </li> <li> <p>If the <code>Query</code> invocation only contains the <code>ClientToken</code> but does not include a <code>NextToken</code>, that invocation of <code>Query</code> is assumed to be a new query run.</p> </li> <li> <p>If the invocation contains <code>NextToken</code>, that particular invocation is assumed to be a subsequent invocation of a prior call to the Query API, and a result set is returned.</p> </li> <li> <p> After 4 hours, any request with the same <code>ClientToken</code> is treated as a new request. </p> </li> </ul>',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            '<p> A pagination token used to return a set of results. When the <code>Query</code> API is invoked using <code>NextToken</code>, that particular invocation is assumed to be a subsequent invocation of a prior call to <code>Query</code>, and a result set is returned. However, if the <code>Query</code> invocation only contains the <code>ClientToken</code>, that invocation of <code>Query</code> is assumed to be a new query run. </p> <p>Note the following when using NextToken in a query:</p> <ul> <li> <p>A pagination token can be used for up to five <code>Query</code> invocations, OR for a duration of up to 1 hour – whichever comes first.</p> </li> <li> <p>Using the same <code>NextToken</code> will return the same set of records. To keep paginating through the result set, you must to use the most recent <code>nextToken</code>.</p> </li> <li> <p>Suppose a <code>Query</code> invocation returns two <code>NextToken</code> values, <code>TokenA</code> and <code>TokenB</code>. If <code>TokenB</code> is used in a subsequent <code>Query</code> invocation, then <code>TokenA</code> is invalidated and cannot be reused.</p> </li> <li> <p>To request a previous result set from a query after pagination has begun, you must re-invoke the Query API.</p> </li> <li> <p>The latest <code>NextToken</code> should be used to paginate until <code>null</code> is returned, at which point a new <code>NextToken</code> should be used.</p> </li> <li> <p> If the IAM principal of the query initiator and the result reader are not the same and/or the query initiator and the result reader do not have the same query string in the query requests, the query will fail with an <code>Invalid pagination token</code> error. </p> </li> </ul>',
        }),
    )
    .exactOptional(),
  MaxRows: z
    .intersection(
      MaxQueryResultsSchema,
      z
        .any()
        .meta({
          description:
            '<p> The total number of rows to be returned in the <code>Query</code> output. The initial run of <code>Query</code> with a <code>MaxRows</code> value specified will return the result set of the query in two cases: </p> <ul> <li> <p>The size of the result is less than <code>1MB</code>.</p> </li> <li> <p>The number of rows in the result set is less than the value of <code>maxRows</code>.</p> </li> </ul> <p>Otherwise, the initial invocation of <code>Query</code> only returns a <code>NextToken</code>, which can then be used in subsequent calls to fetch the result set. To resume pagination, provide the <code>NextToken</code> value in the subsequent command.</p> <p>If the row size is large (e.g. a row has many columns), Timestream may return fewer rows to keep the response size from exceeding the 1 MB limit. If <code>MaxRows</code> is not provided, Timestream will send the necessary number of rows to meet the 1 MB limit.</p>',
        }),
    )
    .exactOptional(),
})

export type QueryRequest = z.infer<typeof QueryRequestSchema>

export const QueryExecutionExceptionSchema = z.any()

export type QueryExecutionException = z.infer<typeof QueryExecutionExceptionSchema>

export const TagResourceResponseSchema = z.object({})

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = z.object({
  ResourceARN: z.intersection(
    AmazonResourceNameSchema,
    z
      .any()
      .meta({
        description:
          'Identifies the Timestream resource to which tags should be added. This value is an Amazon Resource Name (ARN).',
      }),
  ),
  Tags: z.intersection(
    TagListSchema,
    z.any().meta({ description: 'The tags to be assigned to the Timestream resource.' }),
  ),
})

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = z.object({})

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = z.array(TagKeySchema).min(0).max(200)

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = z.object({
  ResourceARN: z.intersection(
    AmazonResourceNameSchema,
    z
      .any()
      .meta({
        description:
          'The Timestream resource that the tags will be removed from. This value is an Amazon Resource Name (ARN). ',
      }),
  ),
  TagKeys: z.intersection(
    TagKeyListSchema,
    z
      .any()
      .meta({
        description:
          'A list of tags keys. Existing tags of the resource whose keys are members of this list will be removed from the Timestream resource. ',
      }),
  ),
})

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateScheduledQueryRequestSchema = z.object({
  ScheduledQueryArn: z.intersection(
    AmazonResourceNameSchema,
    z.any().meta({ description: 'ARN of the scheuled query.' }),
  ),
  State: z.intersection(
    ScheduledQueryStateSchema,
    z.any().meta({ description: 'State of the scheduled query. ' }),
  ),
})

export type UpdateScheduledQueryRequest = z.infer<typeof UpdateScheduledQueryRequestSchema>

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

export const postXAmzTargetTimestream20181101CancelQueryHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Timestream_20181101.CancelQuery'),
  }),
  json: CancelQueryRequestSchema,
  response: CancelQueryResponseSchema,
})

export const postXAmzTargetTimestream20181101CreateScheduledQueryHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Timestream_20181101.CreateScheduledQuery'),
  }),
  json: CreateScheduledQueryRequestSchema,
  response: CreateScheduledQueryResponseSchema,
})

export const postXAmzTargetTimestream20181101DeleteScheduledQueryHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Timestream_20181101.DeleteScheduledQuery'),
  }),
  json: DeleteScheduledQueryRequestSchema,
})

export const postXAmzTargetTimestream20181101DescribeEndpointsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Timestream_20181101.DescribeEndpoints'),
  }),
  json: DescribeEndpointsRequestSchema,
  response: DescribeEndpointsResponseSchema,
})

export const postXAmzTargetTimestream20181101DescribeScheduledQueryHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Timestream_20181101.DescribeScheduledQuery'),
  }),
  json: DescribeScheduledQueryRequestSchema,
  response: DescribeScheduledQueryResponseSchema,
})

export const postXAmzTargetTimestream20181101ExecuteScheduledQueryHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Timestream_20181101.ExecuteScheduledQuery'),
  }),
  json: ExecuteScheduledQueryRequestSchema,
})

export const postXAmzTargetTimestream20181101ListScheduledQueriesHandler = defineHandler({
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
    'x-amz-target': z.literal('Timestream_20181101.ListScheduledQueries'),
  }),
  json: ListScheduledQueriesRequestSchema,
  response: ListScheduledQueriesResponseSchema,
})

export const postXAmzTargetTimestream20181101ListTagsForResourceHandler = defineHandler({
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
    'x-amz-target': z.literal('Timestream_20181101.ListTagsForResource'),
  }),
  json: ListTagsForResourceRequestSchema,
  response: ListTagsForResourceResponseSchema,
})

export const postXAmzTargetTimestream20181101PrepareQueryHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Timestream_20181101.PrepareQuery'),
  }),
  json: PrepareQueryRequestSchema,
  response: PrepareQueryResponseSchema,
})

export const postXAmzTargetTimestream20181101QueryHandler = defineHandler({
  query: z.object({ MaxRows: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Timestream_20181101.Query'),
  }),
  json: QueryRequestSchema,
  response: QueryResponseSchema,
})

export const postXAmzTargetTimestream20181101TagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Timestream_20181101.TagResource'),
  }),
  json: TagResourceRequestSchema,
  response: TagResourceResponseSchema,
})

export const postXAmzTargetTimestream20181101UntagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Timestream_20181101.UntagResource'),
  }),
  json: UntagResourceRequestSchema,
  response: UntagResourceResponseSchema,
})

export const postXAmzTargetTimestream20181101UpdateScheduledQueryHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Timestream_20181101.UpdateScheduledQuery'),
  }),
  json: UpdateScheduledQueryRequestSchema,
})
