import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const StringSchema = v.pipe(v.string(), v.metadata({ ref: 'String' }))

export type String = v.InferOutput<typeof StringSchema>

export const CancelQueryResponseSchema = v.pipe(
  v.partial(
    v.object({
      CancellationMessage: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' A <code>CancellationMessage</code> is returned when a <code>CancelQuery</code> request for the query specified by <code>QueryId</code> has already been issued. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CancelQueryResponse' }),
)

export type CancelQueryResponse = v.InferOutput<typeof CancelQueryResponseSchema>

export const QueryIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-zA-Z0-9]+/), v.minCodePoints(1), v.maxCodePoints(64)),
  v.metadata({ ref: 'QueryId' }),
)

export type QueryId = v.InferOutput<typeof QueryIdSchema>

export const CancelQueryRequestSchema = v.pipe(
  v.object({
    QueryId: v.intersect([
      QueryIdSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The ID of the query that needs to be cancelled. <code>QueryID</code> is returned as part of the query result. ',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'CancelQueryRequest' }),
)

export type CancelQueryRequest = v.InferOutput<typeof CancelQueryRequestSchema>

export const AccessDeniedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'AccessDeniedException' }),
)

export type AccessDeniedException = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const InternalServerExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InternalServerException' }),
)

export type InternalServerException = v.InferOutput<typeof InternalServerExceptionSchema>

export const ThrottlingExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ThrottlingException' }))

export type ThrottlingException = v.InferOutput<typeof ThrottlingExceptionSchema>

export const ValidationExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ValidationException' }))

export type ValidationException = v.InferOutput<typeof ValidationExceptionSchema>

export const InvalidEndpointExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidEndpointException' }),
)

export type InvalidEndpointException = v.InferOutput<typeof InvalidEndpointExceptionSchema>

export const AmazonResourceNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
  v.metadata({ ref: 'AmazonResourceName' }),
)

export type AmazonResourceName = v.InferOutput<typeof AmazonResourceNameSchema>

export const CreateScheduledQueryResponseSchema = v.pipe(
  v.object({
    Arn: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(v.any(), v.description('ARN for the created scheduled query.')),
    ]),
  }),
  v.metadata({ ref: 'CreateScheduledQueryResponse' }),
)

export type CreateScheduledQueryResponse = v.InferOutput<typeof CreateScheduledQueryResponseSchema>

export const ScheduledQueryNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-zA-Z0-9_.-]+/), v.minCodePoints(1), v.maxCodePoints(64)),
  v.metadata({ ref: 'ScheduledQueryName' }),
)

export type ScheduledQueryName = v.InferOutput<typeof ScheduledQueryNameSchema>

export const QueryStringSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(262144)),
  v.metadata({ ref: 'QueryString' }),
)

export type QueryString = v.InferOutput<typeof QueryStringSchema>

export const ScheduleExpressionSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'ScheduleExpression' }),
)

export type ScheduleExpression = v.InferOutput<typeof ScheduleExpressionSchema>

export const ScheduleConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      ScheduleExpression: v.intersect([
        ScheduleExpressionSchema,
        v.pipe(
          v.any(),
          v.description(
            'An expression that denotes when to trigger the scheduled query run. This can be a cron expression or a rate expression. ',
          ),
        ),
      ]),
    }),
    v.description('Configuration of the schedule of the query.'),
  ),
  v.metadata({ ref: 'ScheduleConfiguration' }),
)

export type ScheduleConfiguration = v.InferOutput<typeof ScheduleConfigurationSchema>

export const SnsConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      TopicArn: v.intersect([
        AmazonResourceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'SNS topic ARN that the scheduled query status notifications will be sent to.',
          ),
        ),
      ]),
    }),
    v.description('Details on SNS that are required to send the notification.'),
  ),
  v.metadata({ ref: 'SnsConfiguration' }),
)

export type SnsConfiguration = v.InferOutput<typeof SnsConfigurationSchema>

export const NotificationConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      SnsConfiguration: v.intersect([
        SnsConfigurationSchema,
        v.pipe(v.any(), v.description('Details on SNS configuration. ')),
      ]),
    }),
    v.description(
      'Notification configuration for a scheduled query. A notification is sent by Timestream when a scheduled query is created, its state is updated or when it is deleted. ',
    ),
  ),
  v.metadata({ ref: 'NotificationConfiguration' }),
)

export type NotificationConfiguration = v.InferOutput<typeof NotificationConfigurationSchema>

export const ResourceNameSchema = v.pipe(v.string(), v.metadata({ ref: 'ResourceName' }))

export type ResourceName = v.InferOutput<typeof ResourceNameSchema>

export const SchemaNameSchema = v.pipe(v.string(), v.metadata({ ref: 'SchemaName' }))

export type SchemaName = v.InferOutput<typeof SchemaNameSchema>

export const DimensionValueTypeSchema = v.pipe(
  v.literal('VARCHAR'),
  v.metadata({ ref: 'DimensionValueType' }),
)

export type DimensionValueType = v.InferOutput<typeof DimensionValueTypeSchema>

export const DimensionMappingSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        SchemaNameSchema,
        v.pipe(v.any(), v.description('Column name from query result.')),
      ]),
      DimensionValueType: v.intersect([
        DimensionValueTypeSchema,
        v.pipe(v.any(), v.description('Type for the dimension. ')),
      ]),
    }),
    v.description(
      'This type is used to map column(s) from the query result to a dimension in the destination table.',
    ),
  ),
  v.metadata({ ref: 'DimensionMapping' }),
)

export type DimensionMapping = v.InferOutput<typeof DimensionMappingSchema>

export const DimensionMappingListSchema = v.pipe(
  v.array(DimensionMappingSchema),
  v.metadata({ ref: 'DimensionMappingList' }),
)

export type DimensionMappingList = v.InferOutput<typeof DimensionMappingListSchema>

export const ScalarMeasureValueTypeSchema = v.pipe(
  v.picklist(['BIGINT', 'BOOLEAN', 'DOUBLE', 'VARCHAR', 'TIMESTAMP']),
  v.metadata({ ref: 'ScalarMeasureValueType' }),
)

export type ScalarMeasureValueType = v.InferOutput<typeof ScalarMeasureValueTypeSchema>

export const MultiMeasureAttributeMappingSchema = v.pipe(
  v.pipe(
    v.object({
      SourceColumn: v.intersect([
        SchemaNameSchema,
        v.pipe(
          v.any(),
          v.description('Source column from where the attribute value is to be read.'),
        ),
      ]),
      TargetMultiMeasureAttributeName: v.optional(
        v.intersect([
          SchemaNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'Custom name to be used for attribute name in derived table. If not provided, source column name would be used.',
            ),
          ),
        ]),
      ),
      MeasureValueType: v.intersect([
        ScalarMeasureValueTypeSchema,
        v.pipe(v.any(), v.description('Type of the attribute to be read from the source column.')),
      ]),
    }),
    v.description('Attribute mapping for MULTI value measures.'),
  ),
  v.metadata({ ref: 'MultiMeasureAttributeMapping' }),
)

export type MultiMeasureAttributeMapping = v.InferOutput<typeof MultiMeasureAttributeMappingSchema>

export const MultiMeasureAttributeMappingListSchema = v.pipe(
  v.pipe(v.array(MultiMeasureAttributeMappingSchema), v.minLength(1)),
  v.metadata({ ref: 'MultiMeasureAttributeMappingList' }),
)

export type MultiMeasureAttributeMappingList = v.InferOutput<
  typeof MultiMeasureAttributeMappingListSchema
>

export const MultiMeasureMappingsSchema = v.pipe(
  v.pipe(
    v.object({
      TargetMultiMeasureName: v.optional(
        v.intersect([
          SchemaNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the target multi-measure name in the derived table. This input is required when measureNameColumn is not provided. If MeasureNameColumn is provided, then value from that column will be used as multi-measure name.',
            ),
          ),
        ]),
      ),
      MultiMeasureAttributeMappings: v.intersect([
        MultiMeasureAttributeMappingListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Required. Attribute mappings to be used for mapping query results to ingest data for multi-measure attributes.',
          ),
        ),
      ]),
    }),
    v.description(
      'Only one of MixedMeasureMappings or MultiMeasureMappings is to be provided. MultiMeasureMappings can be used to ingest data as multi measures in the derived table.',
    ),
  ),
  v.metadata({ ref: 'MultiMeasureMappings' }),
)

export type MultiMeasureMappings = v.InferOutput<typeof MultiMeasureMappingsSchema>

export const MeasureValueTypeSchema = v.pipe(
  v.picklist(['BIGINT', 'BOOLEAN', 'DOUBLE', 'VARCHAR', 'MULTI']),
  v.metadata({ ref: 'MeasureValueType' }),
)

export type MeasureValueType = v.InferOutput<typeof MeasureValueTypeSchema>

export const MixedMeasureMappingSchema = v.pipe(
  v.pipe(
    v.object({
      MeasureName: v.optional(
        v.intersect([
          SchemaNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'Refers to the value of measure_name in a result row. This field is required if MeasureNameColumn is provided.',
            ),
          ),
        ]),
      ),
      SourceColumn: v.optional(
        v.intersect([
          SchemaNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'This field refers to the source column from which measure-value is to be read for result materialization.',
            ),
          ),
        ]),
      ),
      TargetMeasureName: v.optional(
        v.intersect([
          SchemaNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'Target measure name to be used. If not provided, the target measure name by default would be measure-name if provided, or sourceColumn otherwise. ',
            ),
          ),
        ]),
      ),
      MeasureValueType: v.intersect([
        MeasureValueTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Type of the value that is to be read from sourceColumn. If the mapping is for MULTI, use MeasureValueType.MULTI.',
          ),
        ),
      ]),
      MultiMeasureAttributeMappings: v.optional(
        v.intersect([
          MultiMeasureAttributeMappingListSchema,
          v.pipe(
            v.any(),
            v.description(
              'Required when measureValueType is MULTI. Attribute mappings for MULTI value measures.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'MixedMeasureMappings are mappings that can be used to ingest data into a mixture of narrow and multi measures in the derived table.',
    ),
  ),
  v.metadata({ ref: 'MixedMeasureMapping' }),
)

export type MixedMeasureMapping = v.InferOutput<typeof MixedMeasureMappingSchema>

export const MixedMeasureMappingListSchema = v.pipe(
  v.pipe(v.array(MixedMeasureMappingSchema), v.minLength(1)),
  v.metadata({ ref: 'MixedMeasureMappingList' }),
)

export type MixedMeasureMappingList = v.InferOutput<typeof MixedMeasureMappingListSchema>

export const TimestreamConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      DatabaseName: v.intersect([
        ResourceNameSchema,
        v.pipe(
          v.any(),
          v.description('Name of Timestream database to which the query result will be written.'),
        ),
      ]),
      TableName: v.intersect([
        ResourceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'Name of Timestream table that the query result will be written to. The table should be within the same database that is provided in Timestream configuration.',
          ),
        ),
      ]),
      TimeColumn: v.intersect([
        SchemaNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'Column from query result that should be used as the time column in destination table. Column type for this should be TIMESTAMP.',
          ),
        ),
      ]),
      DimensionMappings: v.intersect([
        DimensionMappingListSchema,
        v.pipe(
          v.any(),
          v.description(
            ' This is to allow mapping column(s) from the query result to the dimension in the destination table. ',
          ),
        ),
      ]),
      MultiMeasureMappings: v.optional(
        v.intersect([
          MultiMeasureMappingsSchema,
          v.pipe(v.any(), v.description('Multi-measure mappings.')),
        ]),
      ),
      MixedMeasureMappings: v.optional(
        v.intersect([
          MixedMeasureMappingListSchema,
          v.pipe(v.any(), v.description('Specifies how to map measures to multi-measure records.')),
        ]),
      ),
      MeasureNameColumn: v.optional(
        v.intersect([
          SchemaNameSchema,
          v.pipe(v.any(), v.description('Name of the measure column.')),
        ]),
      ),
    }),
    v.description(
      ' Configuration to write data into Timestream database and table. This configuration allows the user to map the query result select columns into the destination table columns. ',
    ),
  ),
  v.metadata({ ref: 'TimestreamConfiguration' }),
)

export type TimestreamConfiguration = v.InferOutput<typeof TimestreamConfigurationSchema>

export const TargetConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      TimestreamConfiguration: v.intersect([
        TimestreamConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Configuration needed to write data into the Timestream database and table.',
          ),
        ),
      ]),
    }),
    v.description('Configuration used for writing the output of a query.'),
  ),
  v.metadata({ ref: 'TargetConfiguration' }),
)

export type TargetConfiguration = v.InferOutput<typeof TargetConfigurationSchema>

export const ClientTokenSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(32), v.maxCodePoints(128)),
  v.metadata({ ref: 'ClientToken' }),
)

export type ClientToken = v.InferOutput<typeof ClientTokenSchema>

export const TagKeySchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'TagKey' }),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)),
  v.metadata({ ref: 'TagValue' }),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.pipe(
    v.object({
      Key: v.intersect([
        TagKeySchema,
        v.pipe(v.any(), v.description('The key of the tag. Tag keys are case sensitive. ')),
      ]),
      Value: v.intersect([
        TagValueSchema,
        v.pipe(
          v.any(),
          v.description('The value of the tag. Tag values are case sensitive and can be null. '),
        ),
      ]),
    }),
    v.description(
      'A tag is a label that you assign to a Timestream database and/or table. Each tag consists of a key and an optional value, both of which you define. Tags enable you to categorize databases and/or tables, for example, by purpose, owner, or environment. ',
    ),
  ),
  v.metadata({ ref: 'Tag' }),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagListSchema = v.pipe(
  v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(200)),
  v.metadata({ ref: 'TagList' }),
)

export type TagList = v.InferOutput<typeof TagListSchema>

export const StringValue2048Schema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
  v.metadata({ ref: 'StringValue2048' }),
)

export type StringValue2048 = v.InferOutput<typeof StringValue2048Schema>

export const S3BucketNameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/[a-z0-9][\.\-a-z0-9]{1,61}[a-z0-9]/),
    v.minCodePoints(3),
    v.maxCodePoints(63),
  ),
  v.metadata({ ref: 'S3BucketName' }),
)

export type S3BucketName = v.InferOutput<typeof S3BucketNameSchema>

export const S3ObjectKeyPrefixSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/[a-zA-Z0-9|!\-_*'\(\)]([a-zA-Z0-9]|[!\-_*'\(\)\/.])+/),
    v.minCodePoints(1),
    v.maxCodePoints(896),
  ),
  v.metadata({ ref: 'S3ObjectKeyPrefix' }),
)

export type S3ObjectKeyPrefix = v.InferOutput<typeof S3ObjectKeyPrefixSchema>

export const S3EncryptionOptionSchema = v.pipe(
  v.picklist(['SSE_S3', 'SSE_KMS']),
  v.metadata({ ref: 'S3EncryptionOption' }),
)

export type S3EncryptionOption = v.InferOutput<typeof S3EncryptionOptionSchema>

export const S3ConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      BucketName: v.intersect([
        S3BucketNameSchema,
        v.pipe(
          v.any(),
          v.description(' Name of the S3 bucket under which error reports will be created.'),
        ),
      ]),
      ObjectKeyPrefix: v.optional(
        v.intersect([
          S3ObjectKeyPrefixSchema,
          v.pipe(
            v.any(),
            v.description(
              ' Prefix for the error report key. Timestream by default adds the following prefix to the error report path. ',
            ),
          ),
        ]),
      ),
      EncryptionOption: v.optional(
        v.intersect([
          S3EncryptionOptionSchema,
          v.pipe(
            v.any(),
            v.description(
              ' Encryption at rest options for the error reports. If no encryption option is specified, Timestream will choose SSE_S3 as default. ',
            ),
          ),
        ]),
      ),
    }),
    v.description('Details on S3 location for error reports that result from running a query. '),
  ),
  v.metadata({ ref: 'S3Configuration' }),
)

export type S3Configuration = v.InferOutput<typeof S3ConfigurationSchema>

export const ErrorReportConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      S3Configuration: v.intersect([
        S3ConfigurationSchema,
        v.pipe(v.any(), v.description('The S3 configuration for the error reports.')),
      ]),
    }),
    v.description('Configuration required for error reporting.'),
  ),
  v.metadata({ ref: 'ErrorReportConfiguration' }),
)

export type ErrorReportConfiguration = v.InferOutput<typeof ErrorReportConfigurationSchema>

export const CreateScheduledQueryRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      ScheduledQueryNameSchema,
      v.pipe(v.any(), v.description('Name of the scheduled query.')),
    ]),
    QueryString: v.intersect([
      QueryStringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The query string to run. Parameter names can be specified in the query string <code>@</code> character followed by an identifier. The named Parameter <code>@scheduled_runtime</code> is reserved and can be used in the query to get the time at which the query is scheduled to run.</p> <p>The timestamp calculated according to the ScheduleConfiguration parameter, will be the value of <code>@scheduled_runtime</code> paramater for each query run. For example, consider an instance of a scheduled query executing on 2021-12-01 00:00:00. For this instance, the <code>@scheduled_runtime</code> parameter is initialized to the timestamp 2021-12-01 00:00:00 when invoking the query.</p>',
        ),
      ),
    ]),
    ScheduleConfiguration: v.intersect([
      ScheduleConfigurationSchema,
      v.pipe(v.any(), v.description('The schedule configuration for the query.')),
    ]),
    NotificationConfiguration: v.intersect([
      NotificationConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'Notification configuration for the scheduled query. A notification is sent by Timestream when a query run finishes, when the state is updated or when you delete it. ',
        ),
      ),
    ]),
    TargetConfiguration: v.optional(
      v.intersect([
        TargetConfigurationSchema,
        v.pipe(v.any(), v.description('Configuration used for writing the result of a query.')),
      ]),
    ),
    ClientToken: v.optional(
      v.intersect([
        ClientTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Using a ClientToken makes the call to CreateScheduledQuery idempotent, in other words, making the same request repeatedly will produce the same result. Making multiple identical CreateScheduledQuery requests has the same effect as making a single request. </p> <ul> <li> <p> If CreateScheduledQuery is called without a <code>ClientToken</code>, the Query SDK generates a <code>ClientToken</code> on your behalf.</p> </li> <li> <p> After 8 hours, any request with the same <code>ClientToken</code> is treated as a new request. </p> </li> </ul>',
          ),
        ),
      ]),
    ),
    ScheduledQueryExecutionRoleArn: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN for the IAM role that Timestream will assume when running the scheduled query. ',
        ),
      ),
    ]),
    Tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('A list of key-value pairs to label the scheduled query.')),
      ]),
    ),
    KmsKeyId: v.optional(
      v.intersect([
        StringValue2048Schema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon KMS key used to encrypt the scheduled query resource, at-rest. If the Amazon KMS key is not specified, the scheduled query resource will be encrypted with a Timestream owned Amazon KMS key. To specify a KMS key, use the key ID, key ARN, alias name, or alias ARN. When using an alias name, prefix the name with <i>alias/</i> </p> <p>If ErrorReportConfiguration uses <code>SSE_KMS</code> as encryption type, the same KmsKeyId is used to encrypt the error report at rest.</p>',
          ),
        ),
      ]),
    ),
    ErrorReportConfiguration: v.intersect([
      ErrorReportConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'Configuration for error reporting. Error reports will be generated when a problem is encountered when writing the query results. ',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'CreateScheduledQueryRequest' }),
)

export type CreateScheduledQueryRequest = v.InferOutput<typeof CreateScheduledQueryRequestSchema>

export const ConflictExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ConflictException' }))

export type ConflictException = v.InferOutput<typeof ConflictExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ServiceQuotaExceededException' }),
)

export type ServiceQuotaExceededException = v.InferOutput<
  typeof ServiceQuotaExceededExceptionSchema
>

export const DeleteScheduledQueryRequestSchema = v.pipe(
  v.object({
    ScheduledQueryArn: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(v.any(), v.description('The ARN of the scheduled query. ')),
    ]),
  }),
  v.metadata({ ref: 'DeleteScheduledQueryRequest' }),
)

export type DeleteScheduledQueryRequest = v.InferOutput<typeof DeleteScheduledQueryRequestSchema>

export const ResourceNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceNotFoundException' }),
)

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const LongSchema = v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ ref: 'Long' }))

export type Long = v.InferOutput<typeof LongSchema>

export const EndpointSchema = v.pipe(
  v.pipe(
    v.object({
      Address: v.intersect([StringSchema, v.pipe(v.any(), v.description('An endpoint address.'))]),
      CachePeriodInMinutes: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('The TTL for the endpoint, in minutes.')),
      ]),
    }),
    v.description(
      'Represents an available endpoint against which to make API calls against, as well as the TTL for that endpoint.',
    ),
  ),
  v.metadata({ ref: 'Endpoint' }),
)

export type Endpoint = v.InferOutput<typeof EndpointSchema>

export const EndpointsSchema = v.pipe(v.array(EndpointSchema), v.metadata({ ref: 'Endpoints' }))

export type Endpoints = v.InferOutput<typeof EndpointsSchema>

export const DescribeEndpointsResponseSchema = v.pipe(
  v.object({
    Endpoints: v.intersect([
      EndpointsSchema,
      v.pipe(
        v.any(),
        v.description(
          'An <code>Endpoints</code> object is returned when a <code>DescribeEndpoints</code> request is made.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DescribeEndpointsResponse' }),
)

export type DescribeEndpointsResponse = v.InferOutput<typeof DescribeEndpointsResponseSchema>

export const DescribeEndpointsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeEndpointsRequest' }),
)

export type DescribeEndpointsRequest = v.InferOutput<typeof DescribeEndpointsRequestSchema>

export const TimeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'Time' }),
)

export type Time = v.InferOutput<typeof TimeSchema>

export const ScheduledQueryStateSchema = v.pipe(
  v.picklist(['ENABLED', 'DISABLED']),
  v.metadata({ ref: 'ScheduledQueryState' }),
)

export type ScheduledQueryState = v.InferOutput<typeof ScheduledQueryStateSchema>

export const ScheduledQueryRunStatusSchema = v.pipe(
  v.picklist([
    'AUTO_TRIGGER_SUCCESS',
    'AUTO_TRIGGER_FAILURE',
    'MANUAL_TRIGGER_SUCCESS',
    'MANUAL_TRIGGER_FAILURE',
  ]),
  v.metadata({ ref: 'ScheduledQueryRunStatus' }),
)

export type ScheduledQueryRunStatus = v.InferOutput<typeof ScheduledQueryRunStatusSchema>

export const ExecutionStatsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ExecutionTimeInMillis: v.intersect([
          LongSchema,
          v.pipe(
            v.any(),
            v.description(
              'Total time, measured in milliseconds, that was needed for the scheduled query run to complete.',
            ),
          ),
        ]),
        DataWrites: v.intersect([
          LongSchema,
          v.pipe(
            v.any(),
            v.description(
              'Data writes metered for records ingested in a single scheduled query run.',
            ),
          ),
        ]),
        BytesMetered: v.intersect([
          LongSchema,
          v.pipe(v.any(), v.description('Bytes metered for a single scheduled query run.')),
        ]),
        RecordsIngested: v.intersect([
          LongSchema,
          v.pipe(
            v.any(),
            v.description('The number of records ingested for a single scheduled query run. '),
          ),
        ]),
        QueryResultRows: v.intersect([
          LongSchema,
          v.pipe(
            v.any(),
            v.description(
              'Number of rows present in the output from running a query before ingestion to destination data source.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Statistics for a single scheduled query run.'),
  ),
  v.metadata({ ref: 'ExecutionStats' }),
)

export type ExecutionStats = v.InferOutput<typeof ExecutionStatsSchema>

export const S3ObjectKeySchema = v.pipe(v.string(), v.metadata({ ref: 'S3ObjectKey' }))

export type S3ObjectKey = v.InferOutput<typeof S3ObjectKeySchema>

export const S3ReportLocationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        BucketName: v.intersect([
          S3BucketNameSchema,
          v.pipe(v.any(), v.description(' S3 bucket name. ')),
        ]),
        ObjectKey: v.intersect([S3ObjectKeySchema, v.pipe(v.any(), v.description('S3 key. '))]),
      }),
    ),
    v.description(' S3 report location for the scheduled query run.'),
  ),
  v.metadata({ ref: 'S3ReportLocation' }),
)

export type S3ReportLocation = v.InferOutput<typeof S3ReportLocationSchema>

export const ErrorReportLocationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        S3ReportLocation: v.intersect([
          S3ReportLocationSchema,
          v.pipe(v.any(), v.description('The S3 location where error reports are written.')),
        ]),
      }),
    ),
    v.description(
      'This contains the location of the error report for a single scheduled query call. ',
    ),
  ),
  v.metadata({ ref: 'ErrorReportLocation' }),
)

export type ErrorReportLocation = v.InferOutput<typeof ErrorReportLocationSchema>

export const ErrorMessageSchema = v.pipe(v.string(), v.metadata({ ref: 'ErrorMessage' }))

export type ErrorMessage = v.InferOutput<typeof ErrorMessageSchema>

export const ScheduledQueryRunSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        InvocationTime: v.intersect([
          TimeSchema,
          v.pipe(
            v.any(),
            v.description(
              'InvocationTime for this run. This is the time at which the query is scheduled to run. Parameter <code>@scheduled_runtime</code> can be used in the query to get the value. ',
            ),
          ),
        ]),
        TriggerTime: v.intersect([
          TimeSchema,
          v.pipe(v.any(), v.description('The actual time when the query was run.')),
        ]),
        RunStatus: v.intersect([
          ScheduledQueryRunStatusSchema,
          v.pipe(v.any(), v.description('The status of a scheduled query run.')),
        ]),
        ExecutionStats: v.intersect([
          ExecutionStatsSchema,
          v.pipe(v.any(), v.description('Runtime statistics for a scheduled run.')),
        ]),
        ErrorReportLocation: v.intersect([
          ErrorReportLocationSchema,
          v.pipe(v.any(), v.description('S3 location for error report.')),
        ]),
        FailureReason: v.intersect([
          ErrorMessageSchema,
          v.pipe(
            v.any(),
            v.description(
              'Error message for the scheduled query in case of failure. You might have to look at the error report to get more detailed error reasons. ',
            ),
          ),
        ]),
      }),
    ),
    v.description('Run summary for the scheduled query'),
  ),
  v.metadata({ ref: 'ScheduledQueryRunSummary' }),
)

export type ScheduledQueryRunSummary = v.InferOutput<typeof ScheduledQueryRunSummarySchema>

export const ScheduledQueryRunSummaryListSchema = v.pipe(
  v.array(ScheduledQueryRunSummarySchema),
  v.metadata({ ref: 'ScheduledQueryRunSummaryList' }),
)

export type ScheduledQueryRunSummaryList = v.InferOutput<typeof ScheduledQueryRunSummaryListSchema>

export const ScheduledQueryDescriptionSchema = v.pipe(
  v.pipe(
    v.object({
      Arn: v.intersect([
        AmazonResourceNameSchema,
        v.pipe(v.any(), v.description('Scheduled query ARN.')),
      ]),
      Name: v.intersect([
        ScheduledQueryNameSchema,
        v.pipe(v.any(), v.description('Name of the scheduled query.')),
      ]),
      QueryString: v.intersect([
        QueryStringSchema,
        v.pipe(v.any(), v.description('The query to be run.')),
      ]),
      CreationTime: v.optional(
        v.intersect([
          TimeSchema,
          v.pipe(v.any(), v.description('Creation time of the scheduled query.')),
        ]),
      ),
      State: v.intersect([
        ScheduledQueryStateSchema,
        v.pipe(v.any(), v.description('State of the scheduled query. ')),
      ]),
      PreviousInvocationTime: v.optional(
        v.intersect([TimeSchema, v.pipe(v.any(), v.description('Last time the query was run.'))]),
      ),
      NextInvocationTime: v.optional(
        v.intersect([
          TimeSchema,
          v.pipe(v.any(), v.description('The next time the scheduled query is scheduled to run.')),
        ]),
      ),
      ScheduleConfiguration: v.intersect([
        ScheduleConfigurationSchema,
        v.pipe(v.any(), v.description('Schedule configuration.')),
      ]),
      NotificationConfiguration: v.intersect([
        NotificationConfigurationSchema,
        v.pipe(v.any(), v.description('Notification configuration.')),
      ]),
      TargetConfiguration: v.optional(
        v.intersect([
          TargetConfigurationSchema,
          v.pipe(v.any(), v.description('Scheduled query target store configuration.')),
        ]),
      ),
      ScheduledQueryExecutionRoleArn: v.optional(
        v.intersect([
          AmazonResourceNameSchema,
          v.pipe(
            v.any(),
            v.description('IAM role that Timestream uses to run the schedule query.'),
          ),
        ]),
      ),
      KmsKeyId: v.optional(
        v.intersect([
          StringValue2048Schema,
          v.pipe(
            v.any(),
            v.description(
              'A customer provided KMS key used to encrypt the scheduled query resource.',
            ),
          ),
        ]),
      ),
      ErrorReportConfiguration: v.optional(
        v.intersect([
          ErrorReportConfigurationSchema,
          v.pipe(v.any(), v.description('Error-reporting configuration for the scheduled query.')),
        ]),
      ),
      LastRunSummary: v.optional(
        v.intersect([
          ScheduledQueryRunSummarySchema,
          v.pipe(v.any(), v.description('Runtime summary for the last scheduled query run. ')),
        ]),
      ),
      RecentlyFailedRuns: v.optional(
        v.intersect([
          ScheduledQueryRunSummaryListSchema,
          v.pipe(
            v.any(),
            v.description('Runtime summary for the last five failed scheduled query runs.'),
          ),
        ]),
      ),
    }),
    v.description('Structure that describes scheduled query.'),
  ),
  v.metadata({ ref: 'ScheduledQueryDescription' }),
)

export type ScheduledQueryDescription = v.InferOutput<typeof ScheduledQueryDescriptionSchema>

export const DescribeScheduledQueryResponseSchema = v.pipe(
  v.object({
    ScheduledQuery: v.intersect([
      ScheduledQueryDescriptionSchema,
      v.pipe(v.any(), v.description('The scheduled query.')),
    ]),
  }),
  v.metadata({ ref: 'DescribeScheduledQueryResponse' }),
)

export type DescribeScheduledQueryResponse = v.InferOutput<
  typeof DescribeScheduledQueryResponseSchema
>

export const DescribeScheduledQueryRequestSchema = v.pipe(
  v.object({
    ScheduledQueryArn: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(v.any(), v.description('The ARN of the scheduled query.')),
    ]),
  }),
  v.metadata({ ref: 'DescribeScheduledQueryRequest' }),
)

export type DescribeScheduledQueryRequest = v.InferOutput<
  typeof DescribeScheduledQueryRequestSchema
>

export const ExecuteScheduledQueryRequestSchema = v.pipe(
  v.object({
    ScheduledQueryArn: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(v.any(), v.description('ARN of the scheduled query.')),
    ]),
    InvocationTime: v.intersect([
      TimeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The timestamp in UTC. Query will be run as if it was invoked at this timestamp. ',
        ),
      ),
    ]),
    ClientToken: v.optional(
      v.intersect([ClientTokenSchema, v.pipe(v.any(), v.description('Not used. '))]),
    ),
  }),
  v.metadata({ ref: 'ExecuteScheduledQueryRequest' }),
)

export type ExecuteScheduledQueryRequest = v.InferOutput<typeof ExecuteScheduledQueryRequestSchema>

export const TimestreamDestinationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DatabaseName: v.intersect([
          ResourceNameSchema,
          v.pipe(v.any(), v.description('Timestream database name. ')),
        ]),
        TableName: v.intersect([
          ResourceNameSchema,
          v.pipe(v.any(), v.description('Timestream table name. ')),
        ]),
      }),
    ),
    v.description('Destination for scheduled query.'),
  ),
  v.metadata({ ref: 'TimestreamDestination' }),
)

export type TimestreamDestination = v.InferOutput<typeof TimestreamDestinationSchema>

export const TargetDestinationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        TimestreamDestination: v.intersect([
          TimestreamDestinationSchema,
          v.pipe(
            v.any(),
            v.description('Query result destination details for Timestream data source.'),
          ),
        ]),
      }),
    ),
    v.description(
      'Destination details to write data for a target data source. Current supported data source is Timestream.',
    ),
  ),
  v.metadata({ ref: 'TargetDestination' }),
)

export type TargetDestination = v.InferOutput<typeof TargetDestinationSchema>

export const ScheduledQuerySchema = v.pipe(
  v.pipe(
    v.object({
      Arn: v.intersect([
        AmazonResourceNameSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name.')),
      ]),
      Name: v.intersect([
        ScheduledQueryNameSchema,
        v.pipe(v.any(), v.description('The name of the scheduled query.')),
      ]),
      CreationTime: v.optional(
        v.intersect([
          TimeSchema,
          v.pipe(v.any(), v.description('The creation time of the scheduled query.')),
        ]),
      ),
      State: v.intersect([
        ScheduledQueryStateSchema,
        v.pipe(v.any(), v.description('State of scheduled query. ')),
      ]),
      PreviousInvocationTime: v.optional(
        v.intersect([
          TimeSchema,
          v.pipe(v.any(), v.description('The last time the scheduled query was run.')),
        ]),
      ),
      NextInvocationTime: v.optional(
        v.intersect([
          TimeSchema,
          v.pipe(v.any(), v.description('The next time the scheduled query is to be run.')),
        ]),
      ),
      ErrorReportConfiguration: v.optional(
        v.intersect([
          ErrorReportConfigurationSchema,
          v.pipe(v.any(), v.description('Configuration for scheduled query error reporting.')),
        ]),
      ),
      TargetDestination: v.optional(
        v.intersect([
          TargetDestinationSchema,
          v.pipe(
            v.any(),
            v.description('Target data source where final scheduled query result will be written.'),
          ),
        ]),
      ),
      LastRunStatus: v.optional(
        v.intersect([
          ScheduledQueryRunStatusSchema,
          v.pipe(v.any(), v.description('Status of the last scheduled query run.')),
        ]),
      ),
    }),
    v.description('Scheduled Query'),
  ),
  v.metadata({ ref: 'ScheduledQuery' }),
)

export type ScheduledQuery = v.InferOutput<typeof ScheduledQuerySchema>

export const ScheduledQueryListSchema = v.pipe(
  v.array(ScheduledQuerySchema),
  v.metadata({ ref: 'ScheduledQueryList' }),
)

export type ScheduledQueryList = v.InferOutput<typeof ScheduledQueryListSchema>

export const NextScheduledQueriesResultsTokenSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'NextScheduledQueriesResultsToken' }),
)

export type NextScheduledQueriesResultsToken = v.InferOutput<
  typeof NextScheduledQueriesResultsTokenSchema
>

export const ListScheduledQueriesResponseSchema = v.pipe(
  v.object({
    ScheduledQueries: v.intersect([
      ScheduledQueryListSchema,
      v.pipe(v.any(), v.description('A list of scheduled queries.')),
    ]),
    NextToken: v.optional(
      v.intersect([
        NextScheduledQueriesResultsTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListScheduledQueriesResponse' }),
)

export type ListScheduledQueriesResponse = v.InferOutput<typeof ListScheduledQueriesResponseSchema>

export const MaxScheduledQueriesResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
  v.metadata({ ref: 'MaxScheduledQueriesResults' }),
)

export type MaxScheduledQueriesResults = v.InferOutput<typeof MaxScheduledQueriesResultsSchema>

export const ListScheduledQueriesRequestSchema = v.pipe(
  v.partial(
    v.object({
      MaxResults: v.intersect([
        MaxScheduledQueriesResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of items to return in the output. If the total number of items available is more than the value specified, a <code>NextToken</code> is provided in the output. To resume pagination, provide the <code>NextToken</code> value as the argument to the subsequent call to <code>ListScheduledQueriesRequest</code>.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextScheduledQueriesResultsTokenSchema,
        v.pipe(v.any(), v.description(' A pagination token to resume pagination.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListScheduledQueriesRequest' }),
)

export type ListScheduledQueriesRequest = v.InferOutput<typeof ListScheduledQueriesRequestSchema>

export const NextTagsForResourceResultsTokenSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'NextTagsForResourceResultsToken' }),
)

export type NextTagsForResourceResultsToken = v.InferOutput<
  typeof NextTagsForResourceResultsTokenSchema
>

export const ListTagsForResourceResponseSchema = v.pipe(
  v.object({
    Tags: v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description('The tags currently associated with the Timestream resource. '),
      ),
    ]),
    NextToken: v.optional(
      v.intersect([
        NextTagsForResourceResultsTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A pagination token to resume pagination with a subsequent call to <code>ListTagsForResourceResponse</code>.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListTagsForResourceResponse' }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const MaxTagsForResourceResultSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)),
  v.metadata({ ref: 'MaxTagsForResourceResult' }),
)

export type MaxTagsForResourceResult = v.InferOutput<typeof MaxTagsForResourceResultSchema>

export const ListTagsForResourceRequestSchema = v.pipe(
  v.object({
    ResourceARN: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Timestream resource with tags to be listed. This value is an Amazon Resource Name (ARN).',
        ),
      ),
    ]),
    MaxResults: v.optional(
      v.intersect([
        MaxTagsForResourceResultSchema,
        v.pipe(v.any(), v.description('The maximum number of tags to return.')),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        NextTagsForResourceResultsTokenSchema,
        v.pipe(v.any(), v.description('A pagination token to resume pagination.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListTagsForResourceRequest' }),
)

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const ScalarTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'ScalarType' }),
)

export type ScalarType = v.InferOutput<typeof ScalarTypeSchema>

type TypeType = {
  ScalarType?: (v.InferOutput<typeof ScalarTypeSchema> & { [key: string]: unknown }) | undefined
  ArrayColumnInfo?:
    | (v.InferOutput<typeof ColumnInfoSchema> & { [key: string]: unknown })
    | undefined
  TimeSeriesMeasureValueColumnInfo?:
    | (v.InferOutput<typeof ColumnInfoSchema> & { [key: string]: unknown })
    | undefined
  RowColumnInfo?:
    | (v.InferOutput<typeof ColumnInfoListSchema> & { [key: string]: unknown })
    | undefined
}

export const TypeSchema: v.GenericSchema<TypeType> = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ScalarType: v.intersect([
          ScalarTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates if the column is of type string, integer, Boolean, double, timestamp, date, time. ',
            ),
          ),
        ]),
        ArrayColumnInfo: v.intersect([
          v.lazy(() => ColumnInfoSchema),
          v.pipe(v.any(), v.description('Indicates if the column is an array.')),
        ]),
        TimeSeriesMeasureValueColumnInfo: v.intersect([
          v.lazy(() => ColumnInfoSchema),
          v.pipe(v.any(), v.description('Indicates if the column is a timeseries data type.')),
        ]),
        RowColumnInfo: v.intersect([
          v.lazy(() => ColumnInfoListSchema),
          v.pipe(v.any(), v.description('Indicates if the column is a row.')),
        ]),
      }),
    ),
    v.description(
      'Contains the data type of a column in a query result set. The data type can be scalar or complex. The supported scalar data types are integers, Boolean, string, double, timestamp, date, time, and intervals. The supported complex data types are arrays, rows, and timeseries.',
    ),
  ),
  v.metadata({ ref: 'Type' }),
)

export type Type = v.InferOutput<typeof TypeSchema>

type ColumnInfoType = {
  Name?: (v.InferOutput<typeof StringSchema> & { [key: string]: unknown }) | undefined
  Type: v.InferOutput<typeof TypeSchema> & { [key: string]: unknown }
}

export const ColumnInfoSchema: v.GenericSchema<ColumnInfoType> = v.pipe(
  v.pipe(
    v.object({
      Name: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The name of the result set column. The name of the result set is available for columns of all data types except for arrays. ',
            ),
          ),
        ]),
      ),
      Type: v.intersect([
        v.lazy(() => TypeSchema),
        v.pipe(
          v.any(),
          v.description(
            'The data type of the result set column. The data type can be a scalar or complex. Scalar data types are integers, strings, doubles, Booleans, and others. Complex data types are types such as arrays, rows, and others. ',
          ),
        ),
      ]),
    }),
    v.description(
      ' Contains the metadata for query results such as the column names, data types, and other attributes. ',
    ),
  ),
  v.metadata({ ref: 'ColumnInfo' }),
)

export type ColumnInfo = v.InferOutput<typeof ColumnInfoSchema>

type ColumnInfoListType = v.InferOutput<typeof ColumnInfoSchema>[]

export const ColumnInfoListSchema: v.GenericSchema<ColumnInfoListType> = v.pipe(
  v.array(v.lazy(() => ColumnInfoSchema)),
  v.metadata({ ref: 'ColumnInfoList' }),
)

export type ColumnInfoList = v.InferOutput<typeof ColumnInfoListSchema>

export const NullableBooleanSchema = v.pipe(v.boolean(), v.metadata({ ref: 'NullableBoolean' }))

export type NullableBoolean = v.InferOutput<typeof NullableBooleanSchema>

export const SelectColumnSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([StringSchema, v.pipe(v.any(), v.description('Name of the column.'))]),
        Type: TypeSchema,
        DatabaseName: v.intersect([
          ResourceNameSchema,
          v.pipe(v.any(), v.description(' Database that has this column.')),
        ]),
        TableName: v.intersect([
          ResourceNameSchema,
          v.pipe(v.any(), v.description('Table within the database that has this column. ')),
        ]),
        Aliased: v.intersect([
          NullableBooleanSchema,
          v.pipe(
            v.any(),
            v.description('True, if the column name was aliased by the query. False otherwise.'),
          ),
        ]),
      }),
    ),
    v.description('Details of the column that is returned by the query. '),
  ),
  v.metadata({ ref: 'SelectColumn' }),
)

export type SelectColumn = v.InferOutput<typeof SelectColumnSchema>

export const SelectColumnListSchema = v.pipe(
  v.array(SelectColumnSchema),
  v.metadata({ ref: 'SelectColumnList' }),
)

export type SelectColumnList = v.InferOutput<typeof SelectColumnListSchema>

export const ParameterMappingSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([StringSchema, v.pipe(v.any(), v.description('Parameter name.'))]),
      Type: TypeSchema,
    }),
    v.description('Mapping for named parameters.'),
  ),
  v.metadata({ ref: 'ParameterMapping' }),
)

export type ParameterMapping = v.InferOutput<typeof ParameterMappingSchema>

export const ParameterMappingListSchema = v.pipe(
  v.array(ParameterMappingSchema),
  v.metadata({ ref: 'ParameterMappingList' }),
)

export type ParameterMappingList = v.InferOutput<typeof ParameterMappingListSchema>

export const PrepareQueryResponseSchema = v.pipe(
  v.object({
    QueryString: v.intersect([
      QueryStringSchema,
      v.pipe(v.any(), v.description('The query string that you want prepare.')),
    ]),
    Columns: v.intersect([
      SelectColumnListSchema,
      v.pipe(
        v.any(),
        v.description('A list of SELECT clause columns of the submitted query string. '),
      ),
    ]),
    Parameters: v.intersect([
      ParameterMappingListSchema,
      v.pipe(v.any(), v.description('A list of parameters used in the submitted query string. ')),
    ]),
  }),
  v.metadata({ ref: 'PrepareQueryResponse' }),
)

export type PrepareQueryResponse = v.InferOutput<typeof PrepareQueryResponseSchema>

export const PrepareQueryRequestSchema = v.pipe(
  v.object({
    QueryString: v.intersect([
      QueryStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Timestream query string that you want to use as a prepared statement. Parameter names can be specified in the query string <code>@</code> character followed by an identifier. ',
        ),
      ),
    ]),
    ValidateOnly: v.optional(
      v.intersect([
        NullableBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'By setting this value to <code>true</code>, Timestream will only validate that the query string is a valid Timestream query, and not store the prepared query for later use.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'PrepareQueryRequest' }),
)

export type PrepareQueryRequest = v.InferOutput<typeof PrepareQueryRequestSchema>

export const PaginationTokenSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
  v.metadata({ ref: 'PaginationToken' }),
)

export type PaginationToken = v.InferOutput<typeof PaginationTokenSchema>

export const ScalarValueSchema = v.pipe(v.string(), v.metadata({ ref: 'ScalarValue' }))

export type ScalarValue = v.InferOutput<typeof ScalarValueSchema>

export const TimestampSchema = v.pipe(v.string(), v.metadata({ ref: 'Timestamp' }))

export type Timestamp = v.InferOutput<typeof TimestampSchema>

type RowType = { Data: v.InferOutput<typeof DatumListSchema> & { [key: string]: unknown } }

export const RowSchema: v.GenericSchema<RowType> = v.pipe(
  v.pipe(
    v.object({
      Data: v.intersect([
        v.lazy(() => DatumListSchema),
        v.pipe(v.any(), v.description('List of data points in a single row of the result set.')),
      ]),
    }),
    v.description('Represents a single row in the query results.'),
  ),
  v.metadata({ ref: 'Row' }),
)

export type Row = v.InferOutput<typeof RowSchema>

type DatumListType = v.InferOutput<typeof DatumSchema>[]

export const DatumListSchema: v.GenericSchema<DatumListType> = v.pipe(
  v.array(v.lazy(() => DatumSchema)),
  v.metadata({ ref: 'DatumList' }),
)

export type DatumList = v.InferOutput<typeof DatumListSchema>

type DatumType = {
  ScalarValue?: (v.InferOutput<typeof ScalarValueSchema> & { [key: string]: unknown }) | undefined
  TimeSeriesValue?:
    | (v.InferOutput<typeof TimeSeriesDataPointListSchema> & { [key: string]: unknown })
    | undefined
  ArrayValue?: (v.InferOutput<typeof DatumListSchema> & { [key: string]: unknown }) | undefined
  RowValue?: (v.InferOutput<typeof RowSchema> & { [key: string]: unknown }) | undefined
  NullValue?: (v.InferOutput<typeof NullableBooleanSchema> & { [key: string]: unknown }) | undefined
}

export const DatumSchema: v.GenericSchema<DatumType> = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ScalarValue: v.intersect([
          ScalarValueSchema,
          v.pipe(
            v.any(),
            v.description(
              ' Indicates if the data point is a scalar value such as integer, string, double, or Boolean. ',
            ),
          ),
        ]),
        TimeSeriesValue: v.intersect([
          v.lazy(() => TimeSeriesDataPointListSchema),
          v.pipe(
            v.any(),
            v.description(' Indicates if the data point is a timeseries data type. '),
          ),
        ]),
        ArrayValue: v.intersect([
          v.lazy(() => DatumListSchema),
          v.pipe(v.any(), v.description(' Indicates if the data point is an array. ')),
        ]),
        RowValue: v.intersect([
          v.lazy(() => RowSchema),
          v.pipe(v.any(), v.description(' Indicates if the data point is a row. ')),
        ]),
        NullValue: v.intersect([
          NullableBooleanSchema,
          v.pipe(v.any(), v.description(' Indicates if the data point is null. ')),
        ]),
      }),
    ),
    v.description(' Datum represents a single data point in a query result. '),
  ),
  v.metadata({ ref: 'Datum' }),
)

export type Datum = v.InferOutput<typeof DatumSchema>

type TimeSeriesDataPointListType = v.InferOutput<typeof TimeSeriesDataPointSchema>[]

export const TimeSeriesDataPointListSchema: v.GenericSchema<TimeSeriesDataPointListType> = v.pipe(
  v.array(v.lazy(() => TimeSeriesDataPointSchema)),
  v.metadata({ ref: 'TimeSeriesDataPointList' }),
)

export type TimeSeriesDataPointList = v.InferOutput<typeof TimeSeriesDataPointListSchema>

type TimeSeriesDataPointType = {
  Time: v.InferOutput<typeof TimestampSchema> & { [key: string]: unknown }
  Value: v.InferOutput<typeof DatumSchema> & { [key: string]: unknown }
}

export const TimeSeriesDataPointSchema: v.GenericSchema<TimeSeriesDataPointType> = v.pipe(
  v.pipe(
    v.object({
      Time: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The timestamp when the measure value was collected.')),
      ]),
      Value: v.intersect([
        v.lazy(() => DatumSchema),
        v.pipe(v.any(), v.description('The measure value for the data point.')),
      ]),
    }),
    v.description(
      'The timeseries data type represents the values of a measure over time. A time series is an array of rows of timestamps and measure values, with rows sorted in ascending order of time. A TimeSeriesDataPoint is a single data point in the time series. It represents a tuple of (time, measure value) in a time series. ',
    ),
  ),
  v.metadata({ ref: 'TimeSeriesDataPoint' }),
)

export type TimeSeriesDataPoint = v.InferOutput<typeof TimeSeriesDataPointSchema>

export const RowListSchema = v.pipe(v.array(RowSchema), v.metadata({ ref: 'RowList' }))

export type RowList = v.InferOutput<typeof RowListSchema>

export const DoubleSchema = v.pipe(v.number(), v.metadata({ ref: 'Double' }))

export type Double = v.InferOutput<typeof DoubleSchema>

export const QueryStatusSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ProgressPercentage: v.intersect([
          DoubleSchema,
          v.pipe(v.any(), v.description('The progress of the query, expressed as a percentage.')),
        ]),
        CumulativeBytesScanned: v.intersect([
          LongSchema,
          v.pipe(
            v.any(),
            v.description(
              'The amount of data scanned by the query in bytes. This is a cumulative sum and represents the total amount of bytes scanned since the query was started. ',
            ),
          ),
        ]),
        CumulativeBytesMetered: v.intersect([
          LongSchema,
          v.pipe(
            v.any(),
            v.description(
              'The amount of data scanned by the query in bytes that you will be charged for. This is a cumulative sum and represents the total amount of data that you will be charged for since the query was started. The charge is applied only once and is either applied when the query completes running or when the query is cancelled. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Information about the status of the query, including progress and bytes scanned.',
    ),
  ),
  v.metadata({ ref: 'QueryStatus' }),
)

export type QueryStatus = v.InferOutput<typeof QueryStatusSchema>

export const QueryResponseSchema = v.pipe(
  v.object({
    QueryId: v.intersect([
      QueryIdSchema,
      v.pipe(v.any(), v.description(' A unique ID for the given query. ')),
    ]),
    NextToken: v.optional(
      v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            ' A pagination token that can be used again on a <code>Query</code> call to get the next set of results. ',
          ),
        ),
      ]),
    ),
    Rows: v.intersect([
      RowListSchema,
      v.pipe(v.any(), v.description(' The result set rows returned by the query. ')),
    ]),
    ColumnInfo: v.intersect([
      ColumnInfoListSchema,
      v.pipe(v.any(), v.description(' The column data types of the returned result set. ')),
    ]),
    QueryStatus: v.optional(
      v.intersect([
        QueryStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about the status of the query, including progress and bytes scanned.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'QueryResponse' }),
)

export type QueryResponse = v.InferOutput<typeof QueryResponseSchema>

export const ClientRequestTokenSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(32), v.maxCodePoints(128)),
  v.metadata({ ref: 'ClientRequestToken' }),
)

export type ClientRequestToken = v.InferOutput<typeof ClientRequestTokenSchema>

export const MaxQueryResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
  v.metadata({ ref: 'MaxQueryResults' }),
)

export type MaxQueryResults = v.InferOutput<typeof MaxQueryResultsSchema>

export const QueryRequestSchema = v.pipe(
  v.object({
    QueryString: v.intersect([
      QueryStringSchema,
      v.pipe(v.any(), v.description(' The query to be run by Timestream. ')),
    ]),
    ClientToken: v.optional(
      v.intersect([
        ClientRequestTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> Unique, case-sensitive string of up to 64 ASCII characters specified when a <code>Query</code> request is made. Providing a <code>ClientToken</code> makes the call to <code>Query</code> <i>idempotent</i>. This means that running the same query repeatedly will produce the same result. In other words, making multiple identical <code>Query</code> requests has the same effect as making a single request. When using <code>ClientToken</code> in a query, note the following: </p> <ul> <li> <p> If the Query API is instantiated without a <code>ClientToken</code>, the Query SDK generates a <code>ClientToken</code> on your behalf.</p> </li> <li> <p>If the <code>Query</code> invocation only contains the <code>ClientToken</code> but does not include a <code>NextToken</code>, that invocation of <code>Query</code> is assumed to be a new query run.</p> </li> <li> <p>If the invocation contains <code>NextToken</code>, that particular invocation is assumed to be a subsequent invocation of a prior call to the Query API, and a result set is returned.</p> </li> <li> <p> After 4 hours, any request with the same <code>ClientToken</code> is treated as a new request. </p> </li> </ul>',
          ),
        ),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> A pagination token used to return a set of results. When the <code>Query</code> API is invoked using <code>NextToken</code>, that particular invocation is assumed to be a subsequent invocation of a prior call to <code>Query</code>, and a result set is returned. However, if the <code>Query</code> invocation only contains the <code>ClientToken</code>, that invocation of <code>Query</code> is assumed to be a new query run. </p> <p>Note the following when using NextToken in a query:</p> <ul> <li> <p>A pagination token can be used for up to five <code>Query</code> invocations, OR for a duration of up to 1 hour – whichever comes first.</p> </li> <li> <p>Using the same <code>NextToken</code> will return the same set of records. To keep paginating through the result set, you must to use the most recent <code>nextToken</code>.</p> </li> <li> <p>Suppose a <code>Query</code> invocation returns two <code>NextToken</code> values, <code>TokenA</code> and <code>TokenB</code>. If <code>TokenB</code> is used in a subsequent <code>Query</code> invocation, then <code>TokenA</code> is invalidated and cannot be reused.</p> </li> <li> <p>To request a previous result set from a query after pagination has begun, you must re-invoke the Query API.</p> </li> <li> <p>The latest <code>NextToken</code> should be used to paginate until <code>null</code> is returned, at which point a new <code>NextToken</code> should be used.</p> </li> <li> <p> If the IAM principal of the query initiator and the result reader are not the same and/or the query initiator and the result reader do not have the same query string in the query requests, the query will fail with an <code>Invalid pagination token</code> error. </p> </li> </ul>',
          ),
        ),
      ]),
    ),
    MaxRows: v.optional(
      v.intersect([
        MaxQueryResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> The total number of rows to be returned in the <code>Query</code> output. The initial run of <code>Query</code> with a <code>MaxRows</code> value specified will return the result set of the query in two cases: </p> <ul> <li> <p>The size of the result is less than <code>1MB</code>.</p> </li> <li> <p>The number of rows in the result set is less than the value of <code>maxRows</code>.</p> </li> </ul> <p>Otherwise, the initial invocation of <code>Query</code> only returns a <code>NextToken</code>, which can then be used in subsequent calls to fetch the result set. To resume pagination, provide the <code>NextToken</code> value in the subsequent command.</p> <p>If the row size is large (e.g. a row has many columns), Timestream may return fewer rows to keep the response size from exceeding the 1 MB limit. If <code>MaxRows</code> is not provided, Timestream will send the necessary number of rows to meet the 1 MB limit.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'QueryRequest' }),
)

export type QueryRequest = v.InferOutput<typeof QueryRequestSchema>

export const QueryExecutionExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'QueryExecutionException' }),
)

export type QueryExecutionException = v.InferOutput<typeof QueryExecutionExceptionSchema>

export const TagResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'TagResourceResponse' }),
)

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = v.pipe(
  v.object({
    ResourceARN: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'Identifies the Timestream resource to which tags should be added. This value is an Amazon Resource Name (ARN).',
        ),
      ),
    ]),
    Tags: v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('The tags to be assigned to the Timestream resource.')),
    ]),
  }),
  v.metadata({ ref: 'TagResourceRequest' }),
)

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UntagResourceResponse' }),
)

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = v.pipe(
  v.pipe(v.array(TagKeySchema), v.minLength(0), v.maxLength(200)),
  v.metadata({ ref: 'TagKeyList' }),
)

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = v.pipe(
  v.object({
    ResourceARN: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Timestream resource that the tags will be removed from. This value is an Amazon Resource Name (ARN). ',
        ),
      ),
    ]),
    TagKeys: v.intersect([
      TagKeyListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of tags keys. Existing tags of the resource whose keys are members of this list will be removed from the Timestream resource. ',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'UntagResourceRequest' }),
)

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateScheduledQueryRequestSchema = v.pipe(
  v.object({
    ScheduledQueryArn: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(v.any(), v.description('ARN of the scheuled query.')),
    ]),
    State: v.intersect([
      ScheduledQueryStateSchema,
      v.pipe(v.any(), v.description('State of the scheduled query. ')),
    ]),
  }),
  v.metadata({ ref: 'UpdateScheduledQueryRequest' }),
)

export type UpdateScheduledQueryRequest = v.InferOutput<typeof UpdateScheduledQueryRequestSchema>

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
