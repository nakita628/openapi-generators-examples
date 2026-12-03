import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ResourceIdStringSchema = v.pipe(
  v.string(),
  v.regex(/[0-9a-z]+/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type ResourceIdString = v.InferOutput<typeof ResourceIdStringSchema>

export const CancelJobRunResponseSchema = v.partial(
  v.object({
    id: v.intersect([
      ResourceIdStringSchema,
      v.pipe(v.any(), v.description('The output contains the ID of the cancelled job run.')),
    ]),
    virtualClusterId: v.intersect([
      ResourceIdStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The output contains the virtual cluster ID for which the job run is cancelled.',
        ),
      ),
    ]),
  }),
)

export type CancelJobRunResponse = v.InferOutput<typeof CancelJobRunResponseSchema>

export const ValidationExceptionSchema = v.any()

export type ValidationException = v.InferOutput<typeof ValidationExceptionSchema>

export const InternalServerExceptionSchema = v.any()

export type InternalServerException = v.InferOutput<typeof InternalServerExceptionSchema>

export const ResourceNameStringSchema = v.pipe(
  v.string(),
  v.regex(/[\.\-_\/#A-Za-z0-9]+/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type ResourceNameString = v.InferOutput<typeof ResourceNameStringSchema>

export const JobTemplateArnSchema = v.pipe(
  v.string(),
  v.regex(/^arn:(aws[a-zA-Z0-9-]*):emr-containers:.+:(\d{12}):\/jobtemplates\/[0-9a-zA-Z]+$/),
  v.minCodePoints(60),
  v.maxCodePoints(1024),
)

export type JobTemplateArn = v.InferOutput<typeof JobTemplateArnSchema>

export const DateSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type Date = v.InferOutput<typeof DateSchema>

export const CreateJobTemplateResponseSchema = v.partial(
  v.object({
    id: v.intersect([
      ResourceIdStringSchema,
      v.pipe(v.any(), v.description('This output display the created job template ID.')),
    ]),
    name: v.intersect([
      ResourceNameStringSchema,
      v.pipe(v.any(), v.description('This output displays the name of the created job template.')),
    ]),
    arn: v.intersect([
      JobTemplateArnSchema,
      v.pipe(v.any(), v.description('This output display the ARN of the created job template.')),
    ]),
    createdAt: v.intersect([
      DateSchema,
      v.pipe(
        v.any(),
        v.description('This output displays the date and time when the job template was created.'),
      ),
    ]),
  }),
)

export type CreateJobTemplateResponse = v.InferOutput<typeof CreateJobTemplateResponseSchema>

export const ParametricIAMRoleArnSchema = v.pipe(
  v.string(),
  v.regex(
    /(^arn:(aws[a-zA-Z0-9-]*):iam::(\d{12})?:(role((\u002F)|(\u002F[\u0021-\u007F]+\u002F))[\w+=,.@-]+)$)|([\.\-_\#A-Za-z0-9\$\{\}]+)/,
  ),
  v.minCodePoints(4),
  v.maxCodePoints(2048),
)

export type ParametricIAMRoleArn = v.InferOutput<typeof ParametricIAMRoleArnSchema>

export const ParametricReleaseLabelSchema = v.pipe(
  v.string(),
  v.regex(/([\.\-_\/A-Za-z0-9]+|\$\{[a-zA-Z]\w*\})/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type ParametricReleaseLabel = v.InferOutput<typeof ParametricReleaseLabelSchema>

export const String1024Schema = v.pipe(
  v.string(),
  v.regex(/.*\S.*/),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type String1024 = v.InferOutput<typeof String1024Schema>

type ConfigurationListType = v.InferOutput<typeof ConfigurationSchema>[]

export const ConfigurationListSchema: v.GenericSchema<ConfigurationListType> = v.pipe(
  v.array(v.lazy(() => ConfigurationSchema)),
  v.maxLength(100),
)

export type ConfigurationList = v.InferOutput<typeof ConfigurationListSchema>

type ConfigurationType = {
  classification: v.InferOutput<typeof String1024Schema> & { [key: string]: unknown }
  properties?: { [key: string]: unknown } | undefined
  configurations?:
    | (v.InferOutput<typeof ConfigurationListSchema> & { [key: string]: unknown })
    | undefined
}

export const ConfigurationSchema: v.GenericSchema<ConfigurationType> = v.pipe(
  v.object({
    classification: v.intersect([
      String1024Schema,
      v.pipe(v.any(), v.description('The classification within a configuration.')),
    ]),
    properties: v.optional(
      v.pipe(
        v.any(),
        v.description('A set of properties specified within a configuration classification.'),
      ),
    ),
    configurations: v.optional(
      v.intersect([
        v.lazy(() => ConfigurationListSchema),
        v.pipe(
          v.any(),
          v.description(
            'A list of additional configurations to apply within a configuration object.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'A configuration specification to be used when provisioning virtual clusters, which can include configurations for applications and software bundled with Amazon EMR on EKS. A configuration consists of a classification, properties, and optional nested configurations. A classification refers to an application-specific configuration file. Properties are the settings you want to change in that file.',
  ),
)

export type Configuration = v.InferOutput<typeof ConfigurationSchema>

export const TemplateParameterSchema = v.pipe(
  v.string(),
  v.regex(/[\.\-_\/#A-Za-z0-9\$\{\}]+/),
  v.minCodePoints(1),
  v.maxCodePoints(512),
)

export type TemplateParameter = v.InferOutput<typeof TemplateParameterSchema>

export const String256Schema = v.pipe(
  v.string(),
  v.regex(/.*\S.*/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type String256 = v.InferOutput<typeof String256Schema>

export const ParametricCloudWatchMonitoringConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      logGroupName: v.intersect([
        TemplateParameterSchema,
        v.pipe(v.any(), v.description(' The name of the log group for log publishing.')),
      ]),
      logStreamNamePrefix: v.intersect([
        String256Schema,
        v.pipe(v.any(), v.description(' The specified name prefix for log streams.')),
      ]),
    }),
  ),
  v.description(
    ' A configuration for CloudWatch monitoring. You can configure your jobs to send log information to CloudWatch Logs. This data type allows job template parameters to be specified within.',
  ),
)

export type ParametricCloudWatchMonitoringConfiguration = v.InferOutput<
  typeof ParametricCloudWatchMonitoringConfigurationSchema
>

export const UriStringSchema = v.pipe(
  v.string(),
  v.regex(/[\u0020-\uD7FF\uE000-\uFFFD\uD800\uDBFF-\uDC00\uDFFF\r\n\t]*/),
  v.minCodePoints(1),
  v.maxCodePoints(10280),
)

export type UriString = v.InferOutput<typeof UriStringSchema>

export const ParametricS3MonitoringConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      logUri: v.intersect([
        UriStringSchema,
        v.pipe(v.any(), v.description('Amazon S3 destination URI for log publishing.')),
      ]),
    }),
  ),
  v.description(
    ' Amazon S3 configuration for monitoring log publishing. You can configure your jobs to send log information to Amazon S3. This data type allows job template parameters to be specified within.',
  ),
)

export type ParametricS3MonitoringConfiguration = v.InferOutput<
  typeof ParametricS3MonitoringConfigurationSchema
>

export const ParametricMonitoringConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      persistentAppUI: v.intersect([
        TemplateParameterSchema,
        v.pipe(
          v.any(),
          v.description(' Monitoring configurations for the persistent application UI.'),
        ),
      ]),
      cloudWatchMonitoringConfiguration: v.intersect([
        ParametricCloudWatchMonitoringConfigurationSchema,
        v.pipe(v.any(), v.description(' Monitoring configurations for CloudWatch.')),
      ]),
      s3MonitoringConfiguration: v.intersect([
        ParametricS3MonitoringConfigurationSchema,
        v.pipe(v.any(), v.description(' Amazon S3 configuration for monitoring log publishing.')),
      ]),
    }),
  ),
  v.description(
    ' Configuration setting for monitoring. This data type allows job template parameters to be specified within.',
  ),
)

export type ParametricMonitoringConfiguration = v.InferOutput<
  typeof ParametricMonitoringConfigurationSchema
>

export const ParametricConfigurationOverridesSchema = v.pipe(
  v.partial(
    v.object({
      applicationConfiguration: v.intersect([
        ConfigurationListSchema,
        v.pipe(
          v.any(),
          v.description(' The configurations for the application running by the job run.'),
        ),
      ]),
      monitoringConfiguration: v.intersect([
        ParametricMonitoringConfigurationSchema,
        v.pipe(v.any(), v.description(' The configurations for monitoring. ')),
      ]),
    }),
  ),
  v.description(
    ' A configuration specification to be used to override existing configurations. This data type allows job template parameters to be specified within.',
  ),
)

export type ParametricConfigurationOverrides = v.InferOutput<
  typeof ParametricConfigurationOverridesSchema
>

export const EntryPointPathSchema = v.pipe(
  v.string(),
  v.regex(/.*\S.*/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type EntryPointPath = v.InferOutput<typeof EntryPointPathSchema>

export const EntryPointArgumentSchema = v.pipe(
  v.string(),
  v.regex(/.*\S.*/),
  v.minCodePoints(1),
  v.maxCodePoints(10280),
)

export type EntryPointArgument = v.InferOutput<typeof EntryPointArgumentSchema>

export const EntryPointArgumentsSchema = v.array(EntryPointArgumentSchema)

export type EntryPointArguments = v.InferOutput<typeof EntryPointArgumentsSchema>

export const SparkSubmitParametersSchema = v.pipe(
  v.string(),
  v.regex(/.*\S.*/),
  v.minCodePoints(1),
  v.maxCodePoints(102400),
)

export type SparkSubmitParameters = v.InferOutput<typeof SparkSubmitParametersSchema>

export const SparkSubmitJobDriverSchema = v.pipe(
  v.object({
    entryPoint: v.intersect([
      EntryPointPathSchema,
      v.pipe(v.any(), v.description('The entry point of job application.')),
    ]),
    entryPointArguments: v.optional(
      v.intersect([
        EntryPointArgumentsSchema,
        v.pipe(v.any(), v.description('The arguments for job application.')),
      ]),
    ),
    sparkSubmitParameters: v.optional(
      v.intersect([
        SparkSubmitParametersSchema,
        v.pipe(v.any(), v.description('The Spark submit parameters that are used for job runs.')),
      ]),
    ),
  }),
  v.description('The information about job driver for Spark submit.'),
)

export type SparkSubmitJobDriver = v.InferOutput<typeof SparkSubmitJobDriverSchema>

export const SparkSqlParametersSchema = v.pipe(
  v.string(),
  v.regex(/.*\S.*/),
  v.minCodePoints(1),
  v.maxCodePoints(102400),
)

export type SparkSqlParameters = v.InferOutput<typeof SparkSqlParametersSchema>

export const SparkSqlJobDriverSchema = v.pipe(
  v.partial(
    v.object({
      entryPoint: v.intersect([
        EntryPointPathSchema,
        v.pipe(v.any(), v.description('The SQL file to be executed.')),
      ]),
      sparkSqlParameters: v.intersect([
        SparkSqlParametersSchema,
        v.pipe(
          v.any(),
          v.description('The Spark parameters to be included in the Spark SQL command.'),
        ),
      ]),
    }),
  ),
  v.description('The job driver for job type.'),
)

export type SparkSqlJobDriver = v.InferOutput<typeof SparkSqlJobDriverSchema>

export const JobDriverSchema = v.pipe(
  v.partial(
    v.object({
      sparkSubmitJobDriver: v.intersect([
        SparkSubmitJobDriverSchema,
        v.pipe(v.any(), v.description('The job driver parameters specified for spark submit.')),
      ]),
      sparkSqlJobDriver: v.intersect([
        SparkSqlJobDriverSchema,
        v.pipe(v.any(), v.description('The job driver for job type.')),
      ]),
    }),
  ),
  v.description(
    'Specify the driver that the job runs on. Exactly one of the two available job drivers is required, either sparkSqlJobDriver or sparkSubmitJobDriver.',
  ),
)

export type JobDriver = v.InferOutput<typeof JobDriverSchema>

export const TemplateParameterDataTypeSchema = v.picklist(['NUMBER', 'STRING'])

export type TemplateParameterDataType = v.InferOutput<typeof TemplateParameterDataTypeSchema>

export const TemplateParameterConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      type: v.intersect([
        TemplateParameterDataTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of the job template parameter. Allowed values are: ‘STRING’, ‘NUMBER’.',
          ),
        ),
      ]),
      defaultValue: v.intersect([
        String1024Schema,
        v.pipe(v.any(), v.description('The default value for the job template parameter.')),
      ]),
    }),
  ),
  v.description('The configuration of a job template parameter.'),
)

export type TemplateParameterConfiguration = v.InferOutput<
  typeof TemplateParameterConfigurationSchema
>

export const TemplateParameterConfigurationMapSchema = v.record(
  v.string(),
  TemplateParameterConfigurationSchema,
)

export type TemplateParameterConfigurationMap = v.InferOutput<
  typeof TemplateParameterConfigurationMapSchema
>

export const StringEmpty256Schema = v.pipe(
  v.string(),
  v.regex(/.*\S.*/),
  v.minCodePoints(0),
  v.maxCodePoints(256),
)

export type StringEmpty256 = v.InferOutput<typeof StringEmpty256Schema>

export const TagMapSchema = v.record(v.string(), StringEmpty256Schema)

export type TagMap = v.InferOutput<typeof TagMapSchema>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const EndpointArnSchema = v.pipe(
  v.string(),
  v.regex(
    /^arn:(aws[a-zA-Z0-9-]*):emr-containers:.+:(\d{12}):\/virtualclusters\/[0-9a-zA-Z]+\/endpoints\/[0-9a-zA-Z]+$/,
  ),
  v.minCodePoints(60),
  v.maxCodePoints(1024),
)

export type EndpointArn = v.InferOutput<typeof EndpointArnSchema>

export const CreateManagedEndpointResponseSchema = v.partial(
  v.object({
    id: v.intersect([
      ResourceIdStringSchema,
      v.pipe(v.any(), v.description('The output contains the ID of the managed endpoint.')),
    ]),
    name: v.intersect([
      ResourceNameStringSchema,
      v.pipe(v.any(), v.description('The output contains the name of the managed endpoint.')),
    ]),
    arn: v.intersect([
      EndpointArnSchema,
      v.pipe(v.any(), v.description('The output contains the ARN of the managed endpoint.')),
    ]),
    virtualClusterId: v.intersect([
      ResourceIdStringSchema,
      v.pipe(v.any(), v.description('The output contains the ID of the virtual cluster.')),
    ]),
  }),
)

export type CreateManagedEndpointResponse = v.InferOutput<
  typeof CreateManagedEndpointResponseSchema
>

export const PersistentAppUISchema = v.picklist(['ENABLED', 'DISABLED'])

export type PersistentAppUI = v.InferOutput<typeof PersistentAppUISchema>

export const LogGroupNameSchema = v.pipe(
  v.string(),
  v.regex(/[\.\-_\/#A-Za-z0-9]+/),
  v.minCodePoints(1),
  v.maxCodePoints(512),
)

export type LogGroupName = v.InferOutput<typeof LogGroupNameSchema>

export const CloudWatchMonitoringConfigurationSchema = v.pipe(
  v.object({
    logGroupName: v.intersect([
      LogGroupNameSchema,
      v.pipe(v.any(), v.description('The name of the log group for log publishing.')),
    ]),
    logStreamNamePrefix: v.optional(
      v.intersect([
        String256Schema,
        v.pipe(v.any(), v.description('The specified name prefix for log streams.')),
      ]),
    ),
  }),
  v.description(
    'A configuration for CloudWatch monitoring. You can configure your jobs to send log information to CloudWatch Logs.',
  ),
)

export type CloudWatchMonitoringConfiguration = v.InferOutput<
  typeof CloudWatchMonitoringConfigurationSchema
>

export const S3MonitoringConfigurationSchema = v.pipe(
  v.object({
    logUri: v.intersect([
      UriStringSchema,
      v.pipe(v.any(), v.description('Amazon S3 destination URI for log publishing.')),
    ]),
  }),
  v.description(
    ' Amazon S3 configuration for monitoring log publishing. You can configure your jobs to send log information to Amazon S3.',
  ),
)

export type S3MonitoringConfiguration = v.InferOutput<typeof S3MonitoringConfigurationSchema>

export const MonitoringConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      persistentAppUI: v.intersect([
        PersistentAppUISchema,
        v.pipe(
          v.any(),
          v.description('Monitoring configurations for the persistent application UI. '),
        ),
      ]),
      cloudWatchMonitoringConfiguration: v.intersect([
        CloudWatchMonitoringConfigurationSchema,
        v.pipe(v.any(), v.description('Monitoring configurations for CloudWatch.')),
      ]),
      s3MonitoringConfiguration: v.intersect([
        S3MonitoringConfigurationSchema,
        v.pipe(v.any(), v.description('Amazon S3 configuration for monitoring log publishing.')),
      ]),
    }),
  ),
  v.description('Configuration setting for monitoring.'),
)

export type MonitoringConfiguration = v.InferOutput<typeof MonitoringConfigurationSchema>

export const VirtualClusterArnSchema = v.pipe(
  v.string(),
  v.regex(/^arn:(aws[a-zA-Z0-9-]*):emr-containers:.+:(\d{12}):\/virtualclusters\/[0-9a-zA-Z]+$/),
  v.minCodePoints(60),
  v.maxCodePoints(1024),
)

export type VirtualClusterArn = v.InferOutput<typeof VirtualClusterArnSchema>

export const CreateVirtualClusterResponseSchema = v.partial(
  v.object({
    id: v.intersect([
      ResourceIdStringSchema,
      v.pipe(v.any(), v.description('This output contains the virtual cluster ID.')),
    ]),
    name: v.intersect([
      ResourceNameStringSchema,
      v.pipe(v.any(), v.description('This output contains the name of the virtual cluster.')),
    ]),
    arn: v.intersect([
      VirtualClusterArnSchema,
      v.pipe(v.any(), v.description('This output contains the ARN of virtual cluster.')),
    ]),
  }),
)

export type CreateVirtualClusterResponse = v.InferOutput<typeof CreateVirtualClusterResponseSchema>

export const ContainerProviderTypeSchema = v.literal('EKS')

export type ContainerProviderType = v.InferOutput<typeof ContainerProviderTypeSchema>

export const ClusterIdSchema = v.pipe(
  v.string(),
  v.regex(/^[0-9A-Za-z][A-Za-z0-9\-_]*/),
  v.minCodePoints(1),
  v.maxCodePoints(100),
)

export type ClusterId = v.InferOutput<typeof ClusterIdSchema>

export const KubernetesNamespaceSchema = v.pipe(
  v.string(),
  v.regex(/[a-z0-9]([-a-z0-9]*[a-z0-9])?/),
  v.minCodePoints(1),
  v.maxCodePoints(63),
)

export type KubernetesNamespace = v.InferOutput<typeof KubernetesNamespaceSchema>

export const EksInfoSchema = v.pipe(
  v.partial(
    v.object({
      namespace: v.intersect([
        KubernetesNamespaceSchema,
        v.pipe(v.any(), v.description('The namespaces of the Amazon EKS cluster.')),
      ]),
    }),
  ),
  v.description('The information about the Amazon EKS cluster.'),
)

export type EksInfo = v.InferOutput<typeof EksInfoSchema>

export const ContainerInfoSchema = v.pipe(
  v.partial(
    v.object({
      eksInfo: v.intersect([
        EksInfoSchema,
        v.pipe(v.any(), v.description('The information about the Amazon EKS cluster.')),
      ]),
    }),
  ),
  v.description('The information about the container used for a job run or a managed endpoint.'),
)

export type ContainerInfo = v.InferOutput<typeof ContainerInfoSchema>

export const DeleteJobTemplateResponseSchema = v.partial(
  v.object({
    id: v.intersect([
      ResourceIdStringSchema,
      v.pipe(
        v.any(),
        v.description('This output contains the ID of the job template that was deleted.'),
      ),
    ]),
  }),
)

export type DeleteJobTemplateResponse = v.InferOutput<typeof DeleteJobTemplateResponseSchema>

export const DeleteManagedEndpointResponseSchema = v.partial(
  v.object({
    id: v.intersect([
      ResourceIdStringSchema,
      v.pipe(v.any(), v.description('The output displays the ID of the managed endpoint.')),
    ]),
    virtualClusterId: v.intersect([
      ResourceIdStringSchema,
      v.pipe(
        v.any(),
        v.description("The output displays the ID of the endpoint's virtual cluster."),
      ),
    ]),
  }),
)

export type DeleteManagedEndpointResponse = v.InferOutput<
  typeof DeleteManagedEndpointResponseSchema
>

export const DeleteVirtualClusterResponseSchema = v.partial(
  v.object({
    id: v.intersect([
      ResourceIdStringSchema,
      v.pipe(
        v.any(),
        v.description('This output contains the ID of the virtual cluster that will be deleted. '),
      ),
    ]),
  }),
)

export type DeleteVirtualClusterResponse = v.InferOutput<typeof DeleteVirtualClusterResponseSchema>

export const JobArnSchema = v.pipe(
  v.string(),
  v.regex(
    /^arn:(aws[a-zA-Z0-9-]*):emr-containers:.+:(\d{12}):\/virtualclusters\/[0-9a-zA-Z]+\/jobruns\/[0-9a-zA-Z]+$/,
  ),
  v.minCodePoints(60),
  v.maxCodePoints(1024),
)

export type JobArn = v.InferOutput<typeof JobArnSchema>

export const JobRunStateSchema = v.picklist([
  'PENDING',
  'SUBMITTED',
  'RUNNING',
  'FAILED',
  'CANCELLED',
  'CANCEL_PENDING',
  'COMPLETED',
])

export type JobRunState = v.InferOutput<typeof JobRunStateSchema>

export const ClientTokenSchema = v.pipe(
  v.string(),
  v.regex(/.*\S.*/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type ClientToken = v.InferOutput<typeof ClientTokenSchema>

export const IAMRoleArnSchema = v.pipe(
  v.string(),
  v.regex(
    /^arn:(aws[a-zA-Z0-9-]*):iam::(\d{12})?:(role((\u002F)|(\u002F[\u0021-\u007F]+\u002F))[\w+=,.@-]+)$/,
  ),
  v.minCodePoints(20),
  v.maxCodePoints(2048),
)

export type IAMRoleArn = v.InferOutput<typeof IAMRoleArnSchema>

export const ReleaseLabelSchema = v.pipe(
  v.string(),
  v.regex(/[\.\-_\/A-Za-z0-9]+/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type ReleaseLabel = v.InferOutput<typeof ReleaseLabelSchema>

export const ConfigurationOverridesSchema = v.pipe(
  v.partial(
    v.object({
      applicationConfiguration: v.intersect([
        ConfigurationListSchema,
        v.pipe(
          v.any(),
          v.description('The configurations for the application running by the job run. '),
        ),
      ]),
      monitoringConfiguration: v.intersect([
        MonitoringConfigurationSchema,
        v.pipe(v.any(), v.description('The configurations for monitoring.')),
      ]),
    }),
  ),
  v.description('A configuration specification to be used to override existing configurations.'),
)

export type ConfigurationOverrides = v.InferOutput<typeof ConfigurationOverridesSchema>

export const RequestIdentityUserArnSchema = v.pipe(
  v.string(),
  v.regex(/^arn:(aws[a-zA-Z0-9-]*):(iam|sts)::(\d{12})?:[\w\/+=,.@-]+$/),
  v.minCodePoints(20),
  v.maxCodePoints(2048),
)

export type RequestIdentityUserArn = v.InferOutput<typeof RequestIdentityUserArnSchema>

export const FailureReasonSchema = v.picklist([
  'INTERNAL_ERROR',
  'USER_ERROR',
  'VALIDATION_ERROR',
  'CLUSTER_UNAVAILABLE',
])

export type FailureReason = v.InferOutput<typeof FailureReasonSchema>

export const JavaIntegerSchema = v.pipe(v.number(), v.integer())

export type JavaInteger = v.InferOutput<typeof JavaIntegerSchema>

export const RetryPolicyConfigurationSchema = v.pipe(
  v.object({
    maxAttempts: v.intersect([
      JavaIntegerSchema,
      v.pipe(v.any(), v.description("The maximum number of attempts on the job's driver.")),
    ]),
  }),
  v.description('The configuration of the retry policy that the job runs on.'),
)

export type RetryPolicyConfiguration = v.InferOutput<typeof RetryPolicyConfigurationSchema>

export const RetryPolicyExecutionSchema = v.pipe(
  v.object({
    currentAttemptCount: v.intersect([
      JavaIntegerSchema,
      v.pipe(
        v.any(),
        v.description('The current number of attempts made on the driver of the job.'),
      ),
    ]),
  }),
  v.description('The current status of the retry policy executed on the job.'),
)

export type RetryPolicyExecution = v.InferOutput<typeof RetryPolicyExecutionSchema>

export const JobRunSchema = v.pipe(
  v.partial(
    v.object({
      id: v.intersect([
        ResourceIdStringSchema,
        v.pipe(v.any(), v.description('The ID of the job run.')),
      ]),
      name: v.intersect([
        ResourceNameStringSchema,
        v.pipe(v.any(), v.description('The name of the job run.')),
      ]),
      virtualClusterId: v.intersect([
        ResourceIdStringSchema,
        v.pipe(v.any(), v.description("The ID of the job run's virtual cluster.")),
      ]),
      arn: v.intersect([JobArnSchema, v.pipe(v.any(), v.description('The ARN of job run.'))]),
      state: v.intersect([
        JobRunStateSchema,
        v.pipe(v.any(), v.description('The state of the job run. ')),
      ]),
      clientToken: v.intersect([
        ClientTokenSchema,
        v.pipe(v.any(), v.description('The client token used to start a job run.')),
      ]),
      executionRoleArn: v.intersect([
        IAMRoleArnSchema,
        v.pipe(v.any(), v.description('The execution role ARN of the job run.')),
      ]),
      releaseLabel: v.intersect([
        ReleaseLabelSchema,
        v.pipe(v.any(), v.description('The release version of Amazon EMR.')),
      ]),
      configurationOverrides: v.intersect([
        ConfigurationOverridesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The configuration settings that are used to override default configuration.',
          ),
        ),
      ]),
      jobDriver: v.intersect([
        JobDriverSchema,
        v.pipe(v.any(), v.description('Parameters of job driver for the job run.')),
      ]),
      createdAt: v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description('The date and time when the job run was created.')),
      ]),
      createdBy: v.intersect([
        RequestIdentityUserArnSchema,
        v.pipe(v.any(), v.description('The user who created the job run.')),
      ]),
      finishedAt: v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description('The date and time when the job run has finished.')),
      ]),
      stateDetails: v.intersect([
        String256Schema,
        v.pipe(v.any(), v.description('Additional details of the job run state.')),
      ]),
      failureReason: v.intersect([
        FailureReasonSchema,
        v.pipe(v.any(), v.description('The reasons why the job run has failed.')),
      ]),
      tags: v.intersect([
        TagMapSchema,
        v.pipe(v.any(), v.description('The assigned tags of the job run.')),
      ]),
      retryPolicyConfiguration: v.intersect([
        RetryPolicyConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The configuration of the retry policy that the job runs on.'),
        ),
      ]),
      retryPolicyExecution: v.intersect([
        RetryPolicyExecutionSchema,
        v.pipe(
          v.any(),
          v.description('The current status of the retry policy executed on the job.'),
        ),
      ]),
    }),
  ),
  v.description(
    'This entity describes a job run. A job run is a unit of work, such as a Spark jar, PySpark script, or SparkSQL query, that you submit to Amazon EMR on EKS. ',
  ),
)

export type JobRun = v.InferOutput<typeof JobRunSchema>

export const DescribeJobRunResponseSchema = v.partial(
  v.object({
    jobRun: v.intersect([
      JobRunSchema,
      v.pipe(v.any(), v.description('The output displays information about a job run.')),
    ]),
  }),
)

export type DescribeJobRunResponse = v.InferOutput<typeof DescribeJobRunResponseSchema>

export const JobTemplateDataSchema = v.pipe(
  v.object({
    executionRoleArn: v.intersect([
      ParametricIAMRoleArnSchema,
      v.pipe(v.any(), v.description('The execution role ARN of the job run.')),
    ]),
    releaseLabel: v.intersect([
      ParametricReleaseLabelSchema,
      v.pipe(v.any(), v.description(' The release version of Amazon EMR.')),
    ]),
    configurationOverrides: v.optional(
      v.intersect([
        ParametricConfigurationOverridesSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The configuration settings that are used to override defaults configuration.',
          ),
        ),
      ]),
    ),
    jobDriver: JobDriverSchema,
    parameterConfiguration: v.optional(
      v.intersect([
        TemplateParameterConfigurationMapSchema,
        v.pipe(
          v.any(),
          v.description('The configuration of parameters existing in the job template.'),
        ),
      ]),
    ),
    jobTags: v.optional(
      v.intersect([
        TagMapSchema,
        v.pipe(v.any(), v.description('The tags assigned to jobs started using the job template.')),
      ]),
    ),
  }),
  v.description(
    'The values of StartJobRun API requests used in job runs started using the job template.',
  ),
)

export type JobTemplateData = v.InferOutput<typeof JobTemplateDataSchema>

export const KmsKeyArnSchema = v.pipe(
  v.string(),
  v.regex(
    /^(arn:(aws[a-zA-Z0-9-]*):kms:([a-zA-Z0-9]+-?)+:(\d{12})?:key\/[(0-9a-zA-Z)-?]+|\$\{[a-zA-Z]\w*\})$/,
  ),
  v.minCodePoints(3),
  v.maxCodePoints(2048),
)

export type KmsKeyArn = v.InferOutput<typeof KmsKeyArnSchema>

export const String2048Schema = v.pipe(
  v.string(),
  v.regex(/.*\S.*/),
  v.minCodePoints(1),
  v.maxCodePoints(2048),
)

export type String2048 = v.InferOutput<typeof String2048Schema>

export const JobTemplateSchema = v.pipe(
  v.object({
    name: v.optional(
      v.intersect([
        ResourceNameStringSchema,
        v.pipe(v.any(), v.description('The name of the job template.')),
      ]),
    ),
    id: v.optional(
      v.intersect([
        ResourceIdStringSchema,
        v.pipe(v.any(), v.description('The ID of the job template.')),
      ]),
    ),
    arn: v.optional(
      v.intersect([
        JobTemplateArnSchema,
        v.pipe(v.any(), v.description('The ARN of the job template.')),
      ]),
    ),
    createdAt: v.optional(
      v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description(' The date and time when the job template was created.')),
      ]),
    ),
    createdBy: v.optional(
      v.intersect([
        RequestIdentityUserArnSchema,
        v.pipe(v.any(), v.description(' The user who created the job template.')),
      ]),
    ),
    tags: v.optional(
      v.intersect([
        TagMapSchema,
        v.pipe(v.any(), v.description('The tags assigned to the job template.')),
      ]),
    ),
    jobTemplateData: v.intersect([
      JobTemplateDataSchema,
      v.pipe(
        v.any(),
        v.description('The job template data which holds values of StartJobRun API request.'),
      ),
    ]),
    kmsKeyArn: v.optional(
      v.intersect([
        KmsKeyArnSchema,
        v.pipe(v.any(), v.description(' The KMS key ARN used to encrypt the job template.')),
      ]),
    ),
    decryptionError: v.optional(
      v.intersect([
        String2048Schema,
        v.pipe(
          v.any(),
          v.description('The error message in case the decryption of job template fails.'),
        ),
      ]),
    ),
  }),
  v.description(
    'This entity describes a job template. Job template stores values of StartJobRun API request in a template and can be used to start a job run. Job template allows two use cases: avoid repeating recurring StartJobRun API request values, enforcing certain values in StartJobRun API request.',
  ),
)

export type JobTemplate = v.InferOutput<typeof JobTemplateSchema>

export const DescribeJobTemplateResponseSchema = v.partial(
  v.object({
    jobTemplate: v.intersect([
      JobTemplateSchema,
      v.pipe(
        v.any(),
        v.description('This output displays information about the specified job template.'),
      ),
    ]),
  }),
)

export type DescribeJobTemplateResponse = v.InferOutput<typeof DescribeJobTemplateResponseSchema>

export const EndpointTypeSchema = v.pipe(
  v.string(),
  v.regex(/.*\S.*/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type EndpointType = v.InferOutput<typeof EndpointTypeSchema>

export const EndpointStateSchema = v.picklist([
  'CREATING',
  'ACTIVE',
  'TERMINATING',
  'TERMINATED',
  'TERMINATED_WITH_ERRORS',
])

export type EndpointState = v.InferOutput<typeof EndpointStateSchema>

export const ACMCertArnSchema = v.pipe(
  v.string(),
  v.regex(/^arn:(aws[a-zA-Z0-9-]*):acm:.+:(\d{12}):certificate\/.+$/),
  v.minCodePoints(44),
  v.maxCodePoints(2048),
)

export type ACMCertArn = v.InferOutput<typeof ACMCertArnSchema>

export const Base64EncodedSchema = v.pipe(
  v.string(),
  v.regex(/^([A-Za-z0-9+\/]{4})*([A-Za-z0-9+\/]{4}|[A-Za-z0-9+\/]{3}=|[A-Za-z0-9+\/]{2}==)?$/),
  v.maxCodePoints(5000),
)

export type Base64Encoded = v.InferOutput<typeof Base64EncodedSchema>

export const CertificateSchema = v.pipe(
  v.partial(
    v.object({
      certificateArn: v.intersect([
        ACMCertArnSchema,
        v.pipe(
          v.any(),
          v.description('The ARN of the certificate generated for managed endpoint.'),
        ),
      ]),
      certificateData: v.intersect([
        Base64EncodedSchema,
        v.pipe(
          v.any(),
          v.description('The base64 encoded PEM certificate data generated for managed endpoint.'),
        ),
      ]),
    }),
  ),
  v.description('The entity representing certificate data generated for managed endpoint.'),
)

export type Certificate = v.InferOutput<typeof CertificateSchema>

export const SubnetIdsSchema = v.array(String256Schema)

export type SubnetIds = v.InferOutput<typeof SubnetIdsSchema>

export const EndpointSchema = v.pipe(
  v.partial(
    v.object({
      id: v.intersect([
        ResourceIdStringSchema,
        v.pipe(v.any(), v.description('The ID of the endpoint.')),
      ]),
      name: v.intersect([
        ResourceNameStringSchema,
        v.pipe(v.any(), v.description('The name of the endpoint.')),
      ]),
      arn: v.intersect([
        EndpointArnSchema,
        v.pipe(v.any(), v.description('The ARN of the endpoint.')),
      ]),
      virtualClusterId: v.intersect([
        ResourceIdStringSchema,
        v.pipe(v.any(), v.description("The ID of the endpoint's virtual cluster.")),
      ]),
      type: v.intersect([
        EndpointTypeSchema,
        v.pipe(v.any(), v.description('The type of the endpoint.')),
      ]),
      state: v.intersect([
        EndpointStateSchema,
        v.pipe(v.any(), v.description('The state of the endpoint.')),
      ]),
      releaseLabel: v.intersect([
        ReleaseLabelSchema,
        v.pipe(v.any(), v.description('The EMR release version to be used for the endpoint.')),
      ]),
      executionRoleArn: v.intersect([
        IAMRoleArnSchema,
        v.pipe(v.any(), v.description('The execution role ARN of the endpoint.')),
      ]),
      certificateArn: v.intersect([
        ACMCertArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The certificate ARN of the endpoint. This field is under deprecation and will be removed in future.Customer provided certificate-arn is deprecated and would be removed in future.',
          ),
          v.metadata({ deprecated: true }),
        ),
      ]),
      certificateAuthority: v.intersect([
        CertificateSchema,
        v.pipe(
          v.any(),
          v.description(
            'The certificate generated by emr control plane on customer behalf to secure the managed endpoint.',
          ),
        ),
      ]),
      configurationOverrides: v.intersect([
        ConfigurationOverridesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The configuration settings that are used to override existing configurations for endpoints.',
          ),
        ),
      ]),
      serverUrl: v.intersect([
        UriStringSchema,
        v.pipe(v.any(), v.description('The server URL of the endpoint.')),
      ]),
      createdAt: v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description('The date and time when the endpoint was created.')),
      ]),
      securityGroup: v.intersect([
        String256Schema,
        v.pipe(v.any(), v.description('The security group configuration of the endpoint. ')),
      ]),
      subnetIds: v.intersect([
        SubnetIdsSchema,
        v.pipe(v.any(), v.description('The subnet IDs of the endpoint. ')),
      ]),
      stateDetails: v.intersect([
        String256Schema,
        v.pipe(v.any(), v.description(' Additional details of the endpoint state. ')),
      ]),
      failureReason: v.intersect([
        FailureReasonSchema,
        v.pipe(v.any(), v.description(' The reasons why the endpoint has failed. ')),
      ]),
      tags: v.intersect([
        TagMapSchema,
        v.pipe(v.any(), v.description('The tags of the endpoint. ')),
      ]),
    }),
  ),
  v.description('This entity represents the endpoint that is managed by Amazon EMR on EKS.'),
)

export type Endpoint = v.InferOutput<typeof EndpointSchema>

export const DescribeManagedEndpointResponseSchema = v.partial(
  v.object({
    endpoint: v.intersect([
      EndpointSchema,
      v.pipe(v.any(), v.description('This output displays information about a managed endpoint.')),
    ]),
  }),
)

export type DescribeManagedEndpointResponse = v.InferOutput<
  typeof DescribeManagedEndpointResponseSchema
>

export const VirtualClusterStateSchema = v.picklist([
  'RUNNING',
  'TERMINATING',
  'TERMINATED',
  'ARRESTED',
])

export type VirtualClusterState = v.InferOutput<typeof VirtualClusterStateSchema>

export const ContainerProviderSchema = v.pipe(
  v.object({
    type: v.intersect([
      ContainerProviderTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The type of the container provider. Amazon EKS is the only supported type as of now.',
        ),
      ),
    ]),
    id: v.intersect([
      ClusterIdSchema,
      v.pipe(v.any(), v.description('The ID of the container cluster.')),
    ]),
    info: v.optional(
      v.intersect([
        ContainerInfoSchema,
        v.pipe(v.any(), v.description('The information about the container cluster.')),
      ]),
    ),
  }),
  v.description('The information about the container provider.'),
)

export type ContainerProvider = v.InferOutput<typeof ContainerProviderSchema>

export const VirtualClusterSchema = v.pipe(
  v.partial(
    v.object({
      id: v.intersect([
        ResourceIdStringSchema,
        v.pipe(v.any(), v.description('The ID of the virtual cluster.')),
      ]),
      name: v.intersect([
        ResourceNameStringSchema,
        v.pipe(v.any(), v.description('The name of the virtual cluster.')),
      ]),
      arn: v.intersect([
        VirtualClusterArnSchema,
        v.pipe(v.any(), v.description('The ARN of the virtual cluster.')),
      ]),
      state: v.intersect([
        VirtualClusterStateSchema,
        v.pipe(v.any(), v.description('The state of the virtual cluster.')),
      ]),
      containerProvider: v.intersect([
        ContainerProviderSchema,
        v.pipe(v.any(), v.description('The container provider of the virtual cluster.')),
      ]),
      createdAt: v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description('The date and time when the virtual cluster is created.')),
      ]),
      tags: v.intersect([
        TagMapSchema,
        v.pipe(v.any(), v.description('The assigned tags of the virtual cluster.')),
      ]),
    }),
  ),
  v.description(
    'This entity describes a virtual cluster. A virtual cluster is a Kubernetes namespace that Amazon EMR is registered with. Amazon EMR uses virtual clusters to run jobs and host endpoints. Multiple virtual clusters can be backed by the same physical cluster. However, each virtual cluster maps to one namespace on an Amazon EKS cluster. Virtual clusters do not create any active resources that contribute to your bill or that require lifecycle management outside the service.',
  ),
)

export type VirtualCluster = v.InferOutput<typeof VirtualClusterSchema>

export const DescribeVirtualClusterResponseSchema = v.partial(
  v.object({
    virtualCluster: v.intersect([
      VirtualClusterSchema,
      v.pipe(
        v.any(),
        v.description('This output displays information about the specified virtual cluster.'),
      ),
    ]),
  }),
)

export type DescribeVirtualClusterResponse = v.InferOutput<
  typeof DescribeVirtualClusterResponseSchema
>

export const JobRunsSchema = v.array(JobRunSchema)

export type JobRuns = v.InferOutput<typeof JobRunsSchema>

export const NextTokenSchema = v.pipe(
  v.string(),
  v.regex(/.*\S.*/),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const ListJobRunsResponseSchema = v.partial(
  v.object({
    jobRuns: v.intersect([
      JobRunsSchema,
      v.pipe(v.any(), v.description('This output lists information about the specified job runs.')),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description('This output displays the token for the next set of job runs.'),
      ),
    ]),
  }),
)

export type ListJobRunsResponse = v.InferOutput<typeof ListJobRunsResponseSchema>

export const JobTemplatesSchema = v.array(JobTemplateSchema)

export type JobTemplates = v.InferOutput<typeof JobTemplatesSchema>

export const ListJobTemplatesResponseSchema = v.partial(
  v.object({
    templates: v.intersect([
      JobTemplatesSchema,
      v.pipe(
        v.any(),
        v.description('This output lists information about the specified job templates.'),
      ),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(' This output displays the token for the next set of job templates.'),
      ),
    ]),
  }),
)

export type ListJobTemplatesResponse = v.InferOutput<typeof ListJobTemplatesResponseSchema>

export const EndpointsSchema = v.array(EndpointSchema)

export type Endpoints = v.InferOutput<typeof EndpointsSchema>

export const ListManagedEndpointsResponseSchema = v.partial(
  v.object({
    endpoints: v.intersect([
      EndpointsSchema,
      v.pipe(v.any(), v.description('The managed endpoints to be listed.')),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description(' The token for the next set of endpoints to return. ')),
    ]),
  }),
)

export type ListManagedEndpointsResponse = v.InferOutput<typeof ListManagedEndpointsResponseSchema>

export const ListTagsForResourceResponseSchema = v.partial(
  v.object({
    tags: v.intersect([
      TagMapSchema,
      v.pipe(v.any(), v.description('The tags assigned to resources.')),
    ]),
  }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const VirtualClustersSchema = v.array(VirtualClusterSchema)

export type VirtualClusters = v.InferOutput<typeof VirtualClustersSchema>

export const ListVirtualClustersResponseSchema = v.partial(
  v.object({
    virtualClusters: v.intersect([
      VirtualClustersSchema,
      v.pipe(v.any(), v.description('This output lists the specified virtual clusters.')),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description('This output displays the token for the next set of virtual clusters.'),
      ),
    ]),
  }),
)

export type ListVirtualClustersResponse = v.InferOutput<typeof ListVirtualClustersResponseSchema>

export const StartJobRunResponseSchema = v.partial(
  v.object({
    id: v.intersect([
      ResourceIdStringSchema,
      v.pipe(v.any(), v.description('This output displays the started job run ID.')),
    ]),
    name: v.intersect([
      ResourceNameStringSchema,
      v.pipe(v.any(), v.description('This output displays the name of the started job run.')),
    ]),
    arn: v.intersect([
      JobArnSchema,
      v.pipe(v.any(), v.description('This output lists the ARN of job run.')),
    ]),
    virtualClusterId: v.intersect([
      ResourceIdStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'This output displays the virtual cluster ID for which the job run was submitted.',
        ),
      ),
    ]),
  }),
)

export type StartJobRunResponse = v.InferOutput<typeof StartJobRunResponseSchema>

export const TagResourceResponseSchema = v.partial(v.object({}))

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = v.partial(v.object({}))

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const String128Schema = v.pipe(
  v.string(),
  v.regex(/.*\S.*/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type String128 = v.InferOutput<typeof String128Schema>

export const CancelJobRunRequestSchema = v.partial(v.object({}))

export type CancelJobRunRequest = v.InferOutput<typeof CancelJobRunRequestSchema>

export const CreateJobTemplateRequestSchema = v.object({
  name: v.intersect([
    ResourceNameStringSchema,
    v.pipe(v.any(), v.description('The specified name of the job template.')),
  ]),
  clientToken: v.intersect([
    ClientTokenSchema,
    v.pipe(v.any(), v.description('The client token of the job template.')),
  ]),
  jobTemplateData: v.intersect([
    JobTemplateDataSchema,
    v.pipe(
      v.any(),
      v.description('The job template data which holds values of StartJobRun API request.'),
    ),
  ]),
  tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(v.any(), v.description('The tags that are associated with the job template.')),
    ]),
  ),
  kmsKeyArn: v.optional(
    v.intersect([
      KmsKeyArnSchema,
      v.pipe(v.any(), v.description('The KMS key ARN used to encrypt the job template.')),
    ]),
  ),
})

export type CreateJobTemplateRequest = v.InferOutput<typeof CreateJobTemplateRequestSchema>

export const CreateManagedEndpointRequestSchema = v.object({
  name: v.intersect([
    ResourceNameStringSchema,
    v.pipe(v.any(), v.description('The name of the managed endpoint.')),
  ]),
  type: v.intersect([
    EndpointTypeSchema,
    v.pipe(v.any(), v.description('The type of the managed endpoint.')),
  ]),
  releaseLabel: v.intersect([
    ReleaseLabelSchema,
    v.pipe(v.any(), v.description('The Amazon EMR release version.')),
  ]),
  executionRoleArn: v.intersect([
    IAMRoleArnSchema,
    v.pipe(v.any(), v.description('The ARN of the execution role.')),
  ]),
  certificateArn: v.optional(
    v.intersect([
      ACMCertArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The certificate ARN provided by users for the managed endpoint. This field is under deprecation and will be removed in future releases.Customer provided certificate-arn is deprecated and would be removed in future.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ]),
  ),
  configurationOverrides: v.optional(
    v.intersect([
      ConfigurationOverridesSchema,
      v.pipe(
        v.any(),
        v.description(
          'The configuration settings that will be used to override existing configurations.',
        ),
      ),
    ]),
  ),
  clientToken: v.intersect([
    ClientTokenSchema,
    v.pipe(v.any(), v.description('The client idempotency token for this create call.')),
  ]),
  tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(v.any(), v.description('The tags of the managed endpoint. ')),
    ]),
  ),
})

export type CreateManagedEndpointRequest = v.InferOutput<typeof CreateManagedEndpointRequestSchema>

export const CreateVirtualClusterRequestSchema = v.object({
  name: v.intersect([
    ResourceNameStringSchema,
    v.pipe(v.any(), v.description('The specified name of the virtual cluster.')),
  ]),
  containerProvider: v.intersect([
    ContainerProviderSchema,
    v.pipe(v.any(), v.description('The container provider of the virtual cluster.')),
  ]),
  clientToken: v.intersect([
    ClientTokenSchema,
    v.pipe(v.any(), v.description('The client token of the virtual cluster.')),
  ]),
  tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(v.any(), v.description('The tags assigned to the virtual cluster.')),
    ]),
  ),
})

export type CreateVirtualClusterRequest = v.InferOutput<typeof CreateVirtualClusterRequestSchema>

export const DeleteJobTemplateRequestSchema = v.partial(v.object({}))

export type DeleteJobTemplateRequest = v.InferOutput<typeof DeleteJobTemplateRequestSchema>

export const DeleteManagedEndpointRequestSchema = v.partial(v.object({}))

export type DeleteManagedEndpointRequest = v.InferOutput<typeof DeleteManagedEndpointRequestSchema>

export const DeleteVirtualClusterRequestSchema = v.partial(v.object({}))

export type DeleteVirtualClusterRequest = v.InferOutput<typeof DeleteVirtualClusterRequestSchema>

export const DescribeJobRunRequestSchema = v.partial(v.object({}))

export type DescribeJobRunRequest = v.InferOutput<typeof DescribeJobRunRequestSchema>

export const DescribeJobTemplateRequestSchema = v.partial(v.object({}))

export type DescribeJobTemplateRequest = v.InferOutput<typeof DescribeJobTemplateRequestSchema>

export const DescribeManagedEndpointRequestSchema = v.partial(v.object({}))

export type DescribeManagedEndpointRequest = v.InferOutput<
  typeof DescribeManagedEndpointRequestSchema
>

export const DescribeVirtualClusterRequestSchema = v.partial(v.object({}))

export type DescribeVirtualClusterRequest = v.InferOutput<
  typeof DescribeVirtualClusterRequestSchema
>

export const EndpointStatesSchema = v.pipe(v.array(EndpointStateSchema), v.maxLength(10))

export type EndpointStates = v.InferOutput<typeof EndpointStatesSchema>

export const EndpointTypesSchema = v.pipe(v.array(EndpointTypeSchema), v.maxLength(10))

export type EndpointTypes = v.InferOutput<typeof EndpointTypesSchema>

export const JobRunStatesSchema = v.pipe(v.array(JobRunStateSchema), v.maxLength(10))

export type JobRunStates = v.InferOutput<typeof JobRunStatesSchema>

export const ListJobRunsRequestSchema = v.partial(v.object({}))

export type ListJobRunsRequest = v.InferOutput<typeof ListJobRunsRequestSchema>

export const ListJobTemplatesRequestSchema = v.partial(v.object({}))

export type ListJobTemplatesRequest = v.InferOutput<typeof ListJobTemplatesRequestSchema>

export const ListManagedEndpointsRequestSchema = v.partial(v.object({}))

export type ListManagedEndpointsRequest = v.InferOutput<typeof ListManagedEndpointsRequestSchema>

export const RsiArnSchema = v.pipe(
  v.string(),
  v.regex(/^arn:(aws[a-zA-Z0-9-]*):emr-containers:.+:(\d{12}):\/virtualclusters\/.+$/),
  v.minCodePoints(60),
  v.maxCodePoints(500),
)

export type RsiArn = v.InferOutput<typeof RsiArnSchema>

export const ListTagsForResourceRequestSchema = v.partial(v.object({}))

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const VirtualClusterStatesSchema = v.pipe(
  v.array(VirtualClusterStateSchema),
  v.maxLength(10),
)

export type VirtualClusterStates = v.InferOutput<typeof VirtualClusterStatesSchema>

export const ListVirtualClustersRequestSchema = v.partial(v.object({}))

export type ListVirtualClustersRequest = v.InferOutput<typeof ListVirtualClustersRequestSchema>

export const SensitivePropertiesMapSchema = v.record(v.string(), String1024Schema)

export type SensitivePropertiesMap = v.InferOutput<typeof SensitivePropertiesMapSchema>

export const TemplateParameterInputMapSchema = v.record(v.string(), String1024Schema)

export type TemplateParameterInputMap = v.InferOutput<typeof TemplateParameterInputMapSchema>

export const StartJobRunRequestSchema = v.object({
  name: v.optional(
    v.intersect([
      ResourceNameStringSchema,
      v.pipe(v.any(), v.description('The name of the job run.')),
    ]),
  ),
  clientToken: v.intersect([
    ClientTokenSchema,
    v.pipe(v.any(), v.description('The client idempotency token of the job run request. ')),
  ]),
  executionRoleArn: v.optional(
    v.intersect([
      IAMRoleArnSchema,
      v.pipe(v.any(), v.description('The execution role ARN for the job run.')),
    ]),
  ),
  releaseLabel: v.optional(
    v.intersect([
      ReleaseLabelSchema,
      v.pipe(v.any(), v.description('The Amazon EMR release version to use for the job run.')),
    ]),
  ),
  jobDriver: v.optional(
    v.intersect([
      JobDriverSchema,
      v.pipe(v.any(), v.description('The job driver for the job run.')),
    ]),
  ),
  configurationOverrides: v.optional(
    v.intersect([
      ConfigurationOverridesSchema,
      v.pipe(v.any(), v.description('The configuration overrides for the job run.')),
    ]),
  ),
  tags: v.optional(
    v.intersect([TagMapSchema, v.pipe(v.any(), v.description('The tags assigned to job runs.'))]),
  ),
  jobTemplateId: v.optional(
    v.intersect([
      ResourceIdStringSchema,
      v.pipe(v.any(), v.description('The job template ID to be used to start the job run.')),
    ]),
  ),
  jobTemplateParameters: v.optional(
    v.intersect([
      TemplateParameterInputMapSchema,
      v.pipe(v.any(), v.description('The values of job template parameters to start a job run.')),
    ]),
  ),
  retryPolicyConfiguration: v.optional(
    v.intersect([
      RetryPolicyConfigurationSchema,
      v.pipe(v.any(), v.description('The retry policy configuration for the job run.')),
    ]),
  ),
})

export type StartJobRunRequest = v.InferOutput<typeof StartJobRunRequestSchema>

export const TagKeyListSchema = v.pipe(v.array(String128Schema), v.minLength(0), v.maxLength(50))

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const TagResourceRequestSchema = v.object({
  tags: v.intersect([
    TagMapSchema,
    v.pipe(v.any(), v.description('The tags assigned to resources.')),
  ]),
})

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const TemplateParameterNameSchema = v.pipe(
  v.string(),
  v.regex(/[\.\-_\#A-Za-z0-9]+/),
  v.minCodePoints(1),
  v.maxCodePoints(512),
)

export type TemplateParameterName = v.InferOutput<typeof TemplateParameterNameSchema>

export const UntagResourceRequestSchema = v.partial(v.object({}))

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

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

export const getVirtualclustersVirtualClusterIdJobrunsJobRunIdHandler = defineHandler({
  param: v.object({
    jobRunId: v.pipe(v.string(), v.regex(/[0-9a-z]+/), v.minCodePoints(1), v.maxCodePoints(64)),
    virtualClusterId: v.pipe(
      v.string(),
      v.regex(/[0-9a-z]+/),
      v.minCodePoints(1),
      v.maxCodePoints(64),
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
  response: DescribeJobRunResponseSchema,
})

export const deleteVirtualclustersVirtualClusterIdJobrunsJobRunIdHandler = defineHandler({
  param: v.object({
    jobRunId: v.pipe(v.string(), v.regex(/[0-9a-z]+/), v.minCodePoints(1), v.maxCodePoints(64)),
    virtualClusterId: v.pipe(
      v.string(),
      v.regex(/[0-9a-z]+/),
      v.minCodePoints(1),
      v.maxCodePoints(64),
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
  response: CancelJobRunResponseSchema,
})

export const getVirtualclustersVirtualClusterIdEndpointsHandler = defineHandler({
  param: v.object({
    virtualClusterId: v.pipe(
      v.string(),
      v.regex(/[0-9a-z]+/),
      v.minCodePoints(1),
      v.maxCodePoints(64),
    ),
  }),
  query: v.partial(
    v.object({
      createdBefore: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      createdAfter: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      types: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(EndpointTypeSchema),
        v.maxLength(10),
      ),
      states: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(EndpointStateSchema),
        v.maxLength(10),
      ),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      nextToken: v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(1024)),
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
  response: ListManagedEndpointsResponseSchema,
})

export const postVirtualclustersVirtualClusterIdEndpointsHandler = defineHandler({
  param: v.object({
    virtualClusterId: v.pipe(
      v.string(),
      v.regex(/[0-9a-z]+/),
      v.minCodePoints(1),
      v.maxCodePoints(64),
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
    name: v.pipe(
      v.pipe(v.string(), v.regex(/[\.\-_\/#A-Za-z0-9]+/), v.minCodePoints(1), v.maxCodePoints(64)),
      v.description('The name of the managed endpoint.'),
    ),
    type: v.pipe(
      v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(64)),
      v.description('The type of the managed endpoint.'),
    ),
    releaseLabel: v.pipe(
      v.pipe(v.string(), v.regex(/[\.\-_\/A-Za-z0-9]+/), v.minCodePoints(1), v.maxCodePoints(64)),
      v.description('The Amazon EMR release version.'),
    ),
    executionRoleArn: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^arn:(aws[a-zA-Z0-9-]*):iam::(\d{12})?:(role((\u002F)|(\u002F[\u0021-\u007F]+\u002F))[\w+=,.@-]+)$/,
        ),
        v.minCodePoints(20),
        v.maxCodePoints(2048),
      ),
      v.description('The ARN of the execution role.'),
    ),
    certificateArn: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^arn:(aws[a-zA-Z0-9-]*):acm:.+:(\d{12}):certificate\/.+$/),
          v.minCodePoints(44),
          v.maxCodePoints(2048),
        ),
        v.description(
          'The certificate ARN provided by users for the managed endpoint. This field is under deprecation and will be removed in future releases.',
        ),
      ),
    ),
    configurationOverrides: v.optional(
      v.pipe(
        v.partial(
          v.object({
            applicationConfiguration: v.intersect([
              ConfigurationListSchema,
              v.pipe(
                v.any(),
                v.description('The configurations for the application running by the job run. '),
              ),
            ]),
            monitoringConfiguration: v.intersect([
              MonitoringConfigurationSchema,
              v.pipe(v.any(), v.description('The configurations for monitoring.')),
            ]),
          }),
        ),
        v.description(
          'A configuration specification to be used to override existing configurations.',
        ),
      ),
    ),
    clientToken: v.pipe(
      v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(64)),
      v.description('The client idempotency token for this create call.'),
    ),
    tags: v.optional(
      v.pipe(
        v.record(v.string(), StringEmpty256Schema),
        v.description('The tags of the managed endpoint. '),
      ),
    ),
  }),
  response: CreateManagedEndpointResponseSchema,
})

export const getVirtualclustersHandler = defineHandler({
  query: v.partial(
    v.object({
      containerProviderId: v.pipe(
        v.string(),
        v.regex(/.*\S.*/),
        v.minCodePoints(1),
        v.maxCodePoints(1024),
      ),
      containerProviderType: v.literal('EKS'),
      createdAfter: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      createdBefore: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      states: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(VirtualClusterStateSchema),
        v.maxLength(10),
      ),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      nextToken: v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(1024)),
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
  response: ListVirtualClustersResponseSchema,
})

export const postVirtualclustersHandler = defineHandler({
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
    name: v.pipe(
      v.pipe(v.string(), v.regex(/[\.\-_\/#A-Za-z0-9]+/), v.minCodePoints(1), v.maxCodePoints(64)),
      v.description('The specified name of the virtual cluster.'),
    ),
    containerProvider: v.pipe(
      v.partial(
        v.object({
          type: v.intersect([
            ContainerProviderTypeSchema,
            v.pipe(
              v.any(),
              v.description(
                'The type of the container provider. Amazon EKS is the only supported type as of now.',
              ),
            ),
          ]),
          id: v.intersect([
            ClusterIdSchema,
            v.pipe(v.any(), v.description('The ID of the container cluster.')),
          ]),
          info: v.intersect([
            ContainerInfoSchema,
            v.pipe(v.any(), v.description('The information about the container cluster.')),
          ]),
        }),
      ),
      v.description('The information about the container provider.'),
    ),
    clientToken: v.pipe(
      v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(64)),
      v.description('The client token of the virtual cluster.'),
    ),
    tags: v.optional(
      v.pipe(
        v.record(v.string(), StringEmpty256Schema),
        v.description('The tags assigned to the virtual cluster.'),
      ),
    ),
  }),
  response: CreateVirtualClusterResponseSchema,
})

export const getVirtualclustersVirtualClusterIdEndpointsEndpointIdHandler = defineHandler({
  param: v.object({
    endpointId: v.pipe(v.string(), v.regex(/[0-9a-z]+/), v.minCodePoints(1), v.maxCodePoints(64)),
    virtualClusterId: v.pipe(
      v.string(),
      v.regex(/[0-9a-z]+/),
      v.minCodePoints(1),
      v.maxCodePoints(64),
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
  response: DescribeManagedEndpointResponseSchema,
})

export const deleteVirtualclustersVirtualClusterIdEndpointsEndpointIdHandler = defineHandler({
  param: v.object({
    endpointId: v.pipe(v.string(), v.regex(/[0-9a-z]+/), v.minCodePoints(1), v.maxCodePoints(64)),
    virtualClusterId: v.pipe(
      v.string(),
      v.regex(/[0-9a-z]+/),
      v.minCodePoints(1),
      v.maxCodePoints(64),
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
  response: DeleteManagedEndpointResponseSchema,
})

export const getVirtualclustersVirtualClusterIdHandler = defineHandler({
  param: v.object({
    virtualClusterId: v.pipe(
      v.string(),
      v.regex(/[0-9a-z]+/),
      v.minCodePoints(1),
      v.maxCodePoints(64),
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
  response: DescribeVirtualClusterResponseSchema,
})

export const deleteVirtualclustersVirtualClusterIdHandler = defineHandler({
  param: v.object({
    virtualClusterId: v.pipe(
      v.string(),
      v.regex(/[0-9a-z]+/),
      v.minCodePoints(1),
      v.maxCodePoints(64),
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
  response: DeleteVirtualClusterResponseSchema,
})

export const getVirtualclustersVirtualClusterIdJobrunsHandler = defineHandler({
  param: v.object({
    virtualClusterId: v.pipe(
      v.string(),
      v.regex(/[0-9a-z]+/),
      v.minCodePoints(1),
      v.maxCodePoints(64),
    ),
  }),
  query: v.partial(
    v.object({
      createdBefore: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      createdAfter: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      name: v.pipe(
        v.string(),
        v.regex(/[\.\-_\/#A-Za-z0-9]+/),
        v.minCodePoints(1),
        v.maxCodePoints(64),
      ),
      states: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(JobRunStateSchema),
        v.maxLength(10),
      ),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      nextToken: v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(1024)),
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
  response: ListJobRunsResponseSchema,
})

export const postVirtualclustersVirtualClusterIdJobrunsHandler = defineHandler({
  param: v.object({
    virtualClusterId: v.pipe(
      v.string(),
      v.regex(/[0-9a-z]+/),
      v.minCodePoints(1),
      v.maxCodePoints(64),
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
    name: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/[\.\-_\/#A-Za-z0-9]+/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        v.description('The name of the job run.'),
      ),
    ),
    clientToken: v.pipe(
      v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(64)),
      v.description('The client idempotency token of the job run request. '),
    ),
    executionRoleArn: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^arn:(aws[a-zA-Z0-9-]*):iam::(\d{12})?:(role((\u002F)|(\u002F[\u0021-\u007F]+\u002F))[\w+=,.@-]+)$/,
          ),
          v.minCodePoints(20),
          v.maxCodePoints(2048),
        ),
        v.description('The execution role ARN for the job run.'),
      ),
    ),
    releaseLabel: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/[\.\-_\/A-Za-z0-9]+/), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description('The Amazon EMR release version to use for the job run.'),
      ),
    ),
    jobDriver: v.optional(
      v.pipe(
        v.partial(
          v.object({
            sparkSubmitJobDriver: v.intersect([
              SparkSubmitJobDriverSchema,
              v.pipe(
                v.any(),
                v.description('The job driver parameters specified for spark submit.'),
              ),
            ]),
            sparkSqlJobDriver: v.intersect([
              SparkSqlJobDriverSchema,
              v.pipe(v.any(), v.description('The job driver for job type.')),
            ]),
          }),
        ),
        v.description(
          'Specify the driver that the job runs on. Exactly one of the two available job drivers is required, either sparkSqlJobDriver or sparkSubmitJobDriver.',
        ),
      ),
    ),
    configurationOverrides: v.optional(
      v.pipe(
        v.partial(
          v.object({
            applicationConfiguration: v.intersect([
              ConfigurationListSchema,
              v.pipe(
                v.any(),
                v.description('The configurations for the application running by the job run. '),
              ),
            ]),
            monitoringConfiguration: v.intersect([
              MonitoringConfigurationSchema,
              v.pipe(v.any(), v.description('The configurations for monitoring.')),
            ]),
          }),
        ),
        v.description(
          'A configuration specification to be used to override existing configurations.',
        ),
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.record(v.string(), StringEmpty256Schema),
        v.description('The tags assigned to job runs.'),
      ),
    ),
    jobTemplateId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/[0-9a-z]+/), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description('The job template ID to be used to start the job run.'),
      ),
    ),
    jobTemplateParameters: v.optional(
      v.pipe(
        v.record(v.string(), String1024Schema),
        v.description('The values of job template parameters to start a job run.'),
      ),
    ),
    retryPolicyConfiguration: v.optional(
      v.pipe(
        v.partial(
          v.object({
            maxAttempts: v.intersect([
              JavaIntegerSchema,
              v.pipe(v.any(), v.description("The maximum number of attempts on the job's driver.")),
            ]),
          }),
        ),
        v.description('The configuration of the retry policy that the job runs on.'),
      ),
    ),
  }),
  response: StartJobRunResponseSchema,
})

export const getJobtemplatesHandler = defineHandler({
  query: v.partial(
    v.object({
      createdAfter: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      createdBefore: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      nextToken: v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(1024)),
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
  response: ListJobTemplatesResponseSchema,
})

export const postJobtemplatesHandler = defineHandler({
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
    name: v.pipe(
      v.pipe(v.string(), v.regex(/[\.\-_\/#A-Za-z0-9]+/), v.minCodePoints(1), v.maxCodePoints(64)),
      v.description('The specified name of the job template.'),
    ),
    clientToken: v.pipe(
      v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(64)),
      v.description('The client token of the job template.'),
    ),
    jobTemplateData: v.pipe(
      v.partial(
        v.object({
          executionRoleArn: v.intersect([
            ParametricIAMRoleArnSchema,
            v.pipe(v.any(), v.description('The execution role ARN of the job run.')),
          ]),
          releaseLabel: v.intersect([
            ParametricReleaseLabelSchema,
            v.pipe(v.any(), v.description(' The release version of Amazon EMR.')),
          ]),
          configurationOverrides: v.intersect([
            ParametricConfigurationOverridesSchema,
            v.pipe(
              v.any(),
              v.description(
                ' The configuration settings that are used to override defaults configuration.',
              ),
            ),
          ]),
          jobDriver: JobDriverSchema,
          parameterConfiguration: v.intersect([
            TemplateParameterConfigurationMapSchema,
            v.pipe(
              v.any(),
              v.description('The configuration of parameters existing in the job template.'),
            ),
          ]),
          jobTags: v.intersect([
            TagMapSchema,
            v.pipe(
              v.any(),
              v.description('The tags assigned to jobs started using the job template.'),
            ),
          ]),
        }),
      ),
      v.description(
        'The values of StartJobRun API requests used in job runs started using the job template.',
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.record(v.string(), StringEmpty256Schema),
        v.description('The tags that are associated with the job template.'),
      ),
    ),
    kmsKeyArn: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(arn:(aws[a-zA-Z0-9-]*):kms:([a-zA-Z0-9]+-?)+:(\d{12})?:key\/[(0-9a-zA-Z)-?]+|\$\{[a-zA-Z]\w*\})$/,
          ),
          v.minCodePoints(3),
          v.maxCodePoints(2048),
        ),
        v.description('The KMS key ARN used to encrypt the job template.'),
      ),
    ),
  }),
  response: CreateJobTemplateResponseSchema,
})

export const getJobtemplatesTemplateIdHandler = defineHandler({
  param: v.object({
    templateId: v.pipe(v.string(), v.regex(/[0-9a-z]+/), v.minCodePoints(1), v.maxCodePoints(64)),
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
  response: DescribeJobTemplateResponseSchema,
})

export const deleteJobtemplatesTemplateIdHandler = defineHandler({
  param: v.object({
    templateId: v.pipe(v.string(), v.regex(/[0-9a-z]+/), v.minCodePoints(1), v.maxCodePoints(64)),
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
  response: DeleteJobTemplateResponseSchema,
})

export const getTagsResourceArnHandler = defineHandler({
  param: v.object({
    resourceArn: v.pipe(
      v.string(),
      v.regex(/^arn:(aws[a-zA-Z0-9-]*):emr-containers:.+:(\d{12}):\/virtualclusters\/.+$/),
      v.minCodePoints(60),
      v.maxCodePoints(500),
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
  response: ListTagsForResourceResponseSchema,
})

export const postTagsResourceArnHandler = defineHandler({
  param: v.object({
    resourceArn: v.pipe(
      v.string(),
      v.regex(/^arn:(aws[a-zA-Z0-9-]*):emr-containers:.+:(\d{12}):\/virtualclusters\/.+$/),
      v.minCodePoints(60),
      v.maxCodePoints(500),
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
    tags: v.pipe(
      v.record(v.string(), StringEmpty256Schema),
      v.description('The tags assigned to resources.'),
    ),
  }),
  response: TagResourceResponseSchema,
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: v.object({
    resourceArn: v.pipe(
      v.string(),
      v.regex(/^arn:(aws[a-zA-Z0-9-]*):emr-containers:.+:(\d{12}):\/virtualclusters\/.+$/),
      v.minCodePoints(60),
      v.maxCodePoints(500),
    ),
  }),
  query: v.object({
    tagKeys: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(String128Schema),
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
  response: UntagResourceResponseSchema,
})
