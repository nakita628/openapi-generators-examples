import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const TokenSchema = v.string()

export type Token = v.InferOutput<typeof TokenSchema>

export const HostnameSchema = v.pipe(
  v.string(),
  v.regex(
    /^(([a-zA-Z0-9]|[a-zA-Z0-9][a-zA-Z0-9\-]*[a-zA-Z0-9])\.)*([A-Za-z0-9]|[A-Za-z0-9][A-Za-z0-9\-]*[A-Za-z0-9])$/,
  ),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type Hostname = v.InferOutput<typeof HostnameSchema>

export const CreateCliTokenResponseSchema = v.partial(
  v.object({
    CliToken: v.intersect([
      TokenSchema,
      v.pipe(v.any(), v.description('An Airflow CLI login token.')),
    ]),
    WebServerHostname: v.intersect([
      HostnameSchema,
      v.pipe(v.any(), v.description('The Airflow web server hostname for the environment.')),
    ]),
  }),
)

export type CreateCliTokenResponse = v.InferOutput<typeof CreateCliTokenResponseSchema>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const EnvironmentArnSchema = v.pipe(
  v.string(),
  v.regex(/^arn:aws(-[a-z]+)?:airflow:[a-z0-9\-]+:\d{12}:environment\/\w+/),
  v.minCodePoints(1),
  v.maxCodePoints(1224),
)

export type EnvironmentArn = v.InferOutput<typeof EnvironmentArnSchema>

export const CreateEnvironmentOutputSchema = v.partial(
  v.object({
    Arn: v.intersect([
      EnvironmentArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) returned in the response for the environment.',
        ),
      ),
    ]),
  }),
)

export type CreateEnvironmentOutput = v.InferOutput<typeof CreateEnvironmentOutputSchema>

export const ConfigValueSchema = v.pipe(
  v.string(),
  v.regex(/^[ -~]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(65536),
)

export type ConfigValue = v.InferOutput<typeof ConfigValueSchema>

export const LoggingEnabledSchema = v.boolean()

export type LoggingEnabled = v.InferOutput<typeof LoggingEnabledSchema>

export const LoggingLevelSchema = v.picklist(['CRITICAL', 'ERROR', 'WARNING', 'INFO', 'DEBUG'])

export type LoggingLevel = v.InferOutput<typeof LoggingLevelSchema>

export const ModuleLoggingConfigurationInputSchema = v.pipe(
  v.object({
    Enabled: v.intersect([
      LoggingEnabledSchema,
      v.pipe(
        v.any(),
        v.description(
          'Indicates whether to enable the Apache Airflow log type (e.g. <code>DagProcessingLogs</code>).',
        ),
      ),
    ]),
    LogLevel: v.intersect([
      LoggingLevelSchema,
      v.pipe(
        v.any(),
        v.description(
          'Defines the Apache Airflow log level (e.g. <code>INFO</code>) to send to CloudWatch Logs.',
        ),
      ),
    ]),
  }),
  v.description(
    'Enables the Apache Airflow log type (e.g. <code>DagProcessingLogs</code>) and defines the log level to send to CloudWatch Logs (e.g. <code>INFO</code>).',
  ),
)

export type ModuleLoggingConfigurationInput = v.InferOutput<
  typeof ModuleLoggingConfigurationInputSchema
>

export const SecurityGroupIdSchema = v.pipe(
  v.string(),
  v.regex(/^sg-[a-zA-Z0-9\-._]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type SecurityGroupId = v.InferOutput<typeof SecurityGroupIdSchema>

export const SecurityGroupListSchema = v.pipe(
  v.array(SecurityGroupIdSchema),
  v.minLength(1),
  v.maxLength(5),
)

export type SecurityGroupList = v.InferOutput<typeof SecurityGroupListSchema>

export const SubnetIdSchema = v.pipe(
  v.string(),
  v.regex(/^subnet-[a-zA-Z0-9\-._]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type SubnetId = v.InferOutput<typeof SubnetIdSchema>

export const SubnetListSchema = v.pipe(v.array(SubnetIdSchema), v.length(2))

export type SubnetList = v.InferOutput<typeof SubnetListSchema>

export const TagValueSchema = v.pipe(
  v.string(),
  v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const ValidationExceptionSchema = v.any()

export type ValidationException = v.InferOutput<typeof ValidationExceptionSchema>

export const InternalServerExceptionSchema = v.any()

export type InternalServerException = v.InferOutput<typeof InternalServerExceptionSchema>

export const CreateWebLoginTokenResponseSchema = v.partial(
  v.object({
    WebServerHostname: v.intersect([
      HostnameSchema,
      v.pipe(v.any(), v.description('The Airflow web server hostname for the environment.')),
    ]),
    WebToken: v.intersect([
      TokenSchema,
      v.pipe(v.any(), v.description('An Airflow web server login token.')),
    ]),
  }),
)

export type CreateWebLoginTokenResponse = v.InferOutput<typeof CreateWebLoginTokenResponseSchema>

export const AccessDeniedExceptionSchema = v.any()

export type AccessDeniedException = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const DeleteEnvironmentOutputSchema = v.partial(v.object({}))

export type DeleteEnvironmentOutput = v.InferOutput<typeof DeleteEnvironmentOutputSchema>

export const AirflowConfigurationOptionsSchema = v.record(v.string(), ConfigValueSchema)

export type AirflowConfigurationOptions = v.InferOutput<typeof AirflowConfigurationOptionsSchema>

export const AirflowVersionSchema = v.pipe(
  v.string(),
  v.regex(/^[0-9a-z.]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(32),
)

export type AirflowVersion = v.InferOutput<typeof AirflowVersionSchema>

export const CreatedAtSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type CreatedAt = v.InferOutput<typeof CreatedAtSchema>

export const RelativePathSchema = v.pipe(
  v.string(),
  v.regex(/.*/),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type RelativePath = v.InferOutput<typeof RelativePathSchema>

export const EnvironmentClassSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))

export type EnvironmentClass = v.InferOutput<typeof EnvironmentClassSchema>

export const IamRoleArnSchema = v.pipe(
  v.string(),
  v.regex(/^arn:aws(-[a-z]+)?:iam::\d{12}:role\/?[a-zA-Z_0-9+=,.@\-_\/]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(1224),
)

export type IamRoleArn = v.InferOutput<typeof IamRoleArnSchema>

export const KmsKeySchema = v.pipe(
  v.string(),
  v.regex(
    /^(((arn:aws(-[a-z]+)?:kms:[a-z]{2}-[a-z]+-\d:\d+:)?key\/)?[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}|(arn:aws(-[a-z]+)?:kms:[a-z]{2}-[a-z]+-\d:\d+:)?alias\/.+)$/,
  ),
  v.minCodePoints(1),
  v.maxCodePoints(1224),
)

export type KmsKey = v.InferOutput<typeof KmsKeySchema>

export const UpdateCreatedAtSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type UpdateCreatedAt = v.InferOutput<typeof UpdateCreatedAtSchema>

export const ErrorCodeSchema = v.string()

export type ErrorCode = v.InferOutput<typeof ErrorCodeSchema>

export const ErrorMessageSchema = v.pipe(
  v.string(),
  v.regex(/^.+$/),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type ErrorMessage = v.InferOutput<typeof ErrorMessageSchema>

export const UpdateErrorSchema = v.pipe(
  v.partial(
    v.object({
      ErrorCode: v.intersect([
        ErrorCodeSchema,
        v.pipe(
          v.any(),
          v.description('The error code that corresponds to the error with the last update.'),
        ),
      ]),
      ErrorMessage: v.intersect([
        ErrorMessageSchema,
        v.pipe(v.any(), v.description('The error message that corresponds to the error code.')),
      ]),
    }),
  ),
  v.description('Describes the error(s) encountered with the last update of the environment.'),
)

export type UpdateError = v.InferOutput<typeof UpdateErrorSchema>

export const UpdateSourceSchema = v.pipe(
  v.string(),
  v.regex(/^.+$/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type UpdateSource = v.InferOutput<typeof UpdateSourceSchema>

export const UpdateStatusSchema = v.picklist(['SUCCESS', 'PENDING', 'FAILED'])

export type UpdateStatus = v.InferOutput<typeof UpdateStatusSchema>

export const LastUpdateSchema = v.pipe(
  v.partial(
    v.object({
      CreatedAt: v.intersect([
        UpdateCreatedAtSchema,
        v.pipe(v.any(), v.description('The day and time of the last update on the environment.')),
      ]),
      Error: v.intersect([
        UpdateErrorSchema,
        v.pipe(
          v.any(),
          v.description(
            'The error that was encountered during the last update of the environment.',
          ),
        ),
      ]),
      Source: v.intersect([
        UpdateSourceSchema,
        v.pipe(
          v.any(),
          v.description(
            'The source of the last update to the environment. Includes internal processes by Amazon MWAA, such as an environment maintenance update.',
          ),
        ),
      ]),
      Status: v.intersect([
        UpdateStatusSchema,
        v.pipe(v.any(), v.description('The status of the last update on the environment.')),
      ]),
    }),
  ),
  v.description(
    'Describes the status of the last update on the environment, and any errors that were encountered.',
  ),
)

export type LastUpdate = v.InferOutput<typeof LastUpdateSchema>

export const CloudWatchLogGroupArnSchema = v.pipe(
  v.string(),
  v.regex(/^arn:aws(-[a-z]+)?:logs:[a-z0-9\-]+:\d{12}:log-group:\w+/),
  v.minCodePoints(1),
  v.maxCodePoints(1224),
)

export type CloudWatchLogGroupArn = v.InferOutput<typeof CloudWatchLogGroupArnSchema>

export const ModuleLoggingConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      CloudWatchLogGroupArn: v.intersect([
        CloudWatchLogGroupArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) for the CloudWatch Logs group where the Apache Airflow log type (e.g. <code>DagProcessingLogs</code>) is published. For example, <code>arn:aws:logs:us-east-1:123456789012:log-group:airflow-MyMWAAEnvironment-MwaaEnvironment-DAGProcessing:*</code>.',
          ),
        ),
      ]),
      Enabled: v.intersect([
        LoggingEnabledSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether the Apache Airflow log type (e.g. <code>DagProcessingLogs</code>) is enabled.',
          ),
        ),
      ]),
      LogLevel: v.intersect([
        LoggingLevelSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Apache Airflow log level for the log type (e.g. <code>DagProcessingLogs</code>). ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Describes the Apache Airflow log details for the log type (e.g. <code>DagProcessingLogs</code>).',
  ),
)

export type ModuleLoggingConfiguration = v.InferOutput<typeof ModuleLoggingConfigurationSchema>

export const LoggingConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      DagProcessingLogs: v.intersect([
        ModuleLoggingConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Airflow DAG processing logs published to CloudWatch Logs and the log level.',
          ),
        ),
      ]),
      SchedulerLogs: v.intersect([
        ModuleLoggingConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Airflow scheduler logs published to CloudWatch Logs and the log level.',
          ),
        ),
      ]),
      TaskLogs: v.intersect([
        ModuleLoggingConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The Airflow task logs published to CloudWatch Logs and the log level.'),
        ),
      ]),
      WebserverLogs: v.intersect([
        ModuleLoggingConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Airflow web server logs published to CloudWatch Logs and the log level.',
          ),
        ),
      ]),
      WorkerLogs: v.intersect([
        ModuleLoggingConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The Airflow worker logs published to CloudWatch Logs and the log level.'),
        ),
      ]),
    }),
  ),
  v.description('Describes the Apache Airflow log types that are published to CloudWatch Logs.'),
)

export type LoggingConfiguration = v.InferOutput<typeof LoggingConfigurationSchema>

export const MaxWorkersSchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type MaxWorkers = v.InferOutput<typeof MaxWorkersSchema>

export const MinWorkersSchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type MinWorkers = v.InferOutput<typeof MinWorkersSchema>

export const EnvironmentNameSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z][0-9a-zA-Z-_]*$/),
  v.minCodePoints(1),
  v.maxCodePoints(80),
)

export type EnvironmentName = v.InferOutput<typeof EnvironmentNameSchema>

export const NetworkConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      SecurityGroupIds: v.intersect([
        SecurityGroupListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of security group IDs. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/vpc-security.html">Security in your VPC on Amazon MWAA</a>.',
          ),
        ),
      ]),
      SubnetIds: v.intersect([
        SubnetListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of subnet IDs. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/networking-about.html">About networking on Amazon MWAA</a>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Describes the VPC networking components used to secure and enable network traffic between the Amazon Web Services resources for your environment. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/networking-about.html">About networking on Amazon MWAA</a>.',
  ),
)

export type NetworkConfiguration = v.InferOutput<typeof NetworkConfigurationSchema>

export const S3ObjectVersionSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))

export type S3ObjectVersion = v.InferOutput<typeof S3ObjectVersionSchema>

export const SchedulersSchema = v.pipe(v.number(), v.integer(), v.maxValue(5))

export type Schedulers = v.InferOutput<typeof SchedulersSchema>

export const S3BucketArnSchema = v.pipe(
  v.string(),
  v.regex(/^arn:aws(-[a-z]+)?:s3:::[a-z0-9.\-]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(1224),
)

export type S3BucketArn = v.InferOutput<typeof S3BucketArnSchema>

export const StringSchema = v.string()

export type String = v.InferOutput<typeof StringSchema>

export const EnvironmentStatusSchema = v.picklist([
  'CREATING',
  'CREATE_FAILED',
  'AVAILABLE',
  'UPDATING',
  'DELETING',
  'DELETED',
  'UNAVAILABLE',
  'UPDATE_FAILED',
])

export type EnvironmentStatus = v.InferOutput<typeof EnvironmentStatusSchema>

export const TagMapSchema = v.record(v.string(), TagValueSchema)

export type TagMap = v.InferOutput<typeof TagMapSchema>

export const WebserverAccessModeSchema = v.picklist(['PRIVATE_ONLY', 'PUBLIC_ONLY'])

export type WebserverAccessMode = v.InferOutput<typeof WebserverAccessModeSchema>

export const WebserverUrlSchema = v.pipe(
  v.string(),
  v.regex(/^https:\/\/.+$/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type WebserverUrl = v.InferOutput<typeof WebserverUrlSchema>

export const WeeklyMaintenanceWindowStartSchema = v.pipe(
  v.string(),
  v.regex(/(MON|TUE|WED|THU|FRI|SAT|SUN):([01]\d|2[0-3]):(00|30)/),
  v.minCodePoints(1),
  v.maxCodePoints(9),
)

export type WeeklyMaintenanceWindowStart = v.InferOutput<typeof WeeklyMaintenanceWindowStartSchema>

export const EnvironmentSchema = v.pipe(
  v.partial(
    v.object({
      AirflowConfigurationOptions: v.intersect([
        AirflowConfigurationOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of key-value pairs containing the Apache Airflow configuration options attached to your environment. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-env-variables.html">Apache Airflow configuration options</a>.',
          ),
        ),
      ]),
      AirflowVersion: v.intersect([
        AirflowVersionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Apache Airflow version on your environment. Valid values: <code>1.10.12</code>, <code>2.0.2</code>, <code>2.2.2</code>, and <code>2.4.3</code>.',
          ),
        ),
      ]),
      Arn: v.intersect([
        EnvironmentArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the Amazon MWAA environment.'),
        ),
      ]),
      CreatedAt: v.intersect([
        CreatedAtSchema,
        v.pipe(v.any(), v.description('The day and time the environment was created.')),
      ]),
      DagS3Path: v.intersect([
        RelativePathSchema,
        v.pipe(
          v.any(),
          v.description(
            'The relative path to the DAGs folder in your Amazon S3 bucket. For example, <code>s3://mwaa-environment/dags</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-dag-folder.html">Adding or updating DAGs</a>.',
          ),
        ),
      ]),
      EnvironmentClass: v.intersect([
        EnvironmentClassSchema,
        v.pipe(
          v.any(),
          v.description(
            'The environment class type. Valid values: <code>mw1.small</code>, <code>mw1.medium</code>, <code>mw1.large</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/environment-class.html">Amazon MWAA environment class</a>.',
          ),
        ),
      ]),
      ExecutionRoleArn: v.intersect([
        IamRoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the execution role in IAM that allows MWAA to access Amazon Web Services resources in your environment. For example, <code>arn:aws:iam::123456789:role/my-execution-role</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/mwaa-create-role.html">Amazon MWAA Execution role</a>.',
          ),
        ),
      ]),
      KmsKey: v.intersect([
        KmsKeySchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Web Services Key Management Service (KMS) encryption key used to encrypt the data in your environment.',
          ),
        ),
      ]),
      LastUpdate: v.intersect([
        LastUpdateSchema,
        v.pipe(v.any(), v.description('The status of the last update on the environment.')),
      ]),
      LoggingConfiguration: v.intersect([
        LoggingConfigurationSchema,
        v.pipe(v.any(), v.description('The Apache Airflow logs published to CloudWatch Logs.')),
      ]),
      MaxWorkers: v.intersect([
        MaxWorkersSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of workers that run in your environment. For example, <code>20</code>.',
          ),
        ),
      ]),
      MinWorkers: v.intersect([
        MinWorkersSchema,
        v.pipe(
          v.any(),
          v.description(
            'The minimum number of workers that run in your environment. For example, <code>2</code>.',
          ),
        ),
      ]),
      Name: v.intersect([
        EnvironmentNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the Amazon MWAA environment. For example, <code>MyMWAAEnvironment</code>.',
          ),
        ),
      ]),
      NetworkConfiguration: v.intersect([
        NetworkConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes the VPC networking components used to secure and enable network traffic between the Amazon Web Services resources for your environment. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/networking-about.html">About networking on Amazon MWAA</a>.',
          ),
        ),
      ]),
      PluginsS3ObjectVersion: v.intersect([
        S3ObjectVersionSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The version of the <code>plugins.zip</code> file in your Amazon S3 bucket. You must specify the <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/versioning-workflows.html">version ID</a> that Amazon S3 assigns to the file.</p> <p> Version IDs are Unicode, UTF-8 encoded, URL-ready, opaque strings that are no more than 1,024 bytes long. The following is an example: </p> <p> <code>3sL4kqtJlcpXroDTDmJ+rmSpXd3dIbrHY+MTRCxf3vjVBH40Nr8X8gdRQBpUMLUo</code> </p> <p>For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-dag-import-plugins.html">Installing custom plugins</a>.</p>',
          ),
        ),
      ]),
      PluginsS3Path: v.intersect([
        RelativePathSchema,
        v.pipe(
          v.any(),
          v.description(
            'The relative path to the file in your Amazon S3 bucket. For example, <code>s3://mwaa-environment/plugins.zip</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-dag-import-plugins.html">Installing custom plugins</a>.',
          ),
        ),
      ]),
      RequirementsS3ObjectVersion: v.intersect([
        S3ObjectVersionSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The version of the <code>requirements.txt </code> file on your Amazon S3 bucket. You must specify the <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/versioning-workflows.html">version ID</a> that Amazon S3 assigns to the file.</p> <p> Version IDs are Unicode, UTF-8 encoded, URL-ready, opaque strings that are no more than 1,024 bytes long. The following is an example: </p> <p> <code>3sL4kqtJlcpXroDTDmJ+rmSpXd3dIbrHY+MTRCxf3vjVBH40Nr8X8gdRQBpUMLUo</code> </p> <p> For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/working-dags-dependencies.html">Installing Python dependencies</a>. </p>',
          ),
        ),
      ]),
      RequirementsS3Path: v.intersect([
        RelativePathSchema,
        v.pipe(
          v.any(),
          v.description(
            'The relative path to the <code>requirements.txt</code> file in your Amazon S3 bucket. For example, <code>s3://mwaa-environment/requirements.txt</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/working-dags-dependencies.html">Installing Python dependencies</a>.',
          ),
        ),
      ]),
      Schedulers: v.intersect([
        SchedulersSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of Apache Airflow schedulers that run in your Amazon MWAA environment.',
          ),
        ),
      ]),
      ServiceRoleArn: v.intersect([
        IamRoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) for the service-linked role of the environment. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/mwaa-slr.html">Amazon MWAA Service-linked role</a>.',
          ),
        ),
      ]),
      SourceBucketArn: v.intersect([
        S3BucketArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the Amazon S3 bucket where your DAG code and supporting files are stored. For example, <code>arn:aws:s3:::my-airflow-bucket-unique-name</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/mwaa-s3-bucket.html">Create an Amazon S3 bucket for Amazon MWAA</a>.',
          ),
        ),
      ]),
      StartupScriptS3ObjectVersion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The version of the startup shell script in your Amazon S3 bucket. You must specify the <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/versioning-workflows.html">version ID</a> that Amazon S3 assigns to the file.</p> <p> Version IDs are Unicode, UTF-8 encoded, URL-ready, opaque strings that are no more than 1,024 bytes long. The following is an example: </p> <p> <code>3sL4kqtJlcpXroDTDmJ+rmSpXd3dIbrHY+MTRCxf3vjVBH40Nr8X8gdRQBpUMLUo</code> </p> <p> For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/using-startup-script.html">Using a startup script</a>. </p>',
          ),
        ),
      ]),
      StartupScriptS3Path: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The relative path to the startup shell script in your Amazon S3 bucket. For example, <code>s3://mwaa-environment/startup.sh</code>.</p> <p> Amazon MWAA runs the script as your environment starts, and before running the Apache Airflow process. You can use this script to install dependencies, modify Apache Airflow configuration options, and set environment variables. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/using-startup-script.html">Using a startup script</a>. </p>',
          ),
        ),
      ]),
      Status: v.intersect([
        EnvironmentStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The status of the Amazon MWAA environment. Valid values:</p> <ul> <li> <p> <code>CREATING</code> - Indicates the request to create the environment is in progress.</p> </li> <li> <p> <code>CREATE_FAILED</code> - Indicates the request to create the environment failed, and the environment could not be created.</p> </li> <li> <p> <code>AVAILABLE</code> - Indicates the request was successful and the environment is ready to use.</p> </li> <li> <p> <code>UPDATING</code> - Indicates the request to update the environment is in progress.</p> </li> <li> <p> <code>DELETING</code> - Indicates the request to delete the environment is in progress.</p> </li> <li> <p> <code>DELETED</code> - Indicates the request to delete the environment is complete, and the environment has been deleted.</p> </li> <li> <p> <code>UNAVAILABLE</code> - Indicates the request failed, but the environment was unable to rollback and is not in a stable state.</p> </li> <li> <p> <code>UPDATE_FAILED</code> - Indicates the request to update the environment failed, and the environment has rolled back successfully and is ready to use.</p> </li> </ul> <p>We recommend reviewing our troubleshooting guide for a list of common errors and their solutions. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/troubleshooting.html">Amazon MWAA troubleshooting</a>.</p>',
          ),
        ),
      ]),
      Tags: v.intersect([
        TagMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'The key-value tag pairs associated to your environment. For example, <code>"Environment": "Staging"</code>. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services resources</a>.',
          ),
        ),
      ]),
      WebserverAccessMode: v.intersect([
        WebserverAccessModeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Apache Airflow <i>Web server</i> access mode. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-networking.html">Apache Airflow access modes</a>.',
          ),
        ),
      ]),
      WebserverUrl: v.intersect([
        WebserverUrlSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Apache Airflow <i>Web server</i> host name for the Amazon MWAA environment. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/access-airflow-ui.html">Accessing the Apache Airflow UI</a>.',
          ),
        ),
      ]),
      WeeklyMaintenanceWindowStart: v.intersect([
        WeeklyMaintenanceWindowStartSchema,
        v.pipe(
          v.any(),
          v.description(
            'The day and time of the week in Coordinated Universal Time (UTC) 24-hour standard time that weekly maintenance updates are scheduled. For example: <code>TUE:03:30</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes an Amazon Managed Workflows for Apache Airflow (MWAA) environment.'),
)

export type Environment = v.InferOutput<typeof EnvironmentSchema>

export const GetEnvironmentOutputSchema = v.partial(
  v.object({
    Environment: v.intersect([
      EnvironmentSchema,
      v.pipe(
        v.any(),
        v.description('An object containing all available details about the environment.'),
      ),
    ]),
  }),
)

export type GetEnvironmentOutput = v.InferOutput<typeof GetEnvironmentOutputSchema>

export const EnvironmentListSchema = v.array(EnvironmentNameSchema)

export type EnvironmentList = v.InferOutput<typeof EnvironmentListSchema>

export const NextTokenSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(2048))

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const ListEnvironmentsOutputSchema = v.object({
  Environments: v.intersect([
    EnvironmentListSchema,
    v.pipe(v.any(), v.description('Returns a list of Amazon MWAA environments.')),
  ]),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('Retrieves the next page of the results.')),
    ]),
  ),
})

export type ListEnvironmentsOutput = v.InferOutput<typeof ListEnvironmentsOutputSchema>

export const ListTagsForResourceOutputSchema = v.partial(
  v.object({
    Tags: v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'The key-value tag pairs associated to your environment. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services resources</a>.',
        ),
      ),
    ]),
  }),
)

export type ListTagsForResourceOutput = v.InferOutput<typeof ListTagsForResourceOutputSchema>

export const PublishMetricsOutputSchema = v.partial(v.object({}))

export type PublishMetricsOutput = v.InferOutput<typeof PublishMetricsOutputSchema>

export const DimensionSchema = v.pipe(
  v.object({
    Name: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description(' <b>Internal only</b>. The name of the dimension.')),
    ]),
    Value: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description(' <b>Internal only</b>. The value of the dimension.')),
    ]),
  }),
  v.description(
    ' <b>Internal only</b>. Represents the dimensions of a metric. To learn more about the metrics published to Amazon CloudWatch, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/cw-metrics.html">Amazon MWAA performance metrics in Amazon CloudWatch</a>.',
  ),
)

export type Dimension = v.InferOutput<typeof DimensionSchema>

export const DimensionsSchema = v.array(DimensionSchema)

export type Dimensions = v.InferOutput<typeof DimensionsSchema>

export const DoubleSchema = v.number()

export type Double = v.InferOutput<typeof DoubleSchema>

export const IntegerSchema = v.pipe(v.number(), v.integer())

export type Integer = v.InferOutput<typeof IntegerSchema>

export const StatisticSetSchema = v.pipe(
  v.partial(
    v.object({
      Maximum: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description(' <b>Internal only</b>. The maximum value of the sample set.'),
        ),
      ]),
      Minimum: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description(' <b>Internal only</b>. The minimum value of the sample set.'),
        ),
      ]),
      SampleCount: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(' <b>Internal only</b>. The number of samples used for the statistic set.'),
        ),
      ]),
      Sum: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description(' <b>Internal only</b>. The sum of values for the sample set.'),
        ),
      ]),
    }),
  ),
  v.description(
    ' <b>Internal only</b>. Represents a set of statistics that describe a specific metric. To learn more about the metrics published to Amazon CloudWatch, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/cw-metrics.html">Amazon MWAA performance metrics in Amazon CloudWatch</a>.',
  ),
)

export type StatisticSet = v.InferOutput<typeof StatisticSetSchema>

export const TimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const UnitSchema = v.picklist([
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
])

export type Unit = v.InferOutput<typeof UnitSchema>

export const MetricDatumSchema = v.pipe(
  v.object({
    Dimensions: v.optional(
      v.intersect([
        DimensionsSchema,
        v.pipe(
          v.any(),
          v.description(' <b>Internal only</b>. The dimensions associated with the metric.'),
        ),
      ]),
    ),
    MetricName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description(' <b>Internal only</b>. The name of the metric.')),
    ]),
    StatisticValues: v.optional(
      v.intersect([
        StatisticSetSchema,
        v.pipe(
          v.any(),
          v.description(' <b>Internal only</b>. The statistical values for the metric.'),
        ),
      ]),
    ),
    Timestamp: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(' <b>Internal only</b>. The time the metric data was received.'),
      ),
    ]),
    Unit: v.optional(
      v.intersect([
        UnitSchema,
        v.pipe(v.any(), v.description(' <b>Internal only</b>. The unit used to store the metric.')),
      ]),
    ),
    Value: v.optional(
      v.intersect([
        DoubleSchema,
        v.pipe(v.any(), v.description(' <b>Internal only</b>. The value for the metric.')),
      ]),
    ),
  }),
  v.description(
    ' <b>Internal only</b>. Collects Apache Airflow metrics. To learn more about the metrics published to Amazon CloudWatch, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/cw-metrics.html">Amazon MWAA performance metrics in Amazon CloudWatch</a>.',
  ),
)

export type MetricDatum = v.InferOutput<typeof MetricDatumSchema>

export const TagResourceOutputSchema = v.partial(v.object({}))

export type TagResourceOutput = v.InferOutput<typeof TagResourceOutputSchema>

export const UntagResourceOutputSchema = v.partial(v.object({}))

export type UntagResourceOutput = v.InferOutput<typeof UntagResourceOutputSchema>

export const TagKeySchema = v.pipe(
  v.string(),
  v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const UpdateEnvironmentOutputSchema = v.partial(
  v.object({
    Arn: v.intersect([
      EnvironmentArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the Amazon MWAA environment. For example, <code>arn:aws:airflow:us-east-1:123456789012:environment/MyMWAAEnvironment</code>.',
        ),
      ),
    ]),
  }),
)

export type UpdateEnvironmentOutput = v.InferOutput<typeof UpdateEnvironmentOutputSchema>

export const ConfigKeySchema = v.pipe(
  v.string(),
  v.regex(/^[a-z]+([a-z0-9._]*[a-z0-9_]+)?$/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type ConfigKey = v.InferOutput<typeof ConfigKeySchema>

export const CreateCliTokenRequestSchema = v.partial(v.object({}))

export type CreateCliTokenRequest = v.InferOutput<typeof CreateCliTokenRequestSchema>

export const LoggingConfigurationInputSchema = v.pipe(
  v.partial(
    v.object({
      DagProcessingLogs: v.intersect([
        ModuleLoggingConfigurationInputSchema,
        v.pipe(v.any(), v.description('Publishes Airflow DAG processing logs to CloudWatch Logs.')),
      ]),
      SchedulerLogs: v.intersect([
        ModuleLoggingConfigurationInputSchema,
        v.pipe(v.any(), v.description('Publishes Airflow scheduler logs to CloudWatch Logs.')),
      ]),
      TaskLogs: v.intersect([
        ModuleLoggingConfigurationInputSchema,
        v.pipe(v.any(), v.description('Publishes Airflow task logs to CloudWatch Logs.')),
      ]),
      WebserverLogs: v.intersect([
        ModuleLoggingConfigurationInputSchema,
        v.pipe(v.any(), v.description('Publishes Airflow web server logs to CloudWatch Logs.')),
      ]),
      WorkerLogs: v.intersect([
        ModuleLoggingConfigurationInputSchema,
        v.pipe(v.any(), v.description('Publishes Airflow worker logs to CloudWatch Logs.')),
      ]),
    }),
  ),
  v.description('Defines the Apache Airflow log types to send to CloudWatch Logs.'),
)

export type LoggingConfigurationInput = v.InferOutput<typeof LoggingConfigurationInputSchema>

export const CreateEnvironmentInputSchema = v.pipe(
  v.object({
    AirflowConfigurationOptions: v.optional(
      v.intersect([
        AirflowConfigurationOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of key-value pairs containing the Apache Airflow configuration options you want to attach to your environment. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-env-variables.html">Apache Airflow configuration options</a>.',
          ),
        ),
      ]),
    ),
    AirflowVersion: v.optional(
      v.intersect([
        AirflowVersionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Apache Airflow version for your environment. If no value is specified, it defaults to the latest version. Valid values: <code>1.10.12</code>, <code>2.0.2</code>, <code>2.2.2</code>, and <code>2.4.3</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/airflow-versions.html">Apache Airflow versions on Amazon Managed Workflows for Apache Airflow (MWAA)</a>.',
          ),
        ),
      ]),
    ),
    DagS3Path: v.intersect([
      RelativePathSchema,
      v.pipe(
        v.any(),
        v.description(
          'The relative path to the DAGs folder on your Amazon S3 bucket. For example, <code>dags</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-dag-folder.html">Adding or updating DAGs</a>.',
        ),
      ),
    ]),
    EnvironmentClass: v.optional(
      v.intersect([
        EnvironmentClassSchema,
        v.pipe(
          v.any(),
          v.description(
            'The environment class type. Valid values: <code>mw1.small</code>, <code>mw1.medium</code>, <code>mw1.large</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/environment-class.html">Amazon MWAA environment class</a>.',
          ),
        ),
      ]),
    ),
    ExecutionRoleArn: v.intersect([
      IamRoleArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the execution role for your environment. An execution role is an Amazon Web Services Identity and Access Management (IAM) role that grants MWAA permission to access Amazon Web Services services and resources used by your environment. For example, <code>arn:aws:iam::123456789:role/my-execution-role</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/mwaa-create-role.html">Amazon MWAA Execution role</a>.',
        ),
      ),
    ]),
    KmsKey: v.optional(
      v.intersect([
        KmsKeySchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Web Services Key Management Service (KMS) key to encrypt the data in your environment. You can use an Amazon Web Services owned CMK, or a Customer managed CMK (advanced). For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/create-environment.html">Create an Amazon MWAA environment</a>.',
          ),
        ),
      ]),
    ),
    LoggingConfiguration: v.optional(
      v.intersect([
        LoggingConfigurationInputSchema,
        v.pipe(
          v.any(),
          v.description('Defines the Apache Airflow logs to send to CloudWatch Logs.'),
        ),
      ]),
    ),
    MaxWorkers: v.optional(
      v.intersect([
        MaxWorkersSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of workers that you want to run in your environment. MWAA scales the number of Apache Airflow workers up to the number you specify in the <code>MaxWorkers</code> field. For example, <code>20</code>. When there are no more tasks running, and no more in the queue, MWAA disposes of the extra workers leaving the one worker that is included with your environment, or the number you specify in <code>MinWorkers</code>.',
          ),
        ),
      ]),
    ),
    MinWorkers: v.optional(
      v.intersect([
        MinWorkersSchema,
        v.pipe(
          v.any(),
          v.description(
            'The minimum number of workers that you want to run in your environment. MWAA scales the number of Apache Airflow workers up to the number you specify in the <code>MaxWorkers</code> field. When there are no more tasks running, and no more in the queue, MWAA disposes of the extra workers leaving the worker count you specify in the <code>MinWorkers</code> field. For example, <code>2</code>.',
          ),
        ),
      ]),
    ),
    NetworkConfiguration: v.intersect([
      NetworkConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'The VPC networking components used to secure and enable network traffic between the Amazon Web Services resources for your environment. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/networking-about.html">About networking on Amazon MWAA</a>.',
        ),
      ),
    ]),
    PluginsS3ObjectVersion: v.optional(
      v.intersect([
        S3ObjectVersionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The version of the plugins.zip file on your Amazon S3 bucket. You must specify a version each time a plugins.zip file is updated. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/versioning-workflows.html">How S3 Versioning works</a>.',
          ),
        ),
      ]),
    ),
    PluginsS3Path: v.optional(
      v.intersect([
        RelativePathSchema,
        v.pipe(
          v.any(),
          v.description(
            'The relative path to the <code>plugins.zip</code> file on your Amazon S3 bucket. For example, <code>plugins.zip</code>. If specified, then the <code>plugins.zip</code> version is required. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-dag-import-plugins.html">Installing custom plugins</a>.',
          ),
        ),
      ]),
    ),
    RequirementsS3ObjectVersion: v.optional(
      v.intersect([
        S3ObjectVersionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The version of the <code>requirements.txt</code> file on your Amazon S3 bucket. You must specify a version each time a requirements.txt file is updated. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/versioning-workflows.html">How S3 Versioning works</a>.',
          ),
        ),
      ]),
    ),
    RequirementsS3Path: v.optional(
      v.intersect([
        RelativePathSchema,
        v.pipe(
          v.any(),
          v.description(
            'The relative path to the <code>requirements.txt</code> file on your Amazon S3 bucket. For example, <code>requirements.txt</code>. If specified, then a version is required. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/working-dags-dependencies.html">Installing Python dependencies</a>.',
          ),
        ),
      ]),
    ),
    Schedulers: v.optional(
      v.intersect([
        SchedulersSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The number of Apache Airflow schedulers to run in your environment. Valid values:</p> <ul> <li> <p>v2 - Accepts between 2 to 5. Defaults to 2.</p> </li> <li> <p>v1 - Accepts 1.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    SourceBucketArn: v.intersect([
      S3BucketArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the Amazon S3 bucket where your DAG code and supporting files are stored. For example, <code>arn:aws:s3:::my-airflow-bucket-unique-name</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/mwaa-s3-bucket.html">Create an Amazon S3 bucket for Amazon MWAA</a>.',
        ),
      ),
    ]),
    StartupScriptS3ObjectVersion: v.optional(
      v.intersect([
        S3ObjectVersionSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The version of the startup shell script in your Amazon S3 bucket. You must specify the <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/versioning-workflows.html">version ID</a> that Amazon S3 assigns to the file every time you update the script. </p> <p> Version IDs are Unicode, UTF-8 encoded, URL-ready, opaque strings that are no more than 1,024 bytes long. The following is an example: </p> <p> <code>3sL4kqtJlcpXroDTDmJ+rmSpXd3dIbrHY+MTRCxf3vjVBH40Nr8X8gdRQBpUMLUo</code> </p> <p> For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/using-startup-script.html">Using a startup script</a>. </p>',
          ),
        ),
      ]),
    ),
    StartupScriptS3Path: v.optional(
      v.intersect([
        RelativePathSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The relative path to the startup shell script in your Amazon S3 bucket. For example, <code>s3://mwaa-environment/startup.sh</code>.</p> <p> Amazon MWAA runs the script as your environment starts, and before running the Apache Airflow process. You can use this script to install dependencies, modify Apache Airflow configuration options, and set environment variables. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/using-startup-script.html">Using a startup script</a>. </p>',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'The key-value tag pairs you want to associate to your environment. For example, <code>"Environment": "Staging"</code>. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services resources</a>.',
          ),
        ),
      ]),
    ),
    WebserverAccessMode: v.optional(
      v.intersect([
        WebserverAccessModeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Apache Airflow <i>Web server</i> access mode. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-networking.html">Apache Airflow access modes</a>.',
          ),
        ),
      ]),
    ),
    WeeklyMaintenanceWindowStart: v.optional(
      v.intersect([
        WeeklyMaintenanceWindowStartSchema,
        v.pipe(
          v.any(),
          v.description(
            'The day and time of the week in Coordinated Universal Time (UTC) 24-hour standard time to start weekly maintenance updates of your environment in the following format: <code>DAY:HH:MM</code>. For example: <code>TUE:03:30</code>. You can specify a start time in 30 minute increments only.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'This section contains the Amazon Managed Workflows for Apache Airflow (MWAA) API reference documentation to create an environment. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/get-started.html">Get started with Amazon Managed Workflows for Apache Airflow</a>.',
  ),
)

export type CreateEnvironmentInput = v.InferOutput<typeof CreateEnvironmentInputSchema>

export const CreateWebLoginTokenRequestSchema = v.partial(v.object({}))

export type CreateWebLoginTokenRequest = v.InferOutput<typeof CreateWebLoginTokenRequestSchema>

export const DeleteEnvironmentInputSchema = v.partial(v.object({}))

export type DeleteEnvironmentInput = v.InferOutput<typeof DeleteEnvironmentInputSchema>

export const GetEnvironmentInputSchema = v.partial(v.object({}))

export type GetEnvironmentInput = v.InferOutput<typeof GetEnvironmentInputSchema>

export const ListEnvironmentsInputMaxResultsIntegerSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(25),
)

export type ListEnvironmentsInputMaxResultsInteger = v.InferOutput<
  typeof ListEnvironmentsInputMaxResultsIntegerSchema
>

export const ListEnvironmentsInputSchema = v.partial(v.object({}))

export type ListEnvironmentsInput = v.InferOutput<typeof ListEnvironmentsInputSchema>

export const ListTagsForResourceInputSchema = v.partial(v.object({}))

export type ListTagsForResourceInput = v.InferOutput<typeof ListTagsForResourceInputSchema>

export const MetricDataSchema = v.array(MetricDatumSchema)

export type MetricData = v.InferOutput<typeof MetricDataSchema>

export const PublishMetricsInputSchema = v.object({
  MetricData: v.intersect([
    MetricDataSchema,
    v.pipe(
      v.any(),
      v.description(
        ' <b>Internal only</b>. Publishes metrics to Amazon CloudWatch. To learn more about the metrics published to Amazon CloudWatch, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/cw-metrics.html">Amazon MWAA performance metrics in Amazon CloudWatch</a>.',
      ),
    ),
  ]),
})

export type PublishMetricsInput = v.InferOutput<typeof PublishMetricsInputSchema>

export const TagKeyListSchema = v.pipe(v.array(TagKeySchema), v.minLength(0), v.maxLength(50))

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const TagResourceInputSchema = v.object({
  Tags: v.intersect([
    TagMapSchema,
    v.pipe(
      v.any(),
      v.description(
        'The key-value tag pairs you want to associate to your environment. For example, <code>"Environment": "Staging"</code>. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services resources</a>.',
      ),
    ),
  ]),
})

export type TagResourceInput = v.InferOutput<typeof TagResourceInputSchema>

export const UntagResourceInputSchema = v.partial(v.object({}))

export type UntagResourceInput = v.InferOutput<typeof UntagResourceInputSchema>

export const UpdateNetworkConfigurationInputSchema = v.pipe(
  v.object({
    SecurityGroupIds: v.intersect([
      SecurityGroupListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of security group IDs. A security group must be attached to the same VPC as the subnets. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/vpc-security.html">Security in your VPC on Amazon MWAA</a>.',
        ),
      ),
    ]),
  }),
  v.description(
    'Defines the VPC networking components used to secure and enable network traffic between the Amazon Web Services resources for your environment. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/networking-about.html">About networking on Amazon MWAA</a>.',
  ),
)

export type UpdateNetworkConfigurationInput = v.InferOutput<
  typeof UpdateNetworkConfigurationInputSchema
>

export const UpdateEnvironmentInputSchema = v.partial(
  v.object({
    AirflowConfigurationOptions: v.intersect([
      AirflowConfigurationOptionsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of key-value pairs containing the Apache Airflow configuration options you want to attach to your environment. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-env-variables.html">Apache Airflow configuration options</a>.',
        ),
      ),
    ]),
    AirflowVersion: v.intersect([
      AirflowVersionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Apache Airflow version for your environment. If no value is specified, defaults to the latest version. Valid values: <code>1.10.12</code>, <code>2.0.2</code>, <code>2.2.2</code>, and <code>2.4.3</code>.',
        ),
      ),
    ]),
    DagS3Path: v.intersect([
      RelativePathSchema,
      v.pipe(
        v.any(),
        v.description(
          'The relative path to the DAGs folder on your Amazon S3 bucket. For example, <code>dags</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-dag-folder.html">Adding or updating DAGs</a>.',
        ),
      ),
    ]),
    EnvironmentClass: v.intersect([
      EnvironmentClassSchema,
      v.pipe(
        v.any(),
        v.description(
          'The environment class type. Valid values: <code>mw1.small</code>, <code>mw1.medium</code>, <code>mw1.large</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/environment-class.html">Amazon MWAA environment class</a>.',
        ),
      ),
    ]),
    ExecutionRoleArn: v.intersect([
      IamRoleArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the execution role in IAM that allows MWAA to access Amazon Web Services resources in your environment. For example, <code>arn:aws:iam::123456789:role/my-execution-role</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/mwaa-create-role.html">Amazon MWAA Execution role</a>.',
        ),
      ),
    ]),
    LoggingConfiguration: v.intersect([
      LoggingConfigurationInputSchema,
      v.pipe(v.any(), v.description('The Apache Airflow log types to send to CloudWatch Logs.')),
    ]),
    MaxWorkers: v.intersect([
      MaxWorkersSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of workers that you want to run in your environment. MWAA scales the number of Apache Airflow workers up to the number you specify in the <code>MaxWorkers</code> field. For example, <code>20</code>. When there are no more tasks running, and no more in the queue, MWAA disposes of the extra workers leaving the one worker that is included with your environment, or the number you specify in <code>MinWorkers</code>.',
        ),
      ),
    ]),
    MinWorkers: v.intersect([
      MinWorkersSchema,
      v.pipe(
        v.any(),
        v.description(
          'The minimum number of workers that you want to run in your environment. MWAA scales the number of Apache Airflow workers up to the number you specify in the <code>MaxWorkers</code> field. When there are no more tasks running, and no more in the queue, MWAA disposes of the extra workers leaving the worker count you specify in the <code>MinWorkers</code> field. For example, <code>2</code>.',
        ),
      ),
    ]),
    NetworkConfiguration: v.intersect([
      UpdateNetworkConfigurationInputSchema,
      v.pipe(
        v.any(),
        v.description(
          'The VPC networking components used to secure and enable network traffic between the Amazon Web Services resources for your environment. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/networking-about.html">About networking on Amazon MWAA</a>.',
        ),
      ),
    ]),
    PluginsS3ObjectVersion: v.intersect([
      S3ObjectVersionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The version of the plugins.zip file on your Amazon S3 bucket. You must specify a version each time a <code>plugins.zip</code> file is updated. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/versioning-workflows.html">How S3 Versioning works</a>.',
        ),
      ),
    ]),
    PluginsS3Path: v.intersect([
      RelativePathSchema,
      v.pipe(
        v.any(),
        v.description(
          'The relative path to the <code>plugins.zip</code> file on your Amazon S3 bucket. For example, <code>plugins.zip</code>. If specified, then the plugins.zip version is required. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-dag-import-plugins.html">Installing custom plugins</a>.',
        ),
      ),
    ]),
    RequirementsS3ObjectVersion: v.intersect([
      S3ObjectVersionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The version of the requirements.txt file on your Amazon S3 bucket. You must specify a version each time a <code>requirements.txt</code> file is updated. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/versioning-workflows.html">How S3 Versioning works</a>.',
        ),
      ),
    ]),
    RequirementsS3Path: v.intersect([
      RelativePathSchema,
      v.pipe(
        v.any(),
        v.description(
          'The relative path to the <code>requirements.txt</code> file on your Amazon S3 bucket. For example, <code>requirements.txt</code>. If specified, then a file version is required. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/working-dags-dependencies.html">Installing Python dependencies</a>.',
        ),
      ),
    ]),
    Schedulers: v.intersect([
      SchedulersSchema,
      v.pipe(
        v.any(),
        v.description(
          'The number of Apache Airflow schedulers to run in your Amazon MWAA environment.',
        ),
      ),
    ]),
    SourceBucketArn: v.intersect([
      S3BucketArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the Amazon S3 bucket where your DAG code and supporting files are stored. For example, <code>arn:aws:s3:::my-airflow-bucket-unique-name</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/mwaa-s3-bucket.html">Create an Amazon S3 bucket for Amazon MWAA</a>.',
        ),
      ),
    ]),
    StartupScriptS3ObjectVersion: v.intersect([
      S3ObjectVersionSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> The version of the startup shell script in your Amazon S3 bucket. You must specify the <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/versioning-workflows.html">version ID</a> that Amazon S3 assigns to the file every time you update the script. </p> <p> Version IDs are Unicode, UTF-8 encoded, URL-ready, opaque strings that are no more than 1,024 bytes long. The following is an example: </p> <p> <code>3sL4kqtJlcpXroDTDmJ+rmSpXd3dIbrHY+MTRCxf3vjVBH40Nr8X8gdRQBpUMLUo</code> </p> <p> For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/using-startup-script.html">Using a startup script</a>. </p>',
        ),
      ),
    ]),
    StartupScriptS3Path: v.intersect([
      RelativePathSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The relative path to the startup shell script in your Amazon S3 bucket. For example, <code>s3://mwaa-environment/startup.sh</code>.</p> <p> Amazon MWAA runs the script as your environment starts, and before running the Apache Airflow process. You can use this script to install dependencies, modify Apache Airflow configuration options, and set environment variables. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/using-startup-script.html">Using a startup script</a>. </p>',
        ),
      ),
    ]),
    WebserverAccessMode: v.intersect([
      WebserverAccessModeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Apache Airflow <i>Web server</i> access mode. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-networking.html">Apache Airflow access modes</a>.',
        ),
      ),
    ]),
    WeeklyMaintenanceWindowStart: v.intersect([
      WeeklyMaintenanceWindowStartSchema,
      v.pipe(
        v.any(),
        v.description(
          'The day and time of the week in Coordinated Universal Time (UTC) 24-hour standard time to start weekly maintenance updates of your environment in the following format: <code>DAY:HH:MM</code>. For example: <code>TUE:03:30</code>. You can specify a start time in 30 minute increments only.',
        ),
      ),
    ]),
  }),
)

export type UpdateEnvironmentInput = v.InferOutput<typeof UpdateEnvironmentInputSchema>

export const XAmzContentSha256ParamsSchema = v.string()
export const XAmzDateParamsSchema = v.string()
export const XAmzAlgorithmParamsSchema = v.string()
export const XAmzCredentialParamsSchema = v.string()
export const XAmzSecurityTokenParamsSchema = v.string()
export const XAmzSignatureParamsSchema = v.string()
export const XAmzSignedHeadersParamsSchema = v.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postClitokenNameHandler = defineHandler({
  param: v.object({
    Name: v.pipe(
      v.string(),
      v.regex(/^[a-zA-Z][0-9a-zA-Z-_]*$/),
      v.minCodePoints(1),
      v.maxCodePoints(80),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: CreateCliTokenResponseSchema,
})

export const getEnvironmentsNameHandler = defineHandler({
  param: v.object({
    Name: v.pipe(
      v.string(),
      v.regex(/^[a-zA-Z][0-9a-zA-Z-_]*$/),
      v.minCodePoints(1),
      v.maxCodePoints(80),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetEnvironmentOutputSchema,
})

export const putEnvironmentsNameHandler = defineHandler({
  param: v.object({
    Name: v.pipe(
      v.string(),
      v.regex(/^[a-zA-Z][0-9a-zA-Z-_]*$/),
      v.minCodePoints(1),
      v.maxCodePoints(80),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    AirflowConfigurationOptions: v.optional(
      v.pipe(
        v.record(v.string(), ConfigValueSchema),
        v.description(
          'A list of key-value pairs containing the Apache Airflow configuration options you want to attach to your environment. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-env-variables.html">Apache Airflow configuration options</a>.',
        ),
      ),
    ),
    AirflowVersion: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[0-9a-z.]+$/), v.minCodePoints(1), v.maxCodePoints(32)),
        v.description(
          'The Apache Airflow version for your environment. If no value is specified, it defaults to the latest version. Valid values: <code>1.10.12</code>, <code>2.0.2</code>, <code>2.2.2</code>, and <code>2.4.3</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/airflow-versions.html">Apache Airflow versions on Amazon Managed Workflows for Apache Airflow (MWAA)</a>.',
        ),
      ),
    ),
    DagS3Path: v.pipe(
      v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(1024)),
      v.description(
        'The relative path to the DAGs folder on your Amazon S3 bucket. For example, <code>dags</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-dag-folder.html">Adding or updating DAGs</a>.',
      ),
    ),
    EnvironmentClass: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
        v.description(
          'The environment class type. Valid values: <code>mw1.small</code>, <code>mw1.medium</code>, <code>mw1.large</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/environment-class.html">Amazon MWAA environment class</a>.',
        ),
      ),
    ),
    ExecutionRoleArn: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^arn:aws(-[a-z]+)?:iam::\d{12}:role\/?[a-zA-Z_0-9+=,.@\-_\/]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(1224),
      ),
      v.description(
        'The Amazon Resource Name (ARN) of the execution role for your environment. An execution role is an Amazon Web Services Identity and Access Management (IAM) role that grants MWAA permission to access Amazon Web Services services and resources used by your environment. For example, <code>arn:aws:iam::123456789:role/my-execution-role</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/mwaa-create-role.html">Amazon MWAA Execution role</a>.',
      ),
    ),
    KmsKey: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(((arn:aws(-[a-z]+)?:kms:[a-z]{2}-[a-z]+-\d:\d+:)?key\/)?[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}|(arn:aws(-[a-z]+)?:kms:[a-z]{2}-[a-z]+-\d:\d+:)?alias\/.+)$/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(1224),
        ),
        v.description(
          'The Amazon Web Services Key Management Service (KMS) key to encrypt the data in your environment. You can use an Amazon Web Services owned CMK, or a Customer managed CMK (advanced). For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/create-environment.html">Create an Amazon MWAA environment</a>.',
        ),
      ),
    ),
    LoggingConfiguration: v.optional(
      v.pipe(
        v.partial(
          v.object({
            DagProcessingLogs: v.intersect([
              ModuleLoggingConfigurationInputSchema,
              v.pipe(
                v.any(),
                v.description('Publishes Airflow DAG processing logs to CloudWatch Logs.'),
              ),
            ]),
            SchedulerLogs: v.intersect([
              ModuleLoggingConfigurationInputSchema,
              v.pipe(
                v.any(),
                v.description('Publishes Airflow scheduler logs to CloudWatch Logs.'),
              ),
            ]),
            TaskLogs: v.intersect([
              ModuleLoggingConfigurationInputSchema,
              v.pipe(v.any(), v.description('Publishes Airflow task logs to CloudWatch Logs.')),
            ]),
            WebserverLogs: v.intersect([
              ModuleLoggingConfigurationInputSchema,
              v.pipe(
                v.any(),
                v.description('Publishes Airflow web server logs to CloudWatch Logs.'),
              ),
            ]),
            WorkerLogs: v.intersect([
              ModuleLoggingConfigurationInputSchema,
              v.pipe(v.any(), v.description('Publishes Airflow worker logs to CloudWatch Logs.')),
            ]),
          }),
        ),
        v.description('Defines the Apache Airflow log types to send to CloudWatch Logs.'),
      ),
    ),
    MaxWorkers: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description(
          'The maximum number of workers that you want to run in your environment. MWAA scales the number of Apache Airflow workers up to the number you specify in the <code>MaxWorkers</code> field. For example, <code>20</code>. When there are no more tasks running, and no more in the queue, MWAA disposes of the extra workers leaving the one worker that is included with your environment, or the number you specify in <code>MinWorkers</code>.',
        ),
      ),
    ),
    MinWorkers: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description(
          'The minimum number of workers that you want to run in your environment. MWAA scales the number of Apache Airflow workers up to the number you specify in the <code>MaxWorkers</code> field. When there are no more tasks running, and no more in the queue, MWAA disposes of the extra workers leaving the worker count you specify in the <code>MinWorkers</code> field. For example, <code>2</code>.',
        ),
      ),
    ),
    NetworkConfiguration: v.pipe(
      v.partial(
        v.object({
          SecurityGroupIds: v.intersect([
            SecurityGroupListSchema,
            v.pipe(
              v.any(),
              v.description(
                'A list of security group IDs. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/vpc-security.html">Security in your VPC on Amazon MWAA</a>.',
              ),
            ),
          ]),
          SubnetIds: v.intersect([
            SubnetListSchema,
            v.pipe(
              v.any(),
              v.description(
                'A list of subnet IDs. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/networking-about.html">About networking on Amazon MWAA</a>.',
              ),
            ),
          ]),
        }),
      ),
      v.description(
        'Describes the VPC networking components used to secure and enable network traffic between the Amazon Web Services resources for your environment. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/networking-about.html">About networking on Amazon MWAA</a>.',
      ),
    ),
    PluginsS3ObjectVersion: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
        v.description(
          'The version of the plugins.zip file on your Amazon S3 bucket. You must specify a version each time a plugins.zip file is updated. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/versioning-workflows.html">How S3 Versioning works</a>.',
        ),
      ),
    ),
    PluginsS3Path: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(1024)),
        v.description(
          'The relative path to the <code>plugins.zip</code> file on your Amazon S3 bucket. For example, <code>plugins.zip</code>. If specified, then the <code>plugins.zip</code> version is required. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-dag-import-plugins.html">Installing custom plugins</a>.',
        ),
      ),
    ),
    RequirementsS3ObjectVersion: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
        v.description(
          'The version of the <code>requirements.txt</code> file on your Amazon S3 bucket. You must specify a version each time a requirements.txt file is updated. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/versioning-workflows.html">How S3 Versioning works</a>.',
        ),
      ),
    ),
    RequirementsS3Path: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(1024)),
        v.description(
          'The relative path to the <code>requirements.txt</code> file on your Amazon S3 bucket. For example, <code>requirements.txt</code>. If specified, then a version is required. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/working-dags-dependencies.html">Installing Python dependencies</a>.',
        ),
      ),
    ),
    Schedulers: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.maxValue(5)),
        v.description(
          '<p>The number of Apache Airflow schedulers to run in your environment. Valid values:</p> <ul> <li> <p>v2 - Accepts between 2 to 5. Defaults to 2.</p> </li> <li> <p>v1 - Accepts 1.</p> </li> </ul>',
        ),
      ),
    ),
    SourceBucketArn: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^arn:aws(-[a-z]+)?:s3:::[a-z0-9.\-]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(1224),
      ),
      v.description(
        'The Amazon Resource Name (ARN) of the Amazon S3 bucket where your DAG code and supporting files are stored. For example, <code>arn:aws:s3:::my-airflow-bucket-unique-name</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/mwaa-s3-bucket.html">Create an Amazon S3 bucket for Amazon MWAA</a>.',
      ),
    ),
    StartupScriptS3ObjectVersion: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
        v.description(
          '<p>The version of the startup shell script in your Amazon S3 bucket. You must specify the <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/versioning-workflows.html">version ID</a> that Amazon S3 assigns to the file every time you update the script. </p> <p> Version IDs are Unicode, UTF-8 encoded, URL-ready, opaque strings that are no more than 1,024 bytes long. The following is an example: </p> <p> <code>3sL4kqtJlcpXroDTDmJ+rmSpXd3dIbrHY+MTRCxf3vjVBH40Nr8X8gdRQBpUMLUo</code> </p> <p> For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/using-startup-script.html">Using a startup script</a>. </p>',
        ),
      ),
    ),
    StartupScriptS3Path: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(1024)),
        v.description(
          '<p>The relative path to the startup shell script in your Amazon S3 bucket. For example, <code>s3://mwaa-environment/startup.sh</code>.</p> <p> Amazon MWAA runs the script as your environment starts, and before running the Apache Airflow process. You can use this script to install dependencies, modify Apache Airflow configuration options, and set environment variables. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/using-startup-script.html">Using a startup script</a>. </p>',
        ),
      ),
    ),
    Tags: v.optional(
      v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description(
          'The key-value tag pairs you want to associate to your environment. For example, <code>"Environment": "Staging"</code>. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services resources</a>.',
        ),
      ),
    ),
    WebserverAccessMode: v.optional(
      v.pipe(
        v.picklist(['PRIVATE_ONLY', 'PUBLIC_ONLY']),
        v.description(
          'The Apache Airflow <i>Web server</i> access mode. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-networking.html">Apache Airflow access modes</a>.',
        ),
      ),
    ),
    WeeklyMaintenanceWindowStart: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/(MON|TUE|WED|THU|FRI|SAT|SUN):([01]\d|2[0-3]):(00|30)/),
          v.minCodePoints(1),
          v.maxCodePoints(9),
        ),
        v.description(
          'The day and time of the week in Coordinated Universal Time (UTC) 24-hour standard time to start weekly maintenance updates of your environment in the following format: <code>DAY:HH:MM</code>. For example: <code>TUE:03:30</code>. You can specify a start time in 30 minute increments only.',
        ),
      ),
    ),
  }),
  response: CreateEnvironmentOutputSchema,
})

export const deleteEnvironmentsNameHandler = defineHandler({
  param: v.object({
    Name: v.pipe(
      v.string(),
      v.regex(/^[a-zA-Z][0-9a-zA-Z-_]*$/),
      v.minCodePoints(1),
      v.maxCodePoints(80),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DeleteEnvironmentOutputSchema,
})

export const patchEnvironmentsNameHandler = defineHandler({
  param: v.object({
    Name: v.pipe(
      v.string(),
      v.regex(/^[a-zA-Z][0-9a-zA-Z-_]*$/),
      v.minCodePoints(1),
      v.maxCodePoints(80),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      AirflowConfigurationOptions: v.pipe(
        v.record(v.string(), ConfigValueSchema),
        v.description(
          'A list of key-value pairs containing the Apache Airflow configuration options you want to attach to your environment. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-env-variables.html">Apache Airflow configuration options</a>.',
        ),
      ),
      AirflowVersion: v.pipe(
        v.pipe(v.string(), v.regex(/^[0-9a-z.]+$/), v.minCodePoints(1), v.maxCodePoints(32)),
        v.description(
          'The Apache Airflow version for your environment. If no value is specified, defaults to the latest version. Valid values: <code>1.10.12</code>, <code>2.0.2</code>, <code>2.2.2</code>, and <code>2.4.3</code>.',
        ),
      ),
      DagS3Path: v.pipe(
        v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(1024)),
        v.description(
          'The relative path to the DAGs folder on your Amazon S3 bucket. For example, <code>dags</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-dag-folder.html">Adding or updating DAGs</a>.',
        ),
      ),
      EnvironmentClass: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
        v.description(
          'The environment class type. Valid values: <code>mw1.small</code>, <code>mw1.medium</code>, <code>mw1.large</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/environment-class.html">Amazon MWAA environment class</a>.',
        ),
      ),
      ExecutionRoleArn: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^arn:aws(-[a-z]+)?:iam::\d{12}:role\/?[a-zA-Z_0-9+=,.@\-_\/]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(1224),
        ),
        v.description(
          'The Amazon Resource Name (ARN) of the execution role in IAM that allows MWAA to access Amazon Web Services resources in your environment. For example, <code>arn:aws:iam::123456789:role/my-execution-role</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/mwaa-create-role.html">Amazon MWAA Execution role</a>.',
        ),
      ),
      LoggingConfiguration: v.pipe(
        v.partial(
          v.object({
            DagProcessingLogs: v.intersect([
              ModuleLoggingConfigurationInputSchema,
              v.pipe(
                v.any(),
                v.description('Publishes Airflow DAG processing logs to CloudWatch Logs.'),
              ),
            ]),
            SchedulerLogs: v.intersect([
              ModuleLoggingConfigurationInputSchema,
              v.pipe(
                v.any(),
                v.description('Publishes Airflow scheduler logs to CloudWatch Logs.'),
              ),
            ]),
            TaskLogs: v.intersect([
              ModuleLoggingConfigurationInputSchema,
              v.pipe(v.any(), v.description('Publishes Airflow task logs to CloudWatch Logs.')),
            ]),
            WebserverLogs: v.intersect([
              ModuleLoggingConfigurationInputSchema,
              v.pipe(
                v.any(),
                v.description('Publishes Airflow web server logs to CloudWatch Logs.'),
              ),
            ]),
            WorkerLogs: v.intersect([
              ModuleLoggingConfigurationInputSchema,
              v.pipe(v.any(), v.description('Publishes Airflow worker logs to CloudWatch Logs.')),
            ]),
          }),
        ),
        v.description('Defines the Apache Airflow log types to send to CloudWatch Logs.'),
      ),
      MaxWorkers: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description(
          'The maximum number of workers that you want to run in your environment. MWAA scales the number of Apache Airflow workers up to the number you specify in the <code>MaxWorkers</code> field. For example, <code>20</code>. When there are no more tasks running, and no more in the queue, MWAA disposes of the extra workers leaving the one worker that is included with your environment, or the number you specify in <code>MinWorkers</code>.',
        ),
      ),
      MinWorkers: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description(
          'The minimum number of workers that you want to run in your environment. MWAA scales the number of Apache Airflow workers up to the number you specify in the <code>MaxWorkers</code> field. When there are no more tasks running, and no more in the queue, MWAA disposes of the extra workers leaving the worker count you specify in the <code>MinWorkers</code> field. For example, <code>2</code>.',
        ),
      ),
      NetworkConfiguration: v.pipe(
        v.partial(
          v.object({
            SecurityGroupIds: v.intersect([
              SecurityGroupListSchema,
              v.pipe(
                v.any(),
                v.description(
                  'A list of security group IDs. A security group must be attached to the same VPC as the subnets. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/vpc-security.html">Security in your VPC on Amazon MWAA</a>.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Defines the VPC networking components used to secure and enable network traffic between the Amazon Web Services resources for your environment. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/networking-about.html">About networking on Amazon MWAA</a>.',
        ),
      ),
      PluginsS3ObjectVersion: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
        v.description(
          'The version of the plugins.zip file on your Amazon S3 bucket. You must specify a version each time a <code>plugins.zip</code> file is updated. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/versioning-workflows.html">How S3 Versioning works</a>.',
        ),
      ),
      PluginsS3Path: v.pipe(
        v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(1024)),
        v.description(
          'The relative path to the <code>plugins.zip</code> file on your Amazon S3 bucket. For example, <code>plugins.zip</code>. If specified, then the plugins.zip version is required. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-dag-import-plugins.html">Installing custom plugins</a>.',
        ),
      ),
      RequirementsS3ObjectVersion: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
        v.description(
          'The version of the requirements.txt file on your Amazon S3 bucket. You must specify a version each time a <code>requirements.txt</code> file is updated. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/versioning-workflows.html">How S3 Versioning works</a>.',
        ),
      ),
      RequirementsS3Path: v.pipe(
        v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(1024)),
        v.description(
          'The relative path to the <code>requirements.txt</code> file on your Amazon S3 bucket. For example, <code>requirements.txt</code>. If specified, then a file version is required. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/working-dags-dependencies.html">Installing Python dependencies</a>.',
        ),
      ),
      Schedulers: v.pipe(
        v.pipe(v.number(), v.integer(), v.maxValue(5)),
        v.description(
          'The number of Apache Airflow schedulers to run in your Amazon MWAA environment.',
        ),
      ),
      SourceBucketArn: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^arn:aws(-[a-z]+)?:s3:::[a-z0-9.\-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(1224),
        ),
        v.description(
          'The Amazon Resource Name (ARN) of the Amazon S3 bucket where your DAG code and supporting files are stored. For example, <code>arn:aws:s3:::my-airflow-bucket-unique-name</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/mwaa-s3-bucket.html">Create an Amazon S3 bucket for Amazon MWAA</a>.',
        ),
      ),
      StartupScriptS3ObjectVersion: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
        v.description(
          '<p> The version of the startup shell script in your Amazon S3 bucket. You must specify the <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/versioning-workflows.html">version ID</a> that Amazon S3 assigns to the file every time you update the script. </p> <p> Version IDs are Unicode, UTF-8 encoded, URL-ready, opaque strings that are no more than 1,024 bytes long. The following is an example: </p> <p> <code>3sL4kqtJlcpXroDTDmJ+rmSpXd3dIbrHY+MTRCxf3vjVBH40Nr8X8gdRQBpUMLUo</code> </p> <p> For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/using-startup-script.html">Using a startup script</a>. </p>',
        ),
      ),
      StartupScriptS3Path: v.pipe(
        v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(1024)),
        v.description(
          '<p>The relative path to the startup shell script in your Amazon S3 bucket. For example, <code>s3://mwaa-environment/startup.sh</code>.</p> <p> Amazon MWAA runs the script as your environment starts, and before running the Apache Airflow process. You can use this script to install dependencies, modify Apache Airflow configuration options, and set environment variables. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/using-startup-script.html">Using a startup script</a>. </p>',
        ),
      ),
      WebserverAccessMode: v.pipe(
        v.picklist(['PRIVATE_ONLY', 'PUBLIC_ONLY']),
        v.description(
          'The Apache Airflow <i>Web server</i> access mode. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-networking.html">Apache Airflow access modes</a>.',
        ),
      ),
      WeeklyMaintenanceWindowStart: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/(MON|TUE|WED|THU|FRI|SAT|SUN):([01]\d|2[0-3]):(00|30)/),
          v.minCodePoints(1),
          v.maxCodePoints(9),
        ),
        v.description(
          'The day and time of the week in Coordinated Universal Time (UTC) 24-hour standard time to start weekly maintenance updates of your environment in the following format: <code>DAY:HH:MM</code>. For example: <code>TUE:03:30</code>. You can specify a start time in 30 minute increments only.',
        ),
      ),
    }),
  ),
  response: UpdateEnvironmentOutputSchema,
})

export const getEnvironmentsHandler = defineHandler({
  query: v.partial(
    v.object({
      MaxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 25 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(25),
      ),
      NextToken: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(2048)),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListEnvironmentsOutputSchema,
})

export const postWebtokenNameHandler = defineHandler({
  param: v.object({
    Name: v.pipe(
      v.string(),
      v.regex(/^[a-zA-Z][0-9a-zA-Z-_]*$/),
      v.minCodePoints(1),
      v.maxCodePoints(80),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: CreateWebLoginTokenResponseSchema,
})

export const getTagsResourceArnHandler = defineHandler({
  param: v.object({
    ResourceArn: v.pipe(
      v.string(),
      v.regex(/^arn:aws(-[a-z]+)?:airflow:[a-z0-9\-]+:\d{12}:environment\/\w+/),
      v.minCodePoints(1),
      v.maxCodePoints(1224),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListTagsForResourceOutputSchema,
})

export const postTagsResourceArnHandler = defineHandler({
  param: v.object({
    ResourceArn: v.pipe(
      v.string(),
      v.regex(/^arn:aws(-[a-z]+)?:airflow:[a-z0-9\-]+:\d{12}:environment\/\w+/),
      v.minCodePoints(1),
      v.maxCodePoints(1224),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    Tags: v.pipe(
      v.record(v.string(), TagValueSchema),
      v.description(
        'The key-value tag pairs you want to associate to your environment. For example, <code>"Environment": "Staging"</code>. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services resources</a>.',
      ),
    ),
  }),
  response: TagResourceOutputSchema,
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: v.object({
    ResourceArn: v.pipe(
      v.string(),
      v.regex(/^arn:aws(-[a-z]+)?:airflow:[a-z0-9\-]+:\d{12}:environment\/\w+/),
      v.minCodePoints(1),
      v.maxCodePoints(1224),
    ),
  }),
  query: v.object({
    tagKeys: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(TagKeySchema),
      v.minLength(0),
      v.maxLength(50),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: UntagResourceOutputSchema,
})

export const postMetricsEnvironmentsEnvironmentNameHandler = defineHandler({
  param: v.object({
    EnvironmentName: v.pipe(
      v.string(),
      v.regex(/^[a-zA-Z][0-9a-zA-Z-_]*$/),
      v.minCodePoints(1),
      v.maxCodePoints(80),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    MetricData: v.pipe(
      v.array(MetricDatumSchema),
      v.description(
        ' <b>Internal only</b>. Publishes metrics to Amazon CloudWatch. To learn more about the metrics published to Amazon CloudWatch, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/cw-metrics.html">Amazon MWAA performance metrics in Amazon CloudWatch</a>.',
      ),
    ),
  }),
  response: PublishMetricsOutputSchema,
})
