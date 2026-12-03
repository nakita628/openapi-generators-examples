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

export const TokenSchema = Type.String({ ref: 'Token' })

export type Token = Static<typeof TokenSchema>

export const HostnameSchema = Type.String({
  ref: 'Hostname',
  pattern:
    '^(([a-zA-Z0-9]|[a-zA-Z0-9][a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9]|[A-Za-z0-9][A-Za-z0-9\\-]*[A-Za-z0-9])$',
  minLength: 1,
  maxLength: 255,
})

export type Hostname = Static<typeof HostnameSchema>

export const CreateCliTokenResponseSchema = Type.Object(
  {
    CliToken: Type.Optional(
      Type.Intersect([TokenSchema, Type.Any({ description: 'An Airflow CLI login token.' })]),
    ),
    WebServerHostname: Type.Optional(
      Type.Intersect([
        HostnameSchema,
        Type.Any({ description: 'The Airflow web server hostname for the environment.' }),
      ]),
    ),
  },
  { ref: 'CreateCliTokenResponse' },
)

export type CreateCliTokenResponse = Static<typeof CreateCliTokenResponseSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const EnvironmentArnSchema = Type.String({
  ref: 'EnvironmentArn',
  pattern: '^arn:aws(-[a-z]+)?:airflow:[a-z0-9\\-]+:\\d{12}:environment/\\w+',
  minLength: 1,
  maxLength: 1224,
})

export type EnvironmentArn = Static<typeof EnvironmentArnSchema>

export const CreateEnvironmentOutputSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        EnvironmentArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) returned in the response for the environment.',
        }),
      ]),
    ),
  },
  { ref: 'CreateEnvironmentOutput' },
)

export type CreateEnvironmentOutput = Static<typeof CreateEnvironmentOutputSchema>

export const ConfigValueSchema = Type.String({
  ref: 'ConfigValue',
  pattern: '^[ -~]+$',
  minLength: 1,
  maxLength: 65536,
})

export type ConfigValue = Static<typeof ConfigValueSchema>

export const LoggingEnabledSchema = Type.Boolean({ ref: 'LoggingEnabled' })

export type LoggingEnabled = Static<typeof LoggingEnabledSchema>

export const LoggingLevelSchema = Type.Union(
  [
    Type.Literal('CRITICAL'),
    Type.Literal('ERROR'),
    Type.Literal('WARNING'),
    Type.Literal('INFO'),
    Type.Literal('DEBUG'),
  ],
  { ref: 'LoggingLevel' },
)

export type LoggingLevel = Static<typeof LoggingLevelSchema>

export const ModuleLoggingConfigurationInputSchema = Type.Object(
  {
    Enabled: Type.Intersect([
      LoggingEnabledSchema,
      Type.Any({
        description:
          'Indicates whether to enable the Apache Airflow log type (e.g. <code>DagProcessingLogs</code>).',
      }),
    ]),
    LogLevel: Type.Intersect([
      LoggingLevelSchema,
      Type.Any({
        description:
          'Defines the Apache Airflow log level (e.g. <code>INFO</code>) to send to CloudWatch Logs.',
      }),
    ]),
  },
  {
    ref: 'ModuleLoggingConfigurationInput',
    description:
      'Enables the Apache Airflow log type (e.g. <code>DagProcessingLogs</code>) and defines the log level to send to CloudWatch Logs (e.g. <code>INFO</code>).',
  },
)

export type ModuleLoggingConfigurationInput = Static<typeof ModuleLoggingConfigurationInputSchema>

export const SecurityGroupIdSchema = Type.String({
  ref: 'SecurityGroupId',
  pattern: '^sg-[a-zA-Z0-9\\-._]+$',
  minLength: 1,
  maxLength: 1024,
})

export type SecurityGroupId = Static<typeof SecurityGroupIdSchema>

export const SecurityGroupListSchema = Type.Array(SecurityGroupIdSchema, {
  ref: 'SecurityGroupList',
  minItems: 1,
  maxItems: 5,
})

export type SecurityGroupList = Static<typeof SecurityGroupListSchema>

export const SubnetIdSchema = Type.String({
  ref: 'SubnetId',
  pattern: '^subnet-[a-zA-Z0-9\\-._]+$',
  minLength: 1,
  maxLength: 1024,
})

export type SubnetId = Static<typeof SubnetIdSchema>

export const SubnetListSchema = Type.Array(SubnetIdSchema, {
  ref: 'SubnetList',
  minItems: 2,
  maxItems: 2,
})

export type SubnetList = Static<typeof SubnetListSchema>

export const TagValueSchema = Type.String({
  ref: 'TagValue',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 256,
})

export type TagValue = Static<typeof TagValueSchema>

export const ValidationExceptionSchema = Type.Any({ ref: 'ValidationException' })

export type ValidationException = Static<typeof ValidationExceptionSchema>

export const InternalServerExceptionSchema = Type.Any({ ref: 'InternalServerException' })

export type InternalServerException = Static<typeof InternalServerExceptionSchema>

export const CreateWebLoginTokenResponseSchema = Type.Object(
  {
    WebServerHostname: Type.Optional(
      Type.Intersect([
        HostnameSchema,
        Type.Any({ description: 'The Airflow web server hostname for the environment.' }),
      ]),
    ),
    WebToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({ description: 'An Airflow web server login token.' }),
      ]),
    ),
  },
  { ref: 'CreateWebLoginTokenResponse' },
)

export type CreateWebLoginTokenResponse = Static<typeof CreateWebLoginTokenResponseSchema>

export const AccessDeniedExceptionSchema = Type.Any({ ref: 'AccessDeniedException' })

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const DeleteEnvironmentOutputSchema = Type.Object({}, { ref: 'DeleteEnvironmentOutput' })

export type DeleteEnvironmentOutput = Static<typeof DeleteEnvironmentOutputSchema>

export const AirflowConfigurationOptionsSchema = Type.Record(Type.String(), ConfigValueSchema, {
  ref: 'AirflowConfigurationOptions',
})

export type AirflowConfigurationOptions = Static<typeof AirflowConfigurationOptionsSchema>

export const AirflowVersionSchema = Type.String({
  ref: 'AirflowVersion',
  pattern: '^[0-9a-z.]+$',
  minLength: 1,
  maxLength: 32,
})

export type AirflowVersion = Static<typeof AirflowVersionSchema>

export const CreatedAtSchema = Type.String({ ref: 'CreatedAt', format: 'date-time' })

export type CreatedAt = Static<typeof CreatedAtSchema>

export const RelativePathSchema = Type.String({
  ref: 'RelativePath',
  pattern: '.*',
  minLength: 1,
  maxLength: 1024,
})

export type RelativePath = Static<typeof RelativePathSchema>

export const EnvironmentClassSchema = Type.String({
  ref: 'EnvironmentClass',
  minLength: 1,
  maxLength: 1024,
})

export type EnvironmentClass = Static<typeof EnvironmentClassSchema>

export const IamRoleArnSchema = Type.String({
  ref: 'IamRoleArn',
  pattern: '^arn:aws(-[a-z]+)?:iam::\\d{12}:role/?[a-zA-Z_0-9+=,.@\\-_/]+$',
  minLength: 1,
  maxLength: 1224,
})

export type IamRoleArn = Static<typeof IamRoleArnSchema>

export const KmsKeySchema = Type.String({
  ref: 'KmsKey',
  pattern:
    '^(((arn:aws(-[a-z]+)?:kms:[a-z]{2}-[a-z]+-\\d:\\d+:)?key\\/)?[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}|(arn:aws(-[a-z]+)?:kms:[a-z]{2}-[a-z]+-\\d:\\d+:)?alias/.+)$',
  minLength: 1,
  maxLength: 1224,
})

export type KmsKey = Static<typeof KmsKeySchema>

export const UpdateCreatedAtSchema = Type.String({ ref: 'UpdateCreatedAt', format: 'date-time' })

export type UpdateCreatedAt = Static<typeof UpdateCreatedAtSchema>

export const ErrorCodeSchema = Type.String({ ref: 'ErrorCode' })

export type ErrorCode = Static<typeof ErrorCodeSchema>

export const ErrorMessageSchema = Type.String({
  ref: 'ErrorMessage',
  pattern: '^.+$',
  minLength: 1,
  maxLength: 1024,
})

export type ErrorMessage = Static<typeof ErrorMessageSchema>

export const UpdateErrorSchema = Type.Object(
  {
    ErrorCode: Type.Optional(
      Type.Intersect([
        ErrorCodeSchema,
        Type.Any({
          description: 'The error code that corresponds to the error with the last update.',
        }),
      ]),
    ),
    ErrorMessage: Type.Optional(
      Type.Intersect([
        ErrorMessageSchema,
        Type.Any({ description: 'The error message that corresponds to the error code.' }),
      ]),
    ),
  },
  {
    ref: 'UpdateError',
    description: 'Describes the error(s) encountered with the last update of the environment.',
  },
)

export type UpdateError = Static<typeof UpdateErrorSchema>

export const UpdateSourceSchema = Type.String({
  ref: 'UpdateSource',
  pattern: '^.+$',
  minLength: 1,
  maxLength: 256,
})

export type UpdateSource = Static<typeof UpdateSourceSchema>

export const UpdateStatusSchema = Type.Union(
  [Type.Literal('SUCCESS'), Type.Literal('PENDING'), Type.Literal('FAILED')],
  { ref: 'UpdateStatus' },
)

export type UpdateStatus = Static<typeof UpdateStatusSchema>

export const LastUpdateSchema = Type.Object(
  {
    CreatedAt: Type.Optional(
      Type.Intersect([
        UpdateCreatedAtSchema,
        Type.Any({ description: 'The day and time of the last update on the environment.' }),
      ]),
    ),
    Error: Type.Optional(
      Type.Intersect([
        UpdateErrorSchema,
        Type.Any({
          description: 'The error that was encountered during the last update of the environment.',
        }),
      ]),
    ),
    Source: Type.Optional(
      Type.Intersect([
        UpdateSourceSchema,
        Type.Any({
          description:
            'The source of the last update to the environment. Includes internal processes by Amazon MWAA, such as an environment maintenance update.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        UpdateStatusSchema,
        Type.Any({ description: 'The status of the last update on the environment.' }),
      ]),
    ),
  },
  {
    ref: 'LastUpdate',
    description:
      'Describes the status of the last update on the environment, and any errors that were encountered.',
  },
)

export type LastUpdate = Static<typeof LastUpdateSchema>

export const CloudWatchLogGroupArnSchema = Type.String({
  ref: 'CloudWatchLogGroupArn',
  pattern: '^arn:aws(-[a-z]+)?:logs:[a-z0-9\\-]+:\\d{12}:log-group:\\w+',
  minLength: 1,
  maxLength: 1224,
})

export type CloudWatchLogGroupArn = Static<typeof CloudWatchLogGroupArnSchema>

export const ModuleLoggingConfigurationSchema = Type.Object(
  {
    CloudWatchLogGroupArn: Type.Optional(
      Type.Intersect([
        CloudWatchLogGroupArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) for the CloudWatch Logs group where the Apache Airflow log type (e.g. <code>DagProcessingLogs</code>) is published. For example, <code>arn:aws:logs:us-east-1:123456789012:log-group:airflow-MyMWAAEnvironment-MwaaEnvironment-DAGProcessing:*</code>.',
        }),
      ]),
    ),
    Enabled: Type.Optional(
      Type.Intersect([
        LoggingEnabledSchema,
        Type.Any({
          description:
            'Indicates whether the Apache Airflow log type (e.g. <code>DagProcessingLogs</code>) is enabled.',
        }),
      ]),
    ),
    LogLevel: Type.Optional(
      Type.Intersect([
        LoggingLevelSchema,
        Type.Any({
          description:
            'The Apache Airflow log level for the log type (e.g. <code>DagProcessingLogs</code>). ',
        }),
      ]),
    ),
  },
  {
    ref: 'ModuleLoggingConfiguration',
    description:
      'Describes the Apache Airflow log details for the log type (e.g. <code>DagProcessingLogs</code>).',
  },
)

export type ModuleLoggingConfiguration = Static<typeof ModuleLoggingConfigurationSchema>

export const LoggingConfigurationSchema = Type.Object(
  {
    DagProcessingLogs: Type.Optional(
      Type.Intersect([
        ModuleLoggingConfigurationSchema,
        Type.Any({
          description:
            'The Airflow DAG processing logs published to CloudWatch Logs and the log level.',
        }),
      ]),
    ),
    SchedulerLogs: Type.Optional(
      Type.Intersect([
        ModuleLoggingConfigurationSchema,
        Type.Any({
          description: 'The Airflow scheduler logs published to CloudWatch Logs and the log level.',
        }),
      ]),
    ),
    TaskLogs: Type.Optional(
      Type.Intersect([
        ModuleLoggingConfigurationSchema,
        Type.Any({
          description: 'The Airflow task logs published to CloudWatch Logs and the log level.',
        }),
      ]),
    ),
    WebserverLogs: Type.Optional(
      Type.Intersect([
        ModuleLoggingConfigurationSchema,
        Type.Any({
          description:
            'The Airflow web server logs published to CloudWatch Logs and the log level.',
        }),
      ]),
    ),
    WorkerLogs: Type.Optional(
      Type.Intersect([
        ModuleLoggingConfigurationSchema,
        Type.Any({
          description: 'The Airflow worker logs published to CloudWatch Logs and the log level.',
        }),
      ]),
    ),
  },
  {
    ref: 'LoggingConfiguration',
    description: 'Describes the Apache Airflow log types that are published to CloudWatch Logs.',
  },
)

export type LoggingConfiguration = Static<typeof LoggingConfigurationSchema>

export const MaxWorkersSchema = Type.Integer({ ref: 'MaxWorkers', minimum: 1 })

export type MaxWorkers = Static<typeof MaxWorkersSchema>

export const MinWorkersSchema = Type.Integer({ ref: 'MinWorkers', minimum: 1 })

export type MinWorkers = Static<typeof MinWorkersSchema>

export const EnvironmentNameSchema = Type.String({
  ref: 'EnvironmentName',
  pattern: '^[a-zA-Z][0-9a-zA-Z-_]*$',
  minLength: 1,
  maxLength: 80,
})

export type EnvironmentName = Static<typeof EnvironmentNameSchema>

export const NetworkConfigurationSchema = Type.Object(
  {
    SecurityGroupIds: Type.Optional(
      Type.Intersect([
        SecurityGroupListSchema,
        Type.Any({
          description:
            'A list of security group IDs. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/vpc-security.html">Security in your VPC on Amazon MWAA</a>.',
        }),
      ]),
    ),
    SubnetIds: Type.Optional(
      Type.Intersect([
        SubnetListSchema,
        Type.Any({
          description:
            'A list of subnet IDs. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/networking-about.html">About networking on Amazon MWAA</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'NetworkConfiguration',
    description:
      'Describes the VPC networking components used to secure and enable network traffic between the Amazon Web Services resources for your environment. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/networking-about.html">About networking on Amazon MWAA</a>.',
  },
)

export type NetworkConfiguration = Static<typeof NetworkConfigurationSchema>

export const S3ObjectVersionSchema = Type.String({
  ref: 'S3ObjectVersion',
  minLength: 1,
  maxLength: 1024,
})

export type S3ObjectVersion = Static<typeof S3ObjectVersionSchema>

export const SchedulersSchema = Type.Integer({ ref: 'Schedulers', maximum: 5 })

export type Schedulers = Static<typeof SchedulersSchema>

export const S3BucketArnSchema = Type.String({
  ref: 'S3BucketArn',
  pattern: '^arn:aws(-[a-z]+)?:s3:::[a-z0-9.\\-]+$',
  minLength: 1,
  maxLength: 1224,
})

export type S3BucketArn = Static<typeof S3BucketArnSchema>

export const StringSchema = Type.String({ ref: 'String' })

export type String = Static<typeof StringSchema>

export const EnvironmentStatusSchema = Type.Union(
  [
    Type.Literal('CREATING'),
    Type.Literal('CREATE_FAILED'),
    Type.Literal('AVAILABLE'),
    Type.Literal('UPDATING'),
    Type.Literal('DELETING'),
    Type.Literal('DELETED'),
    Type.Literal('UNAVAILABLE'),
    Type.Literal('UPDATE_FAILED'),
  ],
  { ref: 'EnvironmentStatus' },
)

export type EnvironmentStatus = Static<typeof EnvironmentStatusSchema>

export const TagMapSchema = Type.Record(Type.String(), TagValueSchema, {
  ref: 'TagMap',
  minProperties: 1,
  maxProperties: 50,
})

export type TagMap = Static<typeof TagMapSchema>

export const WebserverAccessModeSchema = Type.Union(
  [Type.Literal('PRIVATE_ONLY'), Type.Literal('PUBLIC_ONLY')],
  { ref: 'WebserverAccessMode' },
)

export type WebserverAccessMode = Static<typeof WebserverAccessModeSchema>

export const WebserverUrlSchema = Type.String({
  ref: 'WebserverUrl',
  pattern: '^https://.+$',
  minLength: 1,
  maxLength: 256,
})

export type WebserverUrl = Static<typeof WebserverUrlSchema>

export const WeeklyMaintenanceWindowStartSchema = Type.String({
  ref: 'WeeklyMaintenanceWindowStart',
  pattern: '(MON|TUE|WED|THU|FRI|SAT|SUN):([01]\\d|2[0-3]):(00|30)',
  minLength: 1,
  maxLength: 9,
})

export type WeeklyMaintenanceWindowStart = Static<typeof WeeklyMaintenanceWindowStartSchema>

export const EnvironmentSchema = Type.Object(
  {
    AirflowConfigurationOptions: Type.Optional(
      Type.Intersect([
        AirflowConfigurationOptionsSchema,
        Type.Any({
          description:
            'A list of key-value pairs containing the Apache Airflow configuration options attached to your environment. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-env-variables.html">Apache Airflow configuration options</a>.',
        }),
      ]),
    ),
    AirflowVersion: Type.Optional(
      Type.Intersect([
        AirflowVersionSchema,
        Type.Any({
          description:
            'The Apache Airflow version on your environment. Valid values: <code>1.10.12</code>, <code>2.0.2</code>, <code>2.2.2</code>, and <code>2.4.3</code>.',
        }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        EnvironmentArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the Amazon MWAA environment.' }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        CreatedAtSchema,
        Type.Any({ description: 'The day and time the environment was created.' }),
      ]),
    ),
    DagS3Path: Type.Optional(
      Type.Intersect([
        RelativePathSchema,
        Type.Any({
          description:
            'The relative path to the DAGs folder in your Amazon S3 bucket. For example, <code>s3://mwaa-environment/dags</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-dag-folder.html">Adding or updating DAGs</a>.',
        }),
      ]),
    ),
    EnvironmentClass: Type.Optional(
      Type.Intersect([
        EnvironmentClassSchema,
        Type.Any({
          description:
            'The environment class type. Valid values: <code>mw1.small</code>, <code>mw1.medium</code>, <code>mw1.large</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/environment-class.html">Amazon MWAA environment class</a>.',
        }),
      ]),
    ),
    ExecutionRoleArn: Type.Optional(
      Type.Intersect([
        IamRoleArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the execution role in IAM that allows MWAA to access Amazon Web Services resources in your environment. For example, <code>arn:aws:iam::123456789:role/my-execution-role</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/mwaa-create-role.html">Amazon MWAA Execution role</a>.',
        }),
      ]),
    ),
    KmsKey: Type.Optional(
      Type.Intersect([
        KmsKeySchema,
        Type.Any({
          description:
            'The Amazon Web Services Key Management Service (KMS) encryption key used to encrypt the data in your environment.',
        }),
      ]),
    ),
    LastUpdate: Type.Optional(
      Type.Intersect([
        LastUpdateSchema,
        Type.Any({ description: 'The status of the last update on the environment.' }),
      ]),
    ),
    LoggingConfiguration: Type.Optional(
      Type.Intersect([
        LoggingConfigurationSchema,
        Type.Any({ description: 'The Apache Airflow logs published to CloudWatch Logs.' }),
      ]),
    ),
    MaxWorkers: Type.Optional(
      Type.Intersect([
        MaxWorkersSchema,
        Type.Any({
          description:
            'The maximum number of workers that run in your environment. For example, <code>20</code>.',
        }),
      ]),
    ),
    MinWorkers: Type.Optional(
      Type.Intersect([
        MinWorkersSchema,
        Type.Any({
          description:
            'The minimum number of workers that run in your environment. For example, <code>2</code>.',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        EnvironmentNameSchema,
        Type.Any({
          description:
            'The name of the Amazon MWAA environment. For example, <code>MyMWAAEnvironment</code>.',
        }),
      ]),
    ),
    NetworkConfiguration: Type.Optional(
      Type.Intersect([
        NetworkConfigurationSchema,
        Type.Any({
          description:
            'Describes the VPC networking components used to secure and enable network traffic between the Amazon Web Services resources for your environment. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/networking-about.html">About networking on Amazon MWAA</a>.',
        }),
      ]),
    ),
    PluginsS3ObjectVersion: Type.Optional(
      Type.Intersect([
        S3ObjectVersionSchema,
        Type.Any({
          description:
            '<p>The version of the <code>plugins.zip</code> file in your Amazon S3 bucket. You must specify the <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/versioning-workflows.html">version ID</a> that Amazon S3 assigns to the file.</p> <p> Version IDs are Unicode, UTF-8 encoded, URL-ready, opaque strings that are no more than 1,024 bytes long. The following is an example: </p> <p> <code>3sL4kqtJlcpXroDTDmJ+rmSpXd3dIbrHY+MTRCxf3vjVBH40Nr8X8gdRQBpUMLUo</code> </p> <p>For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-dag-import-plugins.html">Installing custom plugins</a>.</p>',
        }),
      ]),
    ),
    PluginsS3Path: Type.Optional(
      Type.Intersect([
        RelativePathSchema,
        Type.Any({
          description:
            'The relative path to the file in your Amazon S3 bucket. For example, <code>s3://mwaa-environment/plugins.zip</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-dag-import-plugins.html">Installing custom plugins</a>.',
        }),
      ]),
    ),
    RequirementsS3ObjectVersion: Type.Optional(
      Type.Intersect([
        S3ObjectVersionSchema,
        Type.Any({
          description:
            '<p>The version of the <code>requirements.txt </code> file on your Amazon S3 bucket. You must specify the <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/versioning-workflows.html">version ID</a> that Amazon S3 assigns to the file.</p> <p> Version IDs are Unicode, UTF-8 encoded, URL-ready, opaque strings that are no more than 1,024 bytes long. The following is an example: </p> <p> <code>3sL4kqtJlcpXroDTDmJ+rmSpXd3dIbrHY+MTRCxf3vjVBH40Nr8X8gdRQBpUMLUo</code> </p> <p> For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/working-dags-dependencies.html">Installing Python dependencies</a>. </p>',
        }),
      ]),
    ),
    RequirementsS3Path: Type.Optional(
      Type.Intersect([
        RelativePathSchema,
        Type.Any({
          description:
            'The relative path to the <code>requirements.txt</code> file in your Amazon S3 bucket. For example, <code>s3://mwaa-environment/requirements.txt</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/working-dags-dependencies.html">Installing Python dependencies</a>.',
        }),
      ]),
    ),
    Schedulers: Type.Optional(
      Type.Intersect([
        SchedulersSchema,
        Type.Any({
          description:
            'The number of Apache Airflow schedulers that run in your Amazon MWAA environment.',
        }),
      ]),
    ),
    ServiceRoleArn: Type.Optional(
      Type.Intersect([
        IamRoleArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) for the service-linked role of the environment. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/mwaa-slr.html">Amazon MWAA Service-linked role</a>.',
        }),
      ]),
    ),
    SourceBucketArn: Type.Optional(
      Type.Intersect([
        S3BucketArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the Amazon S3 bucket where your DAG code and supporting files are stored. For example, <code>arn:aws:s3:::my-airflow-bucket-unique-name</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/mwaa-s3-bucket.html">Create an Amazon S3 bucket for Amazon MWAA</a>.',
        }),
      ]),
    ),
    StartupScriptS3ObjectVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The version of the startup shell script in your Amazon S3 bucket. You must specify the <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/versioning-workflows.html">version ID</a> that Amazon S3 assigns to the file.</p> <p> Version IDs are Unicode, UTF-8 encoded, URL-ready, opaque strings that are no more than 1,024 bytes long. The following is an example: </p> <p> <code>3sL4kqtJlcpXroDTDmJ+rmSpXd3dIbrHY+MTRCxf3vjVBH40Nr8X8gdRQBpUMLUo</code> </p> <p> For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/using-startup-script.html">Using a startup script</a>. </p>',
        }),
      ]),
    ),
    StartupScriptS3Path: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The relative path to the startup shell script in your Amazon S3 bucket. For example, <code>s3://mwaa-environment/startup.sh</code>.</p> <p> Amazon MWAA runs the script as your environment starts, and before running the Apache Airflow process. You can use this script to install dependencies, modify Apache Airflow configuration options, and set environment variables. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/using-startup-script.html">Using a startup script</a>. </p>',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        EnvironmentStatusSchema,
        Type.Any({
          description:
            '<p>The status of the Amazon MWAA environment. Valid values:</p> <ul> <li> <p> <code>CREATING</code> - Indicates the request to create the environment is in progress.</p> </li> <li> <p> <code>CREATE_FAILED</code> - Indicates the request to create the environment failed, and the environment could not be created.</p> </li> <li> <p> <code>AVAILABLE</code> - Indicates the request was successful and the environment is ready to use.</p> </li> <li> <p> <code>UPDATING</code> - Indicates the request to update the environment is in progress.</p> </li> <li> <p> <code>DELETING</code> - Indicates the request to delete the environment is in progress.</p> </li> <li> <p> <code>DELETED</code> - Indicates the request to delete the environment is complete, and the environment has been deleted.</p> </li> <li> <p> <code>UNAVAILABLE</code> - Indicates the request failed, but the environment was unable to rollback and is not in a stable state.</p> </li> <li> <p> <code>UPDATE_FAILED</code> - Indicates the request to update the environment failed, and the environment has rolled back successfully and is ready to use.</p> </li> </ul> <p>We recommend reviewing our troubleshooting guide for a list of common errors and their solutions. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/troubleshooting.html">Amazon MWAA troubleshooting</a>.</p>',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'The key-value tag pairs associated to your environment. For example, <code>"Environment": "Staging"</code>. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services resources</a>.',
        }),
      ]),
    ),
    WebserverAccessMode: Type.Optional(
      Type.Intersect([
        WebserverAccessModeSchema,
        Type.Any({
          description:
            'The Apache Airflow <i>Web server</i> access mode. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-networking.html">Apache Airflow access modes</a>.',
        }),
      ]),
    ),
    WebserverUrl: Type.Optional(
      Type.Intersect([
        WebserverUrlSchema,
        Type.Any({
          description:
            'The Apache Airflow <i>Web server</i> host name for the Amazon MWAA environment. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/access-airflow-ui.html">Accessing the Apache Airflow UI</a>.',
        }),
      ]),
    ),
    WeeklyMaintenanceWindowStart: Type.Optional(
      Type.Intersect([
        WeeklyMaintenanceWindowStartSchema,
        Type.Any({
          description:
            'The day and time of the week in Coordinated Universal Time (UTC) 24-hour standard time that weekly maintenance updates are scheduled. For example: <code>TUE:03:30</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'Environment',
    description: 'Describes an Amazon Managed Workflows for Apache Airflow (MWAA) environment.',
  },
)

export type Environment = Static<typeof EnvironmentSchema>

export const GetEnvironmentOutputSchema = Type.Object(
  {
    Environment: Type.Optional(
      Type.Intersect([
        EnvironmentSchema,
        Type.Any({
          description: 'An object containing all available details about the environment.',
        }),
      ]),
    ),
  },
  { ref: 'GetEnvironmentOutput' },
)

export type GetEnvironmentOutput = Static<typeof GetEnvironmentOutputSchema>

export const EnvironmentListSchema = Type.Array(EnvironmentNameSchema, { ref: 'EnvironmentList' })

export type EnvironmentList = Static<typeof EnvironmentListSchema>

export const NextTokenSchema = Type.String({ ref: 'NextToken', minLength: 0, maxLength: 2048 })

export type NextToken = Static<typeof NextTokenSchema>

export const ListEnvironmentsOutputSchema = Type.Object(
  {
    Environments: Type.Intersect([
      EnvironmentListSchema,
      Type.Any({ description: 'Returns a list of Amazon MWAA environments.' }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'Retrieves the next page of the results.' }),
      ]),
    ),
  },
  { ref: 'ListEnvironmentsOutput' },
)

export type ListEnvironmentsOutput = Static<typeof ListEnvironmentsOutputSchema>

export const ListTagsForResourceOutputSchema = Type.Object(
  {
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'The key-value tag pairs associated to your environment. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services resources</a>.',
        }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceOutput' },
)

export type ListTagsForResourceOutput = Static<typeof ListTagsForResourceOutputSchema>

export const PublishMetricsOutputSchema = Type.Object({}, { ref: 'PublishMetricsOutput' })

export type PublishMetricsOutput = Static<typeof PublishMetricsOutputSchema>

export const DimensionSchema = Type.Object(
  {
    Name: Type.Intersect([
      StringSchema,
      Type.Any({ description: ' <b>Internal only</b>. The name of the dimension.' }),
    ]),
    Value: Type.Intersect([
      StringSchema,
      Type.Any({ description: ' <b>Internal only</b>. The value of the dimension.' }),
    ]),
  },
  {
    ref: 'Dimension',
    description:
      ' <b>Internal only</b>. Represents the dimensions of a metric. To learn more about the metrics published to Amazon CloudWatch, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/cw-metrics.html">Amazon MWAA performance metrics in Amazon CloudWatch</a>.',
  },
)

export type Dimension = Static<typeof DimensionSchema>

export const DimensionsSchema = Type.Array(DimensionSchema, { ref: 'Dimensions' })

export type Dimensions = Static<typeof DimensionsSchema>

export const DoubleSchema = Type.Number({ ref: 'Double' })

export type Double = Static<typeof DoubleSchema>

export const IntegerSchema = Type.Integer({ ref: 'Integer' })

export type Integer = Static<typeof IntegerSchema>

export const StatisticSetSchema = Type.Object(
  {
    Maximum: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({ description: ' <b>Internal only</b>. The maximum value of the sample set.' }),
      ]),
    ),
    Minimum: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({ description: ' <b>Internal only</b>. The minimum value of the sample set.' }),
      ]),
    ),
    SampleCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description: ' <b>Internal only</b>. The number of samples used for the statistic set.',
        }),
      ]),
    ),
    Sum: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({ description: ' <b>Internal only</b>. The sum of values for the sample set.' }),
      ]),
    ),
  },
  {
    ref: 'StatisticSet',
    description:
      ' <b>Internal only</b>. Represents a set of statistics that describe a specific metric. To learn more about the metrics published to Amazon CloudWatch, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/cw-metrics.html">Amazon MWAA performance metrics in Amazon CloudWatch</a>.',
  },
)

export type StatisticSet = Static<typeof StatisticSetSchema>

export const TimestampSchema = Type.String({ ref: 'Timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const UnitSchema = Type.Union(
  [
    Type.Literal('Seconds'),
    Type.Literal('Microseconds'),
    Type.Literal('Milliseconds'),
    Type.Literal('Bytes'),
    Type.Literal('Kilobytes'),
    Type.Literal('Megabytes'),
    Type.Literal('Gigabytes'),
    Type.Literal('Terabytes'),
    Type.Literal('Bits'),
    Type.Literal('Kilobits'),
    Type.Literal('Megabits'),
    Type.Literal('Gigabits'),
    Type.Literal('Terabits'),
    Type.Literal('Percent'),
    Type.Literal('Count'),
    Type.Literal('Bytes/Second'),
    Type.Literal('Kilobytes/Second'),
    Type.Literal('Megabytes/Second'),
    Type.Literal('Gigabytes/Second'),
    Type.Literal('Terabytes/Second'),
    Type.Literal('Bits/Second'),
    Type.Literal('Kilobits/Second'),
    Type.Literal('Megabits/Second'),
    Type.Literal('Gigabits/Second'),
    Type.Literal('Terabits/Second'),
    Type.Literal('Count/Second'),
    Type.Literal('None'),
  ],
  { ref: 'Unit' },
)

export type Unit = Static<typeof UnitSchema>

export const MetricDatumSchema = Type.Object(
  {
    Dimensions: Type.Optional(
      Type.Intersect([
        DimensionsSchema,
        Type.Any({
          description: ' <b>Internal only</b>. The dimensions associated with the metric.',
        }),
      ]),
    ),
    MetricName: Type.Intersect([
      StringSchema,
      Type.Any({ description: ' <b>Internal only</b>. The name of the metric.' }),
    ]),
    StatisticValues: Type.Optional(
      Type.Intersect([
        StatisticSetSchema,
        Type.Any({ description: ' <b>Internal only</b>. The statistical values for the metric.' }),
      ]),
    ),
    Timestamp: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: ' <b>Internal only</b>. The time the metric data was received.' }),
    ]),
    Unit: Type.Optional(
      Type.Intersect([
        UnitSchema,
        Type.Any({ description: ' <b>Internal only</b>. The unit used to store the metric.' }),
      ]),
    ),
    Value: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({ description: ' <b>Internal only</b>. The value for the metric.' }),
      ]),
    ),
  },
  {
    ref: 'MetricDatum',
    description:
      ' <b>Internal only</b>. Collects Apache Airflow metrics. To learn more about the metrics published to Amazon CloudWatch, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/cw-metrics.html">Amazon MWAA performance metrics in Amazon CloudWatch</a>.',
  },
)

export type MetricDatum = Static<typeof MetricDatumSchema>

export const TagResourceOutputSchema = Type.Object({}, { ref: 'TagResourceOutput' })

export type TagResourceOutput = Static<typeof TagResourceOutputSchema>

export const UntagResourceOutputSchema = Type.Object({}, { ref: 'UntagResourceOutput' })

export type UntagResourceOutput = Static<typeof UntagResourceOutputSchema>

export const TagKeySchema = Type.String({
  ref: 'TagKey',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
})

export type TagKey = Static<typeof TagKeySchema>

export const UpdateEnvironmentOutputSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        EnvironmentArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the Amazon MWAA environment. For example, <code>arn:aws:airflow:us-east-1:123456789012:environment/MyMWAAEnvironment</code>.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateEnvironmentOutput' },
)

export type UpdateEnvironmentOutput = Static<typeof UpdateEnvironmentOutputSchema>

export const ConfigKeySchema = Type.String({
  ref: 'ConfigKey',
  pattern: '^[a-z]+([a-z0-9._]*[a-z0-9_]+)?$',
  minLength: 1,
  maxLength: 64,
})

export type ConfigKey = Static<typeof ConfigKeySchema>

export const CreateCliTokenRequestSchema = Type.Object({}, { ref: 'CreateCliTokenRequest' })

export type CreateCliTokenRequest = Static<typeof CreateCliTokenRequestSchema>

export const LoggingConfigurationInputSchema = Type.Object(
  {
    DagProcessingLogs: Type.Optional(
      Type.Intersect([
        ModuleLoggingConfigurationInputSchema,
        Type.Any({ description: 'Publishes Airflow DAG processing logs to CloudWatch Logs.' }),
      ]),
    ),
    SchedulerLogs: Type.Optional(
      Type.Intersect([
        ModuleLoggingConfigurationInputSchema,
        Type.Any({ description: 'Publishes Airflow scheduler logs to CloudWatch Logs.' }),
      ]),
    ),
    TaskLogs: Type.Optional(
      Type.Intersect([
        ModuleLoggingConfigurationInputSchema,
        Type.Any({ description: 'Publishes Airflow task logs to CloudWatch Logs.' }),
      ]),
    ),
    WebserverLogs: Type.Optional(
      Type.Intersect([
        ModuleLoggingConfigurationInputSchema,
        Type.Any({ description: 'Publishes Airflow web server logs to CloudWatch Logs.' }),
      ]),
    ),
    WorkerLogs: Type.Optional(
      Type.Intersect([
        ModuleLoggingConfigurationInputSchema,
        Type.Any({ description: 'Publishes Airflow worker logs to CloudWatch Logs.' }),
      ]),
    ),
  },
  {
    ref: 'LoggingConfigurationInput',
    description: 'Defines the Apache Airflow log types to send to CloudWatch Logs.',
  },
)

export type LoggingConfigurationInput = Static<typeof LoggingConfigurationInputSchema>

export const CreateEnvironmentInputSchema = Type.Object(
  {
    AirflowConfigurationOptions: Type.Optional(
      Type.Intersect([
        AirflowConfigurationOptionsSchema,
        Type.Any({
          description:
            'A list of key-value pairs containing the Apache Airflow configuration options you want to attach to your environment. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-env-variables.html">Apache Airflow configuration options</a>.',
        }),
      ]),
    ),
    AirflowVersion: Type.Optional(
      Type.Intersect([
        AirflowVersionSchema,
        Type.Any({
          description:
            'The Apache Airflow version for your environment. If no value is specified, it defaults to the latest version. Valid values: <code>1.10.12</code>, <code>2.0.2</code>, <code>2.2.2</code>, and <code>2.4.3</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/airflow-versions.html">Apache Airflow versions on Amazon Managed Workflows for Apache Airflow (MWAA)</a>.',
        }),
      ]),
    ),
    DagS3Path: Type.Intersect([
      RelativePathSchema,
      Type.Any({
        description:
          'The relative path to the DAGs folder on your Amazon S3 bucket. For example, <code>dags</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-dag-folder.html">Adding or updating DAGs</a>.',
      }),
    ]),
    EnvironmentClass: Type.Optional(
      Type.Intersect([
        EnvironmentClassSchema,
        Type.Any({
          description:
            'The environment class type. Valid values: <code>mw1.small</code>, <code>mw1.medium</code>, <code>mw1.large</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/environment-class.html">Amazon MWAA environment class</a>.',
        }),
      ]),
    ),
    ExecutionRoleArn: Type.Intersect([
      IamRoleArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the execution role for your environment. An execution role is an Amazon Web Services Identity and Access Management (IAM) role that grants MWAA permission to access Amazon Web Services services and resources used by your environment. For example, <code>arn:aws:iam::123456789:role/my-execution-role</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/mwaa-create-role.html">Amazon MWAA Execution role</a>.',
      }),
    ]),
    KmsKey: Type.Optional(
      Type.Intersect([
        KmsKeySchema,
        Type.Any({
          description:
            'The Amazon Web Services Key Management Service (KMS) key to encrypt the data in your environment. You can use an Amazon Web Services owned CMK, or a Customer managed CMK (advanced). For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/create-environment.html">Create an Amazon MWAA environment</a>.',
        }),
      ]),
    ),
    LoggingConfiguration: Type.Optional(
      Type.Intersect([
        LoggingConfigurationInputSchema,
        Type.Any({ description: 'Defines the Apache Airflow logs to send to CloudWatch Logs.' }),
      ]),
    ),
    MaxWorkers: Type.Optional(
      Type.Intersect([
        MaxWorkersSchema,
        Type.Any({
          description:
            'The maximum number of workers that you want to run in your environment. MWAA scales the number of Apache Airflow workers up to the number you specify in the <code>MaxWorkers</code> field. For example, <code>20</code>. When there are no more tasks running, and no more in the queue, MWAA disposes of the extra workers leaving the one worker that is included with your environment, or the number you specify in <code>MinWorkers</code>.',
        }),
      ]),
    ),
    MinWorkers: Type.Optional(
      Type.Intersect([
        MinWorkersSchema,
        Type.Any({
          description:
            'The minimum number of workers that you want to run in your environment. MWAA scales the number of Apache Airflow workers up to the number you specify in the <code>MaxWorkers</code> field. When there are no more tasks running, and no more in the queue, MWAA disposes of the extra workers leaving the worker count you specify in the <code>MinWorkers</code> field. For example, <code>2</code>.',
        }),
      ]),
    ),
    NetworkConfiguration: Type.Intersect([
      NetworkConfigurationSchema,
      Type.Any({
        description:
          'The VPC networking components used to secure and enable network traffic between the Amazon Web Services resources for your environment. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/networking-about.html">About networking on Amazon MWAA</a>.',
      }),
    ]),
    PluginsS3ObjectVersion: Type.Optional(
      Type.Intersect([
        S3ObjectVersionSchema,
        Type.Any({
          description:
            'The version of the plugins.zip file on your Amazon S3 bucket. You must specify a version each time a plugins.zip file is updated. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/versioning-workflows.html">How S3 Versioning works</a>.',
        }),
      ]),
    ),
    PluginsS3Path: Type.Optional(
      Type.Intersect([
        RelativePathSchema,
        Type.Any({
          description:
            'The relative path to the <code>plugins.zip</code> file on your Amazon S3 bucket. For example, <code>plugins.zip</code>. If specified, then the <code>plugins.zip</code> version is required. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-dag-import-plugins.html">Installing custom plugins</a>.',
        }),
      ]),
    ),
    RequirementsS3ObjectVersion: Type.Optional(
      Type.Intersect([
        S3ObjectVersionSchema,
        Type.Any({
          description:
            'The version of the <code>requirements.txt</code> file on your Amazon S3 bucket. You must specify a version each time a requirements.txt file is updated. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/versioning-workflows.html">How S3 Versioning works</a>.',
        }),
      ]),
    ),
    RequirementsS3Path: Type.Optional(
      Type.Intersect([
        RelativePathSchema,
        Type.Any({
          description:
            'The relative path to the <code>requirements.txt</code> file on your Amazon S3 bucket. For example, <code>requirements.txt</code>. If specified, then a version is required. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/working-dags-dependencies.html">Installing Python dependencies</a>.',
        }),
      ]),
    ),
    Schedulers: Type.Optional(
      Type.Intersect([
        SchedulersSchema,
        Type.Any({
          description:
            '<p>The number of Apache Airflow schedulers to run in your environment. Valid values:</p> <ul> <li> <p>v2 - Accepts between 2 to 5. Defaults to 2.</p> </li> <li> <p>v1 - Accepts 1.</p> </li> </ul>',
        }),
      ]),
    ),
    SourceBucketArn: Type.Intersect([
      S3BucketArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the Amazon S3 bucket where your DAG code and supporting files are stored. For example, <code>arn:aws:s3:::my-airflow-bucket-unique-name</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/mwaa-s3-bucket.html">Create an Amazon S3 bucket for Amazon MWAA</a>.',
      }),
    ]),
    StartupScriptS3ObjectVersion: Type.Optional(
      Type.Intersect([
        S3ObjectVersionSchema,
        Type.Any({
          description:
            '<p>The version of the startup shell script in your Amazon S3 bucket. You must specify the <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/versioning-workflows.html">version ID</a> that Amazon S3 assigns to the file every time you update the script. </p> <p> Version IDs are Unicode, UTF-8 encoded, URL-ready, opaque strings that are no more than 1,024 bytes long. The following is an example: </p> <p> <code>3sL4kqtJlcpXroDTDmJ+rmSpXd3dIbrHY+MTRCxf3vjVBH40Nr8X8gdRQBpUMLUo</code> </p> <p> For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/using-startup-script.html">Using a startup script</a>. </p>',
        }),
      ]),
    ),
    StartupScriptS3Path: Type.Optional(
      Type.Intersect([
        RelativePathSchema,
        Type.Any({
          description:
            '<p>The relative path to the startup shell script in your Amazon S3 bucket. For example, <code>s3://mwaa-environment/startup.sh</code>.</p> <p> Amazon MWAA runs the script as your environment starts, and before running the Apache Airflow process. You can use this script to install dependencies, modify Apache Airflow configuration options, and set environment variables. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/using-startup-script.html">Using a startup script</a>. </p>',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'The key-value tag pairs you want to associate to your environment. For example, <code>"Environment": "Staging"</code>. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services resources</a>.',
        }),
      ]),
    ),
    WebserverAccessMode: Type.Optional(
      Type.Intersect([
        WebserverAccessModeSchema,
        Type.Any({
          description:
            'The Apache Airflow <i>Web server</i> access mode. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-networking.html">Apache Airflow access modes</a>.',
        }),
      ]),
    ),
    WeeklyMaintenanceWindowStart: Type.Optional(
      Type.Intersect([
        WeeklyMaintenanceWindowStartSchema,
        Type.Any({
          description:
            'The day and time of the week in Coordinated Universal Time (UTC) 24-hour standard time to start weekly maintenance updates of your environment in the following format: <code>DAY:HH:MM</code>. For example: <code>TUE:03:30</code>. You can specify a start time in 30 minute increments only.',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateEnvironmentInput',
    description:
      'This section contains the Amazon Managed Workflows for Apache Airflow (MWAA) API reference documentation to create an environment. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/get-started.html">Get started with Amazon Managed Workflows for Apache Airflow</a>.',
  },
)

export type CreateEnvironmentInput = Static<typeof CreateEnvironmentInputSchema>

export const CreateWebLoginTokenRequestSchema = Type.Object(
  {},
  { ref: 'CreateWebLoginTokenRequest' },
)

export type CreateWebLoginTokenRequest = Static<typeof CreateWebLoginTokenRequestSchema>

export const DeleteEnvironmentInputSchema = Type.Object({}, { ref: 'DeleteEnvironmentInput' })

export type DeleteEnvironmentInput = Static<typeof DeleteEnvironmentInputSchema>

export const GetEnvironmentInputSchema = Type.Object({}, { ref: 'GetEnvironmentInput' })

export type GetEnvironmentInput = Static<typeof GetEnvironmentInputSchema>

export const ListEnvironmentsInputMaxResultsIntegerSchema = Type.Integer({
  ref: 'ListEnvironmentsInputMaxResultsInteger',
  minimum: 1,
  maximum: 25,
})

export type ListEnvironmentsInputMaxResultsInteger = Static<
  typeof ListEnvironmentsInputMaxResultsIntegerSchema
>

export const ListEnvironmentsInputSchema = Type.Object({}, { ref: 'ListEnvironmentsInput' })

export type ListEnvironmentsInput = Static<typeof ListEnvironmentsInputSchema>

export const ListTagsForResourceInputSchema = Type.Object({}, { ref: 'ListTagsForResourceInput' })

export type ListTagsForResourceInput = Static<typeof ListTagsForResourceInputSchema>

export const MetricDataSchema = Type.Array(MetricDatumSchema, { ref: 'MetricData' })

export type MetricData = Static<typeof MetricDataSchema>

export const PublishMetricsInputSchema = Type.Object(
  {
    MetricData: Type.Intersect([
      MetricDataSchema,
      Type.Any({
        description:
          ' <b>Internal only</b>. Publishes metrics to Amazon CloudWatch. To learn more about the metrics published to Amazon CloudWatch, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/cw-metrics.html">Amazon MWAA performance metrics in Amazon CloudWatch</a>.',
      }),
    ]),
  },
  { ref: 'PublishMetricsInput' },
)

export type PublishMetricsInput = Static<typeof PublishMetricsInputSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, {
  ref: 'TagKeyList',
  minItems: 0,
  maxItems: 50,
})

export type TagKeyList = Static<typeof TagKeyListSchema>

export const TagResourceInputSchema = Type.Object(
  {
    Tags: Type.Intersect([
      TagMapSchema,
      Type.Any({
        description:
          'The key-value tag pairs you want to associate to your environment. For example, <code>"Environment": "Staging"</code>. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services resources</a>.',
      }),
    ]),
  },
  { ref: 'TagResourceInput' },
)

export type TagResourceInput = Static<typeof TagResourceInputSchema>

export const UntagResourceInputSchema = Type.Object({}, { ref: 'UntagResourceInput' })

export type UntagResourceInput = Static<typeof UntagResourceInputSchema>

export const UpdateNetworkConfigurationInputSchema = Type.Object(
  {
    SecurityGroupIds: Type.Intersect([
      SecurityGroupListSchema,
      Type.Any({
        description:
          'A list of security group IDs. A security group must be attached to the same VPC as the subnets. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/vpc-security.html">Security in your VPC on Amazon MWAA</a>.',
      }),
    ]),
  },
  {
    ref: 'UpdateNetworkConfigurationInput',
    description:
      'Defines the VPC networking components used to secure and enable network traffic between the Amazon Web Services resources for your environment. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/networking-about.html">About networking on Amazon MWAA</a>.',
  },
)

export type UpdateNetworkConfigurationInput = Static<typeof UpdateNetworkConfigurationInputSchema>

export const UpdateEnvironmentInputSchema = Type.Object(
  {
    AirflowConfigurationOptions: Type.Optional(
      Type.Intersect([
        AirflowConfigurationOptionsSchema,
        Type.Any({
          description:
            'A list of key-value pairs containing the Apache Airflow configuration options you want to attach to your environment. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-env-variables.html">Apache Airflow configuration options</a>.',
        }),
      ]),
    ),
    AirflowVersion: Type.Optional(
      Type.Intersect([
        AirflowVersionSchema,
        Type.Any({
          description:
            'The Apache Airflow version for your environment. If no value is specified, defaults to the latest version. Valid values: <code>1.10.12</code>, <code>2.0.2</code>, <code>2.2.2</code>, and <code>2.4.3</code>.',
        }),
      ]),
    ),
    DagS3Path: Type.Optional(
      Type.Intersect([
        RelativePathSchema,
        Type.Any({
          description:
            'The relative path to the DAGs folder on your Amazon S3 bucket. For example, <code>dags</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-dag-folder.html">Adding or updating DAGs</a>.',
        }),
      ]),
    ),
    EnvironmentClass: Type.Optional(
      Type.Intersect([
        EnvironmentClassSchema,
        Type.Any({
          description:
            'The environment class type. Valid values: <code>mw1.small</code>, <code>mw1.medium</code>, <code>mw1.large</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/environment-class.html">Amazon MWAA environment class</a>.',
        }),
      ]),
    ),
    ExecutionRoleArn: Type.Optional(
      Type.Intersect([
        IamRoleArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the execution role in IAM that allows MWAA to access Amazon Web Services resources in your environment. For example, <code>arn:aws:iam::123456789:role/my-execution-role</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/mwaa-create-role.html">Amazon MWAA Execution role</a>.',
        }),
      ]),
    ),
    LoggingConfiguration: Type.Optional(
      Type.Intersect([
        LoggingConfigurationInputSchema,
        Type.Any({ description: 'The Apache Airflow log types to send to CloudWatch Logs.' }),
      ]),
    ),
    MaxWorkers: Type.Optional(
      Type.Intersect([
        MaxWorkersSchema,
        Type.Any({
          description:
            'The maximum number of workers that you want to run in your environment. MWAA scales the number of Apache Airflow workers up to the number you specify in the <code>MaxWorkers</code> field. For example, <code>20</code>. When there are no more tasks running, and no more in the queue, MWAA disposes of the extra workers leaving the one worker that is included with your environment, or the number you specify in <code>MinWorkers</code>.',
        }),
      ]),
    ),
    MinWorkers: Type.Optional(
      Type.Intersect([
        MinWorkersSchema,
        Type.Any({
          description:
            'The minimum number of workers that you want to run in your environment. MWAA scales the number of Apache Airflow workers up to the number you specify in the <code>MaxWorkers</code> field. When there are no more tasks running, and no more in the queue, MWAA disposes of the extra workers leaving the worker count you specify in the <code>MinWorkers</code> field. For example, <code>2</code>.',
        }),
      ]),
    ),
    NetworkConfiguration: Type.Optional(
      Type.Intersect([
        UpdateNetworkConfigurationInputSchema,
        Type.Any({
          description:
            'The VPC networking components used to secure and enable network traffic between the Amazon Web Services resources for your environment. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/networking-about.html">About networking on Amazon MWAA</a>.',
        }),
      ]),
    ),
    PluginsS3ObjectVersion: Type.Optional(
      Type.Intersect([
        S3ObjectVersionSchema,
        Type.Any({
          description:
            'The version of the plugins.zip file on your Amazon S3 bucket. You must specify a version each time a <code>plugins.zip</code> file is updated. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/versioning-workflows.html">How S3 Versioning works</a>.',
        }),
      ]),
    ),
    PluginsS3Path: Type.Optional(
      Type.Intersect([
        RelativePathSchema,
        Type.Any({
          description:
            'The relative path to the <code>plugins.zip</code> file on your Amazon S3 bucket. For example, <code>plugins.zip</code>. If specified, then the plugins.zip version is required. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-dag-import-plugins.html">Installing custom plugins</a>.',
        }),
      ]),
    ),
    RequirementsS3ObjectVersion: Type.Optional(
      Type.Intersect([
        S3ObjectVersionSchema,
        Type.Any({
          description:
            'The version of the requirements.txt file on your Amazon S3 bucket. You must specify a version each time a <code>requirements.txt</code> file is updated. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/versioning-workflows.html">How S3 Versioning works</a>.',
        }),
      ]),
    ),
    RequirementsS3Path: Type.Optional(
      Type.Intersect([
        RelativePathSchema,
        Type.Any({
          description:
            'The relative path to the <code>requirements.txt</code> file on your Amazon S3 bucket. For example, <code>requirements.txt</code>. If specified, then a file version is required. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/working-dags-dependencies.html">Installing Python dependencies</a>.',
        }),
      ]),
    ),
    Schedulers: Type.Optional(
      Type.Intersect([
        SchedulersSchema,
        Type.Any({
          description:
            'The number of Apache Airflow schedulers to run in your Amazon MWAA environment.',
        }),
      ]),
    ),
    SourceBucketArn: Type.Optional(
      Type.Intersect([
        S3BucketArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the Amazon S3 bucket where your DAG code and supporting files are stored. For example, <code>arn:aws:s3:::my-airflow-bucket-unique-name</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/mwaa-s3-bucket.html">Create an Amazon S3 bucket for Amazon MWAA</a>.',
        }),
      ]),
    ),
    StartupScriptS3ObjectVersion: Type.Optional(
      Type.Intersect([
        S3ObjectVersionSchema,
        Type.Any({
          description:
            '<p> The version of the startup shell script in your Amazon S3 bucket. You must specify the <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/versioning-workflows.html">version ID</a> that Amazon S3 assigns to the file every time you update the script. </p> <p> Version IDs are Unicode, UTF-8 encoded, URL-ready, opaque strings that are no more than 1,024 bytes long. The following is an example: </p> <p> <code>3sL4kqtJlcpXroDTDmJ+rmSpXd3dIbrHY+MTRCxf3vjVBH40Nr8X8gdRQBpUMLUo</code> </p> <p> For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/using-startup-script.html">Using a startup script</a>. </p>',
        }),
      ]),
    ),
    StartupScriptS3Path: Type.Optional(
      Type.Intersect([
        RelativePathSchema,
        Type.Any({
          description:
            '<p>The relative path to the startup shell script in your Amazon S3 bucket. For example, <code>s3://mwaa-environment/startup.sh</code>.</p> <p> Amazon MWAA runs the script as your environment starts, and before running the Apache Airflow process. You can use this script to install dependencies, modify Apache Airflow configuration options, and set environment variables. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/using-startup-script.html">Using a startup script</a>. </p>',
        }),
      ]),
    ),
    WebserverAccessMode: Type.Optional(
      Type.Intersect([
        WebserverAccessModeSchema,
        Type.Any({
          description:
            'The Apache Airflow <i>Web server</i> access mode. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-networking.html">Apache Airflow access modes</a>.',
        }),
      ]),
    ),
    WeeklyMaintenanceWindowStart: Type.Optional(
      Type.Intersect([
        WeeklyMaintenanceWindowStartSchema,
        Type.Any({
          description:
            'The day and time of the week in Coordinated Universal Time (UTC) 24-hour standard time to start weekly maintenance updates of your environment in the following format: <code>DAY:HH:MM</code>. For example: <code>TUE:03:30</code>. You can specify a start time in 30 minute increments only.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateEnvironmentInput' },
)

export type UpdateEnvironmentInput = Static<typeof UpdateEnvironmentInputSchema>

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
