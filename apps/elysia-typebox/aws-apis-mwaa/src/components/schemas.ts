import { t } from 'elysia'

export const TokenSchema = t.String()

export const HostnameSchema = t.String({
  pattern:
    '^(([a-zA-Z0-9]|[a-zA-Z0-9][a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9]|[A-Za-z0-9][A-Za-z0-9\\-]*[A-Za-z0-9])$',
  minLength: 1,
  maxLength: 255,
})

export const CreateCliTokenResponseSchema = t.Object({
  CliToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
  WebServerHostname: t.Optional(t.Intersect([HostnameSchema, t.Unknown()])),
})

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const EnvironmentArnSchema = t.String({
  pattern: '^arn:aws(-[a-z]+)?:airflow:[a-z0-9\\-]+:\\d{12}:environment/\\w+',
  minLength: 1,
  maxLength: 1224,
})

export const CreateEnvironmentOutputSchema = t.Object({
  Arn: t.Optional(t.Intersect([EnvironmentArnSchema, t.Unknown()])),
})

export const ConfigValueSchema = t.String({ pattern: '^[ -~]+$', minLength: 1, maxLength: 65536 })

export const LoggingEnabledSchema = t.Boolean()

export const LoggingLevelSchema = t.UnionEnum(['CRITICAL', 'ERROR', 'WARNING', 'INFO', 'DEBUG'], {
  default: undefined,
})

export const ModuleLoggingConfigurationInputSchema = t.Object(
  {
    Enabled: t.Intersect([LoggingEnabledSchema, t.Unknown()]),
    LogLevel: t.Intersect([LoggingLevelSchema, t.Unknown()]),
  },
  {
    description:
      'Enables the Apache Airflow log type (e.g. <code>DagProcessingLogs</code>) and defines the log level to send to CloudWatch Logs (e.g. <code>INFO</code>).',
  },
)

export const SecurityGroupIdSchema = t.String({
  pattern: '^sg-[a-zA-Z0-9\\-._]+$',
  minLength: 1,
  maxLength: 1024,
})

export const SecurityGroupListSchema = t.Array(SecurityGroupIdSchema, { minItems: 1, maxItems: 5 })

export const SubnetIdSchema = t.String({
  pattern: '^subnet-[a-zA-Z0-9\\-._]+$',
  minLength: 1,
  maxLength: 1024,
})

export const SubnetListSchema = t.Array(SubnetIdSchema, { minItems: 2, maxItems: 2 })

export const TagValueSchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 256,
})

export const ValidationExceptionSchema = t.Unknown()

export const InternalServerExceptionSchema = t.Unknown()

export const CreateWebLoginTokenResponseSchema = t.Object({
  WebServerHostname: t.Optional(t.Intersect([HostnameSchema, t.Unknown()])),
  WebToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const AccessDeniedExceptionSchema = t.Unknown()

export const DeleteEnvironmentOutputSchema = t.Object({})

export const AirflowConfigurationOptionsSchema = t.Record(t.String(), ConfigValueSchema)

export const AirflowVersionSchema = t.String({
  pattern: '^[0-9a-z.]+$',
  minLength: 1,
  maxLength: 32,
})

export const CreatedAtSchema = t.Date()

export const RelativePathSchema = t.String({ pattern: '.*', minLength: 1, maxLength: 1024 })

export const EnvironmentClassSchema = t.String({ minLength: 1, maxLength: 1024 })

export const IamRoleArnSchema = t.String({
  pattern: '^arn:aws(-[a-z]+)?:iam::\\d{12}:role/?[a-zA-Z_0-9+=,.@\\-_/]+$',
  minLength: 1,
  maxLength: 1224,
})

export const KmsKeySchema = t.String({
  pattern:
    '^(((arn:aws(-[a-z]+)?:kms:[a-z]{2}-[a-z]+-\\d:\\d+:)?key\\/)?[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}|(arn:aws(-[a-z]+)?:kms:[a-z]{2}-[a-z]+-\\d:\\d+:)?alias/.+)$',
  minLength: 1,
  maxLength: 1224,
})

export const UpdateCreatedAtSchema = t.Date()

export const ErrorCodeSchema = t.String()

export const ErrorMessageSchema = t.String({ pattern: '^.+$', minLength: 1, maxLength: 1024 })

export const UpdateErrorSchema = t.Object(
  {
    ErrorCode: t.Optional(t.Intersect([ErrorCodeSchema, t.Unknown()])),
    ErrorMessage: t.Optional(t.Intersect([ErrorMessageSchema, t.Unknown()])),
  },
  { description: 'Describes the error(s) encountered with the last update of the environment.' },
)

export const UpdateSourceSchema = t.String({ pattern: '^.+$', minLength: 1, maxLength: 256 })

export const UpdateStatusSchema = t.UnionEnum(['SUCCESS', 'PENDING', 'FAILED'], {
  default: undefined,
})

export const LastUpdateSchema = t.Object(
  {
    CreatedAt: t.Optional(t.Intersect([UpdateCreatedAtSchema, t.Unknown()])),
    Error: t.Optional(t.Intersect([UpdateErrorSchema, t.Unknown()])),
    Source: t.Optional(t.Intersect([UpdateSourceSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([UpdateStatusSchema, t.Unknown()])),
  },
  {
    description:
      'Describes the status of the last update on the environment, and any errors that were encountered.',
  },
)

export const CloudWatchLogGroupArnSchema = t.String({
  pattern: '^arn:aws(-[a-z]+)?:logs:[a-z0-9\\-]+:\\d{12}:log-group:\\w+',
  minLength: 1,
  maxLength: 1224,
})

export const ModuleLoggingConfigurationSchema = t.Object(
  {
    CloudWatchLogGroupArn: t.Optional(t.Intersect([CloudWatchLogGroupArnSchema, t.Unknown()])),
    Enabled: t.Optional(t.Intersect([LoggingEnabledSchema, t.Unknown()])),
    LogLevel: t.Optional(t.Intersect([LoggingLevelSchema, t.Unknown()])),
  },
  {
    description:
      'Describes the Apache Airflow log details for the log type (e.g. <code>DagProcessingLogs</code>).',
  },
)

export const LoggingConfigurationSchema = t.Object(
  {
    DagProcessingLogs: t.Optional(t.Intersect([ModuleLoggingConfigurationSchema, t.Unknown()])),
    SchedulerLogs: t.Optional(t.Intersect([ModuleLoggingConfigurationSchema, t.Unknown()])),
    TaskLogs: t.Optional(t.Intersect([ModuleLoggingConfigurationSchema, t.Unknown()])),
    WebserverLogs: t.Optional(t.Intersect([ModuleLoggingConfigurationSchema, t.Unknown()])),
    WorkerLogs: t.Optional(t.Intersect([ModuleLoggingConfigurationSchema, t.Unknown()])),
  },
  { description: 'Describes the Apache Airflow log types that are published to CloudWatch Logs.' },
)

export const MaxWorkersSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const MinWorkersSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const EnvironmentNameSchema = t.String({
  pattern: '^[a-zA-Z][0-9a-zA-Z-_]*$',
  minLength: 1,
  maxLength: 80,
})

export const NetworkConfigurationSchema = t.Object(
  {
    SecurityGroupIds: t.Optional(t.Intersect([SecurityGroupListSchema, t.Unknown()])),
    SubnetIds: t.Optional(t.Intersect([SubnetListSchema, t.Unknown()])),
  },
  {
    description:
      'Describes the VPC networking components used to secure and enable network traffic between the Amazon Web Services resources for your environment. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/networking-about.html">About networking on Amazon MWAA</a>.',
  },
)

export const S3ObjectVersionSchema = t.String({ minLength: 1, maxLength: 1024 })

export const SchedulersSchema = t.Integer({ maximum: 5 })

export const S3BucketArnSchema = t.String({
  pattern: '^arn:aws(-[a-z]+)?:s3:::[a-z0-9.\\-]+$',
  minLength: 1,
  maxLength: 1224,
})

export const StringSchema = t.String()

export const EnvironmentStatusSchema = t.UnionEnum(
  [
    'CREATING',
    'CREATE_FAILED',
    'AVAILABLE',
    'UPDATING',
    'DELETING',
    'DELETED',
    'UNAVAILABLE',
    'UPDATE_FAILED',
  ],
  { default: undefined },
)

export const TagMapSchema = t.Record(t.String(), TagValueSchema, {
  minProperties: 1,
  maxProperties: 50,
})

export const WebserverAccessModeSchema = t.UnionEnum(['PRIVATE_ONLY', 'PUBLIC_ONLY'], {
  default: undefined,
})

export const WebserverUrlSchema = t.String({
  pattern: '^https://.+$',
  minLength: 1,
  maxLength: 256,
})

export const WeeklyMaintenanceWindowStartSchema = t.String({
  pattern: '(MON|TUE|WED|THU|FRI|SAT|SUN):([01]\\d|2[0-3]):(00|30)',
  minLength: 1,
  maxLength: 9,
})

export const EnvironmentSchema = t.Object(
  {
    AirflowConfigurationOptions: t.Optional(
      t.Intersect([AirflowConfigurationOptionsSchema, t.Unknown()]),
    ),
    AirflowVersion: t.Optional(t.Intersect([AirflowVersionSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([EnvironmentArnSchema, t.Unknown()])),
    CreatedAt: t.Optional(t.Intersect([CreatedAtSchema, t.Unknown()])),
    DagS3Path: t.Optional(t.Intersect([RelativePathSchema, t.Unknown()])),
    EnvironmentClass: t.Optional(t.Intersect([EnvironmentClassSchema, t.Unknown()])),
    ExecutionRoleArn: t.Optional(t.Intersect([IamRoleArnSchema, t.Unknown()])),
    KmsKey: t.Optional(t.Intersect([KmsKeySchema, t.Unknown()])),
    LastUpdate: t.Optional(t.Intersect([LastUpdateSchema, t.Unknown()])),
    LoggingConfiguration: t.Optional(t.Intersect([LoggingConfigurationSchema, t.Unknown()])),
    MaxWorkers: t.Optional(t.Intersect([MaxWorkersSchema, t.Unknown()])),
    MinWorkers: t.Optional(t.Intersect([MinWorkersSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([EnvironmentNameSchema, t.Unknown()])),
    NetworkConfiguration: t.Optional(t.Intersect([NetworkConfigurationSchema, t.Unknown()])),
    PluginsS3ObjectVersion: t.Optional(t.Intersect([S3ObjectVersionSchema, t.Unknown()])),
    PluginsS3Path: t.Optional(t.Intersect([RelativePathSchema, t.Unknown()])),
    RequirementsS3ObjectVersion: t.Optional(t.Intersect([S3ObjectVersionSchema, t.Unknown()])),
    RequirementsS3Path: t.Optional(t.Intersect([RelativePathSchema, t.Unknown()])),
    Schedulers: t.Optional(t.Intersect([SchedulersSchema, t.Unknown()])),
    ServiceRoleArn: t.Optional(t.Intersect([IamRoleArnSchema, t.Unknown()])),
    SourceBucketArn: t.Optional(t.Intersect([S3BucketArnSchema, t.Unknown()])),
    StartupScriptS3ObjectVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StartupScriptS3Path: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([EnvironmentStatusSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    WebserverAccessMode: t.Optional(t.Intersect([WebserverAccessModeSchema, t.Unknown()])),
    WebserverUrl: t.Optional(t.Intersect([WebserverUrlSchema, t.Unknown()])),
    WeeklyMaintenanceWindowStart: t.Optional(
      t.Intersect([WeeklyMaintenanceWindowStartSchema, t.Unknown()]),
    ),
  },
  { description: 'Describes an Amazon Managed Workflows for Apache Airflow (MWAA) environment.' },
)

export const GetEnvironmentOutputSchema = t.Object({
  Environment: t.Optional(t.Intersect([EnvironmentSchema, t.Unknown()])),
})

export const EnvironmentListSchema = t.Array(EnvironmentNameSchema)

export const NextTokenSchema = t.String({ minLength: 0, maxLength: 2048 })

export const ListEnvironmentsOutputSchema = t.Object({
  Environments: t.Intersect([EnvironmentListSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListTagsForResourceOutputSchema = t.Object({
  Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
})

export const PublishMetricsOutputSchema = t.Object({})

export const DimensionSchema = t.Object(
  {
    Name: t.Intersect([StringSchema, t.Unknown()]),
    Value: t.Intersect([StringSchema, t.Unknown()]),
  },
  {
    description:
      ' <b>Internal only</b>. Represents the dimensions of a metric. To learn more about the metrics published to Amazon CloudWatch, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/cw-metrics.html">Amazon MWAA performance metrics in Amazon CloudWatch</a>.',
  },
)

export const DimensionsSchema = t.Array(DimensionSchema)

export const DoubleSchema = t.Number({ format: 'double' })

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const StatisticSetSchema = t.Object(
  {
    Maximum: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    Minimum: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    SampleCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Sum: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
  },
  {
    description:
      ' <b>Internal only</b>. Represents a set of statistics that describe a specific metric. To learn more about the metrics published to Amazon CloudWatch, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/cw-metrics.html">Amazon MWAA performance metrics in Amazon CloudWatch</a>.',
  },
)

export const TimestampSchema = t.Date()

export const UnitSchema = t.UnionEnum(
  [
    'Seconds',
    'Microseconds',
    'Milliseconds',
    'Bytes',
    'Kilobytes',
    'Megabytes',
    'Gigabytes',
    'Terabytes',
    'Bits',
    'Kilobits',
    'Megabits',
    'Gigabits',
    'Terabits',
    'Percent',
    'Count',
    'Bytes/Second',
    'Kilobytes/Second',
    'Megabytes/Second',
    'Gigabytes/Second',
    'Terabytes/Second',
    'Bits/Second',
    'Kilobits/Second',
    'Megabits/Second',
    'Gigabits/Second',
    'Terabits/Second',
    'Count/Second',
    'None',
  ],
  { default: undefined },
)

export const MetricDatumSchema = t.Object(
  {
    Dimensions: t.Optional(t.Intersect([DimensionsSchema, t.Unknown()])),
    MetricName: t.Intersect([StringSchema, t.Unknown()]),
    StatisticValues: t.Optional(t.Intersect([StatisticSetSchema, t.Unknown()])),
    Timestamp: t.Intersect([TimestampSchema, t.Unknown()]),
    Unit: t.Optional(t.Intersect([UnitSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
  },
  {
    description:
      ' <b>Internal only</b>. Collects Apache Airflow metrics. To learn more about the metrics published to Amazon CloudWatch, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/cw-metrics.html">Amazon MWAA performance metrics in Amazon CloudWatch</a>.',
  },
)

export const TagResourceOutputSchema = t.Object({})

export const UntagResourceOutputSchema = t.Object({})

export const TagKeySchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
})

export const UpdateEnvironmentOutputSchema = t.Object({
  Arn: t.Optional(t.Intersect([EnvironmentArnSchema, t.Unknown()])),
})

export const ConfigKeySchema = t.String({
  pattern: '^[a-z]+([a-z0-9._]*[a-z0-9_]+)?$',
  minLength: 1,
  maxLength: 64,
})

export const CreateCliTokenRequestSchema = t.Object({}, { title: 'CreateCliTokenRequest' })

export const LoggingConfigurationInputSchema = t.Object(
  {
    DagProcessingLogs: t.Optional(
      t.Intersect([ModuleLoggingConfigurationInputSchema, t.Unknown()]),
    ),
    SchedulerLogs: t.Optional(t.Intersect([ModuleLoggingConfigurationInputSchema, t.Unknown()])),
    TaskLogs: t.Optional(t.Intersect([ModuleLoggingConfigurationInputSchema, t.Unknown()])),
    WebserverLogs: t.Optional(t.Intersect([ModuleLoggingConfigurationInputSchema, t.Unknown()])),
    WorkerLogs: t.Optional(t.Intersect([ModuleLoggingConfigurationInputSchema, t.Unknown()])),
  },
  { description: 'Defines the Apache Airflow log types to send to CloudWatch Logs.' },
)

export const CreateEnvironmentInputSchema = t.Object(
  {
    AirflowConfigurationOptions: t.Optional(
      t.Intersect([AirflowConfigurationOptionsSchema, t.Unknown()]),
    ),
    AirflowVersion: t.Optional(t.Intersect([AirflowVersionSchema, t.Unknown()])),
    DagS3Path: t.Intersect([RelativePathSchema, t.Unknown()]),
    EnvironmentClass: t.Optional(t.Intersect([EnvironmentClassSchema, t.Unknown()])),
    ExecutionRoleArn: t.Intersect([IamRoleArnSchema, t.Unknown()]),
    KmsKey: t.Optional(t.Intersect([KmsKeySchema, t.Unknown()])),
    LoggingConfiguration: t.Optional(t.Intersect([LoggingConfigurationInputSchema, t.Unknown()])),
    MaxWorkers: t.Optional(t.Intersect([MaxWorkersSchema, t.Unknown()])),
    MinWorkers: t.Optional(t.Intersect([MinWorkersSchema, t.Unknown()])),
    NetworkConfiguration: t.Intersect([NetworkConfigurationSchema, t.Unknown()]),
    PluginsS3ObjectVersion: t.Optional(t.Intersect([S3ObjectVersionSchema, t.Unknown()])),
    PluginsS3Path: t.Optional(t.Intersect([RelativePathSchema, t.Unknown()])),
    RequirementsS3ObjectVersion: t.Optional(t.Intersect([S3ObjectVersionSchema, t.Unknown()])),
    RequirementsS3Path: t.Optional(t.Intersect([RelativePathSchema, t.Unknown()])),
    Schedulers: t.Optional(t.Intersect([SchedulersSchema, t.Unknown()])),
    SourceBucketArn: t.Intersect([S3BucketArnSchema, t.Unknown()]),
    StartupScriptS3ObjectVersion: t.Optional(t.Intersect([S3ObjectVersionSchema, t.Unknown()])),
    StartupScriptS3Path: t.Optional(t.Intersect([RelativePathSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    WebserverAccessMode: t.Optional(t.Intersect([WebserverAccessModeSchema, t.Unknown()])),
    WeeklyMaintenanceWindowStart: t.Optional(
      t.Intersect([WeeklyMaintenanceWindowStartSchema, t.Unknown()]),
    ),
  },
  {
    title: 'CreateEnvironmentInput',
    description:
      'This section contains the Amazon Managed Workflows for Apache Airflow (MWAA) API reference documentation to create an environment. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/get-started.html">Get started with Amazon Managed Workflows for Apache Airflow</a>.',
  },
)

export const CreateWebLoginTokenRequestSchema = t.Object(
  {},
  { title: 'CreateWebLoginTokenRequest' },
)

export const DeleteEnvironmentInputSchema = t.Object({}, { title: 'DeleteEnvironmentInput' })

export const GetEnvironmentInputSchema = t.Object({}, { title: 'GetEnvironmentInput' })

export const ListEnvironmentsInputMaxResultsIntegerSchema = t.Integer({ minimum: 1, maximum: 25 })

export const ListEnvironmentsInputSchema = t.Object({}, { title: 'ListEnvironmentsInput' })

export const ListTagsForResourceInputSchema = t.Object({}, { title: 'ListTagsForResourceInput' })

export const MetricDataSchema = t.Array(MetricDatumSchema)

export const PublishMetricsInputSchema = t.Object(
  { MetricData: t.Intersect([MetricDataSchema, t.Unknown()]) },
  { title: 'PublishMetricsInput' },
)

export const TagKeyListSchema = t.Array(TagKeySchema, { minItems: 0, maxItems: 50 })

export const TagResourceInputSchema = t.Object(
  { Tags: t.Intersect([TagMapSchema, t.Unknown()]) },
  { title: 'TagResourceInput' },
)

export const UntagResourceInputSchema = t.Object({}, { title: 'UntagResourceInput' })

export const UpdateNetworkConfigurationInputSchema = t.Object(
  { SecurityGroupIds: t.Intersect([SecurityGroupListSchema, t.Unknown()]) },
  {
    description:
      'Defines the VPC networking components used to secure and enable network traffic between the Amazon Web Services resources for your environment. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/networking-about.html">About networking on Amazon MWAA</a>.',
  },
)

export const UpdateEnvironmentInputSchema = t.Object(
  {
    AirflowConfigurationOptions: t.Optional(
      t.Intersect([AirflowConfigurationOptionsSchema, t.Unknown()]),
    ),
    AirflowVersion: t.Optional(t.Intersect([AirflowVersionSchema, t.Unknown()])),
    DagS3Path: t.Optional(t.Intersect([RelativePathSchema, t.Unknown()])),
    EnvironmentClass: t.Optional(t.Intersect([EnvironmentClassSchema, t.Unknown()])),
    ExecutionRoleArn: t.Optional(t.Intersect([IamRoleArnSchema, t.Unknown()])),
    LoggingConfiguration: t.Optional(t.Intersect([LoggingConfigurationInputSchema, t.Unknown()])),
    MaxWorkers: t.Optional(t.Intersect([MaxWorkersSchema, t.Unknown()])),
    MinWorkers: t.Optional(t.Intersect([MinWorkersSchema, t.Unknown()])),
    NetworkConfiguration: t.Optional(
      t.Intersect([UpdateNetworkConfigurationInputSchema, t.Unknown()]),
    ),
    PluginsS3ObjectVersion: t.Optional(t.Intersect([S3ObjectVersionSchema, t.Unknown()])),
    PluginsS3Path: t.Optional(t.Intersect([RelativePathSchema, t.Unknown()])),
    RequirementsS3ObjectVersion: t.Optional(t.Intersect([S3ObjectVersionSchema, t.Unknown()])),
    RequirementsS3Path: t.Optional(t.Intersect([RelativePathSchema, t.Unknown()])),
    Schedulers: t.Optional(t.Intersect([SchedulersSchema, t.Unknown()])),
    SourceBucketArn: t.Optional(t.Intersect([S3BucketArnSchema, t.Unknown()])),
    StartupScriptS3ObjectVersion: t.Optional(t.Intersect([S3ObjectVersionSchema, t.Unknown()])),
    StartupScriptS3Path: t.Optional(t.Intersect([RelativePathSchema, t.Unknown()])),
    WebserverAccessMode: t.Optional(t.Intersect([WebserverAccessModeSchema, t.Unknown()])),
    WeeklyMaintenanceWindowStart: t.Optional(
      t.Intersect([WeeklyMaintenanceWindowStartSchema, t.Unknown()]),
    ),
  },
  { title: 'UpdateEnvironmentInput' },
)
