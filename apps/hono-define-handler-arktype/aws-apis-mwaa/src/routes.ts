import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const TokenSchema = type('string')

export type Token = typeof TokenSchema.infer

export const HostnameSchema = type('string')
  .and(
    /^(([a-zA-Z0-9]|[a-zA-Z0-9][a-zA-Z0-9\-]*[a-zA-Z0-9])\.)*([A-Za-z0-9]|[A-Za-z0-9][A-Za-z0-9\-]*[A-Za-z0-9])$/,
  )
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type Hostname = typeof HostnameSchema.infer

export const CreateCliTokenResponseSchema = type({
  'CliToken?': type(TokenSchema).and(type('unknown').describe('An Airflow CLI login token.')),
  'WebServerHostname?': type(HostnameSchema).and(
    type('unknown').describe('The Airflow web server hostname for the environment.'),
  ),
})

export type CreateCliTokenResponse = typeof CreateCliTokenResponseSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const EnvironmentArnSchema = type('string')
  .and(/^arn:aws(-[a-z]+)?:airflow:[a-z0-9\-]+:\d{12}:environment\/\w+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1224 || ctx.mustBe('at most 1224 characters'))

export type EnvironmentArn = typeof EnvironmentArnSchema.infer

export const CreateEnvironmentOutputSchema = type({
  'Arn?': type(EnvironmentArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) returned in the response for the environment.',
    ),
  ),
})

export type CreateEnvironmentOutput = typeof CreateEnvironmentOutputSchema.infer

export const ConfigValueSchema = type('string')
  .and(/^[ -~]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters'))

export type ConfigValue = typeof ConfigValueSchema.infer

export const LoggingEnabledSchema = type('boolean')

export type LoggingEnabled = typeof LoggingEnabledSchema.infer

export const LoggingLevelSchema = type("'CRITICAL' | 'ERROR' | 'WARNING' | 'INFO' | 'DEBUG'")

export type LoggingLevel = typeof LoggingLevelSchema.infer

export const ModuleLoggingConfigurationInputSchema = type({
  Enabled: type(LoggingEnabledSchema).and(
    type('unknown').describe(
      'Indicates whether to enable the Apache Airflow log type (e.g. <code>DagProcessingLogs</code>).',
    ),
  ),
  LogLevel: type(LoggingLevelSchema).and(
    type('unknown').describe(
      'Defines the Apache Airflow log level (e.g. <code>INFO</code>) to send to CloudWatch Logs.',
    ),
  ),
}).describe(
  'Enables the Apache Airflow log type (e.g. <code>DagProcessingLogs</code>) and defines the log level to send to CloudWatch Logs (e.g. <code>INFO</code>).',
)

export type ModuleLoggingConfigurationInput = typeof ModuleLoggingConfigurationInputSchema.infer

export const SecurityGroupIdSchema = type('string')
  .and(/^sg-[a-zA-Z0-9\-._]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type SecurityGroupId = typeof SecurityGroupIdSchema.infer

export const SecurityGroupListSchema = type(type(SecurityGroupIdSchema).array()).and(
  type('1 <= unknown[] <= 5'),
)

export type SecurityGroupList = typeof SecurityGroupListSchema.infer

export const SubnetIdSchema = type('string')
  .and(/^subnet-[a-zA-Z0-9\-._]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type SubnetId = typeof SubnetIdSchema.infer

export const SubnetListSchema = type(type(SubnetIdSchema).array()).and(type('unknown[] == 2'))

export type SubnetList = typeof SubnetListSchema.infer

export const TagValueSchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValue = typeof TagValueSchema.infer

export const ValidationExceptionSchema = type('unknown')

export type ValidationException = typeof ValidationExceptionSchema.infer

export const InternalServerExceptionSchema = type('unknown')

export type InternalServerException = typeof InternalServerExceptionSchema.infer

export const CreateWebLoginTokenResponseSchema = type({
  'WebServerHostname?': type(HostnameSchema).and(
    type('unknown').describe('The Airflow web server hostname for the environment.'),
  ),
  'WebToken?': type(TokenSchema).and(
    type('unknown').describe('An Airflow web server login token.'),
  ),
})

export type CreateWebLoginTokenResponse = typeof CreateWebLoginTokenResponseSchema.infer

export const AccessDeniedExceptionSchema = type('unknown')

export type AccessDeniedException = typeof AccessDeniedExceptionSchema.infer

export const DeleteEnvironmentOutputSchema = type({})

export type DeleteEnvironmentOutput = typeof DeleteEnvironmentOutputSchema.infer

export const AirflowConfigurationOptionsSchema = type({ '[string]': ConfigValueSchema })

export type AirflowConfigurationOptions = typeof AirflowConfigurationOptionsSchema.infer

export const AirflowVersionSchema = type('string')
  .and(/^[0-9a-z.]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))

export type AirflowVersion = typeof AirflowVersionSchema.infer

export const CreatedAtSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type CreatedAt = typeof CreatedAtSchema.infer

export const RelativePathSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type RelativePath = typeof RelativePathSchema.infer

export const EnvironmentClassSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type EnvironmentClass = typeof EnvironmentClassSchema.infer

export const IamRoleArnSchema = type('string')
  .and(/^arn:aws(-[a-z]+)?:iam::\d{12}:role\/?[a-zA-Z_0-9+=,.@\-_\/]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1224 || ctx.mustBe('at most 1224 characters'))

export type IamRoleArn = typeof IamRoleArnSchema.infer

export const KmsKeySchema = type('string')
  .and(
    /^(((arn:aws(-[a-z]+)?:kms:[a-z]{2}-[a-z]+-\d:\d+:)?key\/)?[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}|(arn:aws(-[a-z]+)?:kms:[a-z]{2}-[a-z]+-\d:\d+:)?alias\/.+)$/,
  )
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1224 || ctx.mustBe('at most 1224 characters'))

export type KmsKey = typeof KmsKeySchema.infer

export const UpdateCreatedAtSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type UpdateCreatedAt = typeof UpdateCreatedAtSchema.infer

export const ErrorCodeSchema = type('string')

export type ErrorCode = typeof ErrorCodeSchema.infer

export const ErrorMessageSchema = type('string')
  .and(/^.+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type ErrorMessage = typeof ErrorMessageSchema.infer

export const UpdateErrorSchema = type({
  'ErrorCode?': type(ErrorCodeSchema).and(
    type('unknown').describe('The error code that corresponds to the error with the last update.'),
  ),
  'ErrorMessage?': type(ErrorMessageSchema).and(
    type('unknown').describe('The error message that corresponds to the error code.'),
  ),
}).describe('Describes the error(s) encountered with the last update of the environment.')

export type UpdateError = typeof UpdateErrorSchema.infer

export const UpdateSourceSchema = type('string')
  .and(/^.+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type UpdateSource = typeof UpdateSourceSchema.infer

export const UpdateStatusSchema = type("'SUCCESS' | 'PENDING' | 'FAILED'")

export type UpdateStatus = typeof UpdateStatusSchema.infer

export const LastUpdateSchema = type({
  'CreatedAt?': type(UpdateCreatedAtSchema).and(
    type('unknown').describe('The day and time of the last update on the environment.'),
  ),
  'Error?': type(UpdateErrorSchema).and(
    type('unknown').describe(
      'The error that was encountered during the last update of the environment.',
    ),
  ),
  'Source?': type(UpdateSourceSchema).and(
    type('unknown').describe(
      'The source of the last update to the environment. Includes internal processes by Amazon MWAA, such as an environment maintenance update.',
    ),
  ),
  'Status?': type(UpdateStatusSchema).and(
    type('unknown').describe('The status of the last update on the environment.'),
  ),
}).describe(
  'Describes the status of the last update on the environment, and any errors that were encountered.',
)

export type LastUpdate = typeof LastUpdateSchema.infer

export const CloudWatchLogGroupArnSchema = type('string')
  .and(/^arn:aws(-[a-z]+)?:logs:[a-z0-9\-]+:\d{12}:log-group:\w+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1224 || ctx.mustBe('at most 1224 characters'))

export type CloudWatchLogGroupArn = typeof CloudWatchLogGroupArnSchema.infer

export const ModuleLoggingConfigurationSchema = type({
  'CloudWatchLogGroupArn?': type(CloudWatchLogGroupArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) for the CloudWatch Logs group where the Apache Airflow log type (e.g. <code>DagProcessingLogs</code>) is published. For example, <code>arn:aws:logs:us-east-1:123456789012:log-group:airflow-MyMWAAEnvironment-MwaaEnvironment-DAGProcessing:*</code>.',
    ),
  ),
  'Enabled?': type(LoggingEnabledSchema).and(
    type('unknown').describe(
      'Indicates whether the Apache Airflow log type (e.g. <code>DagProcessingLogs</code>) is enabled.',
    ),
  ),
  'LogLevel?': type(LoggingLevelSchema).and(
    type('unknown').describe(
      'The Apache Airflow log level for the log type (e.g. <code>DagProcessingLogs</code>). ',
    ),
  ),
}).describe(
  'Describes the Apache Airflow log details for the log type (e.g. <code>DagProcessingLogs</code>).',
)

export type ModuleLoggingConfiguration = typeof ModuleLoggingConfigurationSchema.infer

export const LoggingConfigurationSchema = type({
  'DagProcessingLogs?': type(ModuleLoggingConfigurationSchema).and(
    type('unknown').describe(
      'The Airflow DAG processing logs published to CloudWatch Logs and the log level.',
    ),
  ),
  'SchedulerLogs?': type(ModuleLoggingConfigurationSchema).and(
    type('unknown').describe(
      'The Airflow scheduler logs published to CloudWatch Logs and the log level.',
    ),
  ),
  'TaskLogs?': type(ModuleLoggingConfigurationSchema).and(
    type('unknown').describe(
      'The Airflow task logs published to CloudWatch Logs and the log level.',
    ),
  ),
  'WebserverLogs?': type(ModuleLoggingConfigurationSchema).and(
    type('unknown').describe(
      'The Airflow web server logs published to CloudWatch Logs and the log level.',
    ),
  ),
  'WorkerLogs?': type(ModuleLoggingConfigurationSchema).and(
    type('unknown').describe(
      'The Airflow worker logs published to CloudWatch Logs and the log level.',
    ),
  ),
}).describe('Describes the Apache Airflow log types that are published to CloudWatch Logs.')

export type LoggingConfiguration = typeof LoggingConfigurationSchema.infer

export const MaxWorkersSchema = type('number.integer >= 1')

export type MaxWorkers = typeof MaxWorkersSchema.infer

export const MinWorkersSchema = type('number.integer >= 1')

export type MinWorkers = typeof MinWorkersSchema.infer

export const EnvironmentNameSchema = type('string')
  .and(/^[a-zA-Z][0-9a-zA-Z-_]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))

export type EnvironmentName = typeof EnvironmentNameSchema.infer

export const NetworkConfigurationSchema = type({
  'SecurityGroupIds?': type(SecurityGroupListSchema).and(
    type('unknown').describe(
      'A list of security group IDs. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/vpc-security.html">Security in your VPC on Amazon MWAA</a>.',
    ),
  ),
  'SubnetIds?': type(SubnetListSchema).and(
    type('unknown').describe(
      'A list of subnet IDs. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/networking-about.html">About networking on Amazon MWAA</a>.',
    ),
  ),
}).describe(
  'Describes the VPC networking components used to secure and enable network traffic between the Amazon Web Services resources for your environment. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/networking-about.html">About networking on Amazon MWAA</a>.',
)

export type NetworkConfiguration = typeof NetworkConfigurationSchema.infer

export const S3ObjectVersionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type S3ObjectVersion = typeof S3ObjectVersionSchema.infer

export const SchedulersSchema = type('number.integer <= 5')

export type Schedulers = typeof SchedulersSchema.infer

export const S3BucketArnSchema = type('string')
  .and(/^arn:aws(-[a-z]+)?:s3:::[a-z0-9.\-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1224 || ctx.mustBe('at most 1224 characters'))

export type S3BucketArn = typeof S3BucketArnSchema.infer

export const StringSchema = type('string')

export type String = typeof StringSchema.infer

export const EnvironmentStatusSchema = type(
  "'CREATING' | 'CREATE_FAILED' | 'AVAILABLE' | 'UPDATING' | 'DELETING' | 'DELETED' | 'UNAVAILABLE' | 'UPDATE_FAILED'",
)

export type EnvironmentStatus = typeof EnvironmentStatusSchema.infer

export const TagMapSchema = type({ '[string]': TagValueSchema })

export type TagMap = typeof TagMapSchema.infer

export const WebserverAccessModeSchema = type("'PRIVATE_ONLY' | 'PUBLIC_ONLY'")

export type WebserverAccessMode = typeof WebserverAccessModeSchema.infer

export const WebserverUrlSchema = type('string')
  .and(/^https:\/\/.+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type WebserverUrl = typeof WebserverUrlSchema.infer

export const WeeklyMaintenanceWindowStartSchema = type('string')
  .and(/(MON|TUE|WED|THU|FRI|SAT|SUN):([01]\d|2[0-3]):(00|30)/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 9 || ctx.mustBe('at most 9 characters'))

export type WeeklyMaintenanceWindowStart = typeof WeeklyMaintenanceWindowStartSchema.infer

export const EnvironmentSchema = type({
  'AirflowConfigurationOptions?': type(AirflowConfigurationOptionsSchema).and(
    type('unknown').describe(
      'A list of key-value pairs containing the Apache Airflow configuration options attached to your environment. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-env-variables.html">Apache Airflow configuration options</a>.',
    ),
  ),
  'AirflowVersion?': type(AirflowVersionSchema).and(
    type('unknown').describe(
      'The Apache Airflow version on your environment. Valid values: <code>1.10.12</code>, <code>2.0.2</code>, <code>2.2.2</code>, and <code>2.4.3</code>.',
    ),
  ),
  'Arn?': type(EnvironmentArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the Amazon MWAA environment.'),
  ),
  'CreatedAt?': type(CreatedAtSchema).and(
    type('unknown').describe('The day and time the environment was created.'),
  ),
  'DagS3Path?': type(RelativePathSchema).and(
    type('unknown').describe(
      'The relative path to the DAGs folder in your Amazon S3 bucket. For example, <code>s3://mwaa-environment/dags</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-dag-folder.html">Adding or updating DAGs</a>.',
    ),
  ),
  'EnvironmentClass?': type(EnvironmentClassSchema).and(
    type('unknown').describe(
      'The environment class type. Valid values: <code>mw1.small</code>, <code>mw1.medium</code>, <code>mw1.large</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/environment-class.html">Amazon MWAA environment class</a>.',
    ),
  ),
  'ExecutionRoleArn?': type(IamRoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the execution role in IAM that allows MWAA to access Amazon Web Services resources in your environment. For example, <code>arn:aws:iam::123456789:role/my-execution-role</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/mwaa-create-role.html">Amazon MWAA Execution role</a>.',
    ),
  ),
  'KmsKey?': type(KmsKeySchema).and(
    type('unknown').describe(
      'The Amazon Web Services Key Management Service (KMS) encryption key used to encrypt the data in your environment.',
    ),
  ),
  'LastUpdate?': type(LastUpdateSchema).and(
    type('unknown').describe('The status of the last update on the environment.'),
  ),
  'LoggingConfiguration?': type(LoggingConfigurationSchema).and(
    type('unknown').describe('The Apache Airflow logs published to CloudWatch Logs.'),
  ),
  'MaxWorkers?': type(MaxWorkersSchema).and(
    type('unknown').describe(
      'The maximum number of workers that run in your environment. For example, <code>20</code>.',
    ),
  ),
  'MinWorkers?': type(MinWorkersSchema).and(
    type('unknown').describe(
      'The minimum number of workers that run in your environment. For example, <code>2</code>.',
    ),
  ),
  'Name?': type(EnvironmentNameSchema).and(
    type('unknown').describe(
      'The name of the Amazon MWAA environment. For example, <code>MyMWAAEnvironment</code>.',
    ),
  ),
  'NetworkConfiguration?': type(NetworkConfigurationSchema).and(
    type('unknown').describe(
      'Describes the VPC networking components used to secure and enable network traffic between the Amazon Web Services resources for your environment. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/networking-about.html">About networking on Amazon MWAA</a>.',
    ),
  ),
  'PluginsS3ObjectVersion?': type(S3ObjectVersionSchema).and(
    type('unknown').describe(
      '<p>The version of the <code>plugins.zip</code> file in your Amazon S3 bucket. You must specify the <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/versioning-workflows.html">version ID</a> that Amazon S3 assigns to the file.</p> <p> Version IDs are Unicode, UTF-8 encoded, URL-ready, opaque strings that are no more than 1,024 bytes long. The following is an example: </p> <p> <code>3sL4kqtJlcpXroDTDmJ+rmSpXd3dIbrHY+MTRCxf3vjVBH40Nr8X8gdRQBpUMLUo</code> </p> <p>For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-dag-import-plugins.html">Installing custom plugins</a>.</p>',
    ),
  ),
  'PluginsS3Path?': type(RelativePathSchema).and(
    type('unknown').describe(
      'The relative path to the file in your Amazon S3 bucket. For example, <code>s3://mwaa-environment/plugins.zip</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-dag-import-plugins.html">Installing custom plugins</a>.',
    ),
  ),
  'RequirementsS3ObjectVersion?': type(S3ObjectVersionSchema).and(
    type('unknown').describe(
      '<p>The version of the <code>requirements.txt </code> file on your Amazon S3 bucket. You must specify the <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/versioning-workflows.html">version ID</a> that Amazon S3 assigns to the file.</p> <p> Version IDs are Unicode, UTF-8 encoded, URL-ready, opaque strings that are no more than 1,024 bytes long. The following is an example: </p> <p> <code>3sL4kqtJlcpXroDTDmJ+rmSpXd3dIbrHY+MTRCxf3vjVBH40Nr8X8gdRQBpUMLUo</code> </p> <p> For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/working-dags-dependencies.html">Installing Python dependencies</a>. </p>',
    ),
  ),
  'RequirementsS3Path?': type(RelativePathSchema).and(
    type('unknown').describe(
      'The relative path to the <code>requirements.txt</code> file in your Amazon S3 bucket. For example, <code>s3://mwaa-environment/requirements.txt</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/working-dags-dependencies.html">Installing Python dependencies</a>.',
    ),
  ),
  'Schedulers?': type(SchedulersSchema).and(
    type('unknown').describe(
      'The number of Apache Airflow schedulers that run in your Amazon MWAA environment.',
    ),
  ),
  'ServiceRoleArn?': type(IamRoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) for the service-linked role of the environment. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/mwaa-slr.html">Amazon MWAA Service-linked role</a>.',
    ),
  ),
  'SourceBucketArn?': type(S3BucketArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Amazon S3 bucket where your DAG code and supporting files are stored. For example, <code>arn:aws:s3:::my-airflow-bucket-unique-name</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/mwaa-s3-bucket.html">Create an Amazon S3 bucket for Amazon MWAA</a>.',
    ),
  ),
  'StartupScriptS3ObjectVersion?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The version of the startup shell script in your Amazon S3 bucket. You must specify the <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/versioning-workflows.html">version ID</a> that Amazon S3 assigns to the file.</p> <p> Version IDs are Unicode, UTF-8 encoded, URL-ready, opaque strings that are no more than 1,024 bytes long. The following is an example: </p> <p> <code>3sL4kqtJlcpXroDTDmJ+rmSpXd3dIbrHY+MTRCxf3vjVBH40Nr8X8gdRQBpUMLUo</code> </p> <p> For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/using-startup-script.html">Using a startup script</a>. </p>',
    ),
  ),
  'StartupScriptS3Path?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The relative path to the startup shell script in your Amazon S3 bucket. For example, <code>s3://mwaa-environment/startup.sh</code>.</p> <p> Amazon MWAA runs the script as your environment starts, and before running the Apache Airflow process. You can use this script to install dependencies, modify Apache Airflow configuration options, and set environment variables. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/using-startup-script.html">Using a startup script</a>. </p>',
    ),
  ),
  'Status?': type(EnvironmentStatusSchema).and(
    type('unknown').describe(
      '<p>The status of the Amazon MWAA environment. Valid values:</p> <ul> <li> <p> <code>CREATING</code> - Indicates the request to create the environment is in progress.</p> </li> <li> <p> <code>CREATE_FAILED</code> - Indicates the request to create the environment failed, and the environment could not be created.</p> </li> <li> <p> <code>AVAILABLE</code> - Indicates the request was successful and the environment is ready to use.</p> </li> <li> <p> <code>UPDATING</code> - Indicates the request to update the environment is in progress.</p> </li> <li> <p> <code>DELETING</code> - Indicates the request to delete the environment is in progress.</p> </li> <li> <p> <code>DELETED</code> - Indicates the request to delete the environment is complete, and the environment has been deleted.</p> </li> <li> <p> <code>UNAVAILABLE</code> - Indicates the request failed, but the environment was unable to rollback and is not in a stable state.</p> </li> <li> <p> <code>UPDATE_FAILED</code> - Indicates the request to update the environment failed, and the environment has rolled back successfully and is ready to use.</p> </li> </ul> <p>We recommend reviewing our troubleshooting guide for a list of common errors and their solutions. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/troubleshooting.html">Amazon MWAA troubleshooting</a>.</p>',
    ),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'The key-value tag pairs associated to your environment. For example, <code>"Environment": "Staging"</code>. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services resources</a>.',
    ),
  ),
  'WebserverAccessMode?': type(WebserverAccessModeSchema).and(
    type('unknown').describe(
      'The Apache Airflow <i>Web server</i> access mode. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-networking.html">Apache Airflow access modes</a>.',
    ),
  ),
  'WebserverUrl?': type(WebserverUrlSchema).and(
    type('unknown').describe(
      'The Apache Airflow <i>Web server</i> host name for the Amazon MWAA environment. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/access-airflow-ui.html">Accessing the Apache Airflow UI</a>.',
    ),
  ),
  'WeeklyMaintenanceWindowStart?': type(WeeklyMaintenanceWindowStartSchema).and(
    type('unknown').describe(
      'The day and time of the week in Coordinated Universal Time (UTC) 24-hour standard time that weekly maintenance updates are scheduled. For example: <code>TUE:03:30</code>.',
    ),
  ),
}).describe('Describes an Amazon Managed Workflows for Apache Airflow (MWAA) environment.')

export type Environment = typeof EnvironmentSchema.infer

export const GetEnvironmentOutputSchema = type({
  'Environment?': type(EnvironmentSchema).and(
    type('unknown').describe('An object containing all available details about the environment.'),
  ),
})

export type GetEnvironmentOutput = typeof GetEnvironmentOutputSchema.infer

export const EnvironmentListSchema = type(EnvironmentNameSchema).array()

export type EnvironmentList = typeof EnvironmentListSchema.infer

export const NextTokenSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type NextToken = typeof NextTokenSchema.infer

export const ListEnvironmentsOutputSchema = type({
  Environments: type(EnvironmentListSchema).and(
    type('unknown').describe('Returns a list of Amazon MWAA environments.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe('Retrieves the next page of the results.'),
  ),
})

export type ListEnvironmentsOutput = typeof ListEnvironmentsOutputSchema.infer

export const ListTagsForResourceOutputSchema = type({
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'The key-value tag pairs associated to your environment. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services resources</a>.',
    ),
  ),
})

export type ListTagsForResourceOutput = typeof ListTagsForResourceOutputSchema.infer

export const PublishMetricsOutputSchema = type({})

export type PublishMetricsOutput = typeof PublishMetricsOutputSchema.infer

export const DimensionSchema = type({
  Name: type(StringSchema).and(
    type('unknown').describe(' <b>Internal only</b>. The name of the dimension.'),
  ),
  Value: type(StringSchema).and(
    type('unknown').describe(' <b>Internal only</b>. The value of the dimension.'),
  ),
}).describe(
  ' <b>Internal only</b>. Represents the dimensions of a metric. To learn more about the metrics published to Amazon CloudWatch, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/cw-metrics.html">Amazon MWAA performance metrics in Amazon CloudWatch</a>.',
)

export type Dimension = typeof DimensionSchema.infer

export const DimensionsSchema = type(DimensionSchema).array()

export type Dimensions = typeof DimensionsSchema.infer

export const DoubleSchema = type('number')

export type Double = typeof DoubleSchema.infer

export const IntegerSchema = type('number.integer')

export type Integer = typeof IntegerSchema.infer

export const StatisticSetSchema = type({
  'Maximum?': type(DoubleSchema).and(
    type('unknown').describe(' <b>Internal only</b>. The maximum value of the sample set.'),
  ),
  'Minimum?': type(DoubleSchema).and(
    type('unknown').describe(' <b>Internal only</b>. The minimum value of the sample set.'),
  ),
  'SampleCount?': type(IntegerSchema).and(
    type('unknown').describe(
      ' <b>Internal only</b>. The number of samples used for the statistic set.',
    ),
  ),
  'Sum?': type(DoubleSchema).and(
    type('unknown').describe(' <b>Internal only</b>. The sum of values for the sample set.'),
  ),
}).describe(
  ' <b>Internal only</b>. Represents a set of statistics that describe a specific metric. To learn more about the metrics published to Amazon CloudWatch, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/cw-metrics.html">Amazon MWAA performance metrics in Amazon CloudWatch</a>.',
)

export type StatisticSet = typeof StatisticSetSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Timestamp = typeof TimestampSchema.infer

export const UnitSchema = type.enumerated(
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
)

export type Unit = typeof UnitSchema.infer

export const MetricDatumSchema = type({
  'Dimensions?': type(DimensionsSchema).and(
    type('unknown').describe(' <b>Internal only</b>. The dimensions associated with the metric.'),
  ),
  MetricName: type(StringSchema).and(
    type('unknown').describe(' <b>Internal only</b>. The name of the metric.'),
  ),
  'StatisticValues?': type(StatisticSetSchema).and(
    type('unknown').describe(' <b>Internal only</b>. The statistical values for the metric.'),
  ),
  Timestamp: type(TimestampSchema).and(
    type('unknown').describe(' <b>Internal only</b>. The time the metric data was received.'),
  ),
  'Unit?': type(UnitSchema).and(
    type('unknown').describe(' <b>Internal only</b>. The unit used to store the metric.'),
  ),
  'Value?': type(DoubleSchema).and(
    type('unknown').describe(' <b>Internal only</b>. The value for the metric.'),
  ),
}).describe(
  ' <b>Internal only</b>. Collects Apache Airflow metrics. To learn more about the metrics published to Amazon CloudWatch, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/cw-metrics.html">Amazon MWAA performance metrics in Amazon CloudWatch</a>.',
)

export type MetricDatum = typeof MetricDatumSchema.infer

export const TagResourceOutputSchema = type({})

export type TagResourceOutput = typeof TagResourceOutputSchema.infer

export const UntagResourceOutputSchema = type({})

export type UntagResourceOutput = typeof UntagResourceOutputSchema.infer

export const TagKeySchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKey = typeof TagKeySchema.infer

export const UpdateEnvironmentOutputSchema = type({
  'Arn?': type(EnvironmentArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Amazon MWAA environment. For example, <code>arn:aws:airflow:us-east-1:123456789012:environment/MyMWAAEnvironment</code>.',
    ),
  ),
})

export type UpdateEnvironmentOutput = typeof UpdateEnvironmentOutputSchema.infer

export const ConfigKeySchema = type('string')
  .and(/^[a-z]+([a-z0-9._]*[a-z0-9_]+)?$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ConfigKey = typeof ConfigKeySchema.infer

export const CreateCliTokenRequestSchema = type({})

export type CreateCliTokenRequest = typeof CreateCliTokenRequestSchema.infer

export const LoggingConfigurationInputSchema = type({
  'DagProcessingLogs?': type(ModuleLoggingConfigurationInputSchema).and(
    type('unknown').describe('Publishes Airflow DAG processing logs to CloudWatch Logs.'),
  ),
  'SchedulerLogs?': type(ModuleLoggingConfigurationInputSchema).and(
    type('unknown').describe('Publishes Airflow scheduler logs to CloudWatch Logs.'),
  ),
  'TaskLogs?': type(ModuleLoggingConfigurationInputSchema).and(
    type('unknown').describe('Publishes Airflow task logs to CloudWatch Logs.'),
  ),
  'WebserverLogs?': type(ModuleLoggingConfigurationInputSchema).and(
    type('unknown').describe('Publishes Airflow web server logs to CloudWatch Logs.'),
  ),
  'WorkerLogs?': type(ModuleLoggingConfigurationInputSchema).and(
    type('unknown').describe('Publishes Airflow worker logs to CloudWatch Logs.'),
  ),
}).describe('Defines the Apache Airflow log types to send to CloudWatch Logs.')

export type LoggingConfigurationInput = typeof LoggingConfigurationInputSchema.infer

export const CreateEnvironmentInputSchema = type({
  'AirflowConfigurationOptions?': type(AirflowConfigurationOptionsSchema).and(
    type('unknown').describe(
      'A list of key-value pairs containing the Apache Airflow configuration options you want to attach to your environment. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-env-variables.html">Apache Airflow configuration options</a>.',
    ),
  ),
  'AirflowVersion?': type(AirflowVersionSchema).and(
    type('unknown').describe(
      'The Apache Airflow version for your environment. If no value is specified, it defaults to the latest version. Valid values: <code>1.10.12</code>, <code>2.0.2</code>, <code>2.2.2</code>, and <code>2.4.3</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/airflow-versions.html">Apache Airflow versions on Amazon Managed Workflows for Apache Airflow (MWAA)</a>.',
    ),
  ),
  DagS3Path: type(RelativePathSchema).and(
    type('unknown').describe(
      'The relative path to the DAGs folder on your Amazon S3 bucket. For example, <code>dags</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-dag-folder.html">Adding or updating DAGs</a>.',
    ),
  ),
  'EnvironmentClass?': type(EnvironmentClassSchema).and(
    type('unknown').describe(
      'The environment class type. Valid values: <code>mw1.small</code>, <code>mw1.medium</code>, <code>mw1.large</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/environment-class.html">Amazon MWAA environment class</a>.',
    ),
  ),
  ExecutionRoleArn: type(IamRoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the execution role for your environment. An execution role is an Amazon Web Services Identity and Access Management (IAM) role that grants MWAA permission to access Amazon Web Services services and resources used by your environment. For example, <code>arn:aws:iam::123456789:role/my-execution-role</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/mwaa-create-role.html">Amazon MWAA Execution role</a>.',
    ),
  ),
  'KmsKey?': type(KmsKeySchema).and(
    type('unknown').describe(
      'The Amazon Web Services Key Management Service (KMS) key to encrypt the data in your environment. You can use an Amazon Web Services owned CMK, or a Customer managed CMK (advanced). For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/create-environment.html">Create an Amazon MWAA environment</a>.',
    ),
  ),
  'LoggingConfiguration?': type(LoggingConfigurationInputSchema).and(
    type('unknown').describe('Defines the Apache Airflow logs to send to CloudWatch Logs.'),
  ),
  'MaxWorkers?': type(MaxWorkersSchema).and(
    type('unknown').describe(
      'The maximum number of workers that you want to run in your environment. MWAA scales the number of Apache Airflow workers up to the number you specify in the <code>MaxWorkers</code> field. For example, <code>20</code>. When there are no more tasks running, and no more in the queue, MWAA disposes of the extra workers leaving the one worker that is included with your environment, or the number you specify in <code>MinWorkers</code>.',
    ),
  ),
  'MinWorkers?': type(MinWorkersSchema).and(
    type('unknown').describe(
      'The minimum number of workers that you want to run in your environment. MWAA scales the number of Apache Airflow workers up to the number you specify in the <code>MaxWorkers</code> field. When there are no more tasks running, and no more in the queue, MWAA disposes of the extra workers leaving the worker count you specify in the <code>MinWorkers</code> field. For example, <code>2</code>.',
    ),
  ),
  NetworkConfiguration: type(NetworkConfigurationSchema).and(
    type('unknown').describe(
      'The VPC networking components used to secure and enable network traffic between the Amazon Web Services resources for your environment. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/networking-about.html">About networking on Amazon MWAA</a>.',
    ),
  ),
  'PluginsS3ObjectVersion?': type(S3ObjectVersionSchema).and(
    type('unknown').describe(
      'The version of the plugins.zip file on your Amazon S3 bucket. You must specify a version each time a plugins.zip file is updated. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/versioning-workflows.html">How S3 Versioning works</a>.',
    ),
  ),
  'PluginsS3Path?': type(RelativePathSchema).and(
    type('unknown').describe(
      'The relative path to the <code>plugins.zip</code> file on your Amazon S3 bucket. For example, <code>plugins.zip</code>. If specified, then the <code>plugins.zip</code> version is required. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-dag-import-plugins.html">Installing custom plugins</a>.',
    ),
  ),
  'RequirementsS3ObjectVersion?': type(S3ObjectVersionSchema).and(
    type('unknown').describe(
      'The version of the <code>requirements.txt</code> file on your Amazon S3 bucket. You must specify a version each time a requirements.txt file is updated. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/versioning-workflows.html">How S3 Versioning works</a>.',
    ),
  ),
  'RequirementsS3Path?': type(RelativePathSchema).and(
    type('unknown').describe(
      'The relative path to the <code>requirements.txt</code> file on your Amazon S3 bucket. For example, <code>requirements.txt</code>. If specified, then a version is required. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/working-dags-dependencies.html">Installing Python dependencies</a>.',
    ),
  ),
  'Schedulers?': type(SchedulersSchema).and(
    type('unknown').describe(
      '<p>The number of Apache Airflow schedulers to run in your environment. Valid values:</p> <ul> <li> <p>v2 - Accepts between 2 to 5. Defaults to 2.</p> </li> <li> <p>v1 - Accepts 1.</p> </li> </ul>',
    ),
  ),
  SourceBucketArn: type(S3BucketArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Amazon S3 bucket where your DAG code and supporting files are stored. For example, <code>arn:aws:s3:::my-airflow-bucket-unique-name</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/mwaa-s3-bucket.html">Create an Amazon S3 bucket for Amazon MWAA</a>.',
    ),
  ),
  'StartupScriptS3ObjectVersion?': type(S3ObjectVersionSchema).and(
    type('unknown').describe(
      '<p>The version of the startup shell script in your Amazon S3 bucket. You must specify the <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/versioning-workflows.html">version ID</a> that Amazon S3 assigns to the file every time you update the script. </p> <p> Version IDs are Unicode, UTF-8 encoded, URL-ready, opaque strings that are no more than 1,024 bytes long. The following is an example: </p> <p> <code>3sL4kqtJlcpXroDTDmJ+rmSpXd3dIbrHY+MTRCxf3vjVBH40Nr8X8gdRQBpUMLUo</code> </p> <p> For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/using-startup-script.html">Using a startup script</a>. </p>',
    ),
  ),
  'StartupScriptS3Path?': type(RelativePathSchema).and(
    type('unknown').describe(
      '<p>The relative path to the startup shell script in your Amazon S3 bucket. For example, <code>s3://mwaa-environment/startup.sh</code>.</p> <p> Amazon MWAA runs the script as your environment starts, and before running the Apache Airflow process. You can use this script to install dependencies, modify Apache Airflow configuration options, and set environment variables. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/using-startup-script.html">Using a startup script</a>. </p>',
    ),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'The key-value tag pairs you want to associate to your environment. For example, <code>"Environment": "Staging"</code>. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services resources</a>.',
    ),
  ),
  'WebserverAccessMode?': type(WebserverAccessModeSchema).and(
    type('unknown').describe(
      'The Apache Airflow <i>Web server</i> access mode. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-networking.html">Apache Airflow access modes</a>.',
    ),
  ),
  'WeeklyMaintenanceWindowStart?': type(WeeklyMaintenanceWindowStartSchema).and(
    type('unknown').describe(
      'The day and time of the week in Coordinated Universal Time (UTC) 24-hour standard time to start weekly maintenance updates of your environment in the following format: <code>DAY:HH:MM</code>. For example: <code>TUE:03:30</code>. You can specify a start time in 30 minute increments only.',
    ),
  ),
}).describe(
  'This section contains the Amazon Managed Workflows for Apache Airflow (MWAA) API reference documentation to create an environment. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/get-started.html">Get started with Amazon Managed Workflows for Apache Airflow</a>.',
)

export type CreateEnvironmentInput = typeof CreateEnvironmentInputSchema.infer

export const CreateWebLoginTokenRequestSchema = type({})

export type CreateWebLoginTokenRequest = typeof CreateWebLoginTokenRequestSchema.infer

export const DeleteEnvironmentInputSchema = type({})

export type DeleteEnvironmentInput = typeof DeleteEnvironmentInputSchema.infer

export const GetEnvironmentInputSchema = type({})

export type GetEnvironmentInput = typeof GetEnvironmentInputSchema.infer

export const ListEnvironmentsInputMaxResultsIntegerSchema = type(
  'number.integer >= 1 & number.integer <= 25',
)

export type ListEnvironmentsInputMaxResultsInteger =
  typeof ListEnvironmentsInputMaxResultsIntegerSchema.infer

export const ListEnvironmentsInputSchema = type({})

export type ListEnvironmentsInput = typeof ListEnvironmentsInputSchema.infer

export const ListTagsForResourceInputSchema = type({})

export type ListTagsForResourceInput = typeof ListTagsForResourceInputSchema.infer

export const MetricDataSchema = type(MetricDatumSchema).array()

export type MetricData = typeof MetricDataSchema.infer

export const PublishMetricsInputSchema = type({
  MetricData: type(MetricDataSchema).and(
    type('unknown').describe(
      ' <b>Internal only</b>. Publishes metrics to Amazon CloudWatch. To learn more about the metrics published to Amazon CloudWatch, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/cw-metrics.html">Amazon MWAA performance metrics in Amazon CloudWatch</a>.',
    ),
  ),
})

export type PublishMetricsInput = typeof PublishMetricsInputSchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).array()).and(type('0 <= unknown[] <= 50'))

export type TagKeyList = typeof TagKeyListSchema.infer

export const TagResourceInputSchema = type({
  Tags: type(TagMapSchema).and(
    type('unknown').describe(
      'The key-value tag pairs you want to associate to your environment. For example, <code>"Environment": "Staging"</code>. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services resources</a>.',
    ),
  ),
})

export type TagResourceInput = typeof TagResourceInputSchema.infer

export const UntagResourceInputSchema = type({})

export type UntagResourceInput = typeof UntagResourceInputSchema.infer

export const UpdateNetworkConfigurationInputSchema = type({
  SecurityGroupIds: type(SecurityGroupListSchema).and(
    type('unknown').describe(
      'A list of security group IDs. A security group must be attached to the same VPC as the subnets. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/vpc-security.html">Security in your VPC on Amazon MWAA</a>.',
    ),
  ),
}).describe(
  'Defines the VPC networking components used to secure and enable network traffic between the Amazon Web Services resources for your environment. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/networking-about.html">About networking on Amazon MWAA</a>.',
)

export type UpdateNetworkConfigurationInput = typeof UpdateNetworkConfigurationInputSchema.infer

export const UpdateEnvironmentInputSchema = type({
  'AirflowConfigurationOptions?': type(AirflowConfigurationOptionsSchema).and(
    type('unknown').describe(
      'A list of key-value pairs containing the Apache Airflow configuration options you want to attach to your environment. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-env-variables.html">Apache Airflow configuration options</a>.',
    ),
  ),
  'AirflowVersion?': type(AirflowVersionSchema).and(
    type('unknown').describe(
      'The Apache Airflow version for your environment. If no value is specified, defaults to the latest version. Valid values: <code>1.10.12</code>, <code>2.0.2</code>, <code>2.2.2</code>, and <code>2.4.3</code>.',
    ),
  ),
  'DagS3Path?': type(RelativePathSchema).and(
    type('unknown').describe(
      'The relative path to the DAGs folder on your Amazon S3 bucket. For example, <code>dags</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-dag-folder.html">Adding or updating DAGs</a>.',
    ),
  ),
  'EnvironmentClass?': type(EnvironmentClassSchema).and(
    type('unknown').describe(
      'The environment class type. Valid values: <code>mw1.small</code>, <code>mw1.medium</code>, <code>mw1.large</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/environment-class.html">Amazon MWAA environment class</a>.',
    ),
  ),
  'ExecutionRoleArn?': type(IamRoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the execution role in IAM that allows MWAA to access Amazon Web Services resources in your environment. For example, <code>arn:aws:iam::123456789:role/my-execution-role</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/mwaa-create-role.html">Amazon MWAA Execution role</a>.',
    ),
  ),
  'LoggingConfiguration?': type(LoggingConfigurationInputSchema).and(
    type('unknown').describe('The Apache Airflow log types to send to CloudWatch Logs.'),
  ),
  'MaxWorkers?': type(MaxWorkersSchema).and(
    type('unknown').describe(
      'The maximum number of workers that you want to run in your environment. MWAA scales the number of Apache Airflow workers up to the number you specify in the <code>MaxWorkers</code> field. For example, <code>20</code>. When there are no more tasks running, and no more in the queue, MWAA disposes of the extra workers leaving the one worker that is included with your environment, or the number you specify in <code>MinWorkers</code>.',
    ),
  ),
  'MinWorkers?': type(MinWorkersSchema).and(
    type('unknown').describe(
      'The minimum number of workers that you want to run in your environment. MWAA scales the number of Apache Airflow workers up to the number you specify in the <code>MaxWorkers</code> field. When there are no more tasks running, and no more in the queue, MWAA disposes of the extra workers leaving the worker count you specify in the <code>MinWorkers</code> field. For example, <code>2</code>.',
    ),
  ),
  'NetworkConfiguration?': type(UpdateNetworkConfigurationInputSchema).and(
    type('unknown').describe(
      'The VPC networking components used to secure and enable network traffic between the Amazon Web Services resources for your environment. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/networking-about.html">About networking on Amazon MWAA</a>.',
    ),
  ),
  'PluginsS3ObjectVersion?': type(S3ObjectVersionSchema).and(
    type('unknown').describe(
      'The version of the plugins.zip file on your Amazon S3 bucket. You must specify a version each time a <code>plugins.zip</code> file is updated. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/versioning-workflows.html">How S3 Versioning works</a>.',
    ),
  ),
  'PluginsS3Path?': type(RelativePathSchema).and(
    type('unknown').describe(
      'The relative path to the <code>plugins.zip</code> file on your Amazon S3 bucket. For example, <code>plugins.zip</code>. If specified, then the plugins.zip version is required. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-dag-import-plugins.html">Installing custom plugins</a>.',
    ),
  ),
  'RequirementsS3ObjectVersion?': type(S3ObjectVersionSchema).and(
    type('unknown').describe(
      'The version of the requirements.txt file on your Amazon S3 bucket. You must specify a version each time a <code>requirements.txt</code> file is updated. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/versioning-workflows.html">How S3 Versioning works</a>.',
    ),
  ),
  'RequirementsS3Path?': type(RelativePathSchema).and(
    type('unknown').describe(
      'The relative path to the <code>requirements.txt</code> file on your Amazon S3 bucket. For example, <code>requirements.txt</code>. If specified, then a file version is required. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/working-dags-dependencies.html">Installing Python dependencies</a>.',
    ),
  ),
  'Schedulers?': type(SchedulersSchema).and(
    type('unknown').describe(
      'The number of Apache Airflow schedulers to run in your Amazon MWAA environment.',
    ),
  ),
  'SourceBucketArn?': type(S3BucketArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Amazon S3 bucket where your DAG code and supporting files are stored. For example, <code>arn:aws:s3:::my-airflow-bucket-unique-name</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/mwaa-s3-bucket.html">Create an Amazon S3 bucket for Amazon MWAA</a>.',
    ),
  ),
  'StartupScriptS3ObjectVersion?': type(S3ObjectVersionSchema).and(
    type('unknown').describe(
      '<p> The version of the startup shell script in your Amazon S3 bucket. You must specify the <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/versioning-workflows.html">version ID</a> that Amazon S3 assigns to the file every time you update the script. </p> <p> Version IDs are Unicode, UTF-8 encoded, URL-ready, opaque strings that are no more than 1,024 bytes long. The following is an example: </p> <p> <code>3sL4kqtJlcpXroDTDmJ+rmSpXd3dIbrHY+MTRCxf3vjVBH40Nr8X8gdRQBpUMLUo</code> </p> <p> For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/using-startup-script.html">Using a startup script</a>. </p>',
    ),
  ),
  'StartupScriptS3Path?': type(RelativePathSchema).and(
    type('unknown').describe(
      '<p>The relative path to the startup shell script in your Amazon S3 bucket. For example, <code>s3://mwaa-environment/startup.sh</code>.</p> <p> Amazon MWAA runs the script as your environment starts, and before running the Apache Airflow process. You can use this script to install dependencies, modify Apache Airflow configuration options, and set environment variables. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/using-startup-script.html">Using a startup script</a>. </p>',
    ),
  ),
  'WebserverAccessMode?': type(WebserverAccessModeSchema).and(
    type('unknown').describe(
      'The Apache Airflow <i>Web server</i> access mode. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-networking.html">Apache Airflow access modes</a>.',
    ),
  ),
  'WeeklyMaintenanceWindowStart?': type(WeeklyMaintenanceWindowStartSchema).and(
    type('unknown').describe(
      'The day and time of the week in Coordinated Universal Time (UTC) 24-hour standard time to start weekly maintenance updates of your environment in the following format: <code>DAY:HH:MM</code>. For example: <code>TUE:03:30</code>. You can specify a start time in 30 minute increments only.',
    ),
  ),
})

export type UpdateEnvironmentInput = typeof UpdateEnvironmentInputSchema.infer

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

export const postClitokenNameHandler = defineHandler({
  param: {
    '~standard': type({
      Name: type('string')
        .and(/^[a-zA-Z][0-9a-zA-Z-_]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': CreateCliTokenResponseSchema['~standard'] },
})

export const getEnvironmentsNameHandler = defineHandler({
  param: {
    '~standard': type({
      Name: type('string')
        .and(/^[a-zA-Z][0-9a-zA-Z-_]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetEnvironmentOutputSchema['~standard'] },
})

export const putEnvironmentsNameHandler = defineHandler({
  param: {
    '~standard': type({
      Name: type('string')
        .and(/^[a-zA-Z][0-9a-zA-Z-_]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'AirflowConfigurationOptions?': type({ '[string]': ConfigValueSchema }).describe(
        'A list of key-value pairs containing the Apache Airflow configuration options you want to attach to your environment. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-env-variables.html">Apache Airflow configuration options</a>.',
      ),
      'AirflowVersion?': type('string')
        .and(/^[0-9a-z.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
        .describe(
          'The Apache Airflow version for your environment. If no value is specified, it defaults to the latest version. Valid values: <code>1.10.12</code>, <code>2.0.2</code>, <code>2.2.2</code>, and <code>2.4.3</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/airflow-versions.html">Apache Airflow versions on Amazon Managed Workflows for Apache Airflow (MWAA)</a>.',
        ),
      DagS3Path: type('string')
        .and(/.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(
          'The relative path to the DAGs folder on your Amazon S3 bucket. For example, <code>dags</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-dag-folder.html">Adding or updating DAGs</a>.',
        ),
      'EnvironmentClass?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(
          'The environment class type. Valid values: <code>mw1.small</code>, <code>mw1.medium</code>, <code>mw1.large</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/environment-class.html">Amazon MWAA environment class</a>.',
        ),
      ExecutionRoleArn: type('string')
        .and(/^arn:aws(-[a-z]+)?:iam::\d{12}:role\/?[a-zA-Z_0-9+=,.@\-_\/]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1224 || ctx.mustBe('at most 1224 characters'))
        .describe(
          'The Amazon Resource Name (ARN) of the execution role for your environment. An execution role is an Amazon Web Services Identity and Access Management (IAM) role that grants MWAA permission to access Amazon Web Services services and resources used by your environment. For example, <code>arn:aws:iam::123456789:role/my-execution-role</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/mwaa-create-role.html">Amazon MWAA Execution role</a>.',
        ),
      'KmsKey?': type('string')
        .and(
          /^(((arn:aws(-[a-z]+)?:kms:[a-z]{2}-[a-z]+-\d:\d+:)?key\/)?[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}|(arn:aws(-[a-z]+)?:kms:[a-z]{2}-[a-z]+-\d:\d+:)?alias\/.+)$/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1224 || ctx.mustBe('at most 1224 characters'))
        .describe(
          'The Amazon Web Services Key Management Service (KMS) key to encrypt the data in your environment. You can use an Amazon Web Services owned CMK, or a Customer managed CMK (advanced). For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/create-environment.html">Create an Amazon MWAA environment</a>.',
        ),
      'LoggingConfiguration?': type({
        'DagProcessingLogs?': type(ModuleLoggingConfigurationInputSchema).and(
          type('unknown').describe('Publishes Airflow DAG processing logs to CloudWatch Logs.'),
        ),
        'SchedulerLogs?': type(ModuleLoggingConfigurationInputSchema).and(
          type('unknown').describe('Publishes Airflow scheduler logs to CloudWatch Logs.'),
        ),
        'TaskLogs?': type(ModuleLoggingConfigurationInputSchema).and(
          type('unknown').describe('Publishes Airflow task logs to CloudWatch Logs.'),
        ),
        'WebserverLogs?': type(ModuleLoggingConfigurationInputSchema).and(
          type('unknown').describe('Publishes Airflow web server logs to CloudWatch Logs.'),
        ),
        'WorkerLogs?': type(ModuleLoggingConfigurationInputSchema).and(
          type('unknown').describe('Publishes Airflow worker logs to CloudWatch Logs.'),
        ),
      }).describe('Defines the Apache Airflow log types to send to CloudWatch Logs.'),
      'MaxWorkers?': type('number.integer >= 1').describe(
        'The maximum number of workers that you want to run in your environment. MWAA scales the number of Apache Airflow workers up to the number you specify in the <code>MaxWorkers</code> field. For example, <code>20</code>. When there are no more tasks running, and no more in the queue, MWAA disposes of the extra workers leaving the one worker that is included with your environment, or the number you specify in <code>MinWorkers</code>.',
      ),
      'MinWorkers?': type('number.integer >= 1').describe(
        'The minimum number of workers that you want to run in your environment. MWAA scales the number of Apache Airflow workers up to the number you specify in the <code>MaxWorkers</code> field. When there are no more tasks running, and no more in the queue, MWAA disposes of the extra workers leaving the worker count you specify in the <code>MinWorkers</code> field. For example, <code>2</code>.',
      ),
      NetworkConfiguration: type({
        'SecurityGroupIds?': type(SecurityGroupListSchema).and(
          type('unknown').describe(
            'A list of security group IDs. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/vpc-security.html">Security in your VPC on Amazon MWAA</a>.',
          ),
        ),
        'SubnetIds?': type(SubnetListSchema).and(
          type('unknown').describe(
            'A list of subnet IDs. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/networking-about.html">About networking on Amazon MWAA</a>.',
          ),
        ),
      }).describe(
        'Describes the VPC networking components used to secure and enable network traffic between the Amazon Web Services resources for your environment. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/networking-about.html">About networking on Amazon MWAA</a>.',
      ),
      'PluginsS3ObjectVersion?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(
          'The version of the plugins.zip file on your Amazon S3 bucket. You must specify a version each time a plugins.zip file is updated. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/versioning-workflows.html">How S3 Versioning works</a>.',
        ),
      'PluginsS3Path?': type('string')
        .and(/.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(
          'The relative path to the <code>plugins.zip</code> file on your Amazon S3 bucket. For example, <code>plugins.zip</code>. If specified, then the <code>plugins.zip</code> version is required. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-dag-import-plugins.html">Installing custom plugins</a>.',
        ),
      'RequirementsS3ObjectVersion?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(
          'The version of the <code>requirements.txt</code> file on your Amazon S3 bucket. You must specify a version each time a requirements.txt file is updated. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/versioning-workflows.html">How S3 Versioning works</a>.',
        ),
      'RequirementsS3Path?': type('string')
        .and(/.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(
          'The relative path to the <code>requirements.txt</code> file on your Amazon S3 bucket. For example, <code>requirements.txt</code>. If specified, then a version is required. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/working-dags-dependencies.html">Installing Python dependencies</a>.',
        ),
      'Schedulers?': type('number.integer <= 5').describe(
        '<p>The number of Apache Airflow schedulers to run in your environment. Valid values:</p> <ul> <li> <p>v2 - Accepts between 2 to 5. Defaults to 2.</p> </li> <li> <p>v1 - Accepts 1.</p> </li> </ul>',
      ),
      SourceBucketArn: type('string')
        .and(/^arn:aws(-[a-z]+)?:s3:::[a-z0-9.\-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1224 || ctx.mustBe('at most 1224 characters'))
        .describe(
          'The Amazon Resource Name (ARN) of the Amazon S3 bucket where your DAG code and supporting files are stored. For example, <code>arn:aws:s3:::my-airflow-bucket-unique-name</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/mwaa-s3-bucket.html">Create an Amazon S3 bucket for Amazon MWAA</a>.',
        ),
      'StartupScriptS3ObjectVersion?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(
          '<p>The version of the startup shell script in your Amazon S3 bucket. You must specify the <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/versioning-workflows.html">version ID</a> that Amazon S3 assigns to the file every time you update the script. </p> <p> Version IDs are Unicode, UTF-8 encoded, URL-ready, opaque strings that are no more than 1,024 bytes long. The following is an example: </p> <p> <code>3sL4kqtJlcpXroDTDmJ+rmSpXd3dIbrHY+MTRCxf3vjVBH40Nr8X8gdRQBpUMLUo</code> </p> <p> For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/using-startup-script.html">Using a startup script</a>. </p>',
        ),
      'StartupScriptS3Path?': type('string')
        .and(/.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(
          '<p>The relative path to the startup shell script in your Amazon S3 bucket. For example, <code>s3://mwaa-environment/startup.sh</code>.</p> <p> Amazon MWAA runs the script as your environment starts, and before running the Apache Airflow process. You can use this script to install dependencies, modify Apache Airflow configuration options, and set environment variables. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/using-startup-script.html">Using a startup script</a>. </p>',
        ),
      'Tags?': type({ '[string]': TagValueSchema }).describe(
        'The key-value tag pairs you want to associate to your environment. For example, <code>"Environment": "Staging"</code>. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services resources</a>.',
      ),
      'WebserverAccessMode?': type("'PRIVATE_ONLY' | 'PUBLIC_ONLY'").describe(
        'The Apache Airflow <i>Web server</i> access mode. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-networking.html">Apache Airflow access modes</a>.',
      ),
      'WeeklyMaintenanceWindowStart?': type('string')
        .and(/(MON|TUE|WED|THU|FRI|SAT|SUN):([01]\d|2[0-3]):(00|30)/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 9 || ctx.mustBe('at most 9 characters'))
        .describe(
          'The day and time of the week in Coordinated Universal Time (UTC) 24-hour standard time to start weekly maintenance updates of your environment in the following format: <code>DAY:HH:MM</code>. For example: <code>TUE:03:30</code>. You can specify a start time in 30 minute increments only.',
        ),
    })['~standard'],
  },
  response: { '~standard': CreateEnvironmentOutputSchema['~standard'] },
})

export const deleteEnvironmentsNameHandler = defineHandler({
  param: {
    '~standard': type({
      Name: type('string')
        .and(/^[a-zA-Z][0-9a-zA-Z-_]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteEnvironmentOutputSchema['~standard'] },
})

export const patchEnvironmentsNameHandler = defineHandler({
  param: {
    '~standard': type({
      Name: type('string')
        .and(/^[a-zA-Z][0-9a-zA-Z-_]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'AirflowConfigurationOptions?': type({ '[string]': ConfigValueSchema }).describe(
        'A list of key-value pairs containing the Apache Airflow configuration options you want to attach to your environment. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-env-variables.html">Apache Airflow configuration options</a>.',
      ),
      'AirflowVersion?': type('string')
        .and(/^[0-9a-z.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
        .describe(
          'The Apache Airflow version for your environment. If no value is specified, defaults to the latest version. Valid values: <code>1.10.12</code>, <code>2.0.2</code>, <code>2.2.2</code>, and <code>2.4.3</code>.',
        ),
      'DagS3Path?': type('string')
        .and(/.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(
          'The relative path to the DAGs folder on your Amazon S3 bucket. For example, <code>dags</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-dag-folder.html">Adding or updating DAGs</a>.',
        ),
      'EnvironmentClass?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(
          'The environment class type. Valid values: <code>mw1.small</code>, <code>mw1.medium</code>, <code>mw1.large</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/environment-class.html">Amazon MWAA environment class</a>.',
        ),
      'ExecutionRoleArn?': type('string')
        .and(/^arn:aws(-[a-z]+)?:iam::\d{12}:role\/?[a-zA-Z_0-9+=,.@\-_\/]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1224 || ctx.mustBe('at most 1224 characters'))
        .describe(
          'The Amazon Resource Name (ARN) of the execution role in IAM that allows MWAA to access Amazon Web Services resources in your environment. For example, <code>arn:aws:iam::123456789:role/my-execution-role</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/mwaa-create-role.html">Amazon MWAA Execution role</a>.',
        ),
      'LoggingConfiguration?': type({
        'DagProcessingLogs?': type(ModuleLoggingConfigurationInputSchema).and(
          type('unknown').describe('Publishes Airflow DAG processing logs to CloudWatch Logs.'),
        ),
        'SchedulerLogs?': type(ModuleLoggingConfigurationInputSchema).and(
          type('unknown').describe('Publishes Airflow scheduler logs to CloudWatch Logs.'),
        ),
        'TaskLogs?': type(ModuleLoggingConfigurationInputSchema).and(
          type('unknown').describe('Publishes Airflow task logs to CloudWatch Logs.'),
        ),
        'WebserverLogs?': type(ModuleLoggingConfigurationInputSchema).and(
          type('unknown').describe('Publishes Airflow web server logs to CloudWatch Logs.'),
        ),
        'WorkerLogs?': type(ModuleLoggingConfigurationInputSchema).and(
          type('unknown').describe('Publishes Airflow worker logs to CloudWatch Logs.'),
        ),
      }).describe('Defines the Apache Airflow log types to send to CloudWatch Logs.'),
      'MaxWorkers?': type('number.integer >= 1').describe(
        'The maximum number of workers that you want to run in your environment. MWAA scales the number of Apache Airflow workers up to the number you specify in the <code>MaxWorkers</code> field. For example, <code>20</code>. When there are no more tasks running, and no more in the queue, MWAA disposes of the extra workers leaving the one worker that is included with your environment, or the number you specify in <code>MinWorkers</code>.',
      ),
      'MinWorkers?': type('number.integer >= 1').describe(
        'The minimum number of workers that you want to run in your environment. MWAA scales the number of Apache Airflow workers up to the number you specify in the <code>MaxWorkers</code> field. When there are no more tasks running, and no more in the queue, MWAA disposes of the extra workers leaving the worker count you specify in the <code>MinWorkers</code> field. For example, <code>2</code>.',
      ),
      'NetworkConfiguration?': type({
        'SecurityGroupIds?': type(SecurityGroupListSchema).and(
          type('unknown').describe(
            'A list of security group IDs. A security group must be attached to the same VPC as the subnets. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/vpc-security.html">Security in your VPC on Amazon MWAA</a>.',
          ),
        ),
      }).describe(
        'Defines the VPC networking components used to secure and enable network traffic between the Amazon Web Services resources for your environment. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/networking-about.html">About networking on Amazon MWAA</a>.',
      ),
      'PluginsS3ObjectVersion?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(
          'The version of the plugins.zip file on your Amazon S3 bucket. You must specify a version each time a <code>plugins.zip</code> file is updated. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/versioning-workflows.html">How S3 Versioning works</a>.',
        ),
      'PluginsS3Path?': type('string')
        .and(/.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(
          'The relative path to the <code>plugins.zip</code> file on your Amazon S3 bucket. For example, <code>plugins.zip</code>. If specified, then the plugins.zip version is required. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-dag-import-plugins.html">Installing custom plugins</a>.',
        ),
      'RequirementsS3ObjectVersion?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(
          'The version of the requirements.txt file on your Amazon S3 bucket. You must specify a version each time a <code>requirements.txt</code> file is updated. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/versioning-workflows.html">How S3 Versioning works</a>.',
        ),
      'RequirementsS3Path?': type('string')
        .and(/.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(
          'The relative path to the <code>requirements.txt</code> file on your Amazon S3 bucket. For example, <code>requirements.txt</code>. If specified, then a file version is required. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/working-dags-dependencies.html">Installing Python dependencies</a>.',
        ),
      'Schedulers?': type('number.integer <= 5').describe(
        'The number of Apache Airflow schedulers to run in your Amazon MWAA environment.',
      ),
      'SourceBucketArn?': type('string')
        .and(/^arn:aws(-[a-z]+)?:s3:::[a-z0-9.\-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1224 || ctx.mustBe('at most 1224 characters'))
        .describe(
          'The Amazon Resource Name (ARN) of the Amazon S3 bucket where your DAG code and supporting files are stored. For example, <code>arn:aws:s3:::my-airflow-bucket-unique-name</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/mwaa-s3-bucket.html">Create an Amazon S3 bucket for Amazon MWAA</a>.',
        ),
      'StartupScriptS3ObjectVersion?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(
          '<p> The version of the startup shell script in your Amazon S3 bucket. You must specify the <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/versioning-workflows.html">version ID</a> that Amazon S3 assigns to the file every time you update the script. </p> <p> Version IDs are Unicode, UTF-8 encoded, URL-ready, opaque strings that are no more than 1,024 bytes long. The following is an example: </p> <p> <code>3sL4kqtJlcpXroDTDmJ+rmSpXd3dIbrHY+MTRCxf3vjVBH40Nr8X8gdRQBpUMLUo</code> </p> <p> For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/using-startup-script.html">Using a startup script</a>. </p>',
        ),
      'StartupScriptS3Path?': type('string')
        .and(/.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(
          '<p>The relative path to the startup shell script in your Amazon S3 bucket. For example, <code>s3://mwaa-environment/startup.sh</code>.</p> <p> Amazon MWAA runs the script as your environment starts, and before running the Apache Airflow process. You can use this script to install dependencies, modify Apache Airflow configuration options, and set environment variables. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/using-startup-script.html">Using a startup script</a>. </p>',
        ),
      'WebserverAccessMode?': type("'PRIVATE_ONLY' | 'PUBLIC_ONLY'").describe(
        'The Apache Airflow <i>Web server</i> access mode. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-networking.html">Apache Airflow access modes</a>.',
      ),
      'WeeklyMaintenanceWindowStart?': type('string')
        .and(/(MON|TUE|WED|THU|FRI|SAT|SUN):([01]\d|2[0-3]):(00|30)/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 9 || ctx.mustBe('at most 9 characters'))
        .describe(
          'The day and time of the week in Coordinated Universal Time (UTC) 24-hour standard time to start weekly maintenance updates of your environment in the following format: <code>DAY:HH:MM</code>. For example: <code>TUE:03:30</code>. You can specify a start time in 30 minute increments only.',
        ),
    })['~standard'],
  },
  response: { '~standard': UpdateEnvironmentOutputSchema['~standard'] },
})

export const getEnvironmentsHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 25'),
      'NextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListEnvironmentsOutputSchema['~standard'] },
})

export const postWebtokenNameHandler = defineHandler({
  param: {
    '~standard': type({
      Name: type('string')
        .and(/^[a-zA-Z][0-9a-zA-Z-_]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': CreateWebLoginTokenResponseSchema['~standard'] },
})

export const getTagsResourceArnHandler = defineHandler({
  param: {
    '~standard': type({
      ResourceArn: type('string')
        .and(/^arn:aws(-[a-z]+)?:airflow:[a-z0-9\-]+:\d{12}:environment\/\w+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1224 || ctx.mustBe('at most 1224 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListTagsForResourceOutputSchema['~standard'] },
})

export const postTagsResourceArnHandler = defineHandler({
  param: {
    '~standard': type({
      ResourceArn: type('string')
        .and(/^arn:aws(-[a-z]+)?:airflow:[a-z0-9\-]+:\d{12}:environment\/\w+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1224 || ctx.mustBe('at most 1224 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      Tags: type({ '[string]': TagValueSchema }).describe(
        'The key-value tag pairs you want to associate to your environment. For example, <code>"Environment": "Staging"</code>. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services resources</a>.',
      ),
    })['~standard'],
  },
  response: { '~standard': TagResourceOutputSchema['~standard'] },
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: {
    '~standard': type({
      ResourceArn: type('string')
        .and(/^arn:aws(-[a-z]+)?:airflow:[a-z0-9\-]+:\d{12}:environment\/\w+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1224 || ctx.mustBe('at most 1224 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      tagKeys: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagKeySchema).array()).and(type('0 <= unknown[] <= 50')),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': UntagResourceOutputSchema['~standard'] },
})

export const postMetricsEnvironmentsEnvironmentNameHandler = defineHandler({
  param: {
    '~standard': type({
      EnvironmentName: type('string')
        .and(/^[a-zA-Z][0-9a-zA-Z-_]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      MetricData: type(MetricDatumSchema)
        .array()
        .describe(
          ' <b>Internal only</b>. Publishes metrics to Amazon CloudWatch. To learn more about the metrics published to Amazon CloudWatch, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/cw-metrics.html">Amazon MWAA performance metrics in Amazon CloudWatch</a>.',
        ),
    })['~standard'],
  },
  response: { '~standard': PublishMetricsOutputSchema['~standard'] },
})
