import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ResourceNotFoundExceptionSchema,
  CreateEnvironmentOutputSchema,
  ConfigValueSchema,
  ModuleLoggingConfigurationInputSchema,
  SecurityGroupListSchema,
  SubnetListSchema,
  TagValueSchema,
  ValidationExceptionSchema,
  InternalServerExceptionSchema,
  DeleteEnvironmentOutputSchema,
  GetEnvironmentOutputSchema,
  ListEnvironmentsOutputSchema,
  UpdateEnvironmentOutputSchema,
} from '../components'

export const environmentsHandler = new Hono()
  .get(
    '/environments/:Name',
    describeRoute({
      operationId: 'GetEnvironment',
      description: 'Describes an Amazon Managed Workflows for Apache Airflow (MWAA) environment.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetEnvironmentOutputSchema) } },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '482': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        Name: z
          .string()
          .regex(/^[a-zA-Z][0-9a-zA-Z-_]*$/)
          .min(1)
          .max(80),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/environments/:Name',
    describeRoute({
      operationId: 'CreateEnvironment',
      description: 'Creates an Amazon Managed Workflows for Apache Airflow (MWAA) environment.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateEnvironmentOutputSchema) } },
        },
        '480': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        Name: z
          .string()
          .regex(/^[a-zA-Z][0-9a-zA-Z-_]*$/)
          .min(1)
          .max(80),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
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
                  .meta({
                    description: 'Publishes Airflow DAG processing logs to CloudWatch Logs.',
                  }),
              )
              .exactOptional(),
            SchedulerLogs: z
              .intersection(
                ModuleLoggingConfigurationInputSchema,
                z
                  .any()
                  .meta({ description: 'Publishes Airflow scheduler logs to CloudWatch Logs.' }),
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
                z
                  .any()
                  .meta({ description: 'Publishes Airflow web server logs to CloudWatch Logs.' }),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/environments/:Name',
    describeRoute({
      operationId: 'DeleteEnvironment',
      description: 'Deletes an Amazon Managed Workflows for Apache Airflow (MWAA) environment.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeleteEnvironmentOutputSchema) } },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '482': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        Name: z
          .string()
          .regex(/^[a-zA-Z][0-9a-zA-Z-_]*$/)
          .min(1)
          .max(80),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/environments/:Name',
    describeRoute({
      operationId: 'UpdateEnvironment',
      description: 'Updates an Amazon Managed Workflows for Apache Airflow (MWAA) environment.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateEnvironmentOutputSchema) } },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '482': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        Name: z
          .string()
          .regex(/^[a-zA-Z][0-9a-zA-Z-_]*$/)
          .min(1)
          .max(80),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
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
                  .meta({
                    description: 'Publishes Airflow DAG processing logs to CloudWatch Logs.',
                  }),
              )
              .exactOptional(),
            SchedulerLogs: z
              .intersection(
                ModuleLoggingConfigurationInputSchema,
                z
                  .any()
                  .meta({ description: 'Publishes Airflow scheduler logs to CloudWatch Logs.' }),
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
                z
                  .any()
                  .meta({ description: 'Publishes Airflow web server logs to CloudWatch Logs.' }),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/environments',
    describeRoute({
      operationId: 'ListEnvironments',
      description: 'Lists the Amazon Managed Workflows for Apache Airflow (MWAA) environments.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListEnvironmentsOutputSchema) } },
        },
        '480': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        MaxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(25),
          )
          .exactOptional(),
        NextToken: z.string().min(0).max(2048).exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
