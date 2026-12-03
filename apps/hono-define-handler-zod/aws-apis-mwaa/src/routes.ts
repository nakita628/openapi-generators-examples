import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const TokenSchema = z.string()

export type Token = z.infer<typeof TokenSchema>

export const HostnameSchema = z
  .string()
  .regex(
    /^(([a-zA-Z0-9]|[a-zA-Z0-9][a-zA-Z0-9\-]*[a-zA-Z0-9])\.)*([A-Za-z0-9]|[A-Za-z0-9][A-Za-z0-9\-]*[A-Za-z0-9])$/,
  )
  .min(1)
  .max(255)

export type Hostname = z.infer<typeof HostnameSchema>

export const CreateCliTokenResponseSchema = z.object({
  CliToken: z
    .intersection(TokenSchema, z.any().meta({ description: 'An Airflow CLI login token.' }))
    .exactOptional(),
  WebServerHostname: z
    .intersection(
      HostnameSchema,
      z.any().meta({ description: 'The Airflow web server hostname for the environment.' }),
    )
    .exactOptional(),
})

export type CreateCliTokenResponse = z.infer<typeof CreateCliTokenResponseSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const EnvironmentArnSchema = z
  .string()
  .regex(/^arn:aws(-[a-z]+)?:airflow:[a-z0-9\-]+:\d{12}:environment\/\w+/)
  .min(1)
  .max(1224)

export type EnvironmentArn = z.infer<typeof EnvironmentArnSchema>

export const CreateEnvironmentOutputSchema = z.object({
  Arn: z
    .intersection(
      EnvironmentArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) returned in the response for the environment.',
        }),
    )
    .exactOptional(),
})

export type CreateEnvironmentOutput = z.infer<typeof CreateEnvironmentOutputSchema>

export const ConfigValueSchema = z
  .string()
  .regex(/^[ -~]+$/)
  .min(1)
  .max(65536)

export type ConfigValue = z.infer<typeof ConfigValueSchema>

export const LoggingEnabledSchema = z.boolean()

export type LoggingEnabled = z.infer<typeof LoggingEnabledSchema>

export const LoggingLevelSchema = z.enum(['CRITICAL', 'ERROR', 'WARNING', 'INFO', 'DEBUG'])

export type LoggingLevel = z.infer<typeof LoggingLevelSchema>

export const ModuleLoggingConfigurationInputSchema = z
  .object({
    Enabled: z.intersection(
      LoggingEnabledSchema,
      z
        .any()
        .meta({
          description:
            'Indicates whether to enable the Apache Airflow log type (e.g. <code>DagProcessingLogs</code>).',
        }),
    ),
    LogLevel: z.intersection(
      LoggingLevelSchema,
      z
        .any()
        .meta({
          description:
            'Defines the Apache Airflow log level (e.g. <code>INFO</code>) to send to CloudWatch Logs.',
        }),
    ),
  })
  .meta({
    description:
      'Enables the Apache Airflow log type (e.g. <code>DagProcessingLogs</code>) and defines the log level to send to CloudWatch Logs (e.g. <code>INFO</code>).',
  })

export type ModuleLoggingConfigurationInput = z.infer<typeof ModuleLoggingConfigurationInputSchema>

export const SecurityGroupIdSchema = z
  .string()
  .regex(/^sg-[a-zA-Z0-9\-._]+$/)
  .min(1)
  .max(1024)

export type SecurityGroupId = z.infer<typeof SecurityGroupIdSchema>

export const SecurityGroupListSchema = z.array(SecurityGroupIdSchema).min(1).max(5)

export type SecurityGroupList = z.infer<typeof SecurityGroupListSchema>

export const SubnetIdSchema = z
  .string()
  .regex(/^subnet-[a-zA-Z0-9\-._]+$/)
  .min(1)
  .max(1024)

export type SubnetId = z.infer<typeof SubnetIdSchema>

export const SubnetListSchema = z.array(SubnetIdSchema).length(2)

export type SubnetList = z.infer<typeof SubnetListSchema>

export const TagValueSchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(1)
  .max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const ValidationExceptionSchema = z.any()

export type ValidationException = z.infer<typeof ValidationExceptionSchema>

export const InternalServerExceptionSchema = z.any()

export type InternalServerException = z.infer<typeof InternalServerExceptionSchema>

export const CreateWebLoginTokenResponseSchema = z.object({
  WebServerHostname: z
    .intersection(
      HostnameSchema,
      z.any().meta({ description: 'The Airflow web server hostname for the environment.' }),
    )
    .exactOptional(),
  WebToken: z
    .intersection(TokenSchema, z.any().meta({ description: 'An Airflow web server login token.' }))
    .exactOptional(),
})

export type CreateWebLoginTokenResponse = z.infer<typeof CreateWebLoginTokenResponseSchema>

export const AccessDeniedExceptionSchema = z.any()

export type AccessDeniedException = z.infer<typeof AccessDeniedExceptionSchema>

export const DeleteEnvironmentOutputSchema = z.object({})

export type DeleteEnvironmentOutput = z.infer<typeof DeleteEnvironmentOutputSchema>

export const AirflowConfigurationOptionsSchema = z.record(z.string(), ConfigValueSchema)

export type AirflowConfigurationOptions = z.infer<typeof AirflowConfigurationOptionsSchema>

export const AirflowVersionSchema = z
  .string()
  .regex(/^[0-9a-z.]+$/)
  .min(1)
  .max(32)

export type AirflowVersion = z.infer<typeof AirflowVersionSchema>

export const CreatedAtSchema = z.iso.datetime({ offset: true })

export type CreatedAt = z.infer<typeof CreatedAtSchema>

export const RelativePathSchema = z.string().regex(/.*/).min(1).max(1024)

export type RelativePath = z.infer<typeof RelativePathSchema>

export const EnvironmentClassSchema = z.string().min(1).max(1024)

export type EnvironmentClass = z.infer<typeof EnvironmentClassSchema>

export const IamRoleArnSchema = z
  .string()
  .regex(/^arn:aws(-[a-z]+)?:iam::\d{12}:role\/?[a-zA-Z_0-9+=,.@\-_\/]+$/)
  .min(1)
  .max(1224)

export type IamRoleArn = z.infer<typeof IamRoleArnSchema>

export const KmsKeySchema = z
  .string()
  .regex(
    /^(((arn:aws(-[a-z]+)?:kms:[a-z]{2}-[a-z]+-\d:\d+:)?key\/)?[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}|(arn:aws(-[a-z]+)?:kms:[a-z]{2}-[a-z]+-\d:\d+:)?alias\/.+)$/,
  )
  .min(1)
  .max(1224)

export type KmsKey = z.infer<typeof KmsKeySchema>

export const UpdateCreatedAtSchema = z.iso.datetime({ offset: true })

export type UpdateCreatedAt = z.infer<typeof UpdateCreatedAtSchema>

export const ErrorCodeSchema = z.string()

export type ErrorCode = z.infer<typeof ErrorCodeSchema>

export const ErrorMessageSchema = z.string().regex(/^.+$/).min(1).max(1024)

export type ErrorMessage = z.infer<typeof ErrorMessageSchema>

export const UpdateErrorSchema = z
  .object({
    ErrorCode: z
      .intersection(
        ErrorCodeSchema,
        z
          .any()
          .meta({
            description: 'The error code that corresponds to the error with the last update.',
          }),
      )
      .exactOptional(),
    ErrorMessage: z
      .intersection(
        ErrorMessageSchema,
        z.any().meta({ description: 'The error message that corresponds to the error code.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Describes the error(s) encountered with the last update of the environment.',
  })

export type UpdateError = z.infer<typeof UpdateErrorSchema>

export const UpdateSourceSchema = z.string().regex(/^.+$/).min(1).max(256)

export type UpdateSource = z.infer<typeof UpdateSourceSchema>

export const UpdateStatusSchema = z.enum(['SUCCESS', 'PENDING', 'FAILED'])

export type UpdateStatus = z.infer<typeof UpdateStatusSchema>

export const LastUpdateSchema = z
  .object({
    CreatedAt: z
      .intersection(
        UpdateCreatedAtSchema,
        z.any().meta({ description: 'The day and time of the last update on the environment.' }),
      )
      .exactOptional(),
    Error: z
      .intersection(
        UpdateErrorSchema,
        z
          .any()
          .meta({
            description:
              'The error that was encountered during the last update of the environment.',
          }),
      )
      .exactOptional(),
    Source: z
      .intersection(
        UpdateSourceSchema,
        z
          .any()
          .meta({
            description:
              'The source of the last update to the environment. Includes internal processes by Amazon MWAA, such as an environment maintenance update.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        UpdateStatusSchema,
        z.any().meta({ description: 'The status of the last update on the environment.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the status of the last update on the environment, and any errors that were encountered.',
  })

export type LastUpdate = z.infer<typeof LastUpdateSchema>

export const CloudWatchLogGroupArnSchema = z
  .string()
  .regex(/^arn:aws(-[a-z]+)?:logs:[a-z0-9\-]+:\d{12}:log-group:\w+/)
  .min(1)
  .max(1224)

export type CloudWatchLogGroupArn = z.infer<typeof CloudWatchLogGroupArnSchema>

export const ModuleLoggingConfigurationSchema = z
  .object({
    CloudWatchLogGroupArn: z
      .intersection(
        CloudWatchLogGroupArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) for the CloudWatch Logs group where the Apache Airflow log type (e.g. <code>DagProcessingLogs</code>) is published. For example, <code>arn:aws:logs:us-east-1:123456789012:log-group:airflow-MyMWAAEnvironment-MwaaEnvironment-DAGProcessing:*</code>.',
          }),
      )
      .exactOptional(),
    Enabled: z
      .intersection(
        LoggingEnabledSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether the Apache Airflow log type (e.g. <code>DagProcessingLogs</code>) is enabled.',
          }),
      )
      .exactOptional(),
    LogLevel: z
      .intersection(
        LoggingLevelSchema,
        z
          .any()
          .meta({
            description:
              'The Apache Airflow log level for the log type (e.g. <code>DagProcessingLogs</code>). ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the Apache Airflow log details for the log type (e.g. <code>DagProcessingLogs</code>).',
  })

export type ModuleLoggingConfiguration = z.infer<typeof ModuleLoggingConfigurationSchema>

export const LoggingConfigurationSchema = z
  .object({
    DagProcessingLogs: z
      .intersection(
        ModuleLoggingConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The Airflow DAG processing logs published to CloudWatch Logs and the log level.',
          }),
      )
      .exactOptional(),
    SchedulerLogs: z
      .intersection(
        ModuleLoggingConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The Airflow scheduler logs published to CloudWatch Logs and the log level.',
          }),
      )
      .exactOptional(),
    TaskLogs: z
      .intersection(
        ModuleLoggingConfigurationSchema,
        z
          .any()
          .meta({
            description: 'The Airflow task logs published to CloudWatch Logs and the log level.',
          }),
      )
      .exactOptional(),
    WebserverLogs: z
      .intersection(
        ModuleLoggingConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The Airflow web server logs published to CloudWatch Logs and the log level.',
          }),
      )
      .exactOptional(),
    WorkerLogs: z
      .intersection(
        ModuleLoggingConfigurationSchema,
        z
          .any()
          .meta({
            description: 'The Airflow worker logs published to CloudWatch Logs and the log level.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Describes the Apache Airflow log types that are published to CloudWatch Logs.',
  })

export type LoggingConfiguration = z.infer<typeof LoggingConfigurationSchema>

export const MaxWorkersSchema = z.int().min(1)

export type MaxWorkers = z.infer<typeof MaxWorkersSchema>

export const MinWorkersSchema = z.int().min(1)

export type MinWorkers = z.infer<typeof MinWorkersSchema>

export const EnvironmentNameSchema = z
  .string()
  .regex(/^[a-zA-Z][0-9a-zA-Z-_]*$/)
  .min(1)
  .max(80)

export type EnvironmentName = z.infer<typeof EnvironmentNameSchema>

export const NetworkConfigurationSchema = z
  .object({
    SecurityGroupIds: z
      .intersection(
        SecurityGroupListSchema,
        z
          .any()
          .meta({
            description:
              'A list of security group IDs. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/vpc-security.html">Security in your VPC on Amazon MWAA</a>.',
          }),
      )
      .exactOptional(),
    SubnetIds: z
      .intersection(
        SubnetListSchema,
        z
          .any()
          .meta({
            description:
              'A list of subnet IDs. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/networking-about.html">About networking on Amazon MWAA</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the VPC networking components used to secure and enable network traffic between the Amazon Web Services resources for your environment. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/networking-about.html">About networking on Amazon MWAA</a>.',
  })

export type NetworkConfiguration = z.infer<typeof NetworkConfigurationSchema>

export const S3ObjectVersionSchema = z.string().min(1).max(1024)

export type S3ObjectVersion = z.infer<typeof S3ObjectVersionSchema>

export const SchedulersSchema = z.int().max(5)

export type Schedulers = z.infer<typeof SchedulersSchema>

export const S3BucketArnSchema = z
  .string()
  .regex(/^arn:aws(-[a-z]+)?:s3:::[a-z0-9.\-]+$/)
  .min(1)
  .max(1224)

export type S3BucketArn = z.infer<typeof S3BucketArnSchema>

export const StringSchema = z.string()

export type String = z.infer<typeof StringSchema>

export const EnvironmentStatusSchema = z.enum([
  'CREATING',
  'CREATE_FAILED',
  'AVAILABLE',
  'UPDATING',
  'DELETING',
  'DELETED',
  'UNAVAILABLE',
  'UPDATE_FAILED',
])

export type EnvironmentStatus = z.infer<typeof EnvironmentStatusSchema>

export const TagMapSchema = z.record(z.string(), TagValueSchema)

export type TagMap = z.infer<typeof TagMapSchema>

export const WebserverAccessModeSchema = z.enum(['PRIVATE_ONLY', 'PUBLIC_ONLY'])

export type WebserverAccessMode = z.infer<typeof WebserverAccessModeSchema>

export const WebserverUrlSchema = z
  .string()
  .regex(/^https:\/\/.+$/)
  .min(1)
  .max(256)

export type WebserverUrl = z.infer<typeof WebserverUrlSchema>

export const WeeklyMaintenanceWindowStartSchema = z
  .string()
  .regex(/(MON|TUE|WED|THU|FRI|SAT|SUN):([01]\d|2[0-3]):(00|30)/)
  .min(1)
  .max(9)

export type WeeklyMaintenanceWindowStart = z.infer<typeof WeeklyMaintenanceWindowStartSchema>

export const EnvironmentSchema = z
  .object({
    AirflowConfigurationOptions: z
      .intersection(
        AirflowConfigurationOptionsSchema,
        z
          .any()
          .meta({
            description:
              'A list of key-value pairs containing the Apache Airflow configuration options attached to your environment. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-env-variables.html">Apache Airflow configuration options</a>.',
          }),
      )
      .exactOptional(),
    AirflowVersion: z
      .intersection(
        AirflowVersionSchema,
        z
          .any()
          .meta({
            description:
              'The Apache Airflow version on your environment. Valid values: <code>1.10.12</code>, <code>2.0.2</code>, <code>2.2.2</code>, and <code>2.4.3</code>.',
          }),
      )
      .exactOptional(),
    Arn: z
      .intersection(
        EnvironmentArnSchema,
        z
          .any()
          .meta({ description: 'The Amazon Resource Name (ARN) of the Amazon MWAA environment.' }),
      )
      .exactOptional(),
    CreatedAt: z
      .intersection(
        CreatedAtSchema,
        z.any().meta({ description: 'The day and time the environment was created.' }),
      )
      .exactOptional(),
    DagS3Path: z
      .intersection(
        RelativePathSchema,
        z
          .any()
          .meta({
            description:
              'The relative path to the DAGs folder in your Amazon S3 bucket. For example, <code>s3://mwaa-environment/dags</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-dag-folder.html">Adding or updating DAGs</a>.',
          }),
      )
      .exactOptional(),
    EnvironmentClass: z
      .intersection(
        EnvironmentClassSchema,
        z
          .any()
          .meta({
            description:
              'The environment class type. Valid values: <code>mw1.small</code>, <code>mw1.medium</code>, <code>mw1.large</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/environment-class.html">Amazon MWAA environment class</a>.',
          }),
      )
      .exactOptional(),
    ExecutionRoleArn: z
      .intersection(
        IamRoleArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the execution role in IAM that allows MWAA to access Amazon Web Services resources in your environment. For example, <code>arn:aws:iam::123456789:role/my-execution-role</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/mwaa-create-role.html">Amazon MWAA Execution role</a>.',
          }),
      )
      .exactOptional(),
    KmsKey: z
      .intersection(
        KmsKeySchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Web Services Key Management Service (KMS) encryption key used to encrypt the data in your environment.',
          }),
      )
      .exactOptional(),
    LastUpdate: z
      .intersection(
        LastUpdateSchema,
        z.any().meta({ description: 'The status of the last update on the environment.' }),
      )
      .exactOptional(),
    LoggingConfiguration: z
      .intersection(
        LoggingConfigurationSchema,
        z.any().meta({ description: 'The Apache Airflow logs published to CloudWatch Logs.' }),
      )
      .exactOptional(),
    MaxWorkers: z
      .intersection(
        MaxWorkersSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of workers that run in your environment. For example, <code>20</code>.',
          }),
      )
      .exactOptional(),
    MinWorkers: z
      .intersection(
        MinWorkersSchema,
        z
          .any()
          .meta({
            description:
              'The minimum number of workers that run in your environment. For example, <code>2</code>.',
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        EnvironmentNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the Amazon MWAA environment. For example, <code>MyMWAAEnvironment</code>.',
          }),
      )
      .exactOptional(),
    NetworkConfiguration: z
      .intersection(
        NetworkConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Describes the VPC networking components used to secure and enable network traffic between the Amazon Web Services resources for your environment. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/networking-about.html">About networking on Amazon MWAA</a>.',
          }),
      )
      .exactOptional(),
    PluginsS3ObjectVersion: z
      .intersection(
        S3ObjectVersionSchema,
        z
          .any()
          .meta({
            description:
              '<p>The version of the <code>plugins.zip</code> file in your Amazon S3 bucket. You must specify the <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/versioning-workflows.html">version ID</a> that Amazon S3 assigns to the file.</p> <p> Version IDs are Unicode, UTF-8 encoded, URL-ready, opaque strings that are no more than 1,024 bytes long. The following is an example: </p> <p> <code>3sL4kqtJlcpXroDTDmJ+rmSpXd3dIbrHY+MTRCxf3vjVBH40Nr8X8gdRQBpUMLUo</code> </p> <p>For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-dag-import-plugins.html">Installing custom plugins</a>.</p>',
          }),
      )
      .exactOptional(),
    PluginsS3Path: z
      .intersection(
        RelativePathSchema,
        z
          .any()
          .meta({
            description:
              'The relative path to the file in your Amazon S3 bucket. For example, <code>s3://mwaa-environment/plugins.zip</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-dag-import-plugins.html">Installing custom plugins</a>.',
          }),
      )
      .exactOptional(),
    RequirementsS3ObjectVersion: z
      .intersection(
        S3ObjectVersionSchema,
        z
          .any()
          .meta({
            description:
              '<p>The version of the <code>requirements.txt </code> file on your Amazon S3 bucket. You must specify the <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/versioning-workflows.html">version ID</a> that Amazon S3 assigns to the file.</p> <p> Version IDs are Unicode, UTF-8 encoded, URL-ready, opaque strings that are no more than 1,024 bytes long. The following is an example: </p> <p> <code>3sL4kqtJlcpXroDTDmJ+rmSpXd3dIbrHY+MTRCxf3vjVBH40Nr8X8gdRQBpUMLUo</code> </p> <p> For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/working-dags-dependencies.html">Installing Python dependencies</a>. </p>',
          }),
      )
      .exactOptional(),
    RequirementsS3Path: z
      .intersection(
        RelativePathSchema,
        z
          .any()
          .meta({
            description:
              'The relative path to the <code>requirements.txt</code> file in your Amazon S3 bucket. For example, <code>s3://mwaa-environment/requirements.txt</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/working-dags-dependencies.html">Installing Python dependencies</a>.',
          }),
      )
      .exactOptional(),
    Schedulers: z
      .intersection(
        SchedulersSchema,
        z
          .any()
          .meta({
            description:
              'The number of Apache Airflow schedulers that run in your Amazon MWAA environment.',
          }),
      )
      .exactOptional(),
    ServiceRoleArn: z
      .intersection(
        IamRoleArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) for the service-linked role of the environment. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/mwaa-slr.html">Amazon MWAA Service-linked role</a>.',
          }),
      )
      .exactOptional(),
    SourceBucketArn: z
      .intersection(
        S3BucketArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the Amazon S3 bucket where your DAG code and supporting files are stored. For example, <code>arn:aws:s3:::my-airflow-bucket-unique-name</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/mwaa-s3-bucket.html">Create an Amazon S3 bucket for Amazon MWAA</a>.',
          }),
      )
      .exactOptional(),
    StartupScriptS3ObjectVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The version of the startup shell script in your Amazon S3 bucket. You must specify the <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/versioning-workflows.html">version ID</a> that Amazon S3 assigns to the file.</p> <p> Version IDs are Unicode, UTF-8 encoded, URL-ready, opaque strings that are no more than 1,024 bytes long. The following is an example: </p> <p> <code>3sL4kqtJlcpXroDTDmJ+rmSpXd3dIbrHY+MTRCxf3vjVBH40Nr8X8gdRQBpUMLUo</code> </p> <p> For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/using-startup-script.html">Using a startup script</a>. </p>',
          }),
      )
      .exactOptional(),
    StartupScriptS3Path: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The relative path to the startup shell script in your Amazon S3 bucket. For example, <code>s3://mwaa-environment/startup.sh</code>.</p> <p> Amazon MWAA runs the script as your environment starts, and before running the Apache Airflow process. You can use this script to install dependencies, modify Apache Airflow configuration options, and set environment variables. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/using-startup-script.html">Using a startup script</a>. </p>',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        EnvironmentStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the Amazon MWAA environment. Valid values:</p> <ul> <li> <p> <code>CREATING</code> - Indicates the request to create the environment is in progress.</p> </li> <li> <p> <code>CREATE_FAILED</code> - Indicates the request to create the environment failed, and the environment could not be created.</p> </li> <li> <p> <code>AVAILABLE</code> - Indicates the request was successful and the environment is ready to use.</p> </li> <li> <p> <code>UPDATING</code> - Indicates the request to update the environment is in progress.</p> </li> <li> <p> <code>DELETING</code> - Indicates the request to delete the environment is in progress.</p> </li> <li> <p> <code>DELETED</code> - Indicates the request to delete the environment is complete, and the environment has been deleted.</p> </li> <li> <p> <code>UNAVAILABLE</code> - Indicates the request failed, but the environment was unable to rollback and is not in a stable state.</p> </li> <li> <p> <code>UPDATE_FAILED</code> - Indicates the request to update the environment failed, and the environment has rolled back successfully and is ready to use.</p> </li> </ul> <p>We recommend reviewing our troubleshooting guide for a list of common errors and their solutions. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/troubleshooting.html">Amazon MWAA troubleshooting</a>.</p>',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagMapSchema,
        z
          .any()
          .meta({
            description:
              'The key-value tag pairs associated to your environment. For example, <code>"Environment": "Staging"</code>. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services resources</a>.',
          }),
      )
      .exactOptional(),
    WebserverAccessMode: z
      .intersection(
        WebserverAccessModeSchema,
        z
          .any()
          .meta({
            description:
              'The Apache Airflow <i>Web server</i> access mode. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-networking.html">Apache Airflow access modes</a>.',
          }),
      )
      .exactOptional(),
    WebserverUrl: z
      .intersection(
        WebserverUrlSchema,
        z
          .any()
          .meta({
            description:
              'The Apache Airflow <i>Web server</i> host name for the Amazon MWAA environment. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/access-airflow-ui.html">Accessing the Apache Airflow UI</a>.',
          }),
      )
      .exactOptional(),
    WeeklyMaintenanceWindowStart: z
      .intersection(
        WeeklyMaintenanceWindowStartSchema,
        z
          .any()
          .meta({
            description:
              'The day and time of the week in Coordinated Universal Time (UTC) 24-hour standard time that weekly maintenance updates are scheduled. For example: <code>TUE:03:30</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Describes an Amazon Managed Workflows for Apache Airflow (MWAA) environment.',
  })

export type Environment = z.infer<typeof EnvironmentSchema>

export const GetEnvironmentOutputSchema = z.object({
  Environment: z
    .intersection(
      EnvironmentSchema,
      z
        .any()
        .meta({ description: 'An object containing all available details about the environment.' }),
    )
    .exactOptional(),
})

export type GetEnvironmentOutput = z.infer<typeof GetEnvironmentOutputSchema>

export const EnvironmentListSchema = z.array(EnvironmentNameSchema)

export type EnvironmentList = z.infer<typeof EnvironmentListSchema>

export const NextTokenSchema = z.string().min(0).max(2048)

export type NextToken = z.infer<typeof NextTokenSchema>

export const ListEnvironmentsOutputSchema = z.object({
  Environments: z.intersection(
    EnvironmentListSchema,
    z.any().meta({ description: 'Returns a list of Amazon MWAA environments.' }),
  ),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z.any().meta({ description: 'Retrieves the next page of the results.' }),
    )
    .exactOptional(),
})

export type ListEnvironmentsOutput = z.infer<typeof ListEnvironmentsOutputSchema>

export const ListTagsForResourceOutputSchema = z.object({
  Tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            'The key-value tag pairs associated to your environment. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services resources</a>.',
        }),
    )
    .exactOptional(),
})

export type ListTagsForResourceOutput = z.infer<typeof ListTagsForResourceOutputSchema>

export const PublishMetricsOutputSchema = z.object({})

export type PublishMetricsOutput = z.infer<typeof PublishMetricsOutputSchema>

export const DimensionSchema = z
  .object({
    Name: z.intersection(
      StringSchema,
      z.any().meta({ description: ' <b>Internal only</b>. The name of the dimension.' }),
    ),
    Value: z.intersection(
      StringSchema,
      z.any().meta({ description: ' <b>Internal only</b>. The value of the dimension.' }),
    ),
  })
  .meta({
    description:
      ' <b>Internal only</b>. Represents the dimensions of a metric. To learn more about the metrics published to Amazon CloudWatch, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/cw-metrics.html">Amazon MWAA performance metrics in Amazon CloudWatch</a>.',
  })

export type Dimension = z.infer<typeof DimensionSchema>

export const DimensionsSchema = z.array(DimensionSchema)

export type Dimensions = z.infer<typeof DimensionsSchema>

export const DoubleSchema = z.number()

export type Double = z.infer<typeof DoubleSchema>

export const IntegerSchema = z.int()

export type Integer = z.infer<typeof IntegerSchema>

export const StatisticSetSchema = z
  .object({
    Maximum: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({ description: ' <b>Internal only</b>. The maximum value of the sample set.' }),
      )
      .exactOptional(),
    Minimum: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({ description: ' <b>Internal only</b>. The minimum value of the sample set.' }),
      )
      .exactOptional(),
    SampleCount: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description: ' <b>Internal only</b>. The number of samples used for the statistic set.',
          }),
      )
      .exactOptional(),
    Sum: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({ description: ' <b>Internal only</b>. The sum of values for the sample set.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' <b>Internal only</b>. Represents a set of statistics that describe a specific metric. To learn more about the metrics published to Amazon CloudWatch, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/cw-metrics.html">Amazon MWAA performance metrics in Amazon CloudWatch</a>.',
  })

export type StatisticSet = z.infer<typeof StatisticSetSchema>

export const TimestampSchema = z.iso.datetime({ offset: true })

export type Timestamp = z.infer<typeof TimestampSchema>

export const UnitSchema = z.enum([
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

export type Unit = z.infer<typeof UnitSchema>

export const MetricDatumSchema = z
  .object({
    Dimensions: z
      .intersection(
        DimensionsSchema,
        z
          .any()
          .meta({
            description: ' <b>Internal only</b>. The dimensions associated with the metric.',
          }),
      )
      .exactOptional(),
    MetricName: z.intersection(
      StringSchema,
      z.any().meta({ description: ' <b>Internal only</b>. The name of the metric.' }),
    ),
    StatisticValues: z
      .intersection(
        StatisticSetSchema,
        z
          .any()
          .meta({ description: ' <b>Internal only</b>. The statistical values for the metric.' }),
      )
      .exactOptional(),
    Timestamp: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({ description: ' <b>Internal only</b>. The time the metric data was received.' }),
    ),
    Unit: z
      .intersection(
        UnitSchema,
        z.any().meta({ description: ' <b>Internal only</b>. The unit used to store the metric.' }),
      )
      .exactOptional(),
    Value: z
      .intersection(
        DoubleSchema,
        z.any().meta({ description: ' <b>Internal only</b>. The value for the metric.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' <b>Internal only</b>. Collects Apache Airflow metrics. To learn more about the metrics published to Amazon CloudWatch, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/cw-metrics.html">Amazon MWAA performance metrics in Amazon CloudWatch</a>.',
  })

export type MetricDatum = z.infer<typeof MetricDatumSchema>

export const TagResourceOutputSchema = z.object({})

export type TagResourceOutput = z.infer<typeof TagResourceOutputSchema>

export const UntagResourceOutputSchema = z.object({})

export type UntagResourceOutput = z.infer<typeof UntagResourceOutputSchema>

export const TagKeySchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(1)
  .max(128)

export type TagKey = z.infer<typeof TagKeySchema>

export const UpdateEnvironmentOutputSchema = z.object({
  Arn: z
    .intersection(
      EnvironmentArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the Amazon MWAA environment. For example, <code>arn:aws:airflow:us-east-1:123456789012:environment/MyMWAAEnvironment</code>.',
        }),
    )
    .exactOptional(),
})

export type UpdateEnvironmentOutput = z.infer<typeof UpdateEnvironmentOutputSchema>

export const ConfigKeySchema = z
  .string()
  .regex(/^[a-z]+([a-z0-9._]*[a-z0-9_]+)?$/)
  .min(1)
  .max(64)

export type ConfigKey = z.infer<typeof ConfigKeySchema>

export const CreateCliTokenRequestSchema = z.object({})

export type CreateCliTokenRequest = z.infer<typeof CreateCliTokenRequestSchema>

export const LoggingConfigurationInputSchema = z
  .object({
    DagProcessingLogs: z
      .intersection(
        ModuleLoggingConfigurationInputSchema,
        z.any().meta({ description: 'Publishes Airflow DAG processing logs to CloudWatch Logs.' }),
      )
      .exactOptional(),
    SchedulerLogs: z
      .intersection(
        ModuleLoggingConfigurationInputSchema,
        z.any().meta({ description: 'Publishes Airflow scheduler logs to CloudWatch Logs.' }),
      )
      .exactOptional(),
    TaskLogs: z
      .intersection(
        ModuleLoggingConfigurationInputSchema,
        z.any().meta({ description: 'Publishes Airflow task logs to CloudWatch Logs.' }),
      )
      .exactOptional(),
    WebserverLogs: z
      .intersection(
        ModuleLoggingConfigurationInputSchema,
        z.any().meta({ description: 'Publishes Airflow web server logs to CloudWatch Logs.' }),
      )
      .exactOptional(),
    WorkerLogs: z
      .intersection(
        ModuleLoggingConfigurationInputSchema,
        z.any().meta({ description: 'Publishes Airflow worker logs to CloudWatch Logs.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Defines the Apache Airflow log types to send to CloudWatch Logs.' })

export type LoggingConfigurationInput = z.infer<typeof LoggingConfigurationInputSchema>

export const CreateEnvironmentInputSchema = z
  .object({
    AirflowConfigurationOptions: z
      .intersection(
        AirflowConfigurationOptionsSchema,
        z
          .any()
          .meta({
            description:
              'A list of key-value pairs containing the Apache Airflow configuration options you want to attach to your environment. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-env-variables.html">Apache Airflow configuration options</a>.',
          }),
      )
      .exactOptional(),
    AirflowVersion: z
      .intersection(
        AirflowVersionSchema,
        z
          .any()
          .meta({
            description:
              'The Apache Airflow version for your environment. If no value is specified, it defaults to the latest version. Valid values: <code>1.10.12</code>, <code>2.0.2</code>, <code>2.2.2</code>, and <code>2.4.3</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/airflow-versions.html">Apache Airflow versions on Amazon Managed Workflows for Apache Airflow (MWAA)</a>.',
          }),
      )
      .exactOptional(),
    DagS3Path: z.intersection(
      RelativePathSchema,
      z
        .any()
        .meta({
          description:
            'The relative path to the DAGs folder on your Amazon S3 bucket. For example, <code>dags</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-dag-folder.html">Adding or updating DAGs</a>.',
        }),
    ),
    EnvironmentClass: z
      .intersection(
        EnvironmentClassSchema,
        z
          .any()
          .meta({
            description:
              'The environment class type. Valid values: <code>mw1.small</code>, <code>mw1.medium</code>, <code>mw1.large</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/environment-class.html">Amazon MWAA environment class</a>.',
          }),
      )
      .exactOptional(),
    ExecutionRoleArn: z.intersection(
      IamRoleArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the execution role for your environment. An execution role is an Amazon Web Services Identity and Access Management (IAM) role that grants MWAA permission to access Amazon Web Services services and resources used by your environment. For example, <code>arn:aws:iam::123456789:role/my-execution-role</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/mwaa-create-role.html">Amazon MWAA Execution role</a>.',
        }),
    ),
    KmsKey: z
      .intersection(
        KmsKeySchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Web Services Key Management Service (KMS) key to encrypt the data in your environment. You can use an Amazon Web Services owned CMK, or a Customer managed CMK (advanced). For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/create-environment.html">Create an Amazon MWAA environment</a>.',
          }),
      )
      .exactOptional(),
    LoggingConfiguration: z
      .intersection(
        LoggingConfigurationInputSchema,
        z
          .any()
          .meta({ description: 'Defines the Apache Airflow logs to send to CloudWatch Logs.' }),
      )
      .exactOptional(),
    MaxWorkers: z
      .intersection(
        MaxWorkersSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of workers that you want to run in your environment. MWAA scales the number of Apache Airflow workers up to the number you specify in the <code>MaxWorkers</code> field. For example, <code>20</code>. When there are no more tasks running, and no more in the queue, MWAA disposes of the extra workers leaving the one worker that is included with your environment, or the number you specify in <code>MinWorkers</code>.',
          }),
      )
      .exactOptional(),
    MinWorkers: z
      .intersection(
        MinWorkersSchema,
        z
          .any()
          .meta({
            description:
              'The minimum number of workers that you want to run in your environment. MWAA scales the number of Apache Airflow workers up to the number you specify in the <code>MaxWorkers</code> field. When there are no more tasks running, and no more in the queue, MWAA disposes of the extra workers leaving the worker count you specify in the <code>MinWorkers</code> field. For example, <code>2</code>.',
          }),
      )
      .exactOptional(),
    NetworkConfiguration: z.intersection(
      NetworkConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'The VPC networking components used to secure and enable network traffic between the Amazon Web Services resources for your environment. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/networking-about.html">About networking on Amazon MWAA</a>.',
        }),
    ),
    PluginsS3ObjectVersion: z
      .intersection(
        S3ObjectVersionSchema,
        z
          .any()
          .meta({
            description:
              'The version of the plugins.zip file on your Amazon S3 bucket. You must specify a version each time a plugins.zip file is updated. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/versioning-workflows.html">How S3 Versioning works</a>.',
          }),
      )
      .exactOptional(),
    PluginsS3Path: z
      .intersection(
        RelativePathSchema,
        z
          .any()
          .meta({
            description:
              'The relative path to the <code>plugins.zip</code> file on your Amazon S3 bucket. For example, <code>plugins.zip</code>. If specified, then the <code>plugins.zip</code> version is required. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-dag-import-plugins.html">Installing custom plugins</a>.',
          }),
      )
      .exactOptional(),
    RequirementsS3ObjectVersion: z
      .intersection(
        S3ObjectVersionSchema,
        z
          .any()
          .meta({
            description:
              'The version of the <code>requirements.txt</code> file on your Amazon S3 bucket. You must specify a version each time a requirements.txt file is updated. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/versioning-workflows.html">How S3 Versioning works</a>.',
          }),
      )
      .exactOptional(),
    RequirementsS3Path: z
      .intersection(
        RelativePathSchema,
        z
          .any()
          .meta({
            description:
              'The relative path to the <code>requirements.txt</code> file on your Amazon S3 bucket. For example, <code>requirements.txt</code>. If specified, then a version is required. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/working-dags-dependencies.html">Installing Python dependencies</a>.',
          }),
      )
      .exactOptional(),
    Schedulers: z
      .intersection(
        SchedulersSchema,
        z
          .any()
          .meta({
            description:
              '<p>The number of Apache Airflow schedulers to run in your environment. Valid values:</p> <ul> <li> <p>v2 - Accepts between 2 to 5. Defaults to 2.</p> </li> <li> <p>v1 - Accepts 1.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    SourceBucketArn: z.intersection(
      S3BucketArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the Amazon S3 bucket where your DAG code and supporting files are stored. For example, <code>arn:aws:s3:::my-airflow-bucket-unique-name</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/mwaa-s3-bucket.html">Create an Amazon S3 bucket for Amazon MWAA</a>.',
        }),
    ),
    StartupScriptS3ObjectVersion: z
      .intersection(
        S3ObjectVersionSchema,
        z
          .any()
          .meta({
            description:
              '<p>The version of the startup shell script in your Amazon S3 bucket. You must specify the <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/versioning-workflows.html">version ID</a> that Amazon S3 assigns to the file every time you update the script. </p> <p> Version IDs are Unicode, UTF-8 encoded, URL-ready, opaque strings that are no more than 1,024 bytes long. The following is an example: </p> <p> <code>3sL4kqtJlcpXroDTDmJ+rmSpXd3dIbrHY+MTRCxf3vjVBH40Nr8X8gdRQBpUMLUo</code> </p> <p> For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/using-startup-script.html">Using a startup script</a>. </p>',
          }),
      )
      .exactOptional(),
    StartupScriptS3Path: z
      .intersection(
        RelativePathSchema,
        z
          .any()
          .meta({
            description:
              '<p>The relative path to the startup shell script in your Amazon S3 bucket. For example, <code>s3://mwaa-environment/startup.sh</code>.</p> <p> Amazon MWAA runs the script as your environment starts, and before running the Apache Airflow process. You can use this script to install dependencies, modify Apache Airflow configuration options, and set environment variables. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/using-startup-script.html">Using a startup script</a>. </p>',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagMapSchema,
        z
          .any()
          .meta({
            description:
              'The key-value tag pairs you want to associate to your environment. For example, <code>"Environment": "Staging"</code>. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services resources</a>.',
          }),
      )
      .exactOptional(),
    WebserverAccessMode: z
      .intersection(
        WebserverAccessModeSchema,
        z
          .any()
          .meta({
            description:
              'The Apache Airflow <i>Web server</i> access mode. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-networking.html">Apache Airflow access modes</a>.',
          }),
      )
      .exactOptional(),
    WeeklyMaintenanceWindowStart: z
      .intersection(
        WeeklyMaintenanceWindowStartSchema,
        z
          .any()
          .meta({
            description:
              'The day and time of the week in Coordinated Universal Time (UTC) 24-hour standard time to start weekly maintenance updates of your environment in the following format: <code>DAY:HH:MM</code>. For example: <code>TUE:03:30</code>. You can specify a start time in 30 minute increments only.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'This section contains the Amazon Managed Workflows for Apache Airflow (MWAA) API reference documentation to create an environment. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/get-started.html">Get started with Amazon Managed Workflows for Apache Airflow</a>.',
  })

export type CreateEnvironmentInput = z.infer<typeof CreateEnvironmentInputSchema>

export const CreateWebLoginTokenRequestSchema = z.object({})

export type CreateWebLoginTokenRequest = z.infer<typeof CreateWebLoginTokenRequestSchema>

export const DeleteEnvironmentInputSchema = z.object({})

export type DeleteEnvironmentInput = z.infer<typeof DeleteEnvironmentInputSchema>

export const GetEnvironmentInputSchema = z.object({})

export type GetEnvironmentInput = z.infer<typeof GetEnvironmentInputSchema>

export const ListEnvironmentsInputMaxResultsIntegerSchema = z.int().min(1).max(25)

export type ListEnvironmentsInputMaxResultsInteger = z.infer<
  typeof ListEnvironmentsInputMaxResultsIntegerSchema
>

export const ListEnvironmentsInputSchema = z.object({})

export type ListEnvironmentsInput = z.infer<typeof ListEnvironmentsInputSchema>

export const ListTagsForResourceInputSchema = z.object({})

export type ListTagsForResourceInput = z.infer<typeof ListTagsForResourceInputSchema>

export const MetricDataSchema = z.array(MetricDatumSchema)

export type MetricData = z.infer<typeof MetricDataSchema>

export const PublishMetricsInputSchema = z.object({
  MetricData: z.intersection(
    MetricDataSchema,
    z
      .any()
      .meta({
        description:
          ' <b>Internal only</b>. Publishes metrics to Amazon CloudWatch. To learn more about the metrics published to Amazon CloudWatch, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/cw-metrics.html">Amazon MWAA performance metrics in Amazon CloudWatch</a>.',
      }),
  ),
})

export type PublishMetricsInput = z.infer<typeof PublishMetricsInputSchema>

export const TagKeyListSchema = z.array(TagKeySchema).min(0).max(50)

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const TagResourceInputSchema = z.object({
  Tags: z.intersection(
    TagMapSchema,
    z
      .any()
      .meta({
        description:
          'The key-value tag pairs you want to associate to your environment. For example, <code>"Environment": "Staging"</code>. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services resources</a>.',
      }),
  ),
})

export type TagResourceInput = z.infer<typeof TagResourceInputSchema>

export const UntagResourceInputSchema = z.object({})

export type UntagResourceInput = z.infer<typeof UntagResourceInputSchema>

export const UpdateNetworkConfigurationInputSchema = z
  .object({
    SecurityGroupIds: z.intersection(
      SecurityGroupListSchema,
      z
        .any()
        .meta({
          description:
            'A list of security group IDs. A security group must be attached to the same VPC as the subnets. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/vpc-security.html">Security in your VPC on Amazon MWAA</a>.',
        }),
    ),
  })
  .meta({
    description:
      'Defines the VPC networking components used to secure and enable network traffic between the Amazon Web Services resources for your environment. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/networking-about.html">About networking on Amazon MWAA</a>.',
  })

export type UpdateNetworkConfigurationInput = z.infer<typeof UpdateNetworkConfigurationInputSchema>

export const UpdateEnvironmentInputSchema = z.object({
  AirflowConfigurationOptions: z
    .intersection(
      AirflowConfigurationOptionsSchema,
      z
        .any()
        .meta({
          description:
            'A list of key-value pairs containing the Apache Airflow configuration options you want to attach to your environment. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-env-variables.html">Apache Airflow configuration options</a>.',
        }),
    )
    .exactOptional(),
  AirflowVersion: z
    .intersection(
      AirflowVersionSchema,
      z
        .any()
        .meta({
          description:
            'The Apache Airflow version for your environment. If no value is specified, defaults to the latest version. Valid values: <code>1.10.12</code>, <code>2.0.2</code>, <code>2.2.2</code>, and <code>2.4.3</code>.',
        }),
    )
    .exactOptional(),
  DagS3Path: z
    .intersection(
      RelativePathSchema,
      z
        .any()
        .meta({
          description:
            'The relative path to the DAGs folder on your Amazon S3 bucket. For example, <code>dags</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-dag-folder.html">Adding or updating DAGs</a>.',
        }),
    )
    .exactOptional(),
  EnvironmentClass: z
    .intersection(
      EnvironmentClassSchema,
      z
        .any()
        .meta({
          description:
            'The environment class type. Valid values: <code>mw1.small</code>, <code>mw1.medium</code>, <code>mw1.large</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/environment-class.html">Amazon MWAA environment class</a>.',
        }),
    )
    .exactOptional(),
  ExecutionRoleArn: z
    .intersection(
      IamRoleArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the execution role in IAM that allows MWAA to access Amazon Web Services resources in your environment. For example, <code>arn:aws:iam::123456789:role/my-execution-role</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/mwaa-create-role.html">Amazon MWAA Execution role</a>.',
        }),
    )
    .exactOptional(),
  LoggingConfiguration: z
    .intersection(
      LoggingConfigurationInputSchema,
      z.any().meta({ description: 'The Apache Airflow log types to send to CloudWatch Logs.' }),
    )
    .exactOptional(),
  MaxWorkers: z
    .intersection(
      MaxWorkersSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of workers that you want to run in your environment. MWAA scales the number of Apache Airflow workers up to the number you specify in the <code>MaxWorkers</code> field. For example, <code>20</code>. When there are no more tasks running, and no more in the queue, MWAA disposes of the extra workers leaving the one worker that is included with your environment, or the number you specify in <code>MinWorkers</code>.',
        }),
    )
    .exactOptional(),
  MinWorkers: z
    .intersection(
      MinWorkersSchema,
      z
        .any()
        .meta({
          description:
            'The minimum number of workers that you want to run in your environment. MWAA scales the number of Apache Airflow workers up to the number you specify in the <code>MaxWorkers</code> field. When there are no more tasks running, and no more in the queue, MWAA disposes of the extra workers leaving the worker count you specify in the <code>MinWorkers</code> field. For example, <code>2</code>.',
        }),
    )
    .exactOptional(),
  NetworkConfiguration: z
    .intersection(
      UpdateNetworkConfigurationInputSchema,
      z
        .any()
        .meta({
          description:
            'The VPC networking components used to secure and enable network traffic between the Amazon Web Services resources for your environment. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/networking-about.html">About networking on Amazon MWAA</a>.',
        }),
    )
    .exactOptional(),
  PluginsS3ObjectVersion: z
    .intersection(
      S3ObjectVersionSchema,
      z
        .any()
        .meta({
          description:
            'The version of the plugins.zip file on your Amazon S3 bucket. You must specify a version each time a <code>plugins.zip</code> file is updated. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/versioning-workflows.html">How S3 Versioning works</a>.',
        }),
    )
    .exactOptional(),
  PluginsS3Path: z
    .intersection(
      RelativePathSchema,
      z
        .any()
        .meta({
          description:
            'The relative path to the <code>plugins.zip</code> file on your Amazon S3 bucket. For example, <code>plugins.zip</code>. If specified, then the plugins.zip version is required. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-dag-import-plugins.html">Installing custom plugins</a>.',
        }),
    )
    .exactOptional(),
  RequirementsS3ObjectVersion: z
    .intersection(
      S3ObjectVersionSchema,
      z
        .any()
        .meta({
          description:
            'The version of the requirements.txt file on your Amazon S3 bucket. You must specify a version each time a <code>requirements.txt</code> file is updated. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/versioning-workflows.html">How S3 Versioning works</a>.',
        }),
    )
    .exactOptional(),
  RequirementsS3Path: z
    .intersection(
      RelativePathSchema,
      z
        .any()
        .meta({
          description:
            'The relative path to the <code>requirements.txt</code> file on your Amazon S3 bucket. For example, <code>requirements.txt</code>. If specified, then a file version is required. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/working-dags-dependencies.html">Installing Python dependencies</a>.',
        }),
    )
    .exactOptional(),
  Schedulers: z
    .intersection(
      SchedulersSchema,
      z
        .any()
        .meta({
          description:
            'The number of Apache Airflow schedulers to run in your Amazon MWAA environment.',
        }),
    )
    .exactOptional(),
  SourceBucketArn: z
    .intersection(
      S3BucketArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the Amazon S3 bucket where your DAG code and supporting files are stored. For example, <code>arn:aws:s3:::my-airflow-bucket-unique-name</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/mwaa-s3-bucket.html">Create an Amazon S3 bucket for Amazon MWAA</a>.',
        }),
    )
    .exactOptional(),
  StartupScriptS3ObjectVersion: z
    .intersection(
      S3ObjectVersionSchema,
      z
        .any()
        .meta({
          description:
            '<p> The version of the startup shell script in your Amazon S3 bucket. You must specify the <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/versioning-workflows.html">version ID</a> that Amazon S3 assigns to the file every time you update the script. </p> <p> Version IDs are Unicode, UTF-8 encoded, URL-ready, opaque strings that are no more than 1,024 bytes long. The following is an example: </p> <p> <code>3sL4kqtJlcpXroDTDmJ+rmSpXd3dIbrHY+MTRCxf3vjVBH40Nr8X8gdRQBpUMLUo</code> </p> <p> For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/using-startup-script.html">Using a startup script</a>. </p>',
        }),
    )
    .exactOptional(),
  StartupScriptS3Path: z
    .intersection(
      RelativePathSchema,
      z
        .any()
        .meta({
          description:
            '<p>The relative path to the startup shell script in your Amazon S3 bucket. For example, <code>s3://mwaa-environment/startup.sh</code>.</p> <p> Amazon MWAA runs the script as your environment starts, and before running the Apache Airflow process. You can use this script to install dependencies, modify Apache Airflow configuration options, and set environment variables. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/using-startup-script.html">Using a startup script</a>. </p>',
        }),
    )
    .exactOptional(),
  WebserverAccessMode: z
    .intersection(
      WebserverAccessModeSchema,
      z
        .any()
        .meta({
          description:
            'The Apache Airflow <i>Web server</i> access mode. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-networking.html">Apache Airflow access modes</a>.',
        }),
    )
    .exactOptional(),
  WeeklyMaintenanceWindowStart: z
    .intersection(
      WeeklyMaintenanceWindowStartSchema,
      z
        .any()
        .meta({
          description:
            'The day and time of the week in Coordinated Universal Time (UTC) 24-hour standard time to start weekly maintenance updates of your environment in the following format: <code>DAY:HH:MM</code>. For example: <code>TUE:03:30</code>. You can specify a start time in 30 minute increments only.',
        }),
    )
    .exactOptional(),
})

export type UpdateEnvironmentInput = z.infer<typeof UpdateEnvironmentInputSchema>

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

export const postClitokenNameHandler = defineHandler({
  param: z.object({
    Name: z
      .string()
      .regex(/^[a-zA-Z][0-9a-zA-Z-_]*$/)
      .min(1)
      .max(80),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: CreateCliTokenResponseSchema,
})

export const getEnvironmentsNameHandler = defineHandler({
  param: z.object({
    Name: z
      .string()
      .regex(/^[a-zA-Z][0-9a-zA-Z-_]*$/)
      .min(1)
      .max(80),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetEnvironmentOutputSchema,
})

export const putEnvironmentsNameHandler = defineHandler({
  param: z.object({
    Name: z
      .string()
      .regex(/^[a-zA-Z][0-9a-zA-Z-_]*$/)
      .min(1)
      .max(80),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    AirflowConfigurationOptions: z
      .record(z.string(), ConfigValueSchema)
      .meta({
        description:
          'A list of key-value pairs containing the Apache Airflow configuration options you want to attach to your environment. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-env-variables.html">Apache Airflow configuration options</a>.',
      })
      .exactOptional(),
    AirflowVersion: z
      .string()
      .regex(/^[0-9a-z.]+$/)
      .min(1)
      .max(32)
      .meta({
        description:
          'The Apache Airflow version for your environment. If no value is specified, it defaults to the latest version. Valid values: <code>1.10.12</code>, <code>2.0.2</code>, <code>2.2.2</code>, and <code>2.4.3</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/airflow-versions.html">Apache Airflow versions on Amazon Managed Workflows for Apache Airflow (MWAA)</a>.',
      })
      .exactOptional(),
    DagS3Path: z
      .string()
      .regex(/.*/)
      .min(1)
      .max(1024)
      .meta({
        description:
          'The relative path to the DAGs folder on your Amazon S3 bucket. For example, <code>dags</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-dag-folder.html">Adding or updating DAGs</a>.',
      }),
    EnvironmentClass: z
      .string()
      .min(1)
      .max(1024)
      .meta({
        description:
          'The environment class type. Valid values: <code>mw1.small</code>, <code>mw1.medium</code>, <code>mw1.large</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/environment-class.html">Amazon MWAA environment class</a>.',
      })
      .exactOptional(),
    ExecutionRoleArn: z
      .string()
      .regex(/^arn:aws(-[a-z]+)?:iam::\d{12}:role\/?[a-zA-Z_0-9+=,.@\-_\/]+$/)
      .min(1)
      .max(1224)
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the execution role for your environment. An execution role is an Amazon Web Services Identity and Access Management (IAM) role that grants MWAA permission to access Amazon Web Services services and resources used by your environment. For example, <code>arn:aws:iam::123456789:role/my-execution-role</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/mwaa-create-role.html">Amazon MWAA Execution role</a>.',
      }),
    KmsKey: z
      .string()
      .regex(
        /^(((arn:aws(-[a-z]+)?:kms:[a-z]{2}-[a-z]+-\d:\d+:)?key\/)?[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}|(arn:aws(-[a-z]+)?:kms:[a-z]{2}-[a-z]+-\d:\d+:)?alias\/.+)$/,
      )
      .min(1)
      .max(1224)
      .meta({
        description:
          'The Amazon Web Services Key Management Service (KMS) key to encrypt the data in your environment. You can use an Amazon Web Services owned CMK, or a Customer managed CMK (advanced). For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/create-environment.html">Create an Amazon MWAA environment</a>.',
      })
      .exactOptional(),
    LoggingConfiguration: z
      .object({
        DagProcessingLogs: z
          .intersection(
            ModuleLoggingConfigurationInputSchema,
            z
              .any()
              .meta({ description: 'Publishes Airflow DAG processing logs to CloudWatch Logs.' }),
          )
          .exactOptional(),
        SchedulerLogs: z
          .intersection(
            ModuleLoggingConfigurationInputSchema,
            z.any().meta({ description: 'Publishes Airflow scheduler logs to CloudWatch Logs.' }),
          )
          .exactOptional(),
        TaskLogs: z
          .intersection(
            ModuleLoggingConfigurationInputSchema,
            z.any().meta({ description: 'Publishes Airflow task logs to CloudWatch Logs.' }),
          )
          .exactOptional(),
        WebserverLogs: z
          .intersection(
            ModuleLoggingConfigurationInputSchema,
            z.any().meta({ description: 'Publishes Airflow web server logs to CloudWatch Logs.' }),
          )
          .exactOptional(),
        WorkerLogs: z
          .intersection(
            ModuleLoggingConfigurationInputSchema,
            z.any().meta({ description: 'Publishes Airflow worker logs to CloudWatch Logs.' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Defines the Apache Airflow log types to send to CloudWatch Logs.' })
      .exactOptional(),
    MaxWorkers: z
      .int()
      .min(1)
      .meta({
        description:
          'The maximum number of workers that you want to run in your environment. MWAA scales the number of Apache Airflow workers up to the number you specify in the <code>MaxWorkers</code> field. For example, <code>20</code>. When there are no more tasks running, and no more in the queue, MWAA disposes of the extra workers leaving the one worker that is included with your environment, or the number you specify in <code>MinWorkers</code>.',
      })
      .exactOptional(),
    MinWorkers: z
      .int()
      .min(1)
      .meta({
        description:
          'The minimum number of workers that you want to run in your environment. MWAA scales the number of Apache Airflow workers up to the number you specify in the <code>MaxWorkers</code> field. When there are no more tasks running, and no more in the queue, MWAA disposes of the extra workers leaving the worker count you specify in the <code>MinWorkers</code> field. For example, <code>2</code>.',
      })
      .exactOptional(),
    NetworkConfiguration: z
      .object({
        SecurityGroupIds: z
          .intersection(
            SecurityGroupListSchema,
            z
              .any()
              .meta({
                description:
                  'A list of security group IDs. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/vpc-security.html">Security in your VPC on Amazon MWAA</a>.',
              }),
          )
          .exactOptional(),
        SubnetIds: z
          .intersection(
            SubnetListSchema,
            z
              .any()
              .meta({
                description:
                  'A list of subnet IDs. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/networking-about.html">About networking on Amazon MWAA</a>.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Describes the VPC networking components used to secure and enable network traffic between the Amazon Web Services resources for your environment. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/networking-about.html">About networking on Amazon MWAA</a>.',
      }),
    PluginsS3ObjectVersion: z
      .string()
      .min(1)
      .max(1024)
      .meta({
        description:
          'The version of the plugins.zip file on your Amazon S3 bucket. You must specify a version each time a plugins.zip file is updated. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/versioning-workflows.html">How S3 Versioning works</a>.',
      })
      .exactOptional(),
    PluginsS3Path: z
      .string()
      .regex(/.*/)
      .min(1)
      .max(1024)
      .meta({
        description:
          'The relative path to the <code>plugins.zip</code> file on your Amazon S3 bucket. For example, <code>plugins.zip</code>. If specified, then the <code>plugins.zip</code> version is required. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-dag-import-plugins.html">Installing custom plugins</a>.',
      })
      .exactOptional(),
    RequirementsS3ObjectVersion: z
      .string()
      .min(1)
      .max(1024)
      .meta({
        description:
          'The version of the <code>requirements.txt</code> file on your Amazon S3 bucket. You must specify a version each time a requirements.txt file is updated. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/versioning-workflows.html">How S3 Versioning works</a>.',
      })
      .exactOptional(),
    RequirementsS3Path: z
      .string()
      .regex(/.*/)
      .min(1)
      .max(1024)
      .meta({
        description:
          'The relative path to the <code>requirements.txt</code> file on your Amazon S3 bucket. For example, <code>requirements.txt</code>. If specified, then a version is required. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/working-dags-dependencies.html">Installing Python dependencies</a>.',
      })
      .exactOptional(),
    Schedulers: z
      .int()
      .max(5)
      .meta({
        description:
          '<p>The number of Apache Airflow schedulers to run in your environment. Valid values:</p> <ul> <li> <p>v2 - Accepts between 2 to 5. Defaults to 2.</p> </li> <li> <p>v1 - Accepts 1.</p> </li> </ul>',
      })
      .exactOptional(),
    SourceBucketArn: z
      .string()
      .regex(/^arn:aws(-[a-z]+)?:s3:::[a-z0-9.\-]+$/)
      .min(1)
      .max(1224)
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the Amazon S3 bucket where your DAG code and supporting files are stored. For example, <code>arn:aws:s3:::my-airflow-bucket-unique-name</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/mwaa-s3-bucket.html">Create an Amazon S3 bucket for Amazon MWAA</a>.',
      }),
    StartupScriptS3ObjectVersion: z
      .string()
      .min(1)
      .max(1024)
      .meta({
        description:
          '<p>The version of the startup shell script in your Amazon S3 bucket. You must specify the <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/versioning-workflows.html">version ID</a> that Amazon S3 assigns to the file every time you update the script. </p> <p> Version IDs are Unicode, UTF-8 encoded, URL-ready, opaque strings that are no more than 1,024 bytes long. The following is an example: </p> <p> <code>3sL4kqtJlcpXroDTDmJ+rmSpXd3dIbrHY+MTRCxf3vjVBH40Nr8X8gdRQBpUMLUo</code> </p> <p> For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/using-startup-script.html">Using a startup script</a>. </p>',
      })
      .exactOptional(),
    StartupScriptS3Path: z
      .string()
      .regex(/.*/)
      .min(1)
      .max(1024)
      .meta({
        description:
          '<p>The relative path to the startup shell script in your Amazon S3 bucket. For example, <code>s3://mwaa-environment/startup.sh</code>.</p> <p> Amazon MWAA runs the script as your environment starts, and before running the Apache Airflow process. You can use this script to install dependencies, modify Apache Airflow configuration options, and set environment variables. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/using-startup-script.html">Using a startup script</a>. </p>',
      })
      .exactOptional(),
    Tags: z
      .record(z.string(), TagValueSchema)
      .meta({
        description:
          'The key-value tag pairs you want to associate to your environment. For example, <code>"Environment": "Staging"</code>. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services resources</a>.',
      })
      .exactOptional(),
    WebserverAccessMode: z
      .enum(['PRIVATE_ONLY', 'PUBLIC_ONLY'])
      .meta({
        description:
          'The Apache Airflow <i>Web server</i> access mode. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-networking.html">Apache Airflow access modes</a>.',
      })
      .exactOptional(),
    WeeklyMaintenanceWindowStart: z
      .string()
      .regex(/(MON|TUE|WED|THU|FRI|SAT|SUN):([01]\d|2[0-3]):(00|30)/)
      .min(1)
      .max(9)
      .meta({
        description:
          'The day and time of the week in Coordinated Universal Time (UTC) 24-hour standard time to start weekly maintenance updates of your environment in the following format: <code>DAY:HH:MM</code>. For example: <code>TUE:03:30</code>. You can specify a start time in 30 minute increments only.',
      })
      .exactOptional(),
  }),
  response: CreateEnvironmentOutputSchema,
})

export const deleteEnvironmentsNameHandler = defineHandler({
  param: z.object({
    Name: z
      .string()
      .regex(/^[a-zA-Z][0-9a-zA-Z-_]*$/)
      .min(1)
      .max(80),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteEnvironmentOutputSchema,
})

export const patchEnvironmentsNameHandler = defineHandler({
  param: z.object({
    Name: z
      .string()
      .regex(/^[a-zA-Z][0-9a-zA-Z-_]*$/)
      .min(1)
      .max(80),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    AirflowConfigurationOptions: z
      .record(z.string(), ConfigValueSchema)
      .meta({
        description:
          'A list of key-value pairs containing the Apache Airflow configuration options you want to attach to your environment. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-env-variables.html">Apache Airflow configuration options</a>.',
      })
      .exactOptional(),
    AirflowVersion: z
      .string()
      .regex(/^[0-9a-z.]+$/)
      .min(1)
      .max(32)
      .meta({
        description:
          'The Apache Airflow version for your environment. If no value is specified, defaults to the latest version. Valid values: <code>1.10.12</code>, <code>2.0.2</code>, <code>2.2.2</code>, and <code>2.4.3</code>.',
      })
      .exactOptional(),
    DagS3Path: z
      .string()
      .regex(/.*/)
      .min(1)
      .max(1024)
      .meta({
        description:
          'The relative path to the DAGs folder on your Amazon S3 bucket. For example, <code>dags</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-dag-folder.html">Adding or updating DAGs</a>.',
      })
      .exactOptional(),
    EnvironmentClass: z
      .string()
      .min(1)
      .max(1024)
      .meta({
        description:
          'The environment class type. Valid values: <code>mw1.small</code>, <code>mw1.medium</code>, <code>mw1.large</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/environment-class.html">Amazon MWAA environment class</a>.',
      })
      .exactOptional(),
    ExecutionRoleArn: z
      .string()
      .regex(/^arn:aws(-[a-z]+)?:iam::\d{12}:role\/?[a-zA-Z_0-9+=,.@\-_\/]+$/)
      .min(1)
      .max(1224)
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the execution role in IAM that allows MWAA to access Amazon Web Services resources in your environment. For example, <code>arn:aws:iam::123456789:role/my-execution-role</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/mwaa-create-role.html">Amazon MWAA Execution role</a>.',
      })
      .exactOptional(),
    LoggingConfiguration: z
      .object({
        DagProcessingLogs: z
          .intersection(
            ModuleLoggingConfigurationInputSchema,
            z
              .any()
              .meta({ description: 'Publishes Airflow DAG processing logs to CloudWatch Logs.' }),
          )
          .exactOptional(),
        SchedulerLogs: z
          .intersection(
            ModuleLoggingConfigurationInputSchema,
            z.any().meta({ description: 'Publishes Airflow scheduler logs to CloudWatch Logs.' }),
          )
          .exactOptional(),
        TaskLogs: z
          .intersection(
            ModuleLoggingConfigurationInputSchema,
            z.any().meta({ description: 'Publishes Airflow task logs to CloudWatch Logs.' }),
          )
          .exactOptional(),
        WebserverLogs: z
          .intersection(
            ModuleLoggingConfigurationInputSchema,
            z.any().meta({ description: 'Publishes Airflow web server logs to CloudWatch Logs.' }),
          )
          .exactOptional(),
        WorkerLogs: z
          .intersection(
            ModuleLoggingConfigurationInputSchema,
            z.any().meta({ description: 'Publishes Airflow worker logs to CloudWatch Logs.' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Defines the Apache Airflow log types to send to CloudWatch Logs.' })
      .exactOptional(),
    MaxWorkers: z
      .int()
      .min(1)
      .meta({
        description:
          'The maximum number of workers that you want to run in your environment. MWAA scales the number of Apache Airflow workers up to the number you specify in the <code>MaxWorkers</code> field. For example, <code>20</code>. When there are no more tasks running, and no more in the queue, MWAA disposes of the extra workers leaving the one worker that is included with your environment, or the number you specify in <code>MinWorkers</code>.',
      })
      .exactOptional(),
    MinWorkers: z
      .int()
      .min(1)
      .meta({
        description:
          'The minimum number of workers that you want to run in your environment. MWAA scales the number of Apache Airflow workers up to the number you specify in the <code>MaxWorkers</code> field. When there are no more tasks running, and no more in the queue, MWAA disposes of the extra workers leaving the worker count you specify in the <code>MinWorkers</code> field. For example, <code>2</code>.',
      })
      .exactOptional(),
    NetworkConfiguration: z
      .object({
        SecurityGroupIds: z
          .intersection(
            SecurityGroupListSchema,
            z
              .any()
              .meta({
                description:
                  'A list of security group IDs. A security group must be attached to the same VPC as the subnets. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/vpc-security.html">Security in your VPC on Amazon MWAA</a>.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Defines the VPC networking components used to secure and enable network traffic between the Amazon Web Services resources for your environment. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/networking-about.html">About networking on Amazon MWAA</a>.',
      })
      .exactOptional(),
    PluginsS3ObjectVersion: z
      .string()
      .min(1)
      .max(1024)
      .meta({
        description:
          'The version of the plugins.zip file on your Amazon S3 bucket. You must specify a version each time a <code>plugins.zip</code> file is updated. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/versioning-workflows.html">How S3 Versioning works</a>.',
      })
      .exactOptional(),
    PluginsS3Path: z
      .string()
      .regex(/.*/)
      .min(1)
      .max(1024)
      .meta({
        description:
          'The relative path to the <code>plugins.zip</code> file on your Amazon S3 bucket. For example, <code>plugins.zip</code>. If specified, then the plugins.zip version is required. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-dag-import-plugins.html">Installing custom plugins</a>.',
      })
      .exactOptional(),
    RequirementsS3ObjectVersion: z
      .string()
      .min(1)
      .max(1024)
      .meta({
        description:
          'The version of the requirements.txt file on your Amazon S3 bucket. You must specify a version each time a <code>requirements.txt</code> file is updated. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/versioning-workflows.html">How S3 Versioning works</a>.',
      })
      .exactOptional(),
    RequirementsS3Path: z
      .string()
      .regex(/.*/)
      .min(1)
      .max(1024)
      .meta({
        description:
          'The relative path to the <code>requirements.txt</code> file on your Amazon S3 bucket. For example, <code>requirements.txt</code>. If specified, then a file version is required. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/working-dags-dependencies.html">Installing Python dependencies</a>.',
      })
      .exactOptional(),
    Schedulers: z
      .int()
      .max(5)
      .meta({
        description:
          'The number of Apache Airflow schedulers to run in your Amazon MWAA environment.',
      })
      .exactOptional(),
    SourceBucketArn: z
      .string()
      .regex(/^arn:aws(-[a-z]+)?:s3:::[a-z0-9.\-]+$/)
      .min(1)
      .max(1224)
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the Amazon S3 bucket where your DAG code and supporting files are stored. For example, <code>arn:aws:s3:::my-airflow-bucket-unique-name</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/mwaa-s3-bucket.html">Create an Amazon S3 bucket for Amazon MWAA</a>.',
      })
      .exactOptional(),
    StartupScriptS3ObjectVersion: z
      .string()
      .min(1)
      .max(1024)
      .meta({
        description:
          '<p> The version of the startup shell script in your Amazon S3 bucket. You must specify the <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/versioning-workflows.html">version ID</a> that Amazon S3 assigns to the file every time you update the script. </p> <p> Version IDs are Unicode, UTF-8 encoded, URL-ready, opaque strings that are no more than 1,024 bytes long. The following is an example: </p> <p> <code>3sL4kqtJlcpXroDTDmJ+rmSpXd3dIbrHY+MTRCxf3vjVBH40Nr8X8gdRQBpUMLUo</code> </p> <p> For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/using-startup-script.html">Using a startup script</a>. </p>',
      })
      .exactOptional(),
    StartupScriptS3Path: z
      .string()
      .regex(/.*/)
      .min(1)
      .max(1024)
      .meta({
        description:
          '<p>The relative path to the startup shell script in your Amazon S3 bucket. For example, <code>s3://mwaa-environment/startup.sh</code>.</p> <p> Amazon MWAA runs the script as your environment starts, and before running the Apache Airflow process. You can use this script to install dependencies, modify Apache Airflow configuration options, and set environment variables. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/using-startup-script.html">Using a startup script</a>. </p>',
      })
      .exactOptional(),
    WebserverAccessMode: z
      .enum(['PRIVATE_ONLY', 'PUBLIC_ONLY'])
      .meta({
        description:
          'The Apache Airflow <i>Web server</i> access mode. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-networking.html">Apache Airflow access modes</a>.',
      })
      .exactOptional(),
    WeeklyMaintenanceWindowStart: z
      .string()
      .regex(/(MON|TUE|WED|THU|FRI|SAT|SUN):([01]\d|2[0-3]):(00|30)/)
      .min(1)
      .max(9)
      .meta({
        description:
          'The day and time of the week in Coordinated Universal Time (UTC) 24-hour standard time to start weekly maintenance updates of your environment in the following format: <code>DAY:HH:MM</code>. For example: <code>TUE:03:30</code>. You can specify a start time in 30 minute increments only.',
      })
      .exactOptional(),
  }),
  response: UpdateEnvironmentOutputSchema,
})

export const getEnvironmentsHandler = defineHandler({
  query: z.object({
    MaxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(25),
      )
      .exactOptional(),
    NextToken: z.string().min(0).max(2048).exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListEnvironmentsOutputSchema,
})

export const postWebtokenNameHandler = defineHandler({
  param: z.object({
    Name: z
      .string()
      .regex(/^[a-zA-Z][0-9a-zA-Z-_]*$/)
      .min(1)
      .max(80),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: CreateWebLoginTokenResponseSchema,
})

export const getTagsResourceArnHandler = defineHandler({
  param: z.object({
    ResourceArn: z
      .string()
      .regex(/^arn:aws(-[a-z]+)?:airflow:[a-z0-9\-]+:\d{12}:environment\/\w+/)
      .min(1)
      .max(1224),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListTagsForResourceOutputSchema,
})

export const postTagsResourceArnHandler = defineHandler({
  param: z.object({
    ResourceArn: z
      .string()
      .regex(/^arn:aws(-[a-z]+)?:airflow:[a-z0-9\-]+:\d{12}:environment\/\w+/)
      .min(1)
      .max(1224),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Tags: z
      .record(z.string(), TagValueSchema)
      .meta({
        description:
          'The key-value tag pairs you want to associate to your environment. For example, <code>"Environment": "Staging"</code>. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services resources</a>.',
      }),
  }),
  response: TagResourceOutputSchema,
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: z.object({
    ResourceArn: z
      .string()
      .regex(/^arn:aws(-[a-z]+)?:airflow:[a-z0-9\-]+:\d{12}:environment\/\w+/)
      .min(1)
      .max(1224),
  }),
  query: z.object({
    tagKeys: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(TagKeySchema).min(0).max(50),
    ),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: UntagResourceOutputSchema,
})

export const postMetricsEnvironmentsEnvironmentNameHandler = defineHandler({
  param: z.object({
    EnvironmentName: z
      .string()
      .regex(/^[a-zA-Z][0-9a-zA-Z-_]*$/)
      .min(1)
      .max(80),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    MetricData: z
      .array(MetricDatumSchema)
      .meta({
        description:
          ' <b>Internal only</b>. Publishes metrics to Amazon CloudWatch. To learn more about the metrics published to Amazon CloudWatch, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/cw-metrics.html">Amazon MWAA performance metrics in Amazon CloudWatch</a>.',
      }),
  }),
  response: PublishMetricsOutputSchema,
})
