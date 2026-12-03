import { t } from 'elysia'

export const ResourceIdStringSchema = t.String({
  pattern: '[0-9a-z]+',
  minLength: 1,
  maxLength: 64,
})

export const CancelJobRunResponseSchema = t.Object({
  id: t.Optional(t.Intersect([ResourceIdStringSchema, t.Unknown()])),
  virtualClusterId: t.Optional(t.Intersect([ResourceIdStringSchema, t.Unknown()])),
})

export const ValidationExceptionSchema = t.Unknown()

export const InternalServerExceptionSchema = t.Unknown()

export const ResourceNameStringSchema = t.String({
  pattern: '[\\.\\-_/#A-Za-z0-9]+',
  minLength: 1,
  maxLength: 64,
})

export const JobTemplateArnSchema = t.String({
  pattern: '^arn:(aws[a-zA-Z0-9-]*):emr-containers:.+:(\\d{12}):\\/jobtemplates\\/[0-9a-zA-Z]+$',
  minLength: 60,
  maxLength: 1024,
})

export const DateSchema = t.Date()

export const CreateJobTemplateResponseSchema = t.Object({
  id: t.Optional(t.Intersect([ResourceIdStringSchema, t.Unknown()])),
  name: t.Optional(t.Intersect([ResourceNameStringSchema, t.Unknown()])),
  arn: t.Optional(t.Intersect([JobTemplateArnSchema, t.Unknown()])),
  createdAt: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
})

export const ParametricIAMRoleArnSchema = t.String({
  pattern:
    '(^arn:(aws[a-zA-Z0-9-]*):iam::(\\d{12})?:(role((\\u002F)|(\\u002F[\\u0021-\\u007F]+\\u002F))[\\w+=,.@-]+)$)|([\\.\\-_\\#A-Za-z0-9\\$\\{\\}]+)',
  minLength: 4,
  maxLength: 2048,
})

export const ParametricReleaseLabelSchema = t.String({
  pattern: '([\\.\\-_/A-Za-z0-9]+|\\$\\{[a-zA-Z]\\w*\\})',
  minLength: 1,
  maxLength: 64,
})

export const String1024Schema = t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 1024 })

export const ConfigurationSchema = t.Recursive((Self) =>
  t.Object(
    {
      classification: t.Intersect([String1024Schema, t.Unknown()]),
      properties: t.Optional(t.Unknown()),
      configurations: t.Optional(t.Intersect([t.Array(Self, { maxItems: 100 }), t.Unknown()])),
    },
    {
      description:
        'A configuration specification to be used when provisioning virtual clusters, which can include configurations for applications and software bundled with Amazon EMR on EKS. A configuration consists of a classification, properties, and optional nested configurations. A classification refers to an application-specific configuration file. Properties are the settings you want to change in that file.',
    },
  ),
)

export const ConfigurationListSchema = t.Array(ConfigurationSchema, { maxItems: 100 })

export const TemplateParameterSchema = t.String({
  pattern: '[\\.\\-_/#A-Za-z0-9\\$\\{\\}]+',
  minLength: 1,
  maxLength: 512,
})

export const String256Schema = t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 256 })

export const ParametricCloudWatchMonitoringConfigurationSchema = t.Object(
  {
    logGroupName: t.Optional(t.Intersect([TemplateParameterSchema, t.Unknown()])),
    logStreamNamePrefix: t.Optional(t.Intersect([String256Schema, t.Unknown()])),
  },
  {
    description:
      ' A configuration for CloudWatch monitoring. You can configure your jobs to send log information to CloudWatch Logs. This data type allows job template parameters to be specified within.',
  },
)

export const UriStringSchema = t.String({
  pattern: '[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDBFF-\\uDC00\\uDFFF\\r\\n\\t]*',
  minLength: 1,
  maxLength: 10280,
})

export const ParametricS3MonitoringConfigurationSchema = t.Object(
  { logUri: t.Optional(t.Intersect([UriStringSchema, t.Unknown()])) },
  {
    description:
      ' Amazon S3 configuration for monitoring log publishing. You can configure your jobs to send log information to Amazon S3. This data type allows job template parameters to be specified within.',
  },
)

export const ParametricMonitoringConfigurationSchema = t.Object(
  {
    persistentAppUI: t.Optional(t.Intersect([TemplateParameterSchema, t.Unknown()])),
    cloudWatchMonitoringConfiguration: t.Optional(
      t.Intersect([ParametricCloudWatchMonitoringConfigurationSchema, t.Unknown()]),
    ),
    s3MonitoringConfiguration: t.Optional(
      t.Intersect([ParametricS3MonitoringConfigurationSchema, t.Unknown()]),
    ),
  },
  {
    description:
      ' Configuration setting for monitoring. This data type allows job template parameters to be specified within.',
  },
)

export const ParametricConfigurationOverridesSchema = t.Object(
  {
    applicationConfiguration: t.Optional(t.Intersect([ConfigurationListSchema, t.Unknown()])),
    monitoringConfiguration: t.Optional(
      t.Intersect([ParametricMonitoringConfigurationSchema, t.Unknown()]),
    ),
  },
  {
    description:
      ' A configuration specification to be used to override existing configurations. This data type allows job template parameters to be specified within.',
  },
)

export const EntryPointPathSchema = t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 256 })

export const EntryPointArgumentSchema = t.String({
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 10280,
})

export const EntryPointArgumentsSchema = t.Array(EntryPointArgumentSchema)

export const SparkSubmitParametersSchema = t.String({
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 102400,
})

export const SparkSubmitJobDriverSchema = t.Object(
  {
    entryPoint: t.Intersect([EntryPointPathSchema, t.Unknown()]),
    entryPointArguments: t.Optional(t.Intersect([EntryPointArgumentsSchema, t.Unknown()])),
    sparkSubmitParameters: t.Optional(t.Intersect([SparkSubmitParametersSchema, t.Unknown()])),
  },
  { description: 'The information about job driver for Spark submit.' },
)

export const SparkSqlParametersSchema = t.String({
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 102400,
})

export const SparkSqlJobDriverSchema = t.Object(
  {
    entryPoint: t.Optional(t.Intersect([EntryPointPathSchema, t.Unknown()])),
    sparkSqlParameters: t.Optional(t.Intersect([SparkSqlParametersSchema, t.Unknown()])),
  },
  { description: 'The job driver for job type.' },
)

export const JobDriverSchema = t.Object(
  {
    sparkSubmitJobDriver: t.Optional(t.Intersect([SparkSubmitJobDriverSchema, t.Unknown()])),
    sparkSqlJobDriver: t.Optional(t.Intersect([SparkSqlJobDriverSchema, t.Unknown()])),
  },
  {
    description:
      'Specify the driver that the job runs on. Exactly one of the two available job drivers is required, either sparkSqlJobDriver or sparkSubmitJobDriver.',
  },
)

export const TemplateParameterDataTypeSchema = t.UnionEnum(['NUMBER', 'STRING'], {
  default: undefined,
})

export const TemplateParameterConfigurationSchema = t.Object(
  {
    type: t.Optional(t.Intersect([TemplateParameterDataTypeSchema, t.Unknown()])),
    defaultValue: t.Optional(t.Intersect([String1024Schema, t.Unknown()])),
  },
  { description: 'The configuration of a job template parameter.' },
)

export const TemplateParameterConfigurationMapSchema = t.Record(
  t.String(),
  TemplateParameterConfigurationSchema,
  { maxProperties: 20 },
)

export const StringEmpty256Schema = t.String({ pattern: '.*\\S.*', minLength: 0, maxLength: 256 })

export const TagMapSchema = t.Record(t.String(), StringEmpty256Schema, {
  minProperties: 0,
  maxProperties: 50,
})

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const EndpointArnSchema = t.String({
  pattern:
    '^arn:(aws[a-zA-Z0-9-]*):emr-containers:.+:(\\d{12}):\\/virtualclusters\\/[0-9a-zA-Z]+\\/endpoints\\/[0-9a-zA-Z]+$',
  minLength: 60,
  maxLength: 1024,
})

export const CreateManagedEndpointResponseSchema = t.Object({
  id: t.Optional(t.Intersect([ResourceIdStringSchema, t.Unknown()])),
  name: t.Optional(t.Intersect([ResourceNameStringSchema, t.Unknown()])),
  arn: t.Optional(t.Intersect([EndpointArnSchema, t.Unknown()])),
  virtualClusterId: t.Optional(t.Intersect([ResourceIdStringSchema, t.Unknown()])),
})

export const PersistentAppUISchema = t.UnionEnum(['ENABLED', 'DISABLED'], { default: undefined })

export const LogGroupNameSchema = t.String({
  pattern: '[\\.\\-_/#A-Za-z0-9]+',
  minLength: 1,
  maxLength: 512,
})

export const CloudWatchMonitoringConfigurationSchema = t.Object(
  {
    logGroupName: t.Intersect([LogGroupNameSchema, t.Unknown()]),
    logStreamNamePrefix: t.Optional(t.Intersect([String256Schema, t.Unknown()])),
  },
  {
    description:
      'A configuration for CloudWatch monitoring. You can configure your jobs to send log information to CloudWatch Logs.',
  },
)

export const S3MonitoringConfigurationSchema = t.Object(
  { logUri: t.Intersect([UriStringSchema, t.Unknown()]) },
  {
    description:
      ' Amazon S3 configuration for monitoring log publishing. You can configure your jobs to send log information to Amazon S3.',
  },
)

export const MonitoringConfigurationSchema = t.Object(
  {
    persistentAppUI: t.Optional(t.Intersect([PersistentAppUISchema, t.Unknown()])),
    cloudWatchMonitoringConfiguration: t.Optional(
      t.Intersect([CloudWatchMonitoringConfigurationSchema, t.Unknown()]),
    ),
    s3MonitoringConfiguration: t.Optional(
      t.Intersect([S3MonitoringConfigurationSchema, t.Unknown()]),
    ),
  },
  { description: 'Configuration setting for monitoring.' },
)

export const VirtualClusterArnSchema = t.String({
  pattern: '^arn:(aws[a-zA-Z0-9-]*):emr-containers:.+:(\\d{12}):\\/virtualclusters\\/[0-9a-zA-Z]+$',
  minLength: 60,
  maxLength: 1024,
})

export const CreateVirtualClusterResponseSchema = t.Object({
  id: t.Optional(t.Intersect([ResourceIdStringSchema, t.Unknown()])),
  name: t.Optional(t.Intersect([ResourceNameStringSchema, t.Unknown()])),
  arn: t.Optional(t.Intersect([VirtualClusterArnSchema, t.Unknown()])),
})

export const ContainerProviderTypeSchema = t.Literal('EKS')

export const ClusterIdSchema = t.String({
  pattern: '^[0-9A-Za-z][A-Za-z0-9\\-_]*',
  minLength: 1,
  maxLength: 100,
})

export const KubernetesNamespaceSchema = t.String({
  pattern: '[a-z0-9]([-a-z0-9]*[a-z0-9])?',
  minLength: 1,
  maxLength: 63,
})

export const EksInfoSchema = t.Object(
  { namespace: t.Optional(t.Intersect([KubernetesNamespaceSchema, t.Unknown()])) },
  { description: 'The information about the Amazon EKS cluster.' },
)

export const ContainerInfoSchema = t.Object(
  { eksInfo: t.Optional(t.Intersect([EksInfoSchema, t.Unknown()])) },
  { description: 'The information about the container used for a job run or a managed endpoint.' },
)

export const DeleteJobTemplateResponseSchema = t.Object({
  id: t.Optional(t.Intersect([ResourceIdStringSchema, t.Unknown()])),
})

export const DeleteManagedEndpointResponseSchema = t.Object({
  id: t.Optional(t.Intersect([ResourceIdStringSchema, t.Unknown()])),
  virtualClusterId: t.Optional(t.Intersect([ResourceIdStringSchema, t.Unknown()])),
})

export const DeleteVirtualClusterResponseSchema = t.Object({
  id: t.Optional(t.Intersect([ResourceIdStringSchema, t.Unknown()])),
})

export const JobArnSchema = t.String({
  pattern:
    '^arn:(aws[a-zA-Z0-9-]*):emr-containers:.+:(\\d{12}):\\/virtualclusters\\/[0-9a-zA-Z]+\\/jobruns\\/[0-9a-zA-Z]+$',
  minLength: 60,
  maxLength: 1024,
})

export const JobRunStateSchema = t.UnionEnum(
  ['PENDING', 'SUBMITTED', 'RUNNING', 'FAILED', 'CANCELLED', 'CANCEL_PENDING', 'COMPLETED'],
  { default: undefined },
)

export const ClientTokenSchema = t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 64 })

export const IAMRoleArnSchema = t.String({
  pattern:
    '^arn:(aws[a-zA-Z0-9-]*):iam::(\\d{12})?:(role((\\u002F)|(\\u002F[\\u0021-\\u007F]+\\u002F))[\\w+=,.@-]+)$',
  minLength: 20,
  maxLength: 2048,
})

export const ReleaseLabelSchema = t.String({
  pattern: '[\\.\\-_/A-Za-z0-9]+',
  minLength: 1,
  maxLength: 64,
})

export const ConfigurationOverridesSchema = t.Object(
  {
    applicationConfiguration: t.Optional(t.Intersect([ConfigurationListSchema, t.Unknown()])),
    monitoringConfiguration: t.Optional(t.Intersect([MonitoringConfigurationSchema, t.Unknown()])),
  },
  { description: 'A configuration specification to be used to override existing configurations.' },
)

export const RequestIdentityUserArnSchema = t.String({
  pattern: '^arn:(aws[a-zA-Z0-9-]*):(iam|sts)::(\\d{12})?:[\\w/+=,.@-]+$',
  minLength: 20,
  maxLength: 2048,
})

export const FailureReasonSchema = t.UnionEnum(
  ['INTERNAL_ERROR', 'USER_ERROR', 'VALIDATION_ERROR', 'CLUSTER_UNAVAILABLE'],
  { default: undefined },
)

export const JavaIntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const RetryPolicyConfigurationSchema = t.Object(
  { maxAttempts: t.Intersect([JavaIntegerSchema, t.Unknown()]) },
  { description: 'The configuration of the retry policy that the job runs on.' },
)

export const RetryPolicyExecutionSchema = t.Object(
  { currentAttemptCount: t.Intersect([JavaIntegerSchema, t.Unknown()]) },
  { description: 'The current status of the retry policy executed on the job.' },
)

export const JobRunSchema = t.Object(
  {
    id: t.Optional(t.Intersect([ResourceIdStringSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([ResourceNameStringSchema, t.Unknown()])),
    virtualClusterId: t.Optional(t.Intersect([ResourceIdStringSchema, t.Unknown()])),
    arn: t.Optional(t.Intersect([JobArnSchema, t.Unknown()])),
    state: t.Optional(t.Intersect([JobRunStateSchema, t.Unknown()])),
    clientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
    executionRoleArn: t.Optional(t.Intersect([IAMRoleArnSchema, t.Unknown()])),
    releaseLabel: t.Optional(t.Intersect([ReleaseLabelSchema, t.Unknown()])),
    configurationOverrides: t.Optional(t.Intersect([ConfigurationOverridesSchema, t.Unknown()])),
    jobDriver: t.Optional(t.Intersect([JobDriverSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    createdBy: t.Optional(t.Intersect([RequestIdentityUserArnSchema, t.Unknown()])),
    finishedAt: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    stateDetails: t.Optional(t.Intersect([String256Schema, t.Unknown()])),
    failureReason: t.Optional(t.Intersect([FailureReasonSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    retryPolicyConfiguration: t.Optional(
      t.Intersect([RetryPolicyConfigurationSchema, t.Unknown()]),
    ),
    retryPolicyExecution: t.Optional(t.Intersect([RetryPolicyExecutionSchema, t.Unknown()])),
  },
  {
    description:
      'This entity describes a job run. A job run is a unit of work, such as a Spark jar, PySpark script, or SparkSQL query, that you submit to Amazon EMR on EKS. ',
  },
)

export const DescribeJobRunResponseSchema = t.Object({
  jobRun: t.Optional(t.Intersect([JobRunSchema, t.Unknown()])),
})

export const JobTemplateDataSchema = t.Object(
  {
    executionRoleArn: t.Intersect([ParametricIAMRoleArnSchema, t.Unknown()]),
    releaseLabel: t.Intersect([ParametricReleaseLabelSchema, t.Unknown()]),
    configurationOverrides: t.Optional(
      t.Intersect([ParametricConfigurationOverridesSchema, t.Unknown()]),
    ),
    jobDriver: JobDriverSchema,
    parameterConfiguration: t.Optional(
      t.Intersect([TemplateParameterConfigurationMapSchema, t.Unknown()]),
    ),
    jobTags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  {
    description:
      'The values of StartJobRun API requests used in job runs started using the job template.',
  },
)

export const KmsKeyArnSchema = t.String({
  pattern:
    '^(arn:(aws[a-zA-Z0-9-]*):kms:([a-zA-Z0-9]+-?)+:(\\d{12})?:key\\/[(0-9a-zA-Z)-?]+|\\$\\{[a-zA-Z]\\w*\\})$',
  minLength: 3,
  maxLength: 2048,
})

export const String2048Schema = t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 2048 })

export const JobTemplateSchema = t.Object(
  {
    name: t.Optional(t.Intersect([ResourceNameStringSchema, t.Unknown()])),
    id: t.Optional(t.Intersect([ResourceIdStringSchema, t.Unknown()])),
    arn: t.Optional(t.Intersect([JobTemplateArnSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    createdBy: t.Optional(t.Intersect([RequestIdentityUserArnSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    jobTemplateData: t.Intersect([JobTemplateDataSchema, t.Unknown()]),
    kmsKeyArn: t.Optional(t.Intersect([KmsKeyArnSchema, t.Unknown()])),
    decryptionError: t.Optional(t.Intersect([String2048Schema, t.Unknown()])),
  },
  {
    description:
      'This entity describes a job template. Job template stores values of StartJobRun API request in a template and can be used to start a job run. Job template allows two use cases: avoid repeating recurring StartJobRun API request values, enforcing certain values in StartJobRun API request.',
  },
)

export const DescribeJobTemplateResponseSchema = t.Object({
  jobTemplate: t.Optional(t.Intersect([JobTemplateSchema, t.Unknown()])),
})

export const EndpointTypeSchema = t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 64 })

export const EndpointStateSchema = t.UnionEnum(
  ['CREATING', 'ACTIVE', 'TERMINATING', 'TERMINATED', 'TERMINATED_WITH_ERRORS'],
  { default: undefined },
)

export const ACMCertArnSchema = t.String({
  pattern: '^arn:(aws[a-zA-Z0-9-]*):acm:.+:(\\d{12}):certificate/.+$',
  minLength: 44,
  maxLength: 2048,
})

export const Base64EncodedSchema = t.String({
  pattern: '^([A-Za-z0-9+/]{4})*([A-Za-z0-9+/]{4}|[A-Za-z0-9+/]{3}=|[A-Za-z0-9+/]{2}==)?$',
  maxLength: 5000,
})

export const CertificateSchema = t.Object(
  {
    certificateArn: t.Optional(t.Intersect([ACMCertArnSchema, t.Unknown()])),
    certificateData: t.Optional(t.Intersect([Base64EncodedSchema, t.Unknown()])),
  },
  { description: 'The entity representing certificate data generated for managed endpoint.' },
)

export const SubnetIdsSchema = t.Array(String256Schema)

export const EndpointSchema = t.Object(
  {
    id: t.Optional(t.Intersect([ResourceIdStringSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([ResourceNameStringSchema, t.Unknown()])),
    arn: t.Optional(t.Intersect([EndpointArnSchema, t.Unknown()])),
    virtualClusterId: t.Optional(t.Intersect([ResourceIdStringSchema, t.Unknown()])),
    type: t.Optional(t.Intersect([EndpointTypeSchema, t.Unknown()])),
    state: t.Optional(t.Intersect([EndpointStateSchema, t.Unknown()])),
    releaseLabel: t.Optional(t.Intersect([ReleaseLabelSchema, t.Unknown()])),
    executionRoleArn: t.Optional(t.Intersect([IAMRoleArnSchema, t.Unknown()])),
    certificateArn: t.Optional(t.Intersect([ACMCertArnSchema, t.Unknown()])),
    certificateAuthority: t.Optional(t.Intersect([CertificateSchema, t.Unknown()])),
    configurationOverrides: t.Optional(t.Intersect([ConfigurationOverridesSchema, t.Unknown()])),
    serverUrl: t.Optional(t.Intersect([UriStringSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    securityGroup: t.Optional(t.Intersect([String256Schema, t.Unknown()])),
    subnetIds: t.Optional(t.Intersect([SubnetIdsSchema, t.Unknown()])),
    stateDetails: t.Optional(t.Intersect([String256Schema, t.Unknown()])),
    failureReason: t.Optional(t.Intersect([FailureReasonSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { description: 'This entity represents the endpoint that is managed by Amazon EMR on EKS.' },
)

export const DescribeManagedEndpointResponseSchema = t.Object({
  endpoint: t.Optional(t.Intersect([EndpointSchema, t.Unknown()])),
})

export const VirtualClusterStateSchema = t.UnionEnum(
  ['RUNNING', 'TERMINATING', 'TERMINATED', 'ARRESTED'],
  { default: undefined },
)

export const ContainerProviderSchema = t.Object(
  {
    type: t.Intersect([ContainerProviderTypeSchema, t.Unknown()]),
    id: t.Intersect([ClusterIdSchema, t.Unknown()]),
    info: t.Optional(t.Intersect([ContainerInfoSchema, t.Unknown()])),
  },
  { description: 'The information about the container provider.' },
)

export const VirtualClusterSchema = t.Object(
  {
    id: t.Optional(t.Intersect([ResourceIdStringSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([ResourceNameStringSchema, t.Unknown()])),
    arn: t.Optional(t.Intersect([VirtualClusterArnSchema, t.Unknown()])),
    state: t.Optional(t.Intersect([VirtualClusterStateSchema, t.Unknown()])),
    containerProvider: t.Optional(t.Intersect([ContainerProviderSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  {
    description:
      'This entity describes a virtual cluster. A virtual cluster is a Kubernetes namespace that Amazon EMR is registered with. Amazon EMR uses virtual clusters to run jobs and host endpoints. Multiple virtual clusters can be backed by the same physical cluster. However, each virtual cluster maps to one namespace on an Amazon EKS cluster. Virtual clusters do not create any active resources that contribute to your bill or that require lifecycle management outside the service.',
  },
)

export const DescribeVirtualClusterResponseSchema = t.Object({
  virtualCluster: t.Optional(t.Intersect([VirtualClusterSchema, t.Unknown()])),
})

export const JobRunsSchema = t.Array(JobRunSchema)

export const NextTokenSchema = t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 1024 })

export const ListJobRunsResponseSchema = t.Object({
  jobRuns: t.Optional(t.Intersect([JobRunsSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const JobTemplatesSchema = t.Array(JobTemplateSchema)

export const ListJobTemplatesResponseSchema = t.Object({
  templates: t.Optional(t.Intersect([JobTemplatesSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const EndpointsSchema = t.Array(EndpointSchema)

export const ListManagedEndpointsResponseSchema = t.Object({
  endpoints: t.Optional(t.Intersect([EndpointsSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListTagsForResourceResponseSchema = t.Object({
  tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
})

export const VirtualClustersSchema = t.Array(VirtualClusterSchema)

export const ListVirtualClustersResponseSchema = t.Object({
  virtualClusters: t.Optional(t.Intersect([VirtualClustersSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const StartJobRunResponseSchema = t.Object({
  id: t.Optional(t.Intersect([ResourceIdStringSchema, t.Unknown()])),
  name: t.Optional(t.Intersect([ResourceNameStringSchema, t.Unknown()])),
  arn: t.Optional(t.Intersect([JobArnSchema, t.Unknown()])),
  virtualClusterId: t.Optional(t.Intersect([ResourceIdStringSchema, t.Unknown()])),
})

export const TagResourceResponseSchema = t.Object({})

export const UntagResourceResponseSchema = t.Object({})

export const String128Schema = t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 128 })

export const CancelJobRunRequestSchema = t.Object({}, { title: 'CancelJobRunRequest' })

export const CreateJobTemplateRequestSchema = t.Object(
  {
    name: t.Intersect([ResourceNameStringSchema, t.Unknown()]),
    clientToken: t.Intersect([ClientTokenSchema, t.Unknown()]),
    jobTemplateData: t.Intersect([JobTemplateDataSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    kmsKeyArn: t.Optional(t.Intersect([KmsKeyArnSchema, t.Unknown()])),
  },
  { title: 'CreateJobTemplateRequest' },
)

export const CreateManagedEndpointRequestSchema = t.Object(
  {
    name: t.Intersect([ResourceNameStringSchema, t.Unknown()]),
    type: t.Intersect([EndpointTypeSchema, t.Unknown()]),
    releaseLabel: t.Intersect([ReleaseLabelSchema, t.Unknown()]),
    executionRoleArn: t.Intersect([IAMRoleArnSchema, t.Unknown()]),
    certificateArn: t.Optional(t.Intersect([ACMCertArnSchema, t.Unknown()])),
    configurationOverrides: t.Optional(t.Intersect([ConfigurationOverridesSchema, t.Unknown()])),
    clientToken: t.Intersect([ClientTokenSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { title: 'CreateManagedEndpointRequest' },
)

export const CreateVirtualClusterRequestSchema = t.Object(
  {
    name: t.Intersect([ResourceNameStringSchema, t.Unknown()]),
    containerProvider: t.Intersect([ContainerProviderSchema, t.Unknown()]),
    clientToken: t.Intersect([ClientTokenSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { title: 'CreateVirtualClusterRequest' },
)

export const DeleteJobTemplateRequestSchema = t.Object({}, { title: 'DeleteJobTemplateRequest' })

export const DeleteManagedEndpointRequestSchema = t.Object(
  {},
  { title: 'DeleteManagedEndpointRequest' },
)

export const DeleteVirtualClusterRequestSchema = t.Object(
  {},
  { title: 'DeleteVirtualClusterRequest' },
)

export const DescribeJobRunRequestSchema = t.Object({}, { title: 'DescribeJobRunRequest' })

export const DescribeJobTemplateRequestSchema = t.Object(
  {},
  { title: 'DescribeJobTemplateRequest' },
)

export const DescribeManagedEndpointRequestSchema = t.Object(
  {},
  { title: 'DescribeManagedEndpointRequest' },
)

export const DescribeVirtualClusterRequestSchema = t.Object(
  {},
  { title: 'DescribeVirtualClusterRequest' },
)

export const EndpointStatesSchema = t.Array(EndpointStateSchema, { maxItems: 10 })

export const EndpointTypesSchema = t.Array(EndpointTypeSchema, { maxItems: 10 })

export const JobRunStatesSchema = t.Array(JobRunStateSchema, { maxItems: 10 })

export const ListJobRunsRequestSchema = t.Object({}, { title: 'ListJobRunsRequest' })

export const ListJobTemplatesRequestSchema = t.Object({}, { title: 'ListJobTemplatesRequest' })

export const ListManagedEndpointsRequestSchema = t.Object(
  {},
  { title: 'ListManagedEndpointsRequest' },
)

export const RsiArnSchema = t.String({
  pattern: '^arn:(aws[a-zA-Z0-9-]*):emr-containers:.+:(\\d{12}):/virtualclusters/.+$',
  minLength: 60,
  maxLength: 500,
})

export const ListTagsForResourceRequestSchema = t.Object(
  {},
  { title: 'ListTagsForResourceRequest' },
)

export const VirtualClusterStatesSchema = t.Array(VirtualClusterStateSchema, { maxItems: 10 })

export const ListVirtualClustersRequestSchema = t.Object(
  {},
  { title: 'ListVirtualClustersRequest' },
)

export const SensitivePropertiesMapSchema = t.Record(t.String(), String1024Schema, {
  maxProperties: 100,
})

export const TemplateParameterInputMapSchema = t.Record(t.String(), String1024Schema, {
  maxProperties: 20,
})

export const StartJobRunRequestSchema = t.Object(
  {
    name: t.Optional(t.Intersect([ResourceNameStringSchema, t.Unknown()])),
    clientToken: t.Intersect([ClientTokenSchema, t.Unknown()]),
    executionRoleArn: t.Optional(t.Intersect([IAMRoleArnSchema, t.Unknown()])),
    releaseLabel: t.Optional(t.Intersect([ReleaseLabelSchema, t.Unknown()])),
    jobDriver: t.Optional(t.Intersect([JobDriverSchema, t.Unknown()])),
    configurationOverrides: t.Optional(t.Intersect([ConfigurationOverridesSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    jobTemplateId: t.Optional(t.Intersect([ResourceIdStringSchema, t.Unknown()])),
    jobTemplateParameters: t.Optional(t.Intersect([TemplateParameterInputMapSchema, t.Unknown()])),
    retryPolicyConfiguration: t.Optional(
      t.Intersect([RetryPolicyConfigurationSchema, t.Unknown()]),
    ),
  },
  { title: 'StartJobRunRequest' },
)

export const TagKeyListSchema = t.Array(String128Schema, { minItems: 0, maxItems: 50 })

export const TagResourceRequestSchema = t.Object(
  { tags: t.Intersect([TagMapSchema, t.Unknown()]) },
  { title: 'TagResourceRequest' },
)

export const TemplateParameterNameSchema = t.String({
  pattern: '[\\.\\-_\\#A-Za-z0-9]+',
  minLength: 1,
  maxLength: 512,
})

export const UntagResourceRequestSchema = t.Object({}, { title: 'UntagResourceRequest' })
