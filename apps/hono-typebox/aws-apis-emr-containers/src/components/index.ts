import { Type, type Static } from 'typebox'

export const ResourceIdStringSchema = Type.String({
  pattern: '[0-9a-z]+',
  minLength: 1,
  maxLength: 64,
})

export type ResourceIdString = Static<typeof ResourceIdStringSchema>

export const CancelJobRunResponseSchema = Type.Object({
  id: Type.Optional(
    Type.Intersect([
      ResourceIdStringSchema,
      Type.Any({ description: 'The output contains the ID of the cancelled job run.' }),
    ]),
  ),
  virtualClusterId: Type.Optional(
    Type.Intersect([
      ResourceIdStringSchema,
      Type.Any({
        description:
          'The output contains the virtual cluster ID for which the job run is cancelled.',
      }),
    ]),
  ),
})

export type CancelJobRunResponse = Static<typeof CancelJobRunResponseSchema>

export const ValidationExceptionSchema = Type.Any()

export type ValidationException = Static<typeof ValidationExceptionSchema>

export const InternalServerExceptionSchema = Type.Any()

export type InternalServerException = Static<typeof InternalServerExceptionSchema>

export const ResourceNameStringSchema = Type.String({
  pattern: '[\\.\\-_/#A-Za-z0-9]+',
  minLength: 1,
  maxLength: 64,
})

export type ResourceNameString = Static<typeof ResourceNameStringSchema>

export const JobTemplateArnSchema = Type.String({
  pattern: '^arn:(aws[a-zA-Z0-9-]*):emr-containers:.+:(\\d{12}):\\/jobtemplates\\/[0-9a-zA-Z]+$',
  minLength: 60,
  maxLength: 1024,
})

export type JobTemplateArn = Static<typeof JobTemplateArnSchema>

export const DateSchema = Type.String({ format: 'date-time' })

export type Date = Static<typeof DateSchema>

export const CreateJobTemplateResponseSchema = Type.Object({
  id: Type.Optional(
    Type.Intersect([
      ResourceIdStringSchema,
      Type.Any({ description: 'This output display the created job template ID.' }),
    ]),
  ),
  name: Type.Optional(
    Type.Intersect([
      ResourceNameStringSchema,
      Type.Any({ description: 'This output displays the name of the created job template.' }),
    ]),
  ),
  arn: Type.Optional(
    Type.Intersect([
      JobTemplateArnSchema,
      Type.Any({ description: 'This output display the ARN of the created job template.' }),
    ]),
  ),
  createdAt: Type.Optional(
    Type.Intersect([
      DateSchema,
      Type.Any({
        description: 'This output displays the date and time when the job template was created.',
      }),
    ]),
  ),
})

export type CreateJobTemplateResponse = Static<typeof CreateJobTemplateResponseSchema>

export const ParametricIAMRoleArnSchema = Type.String({
  pattern:
    '(^arn:(aws[a-zA-Z0-9-]*):iam::(\\d{12})?:(role((\\u002F)|(\\u002F[\\u0021-\\u007F]+\\u002F))[\\w+=,.@-]+)$)|([\\.\\-_\\#A-Za-z0-9\\$\\{\\}]+)',
  minLength: 4,
  maxLength: 2048,
})

export type ParametricIAMRoleArn = Static<typeof ParametricIAMRoleArnSchema>

export const ParametricReleaseLabelSchema = Type.String({
  pattern: '([\\.\\-_/A-Za-z0-9]+|\\$\\{[a-zA-Z]\\w*\\})',
  minLength: 1,
  maxLength: 64,
})

export type ParametricReleaseLabel = Static<typeof ParametricReleaseLabelSchema>

export const String1024Schema = Type.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 1024 })

export type String1024 = Static<typeof String1024Schema>

export const ConfigurationListSchema = Type.Cyclic(
  {
    ConfigurationSchema: Type.Object(
      {
        classification: Type.Intersect([
          String1024Schema,
          Type.Any({ description: 'The classification within a configuration.' }),
        ]),
        properties: Type.Optional(
          Type.Any({
            description: 'A set of properties specified within a configuration classification.',
          }),
        ),
        configurations: Type.Optional(
          Type.Intersect([
            Type.Ref('ConfigurationListSchema'),
            Type.Any({
              description:
                'A list of additional configurations to apply within a configuration object.',
            }),
          ]),
        ),
      },
      {
        description:
          'A configuration specification to be used when provisioning virtual clusters, which can include configurations for applications and software bundled with Amazon EMR on EKS. A configuration consists of a classification, properties, and optional nested configurations. A classification refers to an application-specific configuration file. Properties are the settings you want to change in that file.',
      },
    ),
    ConfigurationListSchema: Type.Array(Type.Ref('ConfigurationSchema'), { maxItems: 100 }),
  },
  'ConfigurationListSchema',
)

export type ConfigurationList = Static<typeof ConfigurationListSchema>

export const ConfigurationSchema = Type.Cyclic(
  {
    ConfigurationListSchema: Type.Array(Type.Ref('ConfigurationSchema'), { maxItems: 100 }),
    ConfigurationSchema: Type.Object(
      {
        classification: Type.Intersect([
          String1024Schema,
          Type.Any({ description: 'The classification within a configuration.' }),
        ]),
        properties: Type.Optional(
          Type.Any({
            description: 'A set of properties specified within a configuration classification.',
          }),
        ),
        configurations: Type.Optional(
          Type.Intersect([
            Type.Ref('ConfigurationListSchema'),
            Type.Any({
              description:
                'A list of additional configurations to apply within a configuration object.',
            }),
          ]),
        ),
      },
      {
        description:
          'A configuration specification to be used when provisioning virtual clusters, which can include configurations for applications and software bundled with Amazon EMR on EKS. A configuration consists of a classification, properties, and optional nested configurations. A classification refers to an application-specific configuration file. Properties are the settings you want to change in that file.',
      },
    ),
  },
  'ConfigurationSchema',
)

export type Configuration = Static<typeof ConfigurationSchema>

export const TemplateParameterSchema = Type.String({
  pattern: '[\\.\\-_/#A-Za-z0-9\\$\\{\\}]+',
  minLength: 1,
  maxLength: 512,
})

export type TemplateParameter = Static<typeof TemplateParameterSchema>

export const String256Schema = Type.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 256 })

export type String256 = Static<typeof String256Schema>

export const ParametricCloudWatchMonitoringConfigurationSchema = Type.Object(
  {
    logGroupName: Type.Optional(
      Type.Intersect([
        TemplateParameterSchema,
        Type.Any({ description: ' The name of the log group for log publishing.' }),
      ]),
    ),
    logStreamNamePrefix: Type.Optional(
      Type.Intersect([
        String256Schema,
        Type.Any({ description: ' The specified name prefix for log streams.' }),
      ]),
    ),
  },
  {
    description:
      ' A configuration for CloudWatch monitoring. You can configure your jobs to send log information to CloudWatch Logs. This data type allows job template parameters to be specified within.',
  },
)

export type ParametricCloudWatchMonitoringConfiguration = Static<
  typeof ParametricCloudWatchMonitoringConfigurationSchema
>

export const UriStringSchema = Type.String({
  pattern: '[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDBFF-\\uDC00\\uDFFF\\r\\n\\t]*',
  minLength: 1,
  maxLength: 10280,
})

export type UriString = Static<typeof UriStringSchema>

export const ParametricS3MonitoringConfigurationSchema = Type.Object(
  {
    logUri: Type.Optional(
      Type.Intersect([
        UriStringSchema,
        Type.Any({ description: 'Amazon S3 destination URI for log publishing.' }),
      ]),
    ),
  },
  {
    description:
      ' Amazon S3 configuration for monitoring log publishing. You can configure your jobs to send log information to Amazon S3. This data type allows job template parameters to be specified within.',
  },
)

export type ParametricS3MonitoringConfiguration = Static<
  typeof ParametricS3MonitoringConfigurationSchema
>

export const ParametricMonitoringConfigurationSchema = Type.Object(
  {
    persistentAppUI: Type.Optional(
      Type.Intersect([
        TemplateParameterSchema,
        Type.Any({ description: ' Monitoring configurations for the persistent application UI.' }),
      ]),
    ),
    cloudWatchMonitoringConfiguration: Type.Optional(
      Type.Intersect([
        ParametricCloudWatchMonitoringConfigurationSchema,
        Type.Any({ description: ' Monitoring configurations for CloudWatch.' }),
      ]),
    ),
    s3MonitoringConfiguration: Type.Optional(
      Type.Intersect([
        ParametricS3MonitoringConfigurationSchema,
        Type.Any({ description: ' Amazon S3 configuration for monitoring log publishing.' }),
      ]),
    ),
  },
  {
    description:
      ' Configuration setting for monitoring. This data type allows job template parameters to be specified within.',
  },
)

export type ParametricMonitoringConfiguration = Static<
  typeof ParametricMonitoringConfigurationSchema
>

export const ParametricConfigurationOverridesSchema = Type.Object(
  {
    applicationConfiguration: Type.Optional(
      Type.Intersect([
        ConfigurationListSchema,
        Type.Any({
          description: ' The configurations for the application running by the job run.',
        }),
      ]),
    ),
    monitoringConfiguration: Type.Optional(
      Type.Intersect([
        ParametricMonitoringConfigurationSchema,
        Type.Any({ description: ' The configurations for monitoring. ' }),
      ]),
    ),
  },
  {
    description:
      ' A configuration specification to be used to override existing configurations. This data type allows job template parameters to be specified within.',
  },
)

export type ParametricConfigurationOverrides = Static<typeof ParametricConfigurationOverridesSchema>

export const EntryPointPathSchema = Type.String({
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 256,
})

export type EntryPointPath = Static<typeof EntryPointPathSchema>

export const EntryPointArgumentSchema = Type.String({
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 10280,
})

export type EntryPointArgument = Static<typeof EntryPointArgumentSchema>

export const EntryPointArgumentsSchema = Type.Array(EntryPointArgumentSchema)

export type EntryPointArguments = Static<typeof EntryPointArgumentsSchema>

export const SparkSubmitParametersSchema = Type.String({
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 102400,
})

export type SparkSubmitParameters = Static<typeof SparkSubmitParametersSchema>

export const SparkSubmitJobDriverSchema = Type.Object(
  {
    entryPoint: Type.Intersect([
      EntryPointPathSchema,
      Type.Any({ description: 'The entry point of job application.' }),
    ]),
    entryPointArguments: Type.Optional(
      Type.Intersect([
        EntryPointArgumentsSchema,
        Type.Any({ description: 'The arguments for job application.' }),
      ]),
    ),
    sparkSubmitParameters: Type.Optional(
      Type.Intersect([
        SparkSubmitParametersSchema,
        Type.Any({ description: 'The Spark submit parameters that are used for job runs.' }),
      ]),
    ),
  },
  { description: 'The information about job driver for Spark submit.' },
)

export type SparkSubmitJobDriver = Static<typeof SparkSubmitJobDriverSchema>

export const SparkSqlParametersSchema = Type.String({
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 102400,
})

export type SparkSqlParameters = Static<typeof SparkSqlParametersSchema>

export const SparkSqlJobDriverSchema = Type.Object(
  {
    entryPoint: Type.Optional(
      Type.Intersect([
        EntryPointPathSchema,
        Type.Any({ description: 'The SQL file to be executed.' }),
      ]),
    ),
    sparkSqlParameters: Type.Optional(
      Type.Intersect([
        SparkSqlParametersSchema,
        Type.Any({ description: 'The Spark parameters to be included in the Spark SQL command.' }),
      ]),
    ),
  },
  { description: 'The job driver for job type.' },
)

export type SparkSqlJobDriver = Static<typeof SparkSqlJobDriverSchema>

export const JobDriverSchema = Type.Object(
  {
    sparkSubmitJobDriver: Type.Optional(
      Type.Intersect([
        SparkSubmitJobDriverSchema,
        Type.Any({ description: 'The job driver parameters specified for spark submit.' }),
      ]),
    ),
    sparkSqlJobDriver: Type.Optional(
      Type.Intersect([
        SparkSqlJobDriverSchema,
        Type.Any({ description: 'The job driver for job type.' }),
      ]),
    ),
  },
  {
    description:
      'Specify the driver that the job runs on. Exactly one of the two available job drivers is required, either sparkSqlJobDriver or sparkSubmitJobDriver.',
  },
)

export type JobDriver = Static<typeof JobDriverSchema>

export const TemplateParameterDataTypeSchema = Type.Union([
  Type.Literal('NUMBER'),
  Type.Literal('STRING'),
])

export type TemplateParameterDataType = Static<typeof TemplateParameterDataTypeSchema>

export const TemplateParameterConfigurationSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Intersect([
        TemplateParameterDataTypeSchema,
        Type.Any({
          description:
            'The type of the job template parameter. Allowed values are: ‘STRING’, ‘NUMBER’.',
        }),
      ]),
    ),
    defaultValue: Type.Optional(
      Type.Intersect([
        String1024Schema,
        Type.Any({ description: 'The default value for the job template parameter.' }),
      ]),
    ),
  },
  { description: 'The configuration of a job template parameter.' },
)

export type TemplateParameterConfiguration = Static<typeof TemplateParameterConfigurationSchema>

export const TemplateParameterConfigurationMapSchema = Type.Record(
  Type.String(),
  TemplateParameterConfigurationSchema,
  { maxProperties: 20 },
)

export type TemplateParameterConfigurationMap = Static<
  typeof TemplateParameterConfigurationMapSchema
>

export const StringEmpty256Schema = Type.String({
  pattern: '.*\\S.*',
  minLength: 0,
  maxLength: 256,
})

export type StringEmpty256 = Static<typeof StringEmpty256Schema>

export const TagMapSchema = Type.Record(Type.String(), StringEmpty256Schema, {
  minProperties: 0,
  maxProperties: 50,
})

export type TagMap = Static<typeof TagMapSchema>

export const ResourceNotFoundExceptionSchema = Type.Any()

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const EndpointArnSchema = Type.String({
  pattern:
    '^arn:(aws[a-zA-Z0-9-]*):emr-containers:.+:(\\d{12}):\\/virtualclusters\\/[0-9a-zA-Z]+\\/endpoints\\/[0-9a-zA-Z]+$',
  minLength: 60,
  maxLength: 1024,
})

export type EndpointArn = Static<typeof EndpointArnSchema>

export const CreateManagedEndpointResponseSchema = Type.Object({
  id: Type.Optional(
    Type.Intersect([
      ResourceIdStringSchema,
      Type.Any({ description: 'The output contains the ID of the managed endpoint.' }),
    ]),
  ),
  name: Type.Optional(
    Type.Intersect([
      ResourceNameStringSchema,
      Type.Any({ description: 'The output contains the name of the managed endpoint.' }),
    ]),
  ),
  arn: Type.Optional(
    Type.Intersect([
      EndpointArnSchema,
      Type.Any({ description: 'The output contains the ARN of the managed endpoint.' }),
    ]),
  ),
  virtualClusterId: Type.Optional(
    Type.Intersect([
      ResourceIdStringSchema,
      Type.Any({ description: 'The output contains the ID of the virtual cluster.' }),
    ]),
  ),
})

export type CreateManagedEndpointResponse = Static<typeof CreateManagedEndpointResponseSchema>

export const PersistentAppUISchema = Type.Union([Type.Literal('ENABLED'), Type.Literal('DISABLED')])

export type PersistentAppUI = Static<typeof PersistentAppUISchema>

export const LogGroupNameSchema = Type.String({
  pattern: '[\\.\\-_/#A-Za-z0-9]+',
  minLength: 1,
  maxLength: 512,
})

export type LogGroupName = Static<typeof LogGroupNameSchema>

export const CloudWatchMonitoringConfigurationSchema = Type.Object(
  {
    logGroupName: Type.Intersect([
      LogGroupNameSchema,
      Type.Any({ description: 'The name of the log group for log publishing.' }),
    ]),
    logStreamNamePrefix: Type.Optional(
      Type.Intersect([
        String256Schema,
        Type.Any({ description: 'The specified name prefix for log streams.' }),
      ]),
    ),
  },
  {
    description:
      'A configuration for CloudWatch monitoring. You can configure your jobs to send log information to CloudWatch Logs.',
  },
)

export type CloudWatchMonitoringConfiguration = Static<
  typeof CloudWatchMonitoringConfigurationSchema
>

export const S3MonitoringConfigurationSchema = Type.Object(
  {
    logUri: Type.Intersect([
      UriStringSchema,
      Type.Any({ description: 'Amazon S3 destination URI for log publishing.' }),
    ]),
  },
  {
    description:
      ' Amazon S3 configuration for monitoring log publishing. You can configure your jobs to send log information to Amazon S3.',
  },
)

export type S3MonitoringConfiguration = Static<typeof S3MonitoringConfigurationSchema>

export const MonitoringConfigurationSchema = Type.Object(
  {
    persistentAppUI: Type.Optional(
      Type.Intersect([
        PersistentAppUISchema,
        Type.Any({ description: 'Monitoring configurations for the persistent application UI. ' }),
      ]),
    ),
    cloudWatchMonitoringConfiguration: Type.Optional(
      Type.Intersect([
        CloudWatchMonitoringConfigurationSchema,
        Type.Any({ description: 'Monitoring configurations for CloudWatch.' }),
      ]),
    ),
    s3MonitoringConfiguration: Type.Optional(
      Type.Intersect([
        S3MonitoringConfigurationSchema,
        Type.Any({ description: 'Amazon S3 configuration for monitoring log publishing.' }),
      ]),
    ),
  },
  { description: 'Configuration setting for monitoring.' },
)

export type MonitoringConfiguration = Static<typeof MonitoringConfigurationSchema>

export const VirtualClusterArnSchema = Type.String({
  pattern: '^arn:(aws[a-zA-Z0-9-]*):emr-containers:.+:(\\d{12}):\\/virtualclusters\\/[0-9a-zA-Z]+$',
  minLength: 60,
  maxLength: 1024,
})

export type VirtualClusterArn = Static<typeof VirtualClusterArnSchema>

export const CreateVirtualClusterResponseSchema = Type.Object({
  id: Type.Optional(
    Type.Intersect([
      ResourceIdStringSchema,
      Type.Any({ description: 'This output contains the virtual cluster ID.' }),
    ]),
  ),
  name: Type.Optional(
    Type.Intersect([
      ResourceNameStringSchema,
      Type.Any({ description: 'This output contains the name of the virtual cluster.' }),
    ]),
  ),
  arn: Type.Optional(
    Type.Intersect([
      VirtualClusterArnSchema,
      Type.Any({ description: 'This output contains the ARN of virtual cluster.' }),
    ]),
  ),
})

export type CreateVirtualClusterResponse = Static<typeof CreateVirtualClusterResponseSchema>

export const ContainerProviderTypeSchema = Type.Literal('EKS')

export type ContainerProviderType = Static<typeof ContainerProviderTypeSchema>

export const ClusterIdSchema = Type.String({
  pattern: '^[0-9A-Za-z][A-Za-z0-9\\-_]*',
  minLength: 1,
  maxLength: 100,
})

export type ClusterId = Static<typeof ClusterIdSchema>

export const KubernetesNamespaceSchema = Type.String({
  pattern: '[a-z0-9]([-a-z0-9]*[a-z0-9])?',
  minLength: 1,
  maxLength: 63,
})

export type KubernetesNamespace = Static<typeof KubernetesNamespaceSchema>

export const EksInfoSchema = Type.Object(
  {
    namespace: Type.Optional(
      Type.Intersect([
        KubernetesNamespaceSchema,
        Type.Any({ description: 'The namespaces of the Amazon EKS cluster.' }),
      ]),
    ),
  },
  { description: 'The information about the Amazon EKS cluster.' },
)

export type EksInfo = Static<typeof EksInfoSchema>

export const ContainerInfoSchema = Type.Object(
  {
    eksInfo: Type.Optional(
      Type.Intersect([
        EksInfoSchema,
        Type.Any({ description: 'The information about the Amazon EKS cluster.' }),
      ]),
    ),
  },
  { description: 'The information about the container used for a job run or a managed endpoint.' },
)

export type ContainerInfo = Static<typeof ContainerInfoSchema>

export const DeleteJobTemplateResponseSchema = Type.Object({
  id: Type.Optional(
    Type.Intersect([
      ResourceIdStringSchema,
      Type.Any({
        description: 'This output contains the ID of the job template that was deleted.',
      }),
    ]),
  ),
})

export type DeleteJobTemplateResponse = Static<typeof DeleteJobTemplateResponseSchema>

export const DeleteManagedEndpointResponseSchema = Type.Object({
  id: Type.Optional(
    Type.Intersect([
      ResourceIdStringSchema,
      Type.Any({ description: 'The output displays the ID of the managed endpoint.' }),
    ]),
  ),
  virtualClusterId: Type.Optional(
    Type.Intersect([
      ResourceIdStringSchema,
      Type.Any({ description: "The output displays the ID of the endpoint's virtual cluster." }),
    ]),
  ),
})

export type DeleteManagedEndpointResponse = Static<typeof DeleteManagedEndpointResponseSchema>

export const DeleteVirtualClusterResponseSchema = Type.Object({
  id: Type.Optional(
    Type.Intersect([
      ResourceIdStringSchema,
      Type.Any({
        description: 'This output contains the ID of the virtual cluster that will be deleted. ',
      }),
    ]),
  ),
})

export type DeleteVirtualClusterResponse = Static<typeof DeleteVirtualClusterResponseSchema>

export const JobArnSchema = Type.String({
  pattern:
    '^arn:(aws[a-zA-Z0-9-]*):emr-containers:.+:(\\d{12}):\\/virtualclusters\\/[0-9a-zA-Z]+\\/jobruns\\/[0-9a-zA-Z]+$',
  minLength: 60,
  maxLength: 1024,
})

export type JobArn = Static<typeof JobArnSchema>

export const JobRunStateSchema = Type.Union([
  Type.Literal('PENDING'),
  Type.Literal('SUBMITTED'),
  Type.Literal('RUNNING'),
  Type.Literal('FAILED'),
  Type.Literal('CANCELLED'),
  Type.Literal('CANCEL_PENDING'),
  Type.Literal('COMPLETED'),
])

export type JobRunState = Static<typeof JobRunStateSchema>

export const ClientTokenSchema = Type.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 64 })

export type ClientToken = Static<typeof ClientTokenSchema>

export const IAMRoleArnSchema = Type.String({
  pattern:
    '^arn:(aws[a-zA-Z0-9-]*):iam::(\\d{12})?:(role((\\u002F)|(\\u002F[\\u0021-\\u007F]+\\u002F))[\\w+=,.@-]+)$',
  minLength: 20,
  maxLength: 2048,
})

export type IAMRoleArn = Static<typeof IAMRoleArnSchema>

export const ReleaseLabelSchema = Type.String({
  pattern: '[\\.\\-_/A-Za-z0-9]+',
  minLength: 1,
  maxLength: 64,
})

export type ReleaseLabel = Static<typeof ReleaseLabelSchema>

export const ConfigurationOverridesSchema = Type.Object(
  {
    applicationConfiguration: Type.Optional(
      Type.Intersect([
        ConfigurationListSchema,
        Type.Any({
          description: 'The configurations for the application running by the job run. ',
        }),
      ]),
    ),
    monitoringConfiguration: Type.Optional(
      Type.Intersect([
        MonitoringConfigurationSchema,
        Type.Any({ description: 'The configurations for monitoring.' }),
      ]),
    ),
  },
  { description: 'A configuration specification to be used to override existing configurations.' },
)

export type ConfigurationOverrides = Static<typeof ConfigurationOverridesSchema>

export const RequestIdentityUserArnSchema = Type.String({
  pattern: '^arn:(aws[a-zA-Z0-9-]*):(iam|sts)::(\\d{12})?:[\\w/+=,.@-]+$',
  minLength: 20,
  maxLength: 2048,
})

export type RequestIdentityUserArn = Static<typeof RequestIdentityUserArnSchema>

export const FailureReasonSchema = Type.Union([
  Type.Literal('INTERNAL_ERROR'),
  Type.Literal('USER_ERROR'),
  Type.Literal('VALIDATION_ERROR'),
  Type.Literal('CLUSTER_UNAVAILABLE'),
])

export type FailureReason = Static<typeof FailureReasonSchema>

export const JavaIntegerSchema = Type.Integer()

export type JavaInteger = Static<typeof JavaIntegerSchema>

export const RetryPolicyConfigurationSchema = Type.Object(
  {
    maxAttempts: Type.Intersect([
      JavaIntegerSchema,
      Type.Any({ description: "The maximum number of attempts on the job's driver." }),
    ]),
  },
  { description: 'The configuration of the retry policy that the job runs on.' },
)

export type RetryPolicyConfiguration = Static<typeof RetryPolicyConfigurationSchema>

export const RetryPolicyExecutionSchema = Type.Object(
  {
    currentAttemptCount: Type.Intersect([
      JavaIntegerSchema,
      Type.Any({ description: 'The current number of attempts made on the driver of the job.' }),
    ]),
  },
  { description: 'The current status of the retry policy executed on the job.' },
)

export type RetryPolicyExecution = Static<typeof RetryPolicyExecutionSchema>

export const JobRunSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Intersect([ResourceIdStringSchema, Type.Any({ description: 'The ID of the job run.' })]),
    ),
    name: Type.Optional(
      Type.Intersect([
        ResourceNameStringSchema,
        Type.Any({ description: 'The name of the job run.' }),
      ]),
    ),
    virtualClusterId: Type.Optional(
      Type.Intersect([
        ResourceIdStringSchema,
        Type.Any({ description: "The ID of the job run's virtual cluster." }),
      ]),
    ),
    arn: Type.Optional(
      Type.Intersect([JobArnSchema, Type.Any({ description: 'The ARN of job run.' })]),
    ),
    state: Type.Optional(
      Type.Intersect([JobRunStateSchema, Type.Any({ description: 'The state of the job run. ' })]),
    ),
    clientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({ description: 'The client token used to start a job run.' }),
      ]),
    ),
    executionRoleArn: Type.Optional(
      Type.Intersect([
        IAMRoleArnSchema,
        Type.Any({ description: 'The execution role ARN of the job run.' }),
      ]),
    ),
    releaseLabel: Type.Optional(
      Type.Intersect([
        ReleaseLabelSchema,
        Type.Any({ description: 'The release version of Amazon EMR.' }),
      ]),
    ),
    configurationOverrides: Type.Optional(
      Type.Intersect([
        ConfigurationOverridesSchema,
        Type.Any({
          description:
            'The configuration settings that are used to override default configuration.',
        }),
      ]),
    ),
    jobDriver: Type.Optional(
      Type.Intersect([
        JobDriverSchema,
        Type.Any({ description: 'Parameters of job driver for the job run.' }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The date and time when the job run was created.' }),
      ]),
    ),
    createdBy: Type.Optional(
      Type.Intersect([
        RequestIdentityUserArnSchema,
        Type.Any({ description: 'The user who created the job run.' }),
      ]),
    ),
    finishedAt: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The date and time when the job run has finished.' }),
      ]),
    ),
    stateDetails: Type.Optional(
      Type.Intersect([
        String256Schema,
        Type.Any({ description: 'Additional details of the job run state.' }),
      ]),
    ),
    failureReason: Type.Optional(
      Type.Intersect([
        FailureReasonSchema,
        Type.Any({ description: 'The reasons why the job run has failed.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'The assigned tags of the job run.' }),
      ]),
    ),
    retryPolicyConfiguration: Type.Optional(
      Type.Intersect([
        RetryPolicyConfigurationSchema,
        Type.Any({ description: 'The configuration of the retry policy that the job runs on.' }),
      ]),
    ),
    retryPolicyExecution: Type.Optional(
      Type.Intersect([
        RetryPolicyExecutionSchema,
        Type.Any({ description: 'The current status of the retry policy executed on the job.' }),
      ]),
    ),
  },
  {
    description:
      'This entity describes a job run. A job run is a unit of work, such as a Spark jar, PySpark script, or SparkSQL query, that you submit to Amazon EMR on EKS. ',
  },
)

export type JobRun = Static<typeof JobRunSchema>

export const DescribeJobRunResponseSchema = Type.Object({
  jobRun: Type.Optional(
    Type.Intersect([
      JobRunSchema,
      Type.Any({ description: 'The output displays information about a job run.' }),
    ]),
  ),
})

export type DescribeJobRunResponse = Static<typeof DescribeJobRunResponseSchema>

export const JobTemplateDataSchema = Type.Object(
  {
    executionRoleArn: Type.Intersect([
      ParametricIAMRoleArnSchema,
      Type.Any({ description: 'The execution role ARN of the job run.' }),
    ]),
    releaseLabel: Type.Intersect([
      ParametricReleaseLabelSchema,
      Type.Any({ description: ' The release version of Amazon EMR.' }),
    ]),
    configurationOverrides: Type.Optional(
      Type.Intersect([
        ParametricConfigurationOverridesSchema,
        Type.Any({
          description:
            ' The configuration settings that are used to override defaults configuration.',
        }),
      ]),
    ),
    jobDriver: JobDriverSchema,
    parameterConfiguration: Type.Optional(
      Type.Intersect([
        TemplateParameterConfigurationMapSchema,
        Type.Any({ description: 'The configuration of parameters existing in the job template.' }),
      ]),
    ),
    jobTags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'The tags assigned to jobs started using the job template.' }),
      ]),
    ),
  },
  {
    description:
      'The values of StartJobRun API requests used in job runs started using the job template.',
  },
)

export type JobTemplateData = Static<typeof JobTemplateDataSchema>

export const KmsKeyArnSchema = Type.String({
  pattern:
    '^(arn:(aws[a-zA-Z0-9-]*):kms:([a-zA-Z0-9]+-?)+:(\\d{12})?:key\\/[(0-9a-zA-Z)-?]+|\\$\\{[a-zA-Z]\\w*\\})$',
  minLength: 3,
  maxLength: 2048,
})

export type KmsKeyArn = Static<typeof KmsKeyArnSchema>

export const String2048Schema = Type.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 2048 })

export type String2048 = Static<typeof String2048Schema>

export const JobTemplateSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        ResourceNameStringSchema,
        Type.Any({ description: 'The name of the job template.' }),
      ]),
    ),
    id: Type.Optional(
      Type.Intersect([
        ResourceIdStringSchema,
        Type.Any({ description: 'The ID of the job template.' }),
      ]),
    ),
    arn: Type.Optional(
      Type.Intersect([
        JobTemplateArnSchema,
        Type.Any({ description: 'The ARN of the job template.' }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: ' The date and time when the job template was created.' }),
      ]),
    ),
    createdBy: Type.Optional(
      Type.Intersect([
        RequestIdentityUserArnSchema,
        Type.Any({ description: ' The user who created the job template.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'The tags assigned to the job template.' }),
      ]),
    ),
    jobTemplateData: Type.Intersect([
      JobTemplateDataSchema,
      Type.Any({
        description: 'The job template data which holds values of StartJobRun API request.',
      }),
    ]),
    kmsKeyArn: Type.Optional(
      Type.Intersect([
        KmsKeyArnSchema,
        Type.Any({ description: ' The KMS key ARN used to encrypt the job template.' }),
      ]),
    ),
    decryptionError: Type.Optional(
      Type.Intersect([
        String2048Schema,
        Type.Any({
          description: 'The error message in case the decryption of job template fails.',
        }),
      ]),
    ),
  },
  {
    description:
      'This entity describes a job template. Job template stores values of StartJobRun API request in a template and can be used to start a job run. Job template allows two use cases: avoid repeating recurring StartJobRun API request values, enforcing certain values in StartJobRun API request.',
  },
)

export type JobTemplate = Static<typeof JobTemplateSchema>

export const DescribeJobTemplateResponseSchema = Type.Object({
  jobTemplate: Type.Optional(
    Type.Intersect([
      JobTemplateSchema,
      Type.Any({
        description: 'This output displays information about the specified job template.',
      }),
    ]),
  ),
})

export type DescribeJobTemplateResponse = Static<typeof DescribeJobTemplateResponseSchema>

export const EndpointTypeSchema = Type.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 64 })

export type EndpointType = Static<typeof EndpointTypeSchema>

export const EndpointStateSchema = Type.Union([
  Type.Literal('CREATING'),
  Type.Literal('ACTIVE'),
  Type.Literal('TERMINATING'),
  Type.Literal('TERMINATED'),
  Type.Literal('TERMINATED_WITH_ERRORS'),
])

export type EndpointState = Static<typeof EndpointStateSchema>

export const ACMCertArnSchema = Type.String({
  pattern: '^arn:(aws[a-zA-Z0-9-]*):acm:.+:(\\d{12}):certificate/.+$',
  minLength: 44,
  maxLength: 2048,
})

export type ACMCertArn = Static<typeof ACMCertArnSchema>

export const Base64EncodedSchema = Type.String({
  pattern: '^([A-Za-z0-9+/]{4})*([A-Za-z0-9+/]{4}|[A-Za-z0-9+/]{3}=|[A-Za-z0-9+/]{2}==)?$',
  maxLength: 5000,
})

export type Base64Encoded = Static<typeof Base64EncodedSchema>

export const CertificateSchema = Type.Object(
  {
    certificateArn: Type.Optional(
      Type.Intersect([
        ACMCertArnSchema,
        Type.Any({ description: 'The ARN of the certificate generated for managed endpoint.' }),
      ]),
    ),
    certificateData: Type.Optional(
      Type.Intersect([
        Base64EncodedSchema,
        Type.Any({
          description: 'The base64 encoded PEM certificate data generated for managed endpoint.',
        }),
      ]),
    ),
  },
  { description: 'The entity representing certificate data generated for managed endpoint.' },
)

export type Certificate = Static<typeof CertificateSchema>

export const SubnetIdsSchema = Type.Array(String256Schema)

export type SubnetIds = Static<typeof SubnetIdsSchema>

export const EndpointSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Intersect([
        ResourceIdStringSchema,
        Type.Any({ description: 'The ID of the endpoint.' }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        ResourceNameStringSchema,
        Type.Any({ description: 'The name of the endpoint.' }),
      ]),
    ),
    arn: Type.Optional(
      Type.Intersect([EndpointArnSchema, Type.Any({ description: 'The ARN of the endpoint.' })]),
    ),
    virtualClusterId: Type.Optional(
      Type.Intersect([
        ResourceIdStringSchema,
        Type.Any({ description: "The ID of the endpoint's virtual cluster." }),
      ]),
    ),
    type: Type.Optional(
      Type.Intersect([EndpointTypeSchema, Type.Any({ description: 'The type of the endpoint.' })]),
    ),
    state: Type.Optional(
      Type.Intersect([
        EndpointStateSchema,
        Type.Any({ description: 'The state of the endpoint.' }),
      ]),
    ),
    releaseLabel: Type.Optional(
      Type.Intersect([
        ReleaseLabelSchema,
        Type.Any({ description: 'The EMR release version to be used for the endpoint.' }),
      ]),
    ),
    executionRoleArn: Type.Optional(
      Type.Intersect([
        IAMRoleArnSchema,
        Type.Any({ description: 'The execution role ARN of the endpoint.' }),
      ]),
    ),
    certificateArn: Type.Optional(
      Type.Intersect([
        ACMCertArnSchema,
        Type.Any({
          description:
            'The certificate ARN of the endpoint. This field is under deprecation and will be removed in future.Customer provided certificate-arn is deprecated and would be removed in future.',
          deprecated: true,
        }),
      ]),
    ),
    certificateAuthority: Type.Optional(
      Type.Intersect([
        CertificateSchema,
        Type.Any({
          description:
            'The certificate generated by emr control plane on customer behalf to secure the managed endpoint.',
        }),
      ]),
    ),
    configurationOverrides: Type.Optional(
      Type.Intersect([
        ConfigurationOverridesSchema,
        Type.Any({
          description:
            'The configuration settings that are used to override existing configurations for endpoints.',
        }),
      ]),
    ),
    serverUrl: Type.Optional(
      Type.Intersect([
        UriStringSchema,
        Type.Any({ description: 'The server URL of the endpoint.' }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The date and time when the endpoint was created.' }),
      ]),
    ),
    securityGroup: Type.Optional(
      Type.Intersect([
        String256Schema,
        Type.Any({ description: 'The security group configuration of the endpoint. ' }),
      ]),
    ),
    subnetIds: Type.Optional(
      Type.Intersect([
        SubnetIdsSchema,
        Type.Any({ description: 'The subnet IDs of the endpoint. ' }),
      ]),
    ),
    stateDetails: Type.Optional(
      Type.Intersect([
        String256Schema,
        Type.Any({ description: ' Additional details of the endpoint state. ' }),
      ]),
    ),
    failureReason: Type.Optional(
      Type.Intersect([
        FailureReasonSchema,
        Type.Any({ description: ' The reasons why the endpoint has failed. ' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([TagMapSchema, Type.Any({ description: 'The tags of the endpoint. ' })]),
    ),
  },
  { description: 'This entity represents the endpoint that is managed by Amazon EMR on EKS.' },
)

export type Endpoint = Static<typeof EndpointSchema>

export const DescribeManagedEndpointResponseSchema = Type.Object({
  endpoint: Type.Optional(
    Type.Intersect([
      EndpointSchema,
      Type.Any({ description: 'This output displays information about a managed endpoint.' }),
    ]),
  ),
})

export type DescribeManagedEndpointResponse = Static<typeof DescribeManagedEndpointResponseSchema>

export const VirtualClusterStateSchema = Type.Union([
  Type.Literal('RUNNING'),
  Type.Literal('TERMINATING'),
  Type.Literal('TERMINATED'),
  Type.Literal('ARRESTED'),
])

export type VirtualClusterState = Static<typeof VirtualClusterStateSchema>

export const ContainerProviderSchema = Type.Object(
  {
    type: Type.Intersect([
      ContainerProviderTypeSchema,
      Type.Any({
        description:
          'The type of the container provider. Amazon EKS is the only supported type as of now.',
      }),
    ]),
    id: Type.Intersect([
      ClusterIdSchema,
      Type.Any({ description: 'The ID of the container cluster.' }),
    ]),
    info: Type.Optional(
      Type.Intersect([
        ContainerInfoSchema,
        Type.Any({ description: 'The information about the container cluster.' }),
      ]),
    ),
  },
  { description: 'The information about the container provider.' },
)

export type ContainerProvider = Static<typeof ContainerProviderSchema>

export const VirtualClusterSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Intersect([
        ResourceIdStringSchema,
        Type.Any({ description: 'The ID of the virtual cluster.' }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        ResourceNameStringSchema,
        Type.Any({ description: 'The name of the virtual cluster.' }),
      ]),
    ),
    arn: Type.Optional(
      Type.Intersect([
        VirtualClusterArnSchema,
        Type.Any({ description: 'The ARN of the virtual cluster.' }),
      ]),
    ),
    state: Type.Optional(
      Type.Intersect([
        VirtualClusterStateSchema,
        Type.Any({ description: 'The state of the virtual cluster.' }),
      ]),
    ),
    containerProvider: Type.Optional(
      Type.Intersect([
        ContainerProviderSchema,
        Type.Any({ description: 'The container provider of the virtual cluster.' }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The date and time when the virtual cluster is created.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'The assigned tags of the virtual cluster.' }),
      ]),
    ),
  },
  {
    description:
      'This entity describes a virtual cluster. A virtual cluster is a Kubernetes namespace that Amazon EMR is registered with. Amazon EMR uses virtual clusters to run jobs and host endpoints. Multiple virtual clusters can be backed by the same physical cluster. However, each virtual cluster maps to one namespace on an Amazon EKS cluster. Virtual clusters do not create any active resources that contribute to your bill or that require lifecycle management outside the service.',
  },
)

export type VirtualCluster = Static<typeof VirtualClusterSchema>

export const DescribeVirtualClusterResponseSchema = Type.Object({
  virtualCluster: Type.Optional(
    Type.Intersect([
      VirtualClusterSchema,
      Type.Any({
        description: 'This output displays information about the specified virtual cluster.',
      }),
    ]),
  ),
})

export type DescribeVirtualClusterResponse = Static<typeof DescribeVirtualClusterResponseSchema>

export const JobRunsSchema = Type.Array(JobRunSchema)

export type JobRuns = Static<typeof JobRunsSchema>

export const NextTokenSchema = Type.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 1024 })

export type NextToken = Static<typeof NextTokenSchema>

export const ListJobRunsResponseSchema = Type.Object({
  jobRuns: Type.Optional(
    Type.Intersect([
      JobRunsSchema,
      Type.Any({ description: 'This output lists information about the specified job runs.' }),
    ]),
  ),
  nextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({ description: 'This output displays the token for the next set of job runs.' }),
    ]),
  ),
})

export type ListJobRunsResponse = Static<typeof ListJobRunsResponseSchema>

export const JobTemplatesSchema = Type.Array(JobTemplateSchema)

export type JobTemplates = Static<typeof JobTemplatesSchema>

export const ListJobTemplatesResponseSchema = Type.Object({
  templates: Type.Optional(
    Type.Intersect([
      JobTemplatesSchema,
      Type.Any({ description: 'This output lists information about the specified job templates.' }),
    ]),
  ),
  nextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description: ' This output displays the token for the next set of job templates.',
      }),
    ]),
  ),
})

export type ListJobTemplatesResponse = Static<typeof ListJobTemplatesResponseSchema>

export const EndpointsSchema = Type.Array(EndpointSchema)

export type Endpoints = Static<typeof EndpointsSchema>

export const ListManagedEndpointsResponseSchema = Type.Object({
  endpoints: Type.Optional(
    Type.Intersect([
      EndpointsSchema,
      Type.Any({ description: 'The managed endpoints to be listed.' }),
    ]),
  ),
  nextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({ description: ' The token for the next set of endpoints to return. ' }),
    ]),
  ),
})

export type ListManagedEndpointsResponse = Static<typeof ListManagedEndpointsResponseSchema>

export const ListTagsForResourceResponseSchema = Type.Object({
  tags: Type.Optional(
    Type.Intersect([TagMapSchema, Type.Any({ description: 'The tags assigned to resources.' })]),
  ),
})

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const VirtualClustersSchema = Type.Array(VirtualClusterSchema)

export type VirtualClusters = Static<typeof VirtualClustersSchema>

export const ListVirtualClustersResponseSchema = Type.Object({
  virtualClusters: Type.Optional(
    Type.Intersect([
      VirtualClustersSchema,
      Type.Any({ description: 'This output lists the specified virtual clusters.' }),
    ]),
  ),
  nextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description: 'This output displays the token for the next set of virtual clusters.',
      }),
    ]),
  ),
})

export type ListVirtualClustersResponse = Static<typeof ListVirtualClustersResponseSchema>

export const StartJobRunResponseSchema = Type.Object({
  id: Type.Optional(
    Type.Intersect([
      ResourceIdStringSchema,
      Type.Any({ description: 'This output displays the started job run ID.' }),
    ]),
  ),
  name: Type.Optional(
    Type.Intersect([
      ResourceNameStringSchema,
      Type.Any({ description: 'This output displays the name of the started job run.' }),
    ]),
  ),
  arn: Type.Optional(
    Type.Intersect([
      JobArnSchema,
      Type.Any({ description: 'This output lists the ARN of job run.' }),
    ]),
  ),
  virtualClusterId: Type.Optional(
    Type.Intersect([
      ResourceIdStringSchema,
      Type.Any({
        description:
          'This output displays the virtual cluster ID for which the job run was submitted.',
      }),
    ]),
  ),
})

export type StartJobRunResponse = Static<typeof StartJobRunResponseSchema>

export const TagResourceResponseSchema = Type.Object({})

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = Type.Object({})

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const String128Schema = Type.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 128 })

export type String128 = Static<typeof String128Schema>

export const CancelJobRunRequestSchema = Type.Object({})

export type CancelJobRunRequest = Static<typeof CancelJobRunRequestSchema>

export const CreateJobTemplateRequestSchema = Type.Object({
  name: Type.Intersect([
    ResourceNameStringSchema,
    Type.Any({ description: 'The specified name of the job template.' }),
  ]),
  clientToken: Type.Intersect([
    ClientTokenSchema,
    Type.Any({ description: 'The client token of the job template.' }),
  ]),
  jobTemplateData: Type.Intersect([
    JobTemplateDataSchema,
    Type.Any({
      description: 'The job template data which holds values of StartJobRun API request.',
    }),
  ]),
  tags: Type.Optional(
    Type.Intersect([
      TagMapSchema,
      Type.Any({ description: 'The tags that are associated with the job template.' }),
    ]),
  ),
  kmsKeyArn: Type.Optional(
    Type.Intersect([
      KmsKeyArnSchema,
      Type.Any({ description: 'The KMS key ARN used to encrypt the job template.' }),
    ]),
  ),
})

export type CreateJobTemplateRequest = Static<typeof CreateJobTemplateRequestSchema>

export const CreateManagedEndpointRequestSchema = Type.Object({
  name: Type.Intersect([
    ResourceNameStringSchema,
    Type.Any({ description: 'The name of the managed endpoint.' }),
  ]),
  type: Type.Intersect([
    EndpointTypeSchema,
    Type.Any({ description: 'The type of the managed endpoint.' }),
  ]),
  releaseLabel: Type.Intersect([
    ReleaseLabelSchema,
    Type.Any({ description: 'The Amazon EMR release version.' }),
  ]),
  executionRoleArn: Type.Intersect([
    IAMRoleArnSchema,
    Type.Any({ description: 'The ARN of the execution role.' }),
  ]),
  certificateArn: Type.Optional(
    Type.Intersect([
      ACMCertArnSchema,
      Type.Any({
        description:
          'The certificate ARN provided by users for the managed endpoint. This field is under deprecation and will be removed in future releases.Customer provided certificate-arn is deprecated and would be removed in future.',
        deprecated: true,
      }),
    ]),
  ),
  configurationOverrides: Type.Optional(
    Type.Intersect([
      ConfigurationOverridesSchema,
      Type.Any({
        description:
          'The configuration settings that will be used to override existing configurations.',
      }),
    ]),
  ),
  clientToken: Type.Intersect([
    ClientTokenSchema,
    Type.Any({ description: 'The client idempotency token for this create call.' }),
  ]),
  tags: Type.Optional(
    Type.Intersect([TagMapSchema, Type.Any({ description: 'The tags of the managed endpoint. ' })]),
  ),
})

export type CreateManagedEndpointRequest = Static<typeof CreateManagedEndpointRequestSchema>

export const CreateVirtualClusterRequestSchema = Type.Object({
  name: Type.Intersect([
    ResourceNameStringSchema,
    Type.Any({ description: 'The specified name of the virtual cluster.' }),
  ]),
  containerProvider: Type.Intersect([
    ContainerProviderSchema,
    Type.Any({ description: 'The container provider of the virtual cluster.' }),
  ]),
  clientToken: Type.Intersect([
    ClientTokenSchema,
    Type.Any({ description: 'The client token of the virtual cluster.' }),
  ]),
  tags: Type.Optional(
    Type.Intersect([
      TagMapSchema,
      Type.Any({ description: 'The tags assigned to the virtual cluster.' }),
    ]),
  ),
})

export type CreateVirtualClusterRequest = Static<typeof CreateVirtualClusterRequestSchema>

export const DeleteJobTemplateRequestSchema = Type.Object({})

export type DeleteJobTemplateRequest = Static<typeof DeleteJobTemplateRequestSchema>

export const DeleteManagedEndpointRequestSchema = Type.Object({})

export type DeleteManagedEndpointRequest = Static<typeof DeleteManagedEndpointRequestSchema>

export const DeleteVirtualClusterRequestSchema = Type.Object({})

export type DeleteVirtualClusterRequest = Static<typeof DeleteVirtualClusterRequestSchema>

export const DescribeJobRunRequestSchema = Type.Object({})

export type DescribeJobRunRequest = Static<typeof DescribeJobRunRequestSchema>

export const DescribeJobTemplateRequestSchema = Type.Object({})

export type DescribeJobTemplateRequest = Static<typeof DescribeJobTemplateRequestSchema>

export const DescribeManagedEndpointRequestSchema = Type.Object({})

export type DescribeManagedEndpointRequest = Static<typeof DescribeManagedEndpointRequestSchema>

export const DescribeVirtualClusterRequestSchema = Type.Object({})

export type DescribeVirtualClusterRequest = Static<typeof DescribeVirtualClusterRequestSchema>

export const EndpointStatesSchema = Type.Array(EndpointStateSchema, { maxItems: 10 })

export type EndpointStates = Static<typeof EndpointStatesSchema>

export const EndpointTypesSchema = Type.Array(EndpointTypeSchema, { maxItems: 10 })

export type EndpointTypes = Static<typeof EndpointTypesSchema>

export const JobRunStatesSchema = Type.Array(JobRunStateSchema, { maxItems: 10 })

export type JobRunStates = Static<typeof JobRunStatesSchema>

export const ListJobRunsRequestSchema = Type.Object({})

export type ListJobRunsRequest = Static<typeof ListJobRunsRequestSchema>

export const ListJobTemplatesRequestSchema = Type.Object({})

export type ListJobTemplatesRequest = Static<typeof ListJobTemplatesRequestSchema>

export const ListManagedEndpointsRequestSchema = Type.Object({})

export type ListManagedEndpointsRequest = Static<typeof ListManagedEndpointsRequestSchema>

export const RsiArnSchema = Type.String({
  pattern: '^arn:(aws[a-zA-Z0-9-]*):emr-containers:.+:(\\d{12}):/virtualclusters/.+$',
  minLength: 60,
  maxLength: 500,
})

export type RsiArn = Static<typeof RsiArnSchema>

export const ListTagsForResourceRequestSchema = Type.Object({})

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const VirtualClusterStatesSchema = Type.Array(VirtualClusterStateSchema, { maxItems: 10 })

export type VirtualClusterStates = Static<typeof VirtualClusterStatesSchema>

export const ListVirtualClustersRequestSchema = Type.Object({})

export type ListVirtualClustersRequest = Static<typeof ListVirtualClustersRequestSchema>

export const SensitivePropertiesMapSchema = Type.Record(Type.String(), String1024Schema, {
  maxProperties: 100,
})

export type SensitivePropertiesMap = Static<typeof SensitivePropertiesMapSchema>

export const TemplateParameterInputMapSchema = Type.Record(Type.String(), String1024Schema, {
  maxProperties: 20,
})

export type TemplateParameterInputMap = Static<typeof TemplateParameterInputMapSchema>

export const StartJobRunRequestSchema = Type.Object({
  name: Type.Optional(
    Type.Intersect([
      ResourceNameStringSchema,
      Type.Any({ description: 'The name of the job run.' }),
    ]),
  ),
  clientToken: Type.Intersect([
    ClientTokenSchema,
    Type.Any({ description: 'The client idempotency token of the job run request. ' }),
  ]),
  executionRoleArn: Type.Optional(
    Type.Intersect([
      IAMRoleArnSchema,
      Type.Any({ description: 'The execution role ARN for the job run.' }),
    ]),
  ),
  releaseLabel: Type.Optional(
    Type.Intersect([
      ReleaseLabelSchema,
      Type.Any({ description: 'The Amazon EMR release version to use for the job run.' }),
    ]),
  ),
  jobDriver: Type.Optional(
    Type.Intersect([JobDriverSchema, Type.Any({ description: 'The job driver for the job run.' })]),
  ),
  configurationOverrides: Type.Optional(
    Type.Intersect([
      ConfigurationOverridesSchema,
      Type.Any({ description: 'The configuration overrides for the job run.' }),
    ]),
  ),
  tags: Type.Optional(
    Type.Intersect([TagMapSchema, Type.Any({ description: 'The tags assigned to job runs.' })]),
  ),
  jobTemplateId: Type.Optional(
    Type.Intersect([
      ResourceIdStringSchema,
      Type.Any({ description: 'The job template ID to be used to start the job run.' }),
    ]),
  ),
  jobTemplateParameters: Type.Optional(
    Type.Intersect([
      TemplateParameterInputMapSchema,
      Type.Any({ description: 'The values of job template parameters to start a job run.' }),
    ]),
  ),
  retryPolicyConfiguration: Type.Optional(
    Type.Intersect([
      RetryPolicyConfigurationSchema,
      Type.Any({ description: 'The retry policy configuration for the job run.' }),
    ]),
  ),
})

export type StartJobRunRequest = Static<typeof StartJobRunRequestSchema>

export const TagKeyListSchema = Type.Array(String128Schema, { minItems: 0, maxItems: 50 })

export type TagKeyList = Static<typeof TagKeyListSchema>

export const TagResourceRequestSchema = Type.Object({
  tags: Type.Intersect([
    TagMapSchema,
    Type.Any({ description: 'The tags assigned to resources.' }),
  ]),
})

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const TemplateParameterNameSchema = Type.String({
  pattern: '[\\.\\-_\\#A-Za-z0-9]+',
  minLength: 1,
  maxLength: 512,
})

export type TemplateParameterName = Static<typeof TemplateParameterNameSchema>

export const UntagResourceRequestSchema = Type.Object({})

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const XAmzContentSha256ParamsSchema = Type.String()
export const XAmzDateParamsSchema = Type.String()
export const XAmzAlgorithmParamsSchema = Type.String()
export const XAmzCredentialParamsSchema = Type.String()
export const XAmzSecurityTokenParamsSchema = Type.String()
export const XAmzSignatureParamsSchema = Type.String()
export const XAmzSignedHeadersParamsSchema = Type.String()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
