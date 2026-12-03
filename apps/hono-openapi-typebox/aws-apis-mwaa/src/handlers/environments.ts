import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

export const environmentsHandler = new Hono()
  .get(
    '/environments/:Name',
    describeRoute({
      operationId: 'GetEnvironment',
      description: 'Describes an Amazon Managed Workflows for Apache Airflow (MWAA) environment.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetEnvironmentOutputSchema)),
            },
          },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '482': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          Name: Type.String({ pattern: '^[a-zA-Z][0-9a-zA-Z-_]*$', minLength: 1, maxLength: 80 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateEnvironmentOutputSchema)),
            },
          },
        },
        '480': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '481': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          Name: Type.String({ pattern: '^[a-zA-Z][0-9a-zA-Z-_]*$', minLength: 1, maxLength: 80 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          AirflowConfigurationOptions: Type.Optional(
            Type.Record(Type.String(), ConfigValueSchema, {
              description:
                'A list of key-value pairs containing the Apache Airflow configuration options you want to attach to your environment. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-env-variables.html">Apache Airflow configuration options</a>.',
            }),
          ),
          AirflowVersion: Type.Optional(
            Type.String({
              pattern: '^[0-9a-z.]+$',
              minLength: 1,
              maxLength: 32,
              description:
                'The Apache Airflow version for your environment. If no value is specified, it defaults to the latest version. Valid values: <code>1.10.12</code>, <code>2.0.2</code>, <code>2.2.2</code>, and <code>2.4.3</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/airflow-versions.html">Apache Airflow versions on Amazon Managed Workflows for Apache Airflow (MWAA)</a>.',
            }),
          ),
          DagS3Path: Type.String({
            pattern: '.*',
            minLength: 1,
            maxLength: 1024,
            description:
              'The relative path to the DAGs folder on your Amazon S3 bucket. For example, <code>dags</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-dag-folder.html">Adding or updating DAGs</a>.',
          }),
          EnvironmentClass: Type.Optional(
            Type.String({
              minLength: 1,
              maxLength: 1024,
              description:
                'The environment class type. Valid values: <code>mw1.small</code>, <code>mw1.medium</code>, <code>mw1.large</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/environment-class.html">Amazon MWAA environment class</a>.',
            }),
          ),
          ExecutionRoleArn: Type.String({
            pattern: '^arn:aws(-[a-z]+)?:iam::\\d{12}:role/?[a-zA-Z_0-9+=,.@\\-_/]+$',
            minLength: 1,
            maxLength: 1224,
            description:
              'The Amazon Resource Name (ARN) of the execution role for your environment. An execution role is an Amazon Web Services Identity and Access Management (IAM) role that grants MWAA permission to access Amazon Web Services services and resources used by your environment. For example, <code>arn:aws:iam::123456789:role/my-execution-role</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/mwaa-create-role.html">Amazon MWAA Execution role</a>.',
          }),
          KmsKey: Type.Optional(
            Type.String({
              pattern:
                '^(((arn:aws(-[a-z]+)?:kms:[a-z]{2}-[a-z]+-\\d:\\d+:)?key\\/)?[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}|(arn:aws(-[a-z]+)?:kms:[a-z]{2}-[a-z]+-\\d:\\d+:)?alias/.+)$',
              minLength: 1,
              maxLength: 1224,
              description:
                'The Amazon Web Services Key Management Service (KMS) key to encrypt the data in your environment. You can use an Amazon Web Services owned CMK, or a Customer managed CMK (advanced). For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/create-environment.html">Create an Amazon MWAA environment</a>.',
            }),
          ),
          LoggingConfiguration: Type.Optional(
            Type.Object(
              {
                DagProcessingLogs: Type.Optional(
                  Type.Intersect([
                    ModuleLoggingConfigurationInputSchema,
                    Type.Any({
                      description: 'Publishes Airflow DAG processing logs to CloudWatch Logs.',
                    }),
                  ]),
                ),
                SchedulerLogs: Type.Optional(
                  Type.Intersect([
                    ModuleLoggingConfigurationInputSchema,
                    Type.Any({
                      description: 'Publishes Airflow scheduler logs to CloudWatch Logs.',
                    }),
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
                    Type.Any({
                      description: 'Publishes Airflow web server logs to CloudWatch Logs.',
                    }),
                  ]),
                ),
                WorkerLogs: Type.Optional(
                  Type.Intersect([
                    ModuleLoggingConfigurationInputSchema,
                    Type.Any({ description: 'Publishes Airflow worker logs to CloudWatch Logs.' }),
                  ]),
                ),
              },
              { description: 'Defines the Apache Airflow log types to send to CloudWatch Logs.' },
            ),
          ),
          MaxWorkers: Type.Optional(
            Type.Integer({
              minimum: 1,
              description:
                'The maximum number of workers that you want to run in your environment. MWAA scales the number of Apache Airflow workers up to the number you specify in the <code>MaxWorkers</code> field. For example, <code>20</code>. When there are no more tasks running, and no more in the queue, MWAA disposes of the extra workers leaving the one worker that is included with your environment, or the number you specify in <code>MinWorkers</code>.',
            }),
          ),
          MinWorkers: Type.Optional(
            Type.Integer({
              minimum: 1,
              description:
                'The minimum number of workers that you want to run in your environment. MWAA scales the number of Apache Airflow workers up to the number you specify in the <code>MaxWorkers</code> field. When there are no more tasks running, and no more in the queue, MWAA disposes of the extra workers leaving the worker count you specify in the <code>MinWorkers</code> field. For example, <code>2</code>.',
            }),
          ),
          NetworkConfiguration: Type.Object(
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
              description:
                'Describes the VPC networking components used to secure and enable network traffic between the Amazon Web Services resources for your environment. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/networking-about.html">About networking on Amazon MWAA</a>.',
            },
          ),
          PluginsS3ObjectVersion: Type.Optional(
            Type.String({
              minLength: 1,
              maxLength: 1024,
              description:
                'The version of the plugins.zip file on your Amazon S3 bucket. You must specify a version each time a plugins.zip file is updated. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/versioning-workflows.html">How S3 Versioning works</a>.',
            }),
          ),
          PluginsS3Path: Type.Optional(
            Type.String({
              pattern: '.*',
              minLength: 1,
              maxLength: 1024,
              description:
                'The relative path to the <code>plugins.zip</code> file on your Amazon S3 bucket. For example, <code>plugins.zip</code>. If specified, then the <code>plugins.zip</code> version is required. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-dag-import-plugins.html">Installing custom plugins</a>.',
            }),
          ),
          RequirementsS3ObjectVersion: Type.Optional(
            Type.String({
              minLength: 1,
              maxLength: 1024,
              description:
                'The version of the <code>requirements.txt</code> file on your Amazon S3 bucket. You must specify a version each time a requirements.txt file is updated. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/versioning-workflows.html">How S3 Versioning works</a>.',
            }),
          ),
          RequirementsS3Path: Type.Optional(
            Type.String({
              pattern: '.*',
              minLength: 1,
              maxLength: 1024,
              description:
                'The relative path to the <code>requirements.txt</code> file on your Amazon S3 bucket. For example, <code>requirements.txt</code>. If specified, then a version is required. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/working-dags-dependencies.html">Installing Python dependencies</a>.',
            }),
          ),
          Schedulers: Type.Optional(
            Type.Integer({
              maximum: 5,
              description:
                '<p>The number of Apache Airflow schedulers to run in your environment. Valid values:</p> <ul> <li> <p>v2 - Accepts between 2 to 5. Defaults to 2.</p> </li> <li> <p>v1 - Accepts 1.</p> </li> </ul>',
            }),
          ),
          SourceBucketArn: Type.String({
            pattern: '^arn:aws(-[a-z]+)?:s3:::[a-z0-9.\\-]+$',
            minLength: 1,
            maxLength: 1224,
            description:
              'The Amazon Resource Name (ARN) of the Amazon S3 bucket where your DAG code and supporting files are stored. For example, <code>arn:aws:s3:::my-airflow-bucket-unique-name</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/mwaa-s3-bucket.html">Create an Amazon S3 bucket for Amazon MWAA</a>.',
          }),
          StartupScriptS3ObjectVersion: Type.Optional(
            Type.String({
              minLength: 1,
              maxLength: 1024,
              description:
                '<p>The version of the startup shell script in your Amazon S3 bucket. You must specify the <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/versioning-workflows.html">version ID</a> that Amazon S3 assigns to the file every time you update the script. </p> <p> Version IDs are Unicode, UTF-8 encoded, URL-ready, opaque strings that are no more than 1,024 bytes long. The following is an example: </p> <p> <code>3sL4kqtJlcpXroDTDmJ+rmSpXd3dIbrHY+MTRCxf3vjVBH40Nr8X8gdRQBpUMLUo</code> </p> <p> For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/using-startup-script.html">Using a startup script</a>. </p>',
            }),
          ),
          StartupScriptS3Path: Type.Optional(
            Type.String({
              pattern: '.*',
              minLength: 1,
              maxLength: 1024,
              description:
                '<p>The relative path to the startup shell script in your Amazon S3 bucket. For example, <code>s3://mwaa-environment/startup.sh</code>.</p> <p> Amazon MWAA runs the script as your environment starts, and before running the Apache Airflow process. You can use this script to install dependencies, modify Apache Airflow configuration options, and set environment variables. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/using-startup-script.html">Using a startup script</a>. </p>',
            }),
          ),
          Tags: Type.Optional(
            Type.Record(Type.String(), TagValueSchema, {
              minProperties: 1,
              maxProperties: 50,
              description:
                'The key-value tag pairs you want to associate to your environment. For example, <code>"Environment": "Staging"</code>. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services resources</a>.',
            }),
          ),
          WebserverAccessMode: Type.Optional(
            Type.Union([Type.Literal('PRIVATE_ONLY'), Type.Literal('PUBLIC_ONLY')], {
              description:
                'The Apache Airflow <i>Web server</i> access mode. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-networking.html">Apache Airflow access modes</a>.',
            }),
          ),
          WeeklyMaintenanceWindowStart: Type.Optional(
            Type.String({
              pattern: '(MON|TUE|WED|THU|FRI|SAT|SUN):([01]\\d|2[0-3]):(00|30)',
              minLength: 1,
              maxLength: 9,
              description:
                'The day and time of the week in Coordinated Universal Time (UTC) 24-hour standard time to start weekly maintenance updates of your environment in the following format: <code>DAY:HH:MM</code>. For example: <code>TUE:03:30</code>. You can specify a start time in 30 minute increments only.',
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteEnvironmentOutputSchema)),
            },
          },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '482': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          Name: Type.String({ pattern: '^[a-zA-Z][0-9a-zA-Z-_]*$', minLength: 1, maxLength: 80 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateEnvironmentOutputSchema)),
            },
          },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '482': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          Name: Type.String({ pattern: '^[a-zA-Z][0-9a-zA-Z-_]*$', minLength: 1, maxLength: 80 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          AirflowConfigurationOptions: Type.Optional(
            Type.Record(Type.String(), ConfigValueSchema, {
              description:
                'A list of key-value pairs containing the Apache Airflow configuration options you want to attach to your environment. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-env-variables.html">Apache Airflow configuration options</a>.',
            }),
          ),
          AirflowVersion: Type.Optional(
            Type.String({
              pattern: '^[0-9a-z.]+$',
              minLength: 1,
              maxLength: 32,
              description:
                'The Apache Airflow version for your environment. If no value is specified, defaults to the latest version. Valid values: <code>1.10.12</code>, <code>2.0.2</code>, <code>2.2.2</code>, and <code>2.4.3</code>.',
            }),
          ),
          DagS3Path: Type.Optional(
            Type.String({
              pattern: '.*',
              minLength: 1,
              maxLength: 1024,
              description:
                'The relative path to the DAGs folder on your Amazon S3 bucket. For example, <code>dags</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-dag-folder.html">Adding or updating DAGs</a>.',
            }),
          ),
          EnvironmentClass: Type.Optional(
            Type.String({
              minLength: 1,
              maxLength: 1024,
              description:
                'The environment class type. Valid values: <code>mw1.small</code>, <code>mw1.medium</code>, <code>mw1.large</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/environment-class.html">Amazon MWAA environment class</a>.',
            }),
          ),
          ExecutionRoleArn: Type.Optional(
            Type.String({
              pattern: '^arn:aws(-[a-z]+)?:iam::\\d{12}:role/?[a-zA-Z_0-9+=,.@\\-_/]+$',
              minLength: 1,
              maxLength: 1224,
              description:
                'The Amazon Resource Name (ARN) of the execution role in IAM that allows MWAA to access Amazon Web Services resources in your environment. For example, <code>arn:aws:iam::123456789:role/my-execution-role</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/mwaa-create-role.html">Amazon MWAA Execution role</a>.',
            }),
          ),
          LoggingConfiguration: Type.Optional(
            Type.Object(
              {
                DagProcessingLogs: Type.Optional(
                  Type.Intersect([
                    ModuleLoggingConfigurationInputSchema,
                    Type.Any({
                      description: 'Publishes Airflow DAG processing logs to CloudWatch Logs.',
                    }),
                  ]),
                ),
                SchedulerLogs: Type.Optional(
                  Type.Intersect([
                    ModuleLoggingConfigurationInputSchema,
                    Type.Any({
                      description: 'Publishes Airflow scheduler logs to CloudWatch Logs.',
                    }),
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
                    Type.Any({
                      description: 'Publishes Airflow web server logs to CloudWatch Logs.',
                    }),
                  ]),
                ),
                WorkerLogs: Type.Optional(
                  Type.Intersect([
                    ModuleLoggingConfigurationInputSchema,
                    Type.Any({ description: 'Publishes Airflow worker logs to CloudWatch Logs.' }),
                  ]),
                ),
              },
              { description: 'Defines the Apache Airflow log types to send to CloudWatch Logs.' },
            ),
          ),
          MaxWorkers: Type.Optional(
            Type.Integer({
              minimum: 1,
              description:
                'The maximum number of workers that you want to run in your environment. MWAA scales the number of Apache Airflow workers up to the number you specify in the <code>MaxWorkers</code> field. For example, <code>20</code>. When there are no more tasks running, and no more in the queue, MWAA disposes of the extra workers leaving the one worker that is included with your environment, or the number you specify in <code>MinWorkers</code>.',
            }),
          ),
          MinWorkers: Type.Optional(
            Type.Integer({
              minimum: 1,
              description:
                'The minimum number of workers that you want to run in your environment. MWAA scales the number of Apache Airflow workers up to the number you specify in the <code>MaxWorkers</code> field. When there are no more tasks running, and no more in the queue, MWAA disposes of the extra workers leaving the worker count you specify in the <code>MinWorkers</code> field. For example, <code>2</code>.',
            }),
          ),
          NetworkConfiguration: Type.Optional(
            Type.Object(
              {
                SecurityGroupIds: Type.Optional(
                  Type.Intersect([
                    SecurityGroupListSchema,
                    Type.Any({
                      description:
                        'A list of security group IDs. A security group must be attached to the same VPC as the subnets. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/vpc-security.html">Security in your VPC on Amazon MWAA</a>.',
                    }),
                  ]),
                ),
              },
              {
                description:
                  'Defines the VPC networking components used to secure and enable network traffic between the Amazon Web Services resources for your environment. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/networking-about.html">About networking on Amazon MWAA</a>.',
              },
            ),
          ),
          PluginsS3ObjectVersion: Type.Optional(
            Type.String({
              minLength: 1,
              maxLength: 1024,
              description:
                'The version of the plugins.zip file on your Amazon S3 bucket. You must specify a version each time a <code>plugins.zip</code> file is updated. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/versioning-workflows.html">How S3 Versioning works</a>.',
            }),
          ),
          PluginsS3Path: Type.Optional(
            Type.String({
              pattern: '.*',
              minLength: 1,
              maxLength: 1024,
              description:
                'The relative path to the <code>plugins.zip</code> file on your Amazon S3 bucket. For example, <code>plugins.zip</code>. If specified, then the plugins.zip version is required. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-dag-import-plugins.html">Installing custom plugins</a>.',
            }),
          ),
          RequirementsS3ObjectVersion: Type.Optional(
            Type.String({
              minLength: 1,
              maxLength: 1024,
              description:
                'The version of the requirements.txt file on your Amazon S3 bucket. You must specify a version each time a <code>requirements.txt</code> file is updated. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/versioning-workflows.html">How S3 Versioning works</a>.',
            }),
          ),
          RequirementsS3Path: Type.Optional(
            Type.String({
              pattern: '.*',
              minLength: 1,
              maxLength: 1024,
              description:
                'The relative path to the <code>requirements.txt</code> file on your Amazon S3 bucket. For example, <code>requirements.txt</code>. If specified, then a file version is required. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/working-dags-dependencies.html">Installing Python dependencies</a>.',
            }),
          ),
          Schedulers: Type.Optional(
            Type.Integer({
              maximum: 5,
              description:
                'The number of Apache Airflow schedulers to run in your Amazon MWAA environment.',
            }),
          ),
          SourceBucketArn: Type.Optional(
            Type.String({
              pattern: '^arn:aws(-[a-z]+)?:s3:::[a-z0-9.\\-]+$',
              minLength: 1,
              maxLength: 1224,
              description:
                'The Amazon Resource Name (ARN) of the Amazon S3 bucket where your DAG code and supporting files are stored. For example, <code>arn:aws:s3:::my-airflow-bucket-unique-name</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/mwaa-s3-bucket.html">Create an Amazon S3 bucket for Amazon MWAA</a>.',
            }),
          ),
          StartupScriptS3ObjectVersion: Type.Optional(
            Type.String({
              minLength: 1,
              maxLength: 1024,
              description:
                '<p> The version of the startup shell script in your Amazon S3 bucket. You must specify the <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/versioning-workflows.html">version ID</a> that Amazon S3 assigns to the file every time you update the script. </p> <p> Version IDs are Unicode, UTF-8 encoded, URL-ready, opaque strings that are no more than 1,024 bytes long. The following is an example: </p> <p> <code>3sL4kqtJlcpXroDTDmJ+rmSpXd3dIbrHY+MTRCxf3vjVBH40Nr8X8gdRQBpUMLUo</code> </p> <p> For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/using-startup-script.html">Using a startup script</a>. </p>',
            }),
          ),
          StartupScriptS3Path: Type.Optional(
            Type.String({
              pattern: '.*',
              minLength: 1,
              maxLength: 1024,
              description:
                '<p>The relative path to the startup shell script in your Amazon S3 bucket. For example, <code>s3://mwaa-environment/startup.sh</code>.</p> <p> Amazon MWAA runs the script as your environment starts, and before running the Apache Airflow process. You can use this script to install dependencies, modify Apache Airflow configuration options, and set environment variables. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/using-startup-script.html">Using a startup script</a>. </p>',
            }),
          ),
          WebserverAccessMode: Type.Optional(
            Type.Union([Type.Literal('PRIVATE_ONLY'), Type.Literal('PUBLIC_ONLY')], {
              description:
                'The Apache Airflow <i>Web server</i> access mode. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-networking.html">Apache Airflow access modes</a>.',
            }),
          ),
          WeeklyMaintenanceWindowStart: Type.Optional(
            Type.String({
              pattern: '(MON|TUE|WED|THU|FRI|SAT|SUN):([01]\\d|2[0-3]):(00|30)',
              minLength: 1,
              maxLength: 9,
              description:
                'The day and time of the week in Coordinated Universal Time (UTC) 24-hour standard time to start weekly maintenance updates of your environment in the following format: <code>DAY:HH:MM</code>. For example: <code>TUE:03:30</code>. You can specify a start time in 30 minute increments only.',
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListEnvironmentsOutputSchema)),
            },
          },
        },
        '480': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '481': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          MaxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 25,
                () => 'must be <= 25',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          NextToken: Type.Optional(Type.String({ minLength: 0, maxLength: 2048 })),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
