import { t } from 'elysia'

export const CancelJobResponseSchema = t.Object({}, { example: {} })

export const ClientExceptionSchema = t.Unknown()

export const ServerExceptionSchema = t.Unknown()

export const StringSchema = t.String()

export const CreateComputeEnvironmentResponseSchema = t.Object(
  {
    computeEnvironmentName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    computeEnvironmentArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    example: {
      computeEnvironmentArn: 'arn:aws:batch:us-east-1:012345678910:compute-environment/M4Spot',
      computeEnvironmentName: 'M4Spot',
    },
  },
)

export const CRTypeSchema = t.UnionEnum(['EC2', 'SPOT', 'FARGATE', 'FARGATE_SPOT'], {
  default: undefined,
})

export const CRAllocationStrategySchema = t.UnionEnum(
  ['BEST_FIT', 'BEST_FIT_PROGRESSIVE', 'SPOT_CAPACITY_OPTIMIZED', 'SPOT_PRICE_CAPACITY_OPTIMIZED'],
  { default: undefined },
)

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const StringListSchema = t.Array(StringSchema)

export const TagsMapSchema = t.Record(t.String(), StringSchema)

export const LaunchTemplateSpecificationSchema = t.Object(
  {
    launchTemplateId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    launchTemplateName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    version: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      "<p>An object that represents a launch template that's associated with a compute resource. You must specify either the launch template ID or launch template name in the request, but not both.</p> <p>If security groups are specified using both the <code>securityGroupIds</code> parameter of <code>CreateComputeEnvironment</code> and the launch template, the values in the <code>securityGroupIds</code> parameter of <code>CreateComputeEnvironment</code> will be used.</p> <note> <p>This object isn't applicable to jobs that are running on Fargate resources.</p> </note>",
  },
)

export const ImageTypeSchema = t.String({ minLength: 1, maxLength: 256 })

export const ImageIdOverrideSchema = t.String({ minLength: 1, maxLength: 256 })

export const KubernetesVersionSchema = t.String({ minLength: 1, maxLength: 256 })

export const Ec2ConfigurationSchema = t.Object(
  {
    imageType: t.Intersect([ImageTypeSchema, t.Unknown()]),
    imageIdOverride: t.Optional(t.Intersect([ImageIdOverrideSchema, t.Unknown()])),
    imageKubernetesVersion: t.Optional(t.Intersect([KubernetesVersionSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Provides information used to select Amazon Machine Images (AMIs) for instances in the compute environment. If <code>Ec2Configuration</code> isn\'t specified, the default is <code>ECS_AL2</code> (<a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-optimized_AMI.html#al2ami">Amazon Linux 2</a>).</p> <note> <p>This object isn\'t applicable to jobs that are running on Fargate resources.</p> </note>',
  },
)

export const Ec2ConfigurationListSchema = t.Array(Ec2ConfigurationSchema)

export const TagValueSchema = t.String({ maxLength: 256 })

export const CreateJobQueueResponseSchema = t.Object(
  {
    jobQueueName: t.Intersect([StringSchema, t.Unknown()]),
    jobQueueArn: t.Intersect([StringSchema, t.Unknown()]),
  },
  {
    example: {
      jobQueueArn: 'arn:aws:batch:us-east-1:012345678910:job-queue/HighPriority',
      jobQueueName: 'HighPriority',
    },
  },
)

export const ComputeEnvironmentOrderSchema = t.Object(
  {
    order: t.Intersect([IntegerSchema, t.Unknown()]),
    computeEnvironment: t.Intersect([StringSchema, t.Unknown()]),
  },
  {
    description:
      "<p>The order that compute environments are tried in for job placement within a queue. Compute environments are tried in ascending order. For example, if two compute environments are associated with a job queue, the compute environment with a lower order integer value is tried for job placement first. Compute environments must be in the <code>VALID</code> state before you can associate them with a job queue. All of the compute environments must be either EC2 (<code>EC2</code> or <code>SPOT</code>) or Fargate (<code>FARGATE</code> or <code>FARGATE_SPOT</code>); EC2 and Fargate compute environments can't be mixed.</p> <note> <p>All compute environments that are associated with a job queue must share the same architecture. Batch doesn't support mixing compute environment architecture types in a single job queue.</p> </note>",
  },
)

export const CreateSchedulingPolicyResponseSchema = t.Object({
  name: t.Intersect([StringSchema, t.Unknown()]),
  arn: t.Intersect([StringSchema, t.Unknown()]),
})

export const FloatSchema = t.Number({ format: 'float' })

export const ShareAttributesSchema = t.Object(
  {
    shareIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    weightFactor: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
  },
  {
    description:
      "Specifies the weights for the fair share identifiers for the fair share policy. Fair share identifiers that aren't included have a default weight of <code>1.0</code>.",
  },
)

export const ShareAttributesListSchema = t.Array(ShareAttributesSchema)

export const DeleteComputeEnvironmentResponseSchema = t.Object({}, { example: {} })

export const DeleteJobQueueResponseSchema = t.Object({}, { example: {} })

export const DeleteSchedulingPolicyResponseSchema = t.Object({})

export const DeregisterJobDefinitionResponseSchema = t.Object({}, { example: {} })

export const TagrisTagsMapSchema = t.Record(t.String(), TagValueSchema, {
  minProperties: 1,
  maxProperties: 50,
})

export const CETypeSchema = t.UnionEnum(['MANAGED', 'UNMANAGED'], { default: undefined })

export const CEStateSchema = t.UnionEnum(['ENABLED', 'DISABLED'], { default: undefined })

export const CEStatusSchema = t.UnionEnum(
  ['CREATING', 'UPDATING', 'DELETING', 'DELETED', 'VALID', 'INVALID'],
  { default: undefined },
)

export const ComputeResourceSchema = t.Object(
  {
    type: t.Intersect([CRTypeSchema, t.Unknown()]),
    allocationStrategy: t.Optional(t.Intersect([CRAllocationStrategySchema, t.Unknown()])),
    minvCpus: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    maxvCpus: t.Intersect([IntegerSchema, t.Unknown()]),
    desiredvCpus: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    instanceTypes: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    imageId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    subnets: t.Intersect([StringListSchema, t.Unknown()]),
    securityGroupIds: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    ec2KeyPair: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    instanceRole: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagsMapSchema, t.Unknown()])),
    placementGroup: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    bidPercentage: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    spotIamFleetRole: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    launchTemplate: t.Optional(t.Intersect([LaunchTemplateSpecificationSchema, t.Unknown()])),
    ec2Configuration: t.Optional(t.Intersect([Ec2ConfigurationListSchema, t.Unknown()])),
  },
  {
    description:
      'An object that represents an Batch compute resource. For more information, see <a href="https://docs.aws.amazon.com/batch/latest/userguide/compute_environments.html">Compute environments</a> in the <i>Batch User Guide</i>.',
  },
)

export const BooleanSchema = t.Boolean()

export const JobExecutionTimeoutMinutesSchema = t.Integer({ minimum: 1, maximum: 360 })

export const UpdatePolicySchema = t.Object(
  {
    terminateJobsOnUpdate: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    jobExecutionTimeoutMinutes: t.Optional(
      t.Intersect([JobExecutionTimeoutMinutesSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Specifies the infrastructure update policy for the compute environment. For more information about infrastructure updates, see <a href="https://docs.aws.amazon.com/batch/latest/userguide/updating-compute-environments.html">Updating compute environments</a> in the <i>Batch User Guide</i>.',
  },
)

export const EksConfigurationSchema = t.Object(
  {
    eksClusterArn: t.Intersect([StringSchema, t.Unknown()]),
    kubernetesNamespace: t.Intersect([StringSchema, t.Unknown()]),
  },
  {
    description:
      'Configuration for the Amazon EKS cluster that supports the Batch compute environment. The cluster must exist before the compute environment can be created.',
  },
)

export const OrchestrationTypeSchema = t.UnionEnum(['ECS', 'EKS'], { default: undefined })

export const ComputeEnvironmentDetailSchema = t.Object(
  {
    computeEnvironmentName: t.Intersect([StringSchema, t.Unknown()]),
    computeEnvironmentArn: t.Intersect([StringSchema, t.Unknown()]),
    unmanagedvCpus: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ecsClusterArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagrisTagsMapSchema, t.Unknown()])),
    type: t.Optional(t.Intersect([CETypeSchema, t.Unknown()])),
    state: t.Optional(t.Intersect([CEStateSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([CEStatusSchema, t.Unknown()])),
    statusReason: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    computeResources: t.Optional(t.Intersect([ComputeResourceSchema, t.Unknown()])),
    serviceRole: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    updatePolicy: t.Optional(t.Intersect([UpdatePolicySchema, t.Unknown()])),
    eksConfiguration: t.Optional(t.Intersect([EksConfigurationSchema, t.Unknown()])),
    containerOrchestrationType: t.Optional(t.Intersect([OrchestrationTypeSchema, t.Unknown()])),
    uuid: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'An object that represents an Batch compute environment.' },
)

export const ComputeEnvironmentDetailListSchema = t.Array(ComputeEnvironmentDetailSchema)

export const DescribeComputeEnvironmentsResponseSchema = t.Object(
  {
    computeEnvironments: t.Optional(t.Intersect([ComputeEnvironmentDetailListSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    example: {
      computeEnvironments: [
        {
          type: 'MANAGED',
          computeEnvironmentArn:
            'arn:aws:batch:us-east-1:012345678910:compute-environment/P2OnDemand',
          computeEnvironmentName: 'P2OnDemand',
          computeResources: {
            type: 'EC2',
            desiredvCpus: 48,
            ec2KeyPair: 'id_rsa',
            instanceRole: 'ecsInstanceRole',
            instanceTypes: ['p2'],
            maxvCpus: 128,
            minvCpus: 0,
            securityGroupIds: ['sg-cf5093b2'],
            subnets: ['subnet-220c0e0a', 'subnet-1a95556d', 'subnet-978f6dce'],
            tags: { Name: 'Batch Instance - P2OnDemand' },
          },
          ecsClusterArn:
            'arn:aws:ecs:us-east-1:012345678910:cluster/P2OnDemand_Batch_2c06f29d-d1fe-3a49-879d-42394c86effc',
          serviceRole: 'arn:aws:iam::012345678910:role/AWSBatchServiceRole',
          state: 'ENABLED',
          status: 'VALID',
          statusReason: 'ComputeEnvironment Healthy',
        },
      ],
    },
  },
)

export const ParametersMapSchema = t.Record(t.String(), StringSchema)

export const RetryActionSchema = t.UnionEnum(['RETRY', 'EXIT'], { default: undefined })

export const EvaluateOnExitSchema = t.Object(
  {
    onStatusReason: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    onReason: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    onExitCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    action: t.Intersect([RetryActionSchema, t.Unknown()]),
  },
  {
    description:
      'Specifies an array of up to 5 conditions to be met, and an action to take (<code>RETRY</code> or <code>EXIT</code>) if all conditions are met. If none of the <code>EvaluateOnExit</code> conditions in a <code>RetryStrategy</code> match, then the job is retried.',
  },
)

export const EvaluateOnExitListSchema = t.Array(EvaluateOnExitSchema)

export const RetryStrategySchema = t.Object(
  {
    attempts: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    evaluateOnExit: t.Optional(t.Intersect([EvaluateOnExitListSchema, t.Unknown()])),
  },
  {
    description:
      'The retry strategy that\'s associated with a job. For more information, see <a href="https://docs.aws.amazon.com/batch/latest/userguide/job_retries.html">Automated job retries</a> in the <i>Batch User Guide</i>.',
  },
)

export const HostSchema = t.Object(
  { sourcePath: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  {
    description:
      "Determine whether your data volume persists on the host container instance and where it's stored. If this parameter is empty, then the Docker daemon assigns a host path for your data volume. However, the data isn't guaranteed to persist after the containers that are associated with it stop running.",
  },
)

export const EFSTransitEncryptionSchema = t.UnionEnum(['ENABLED', 'DISABLED'], {
  default: undefined,
})

export const EFSAuthorizationConfigIAMSchema = t.UnionEnum(['ENABLED', 'DISABLED'], {
  default: undefined,
})

export const EFSAuthorizationConfigSchema = t.Object(
  {
    accessPointId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    iam: t.Optional(t.Intersect([EFSAuthorizationConfigIAMSchema, t.Unknown()])),
  },
  { description: 'The authorization configuration details for the Amazon EFS file system.' },
)

export const EFSVolumeConfigurationSchema = t.Object(
  {
    fileSystemId: t.Intersect([StringSchema, t.Unknown()]),
    rootDirectory: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    transitEncryption: t.Optional(t.Intersect([EFSTransitEncryptionSchema, t.Unknown()])),
    transitEncryptionPort: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    authorizationConfig: t.Optional(t.Intersect([EFSAuthorizationConfigSchema, t.Unknown()])),
  },
  {
    description:
      'This is used when you\'re using an Amazon Elastic File System file system for job storage. For more information, see <a href="https://docs.aws.amazon.com/batch/latest/userguide/efs-volumes.html">Amazon EFS Volumes</a> in the <i>Batch User Guide</i>.',
  },
)

export const VolumeSchema = t.Object(
  {
    host: t.Optional(t.Intersect([HostSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    efsVolumeConfiguration: t.Optional(t.Intersect([EFSVolumeConfigurationSchema, t.Unknown()])),
  },
  { description: "A data volume that's used in a job's container properties." },
)

export const VolumesSchema = t.Array(VolumeSchema)

export const KeyValuePairSchema = t.Object(
  {
    name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    value: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'A key-value pair object.' },
)

export const EnvironmentVariablesSchema = t.Array(KeyValuePairSchema)

export const MountPointSchema = t.Object(
  {
    containerPath: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    readOnly: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    sourceVolume: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Details for a Docker volume mount point that\'s used in a job\'s container properties. This parameter maps to <code>Volumes</code> in the <a href="https://docs.docker.com/engine/reference/api/docker_remote_api_v1.19/#create-a-container">Create a container</a> section of the <i>Docker Remote API</i> and the <code>--volume</code> option to docker run.',
  },
)

export const MountPointsSchema = t.Array(MountPointSchema)

export const UlimitSchema = t.Object(
  {
    hardLimit: t.Intersect([IntegerSchema, t.Unknown()]),
    name: t.Intersect([StringSchema, t.Unknown()]),
    softLimit: t.Intersect([IntegerSchema, t.Unknown()]),
  },
  {
    description:
      "<p>The <code>ulimit</code> settings to pass to the container.</p> <note> <p>This object isn't applicable to jobs that are running on Fargate resources.</p> </note>",
  },
)

export const UlimitsSchema = t.Array(UlimitSchema)

export const ResourceTypeSchema = t.UnionEnum(['GPU', 'VCPU', 'MEMORY'], { default: undefined })

export const ResourceRequirementSchema = t.Object(
  {
    value: t.Intersect([StringSchema, t.Unknown()]),
    type: t.Intersect([ResourceTypeSchema, t.Unknown()]),
  },
  {
    description:
      'The type and amount of a resource to assign to a container. The supported resources include <code>GPU</code>, <code>MEMORY</code>, and <code>VCPU</code>.',
  },
)

export const ResourceRequirementsSchema = t.Array(ResourceRequirementSchema)

export const DeviceCgroupPermissionSchema = t.UnionEnum(['READ', 'WRITE', 'MKNOD'], {
  default: undefined,
})

export const DeviceCgroupPermissionsSchema = t.Array(DeviceCgroupPermissionSchema)

export const DeviceSchema = t.Object(
  {
    hostPath: t.Intersect([StringSchema, t.Unknown()]),
    containerPath: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    permissions: t.Optional(t.Intersect([DeviceCgroupPermissionsSchema, t.Unknown()])),
  },
  {
    description:
      "<p>An object that represents a container instance host device.</p> <note> <p>This object isn't applicable to jobs that are running on Fargate resources and shouldn't be provided.</p> </note>",
  },
)

export const DevicesListSchema = t.Array(DeviceSchema)

export const TmpfsSchema = t.Object(
  {
    containerPath: t.Intersect([StringSchema, t.Unknown()]),
    size: t.Intersect([IntegerSchema, t.Unknown()]),
    mountOptions: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
  },
  {
    description:
      "<p>The container path, mount options, and size of the <code>tmpfs</code> mount.</p> <note> <p>This object isn't applicable to jobs that are running on Fargate resources.</p> </note>",
  },
)

export const TmpfsListSchema = t.Array(TmpfsSchema)

export const LinuxParametersSchema = t.Object(
  {
    devices: t.Optional(t.Intersect([DevicesListSchema, t.Unknown()])),
    initProcessEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    sharedMemorySize: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    tmpfs: t.Optional(t.Intersect([TmpfsListSchema, t.Unknown()])),
    maxSwap: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    swappiness: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description:
      'Linux-specific modifications that are applied to the container, such as details for device mappings.',
  },
)

export const LogDriverSchema = t.UnionEnum(
  ['json-file', 'syslog', 'journald', 'gelf', 'fluentd', 'awslogs', 'splunk'],
  { default: undefined },
)

export const LogConfigurationOptionsMapSchema = t.Record(t.String(), StringSchema)

export const SecretSchema = t.Object(
  {
    name: t.Intersect([StringSchema, t.Unknown()]),
    valueFrom: t.Intersect([StringSchema, t.Unknown()]),
  },
  {
    description:
      '<p>An object that represents the secret to expose to your container. Secrets can be exposed to a container in the following ways:</p> <ul> <li> <p>To inject sensitive data into your containers as environment variables, use the <code>secrets</code> container definition parameter.</p> </li> <li> <p>To reference sensitive information in the log configuration of a container, use the <code>secretOptions</code> container definition parameter.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/batch/latest/userguide/specifying-sensitive-data.html">Specifying sensitive data</a> in the <i>Batch User Guide</i>.</p>',
  },
)

export const SecretListSchema = t.Array(SecretSchema)

export const LogConfigurationSchema = t.Object(
  {
    logDriver: t.Intersect([LogDriverSchema, t.Unknown()]),
    options: t.Optional(t.Intersect([LogConfigurationOptionsMapSchema, t.Unknown()])),
    secretOptions: t.Optional(t.Intersect([SecretListSchema, t.Unknown()])),
  },
  { description: 'Log configuration options to send to a custom log driver for the container.' },
)

export const AssignPublicIpSchema = t.UnionEnum(['ENABLED', 'DISABLED'], { default: undefined })

export const NetworkConfigurationSchema = t.Object(
  { assignPublicIp: t.Optional(t.Intersect([AssignPublicIpSchema, t.Unknown()])) },
  {
    description:
      'The network configuration for jobs that are running on Fargate resources. Jobs that are running on EC2 resources must not specify this parameter.',
  },
)

export const FargatePlatformConfigurationSchema = t.Object(
  { platformVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  {
    description:
      'The platform configuration for jobs that are running on Fargate resources. Jobs that run on EC2 resources must not specify this parameter.',
  },
)

export const EphemeralStorageSchema = t.Object(
  { sizeInGiB: t.Intersect([IntegerSchema, t.Unknown()]) },
  {
    description:
      'The amount of ephemeral storage to allocate for the task. This parameter is used to expand the total amount of ephemeral storage available, beyond the default amount, for tasks hosted on Fargate.',
  },
)

export const RuntimePlatformSchema = t.Object(
  {
    operatingSystemFamily: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    cpuArchitecture: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'An object that represents the compute environment architecture for Batch jobs on Fargate.',
  },
)

export const ContainerPropertiesSchema = t.Object(
  {
    image: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    vcpus: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    memory: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    command: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    jobRoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    executionRoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    volumes: t.Optional(t.Intersect([VolumesSchema, t.Unknown()])),
    environment: t.Optional(t.Intersect([EnvironmentVariablesSchema, t.Unknown()])),
    mountPoints: t.Optional(t.Intersect([MountPointsSchema, t.Unknown()])),
    readonlyRootFilesystem: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    privileged: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ulimits: t.Optional(t.Intersect([UlimitsSchema, t.Unknown()])),
    user: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    instanceType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    resourceRequirements: t.Optional(t.Intersect([ResourceRequirementsSchema, t.Unknown()])),
    linuxParameters: t.Optional(t.Intersect([LinuxParametersSchema, t.Unknown()])),
    logConfiguration: t.Optional(t.Intersect([LogConfigurationSchema, t.Unknown()])),
    secrets: t.Optional(t.Intersect([SecretListSchema, t.Unknown()])),
    networkConfiguration: t.Optional(t.Intersect([NetworkConfigurationSchema, t.Unknown()])),
    fargatePlatformConfiguration: t.Optional(
      t.Intersect([FargatePlatformConfigurationSchema, t.Unknown()]),
    ),
    ephemeralStorage: t.Optional(t.Intersect([EphemeralStorageSchema, t.Unknown()])),
    runtimePlatform: t.Optional(RuntimePlatformSchema),
  },
  {
    description:
      "Container properties are used for Amazon ECS based job definitions. These properties to describe the container that's launched as part of a job.",
  },
)

export const JobTimeoutSchema = t.Object(
  { attemptDurationSeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])) },
  { description: 'An object that represents a job timeout configuration.' },
)

export const NodeRangePropertySchema = t.Object(
  {
    targetNodes: t.Intersect([StringSchema, t.Unknown()]),
    container: t.Optional(t.Intersect([ContainerPropertiesSchema, t.Unknown()])),
  },
  {
    description:
      'An object that represents the properties of the node range for a multi-node parallel job.',
  },
)

export const NodeRangePropertiesSchema = t.Array(NodeRangePropertySchema)

export const NodePropertiesSchema = t.Object(
  {
    numNodes: t.Intersect([IntegerSchema, t.Unknown()]),
    mainNode: t.Intersect([IntegerSchema, t.Unknown()]),
    nodeRangeProperties: t.Intersect([NodeRangePropertiesSchema, t.Unknown()]),
  },
  {
    description:
      "<p>An object that represents the node properties of a multi-node parallel job.</p> <note> <p>Node properties can't be specified for Amazon EKS based job definitions.</p> </note>",
  },
)

export const PlatformCapabilitySchema = t.UnionEnum(['EC2', 'FARGATE'], { default: undefined })

export const PlatformCapabilityListSchema = t.Array(PlatformCapabilitySchema)

export const EksContainerEnvironmentVariableSchema = t.Object(
  {
    name: t.Intersect([StringSchema, t.Unknown()]),
    value: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'An environment variable.' },
)

export const EksContainerEnvironmentVariablesSchema = t.Array(EksContainerEnvironmentVariableSchema)

export const QuantitySchema = t.String({ minLength: 1, maxLength: 256 })

export const EksLimitsSchema = t.Record(t.String(), QuantitySchema)

export const EksRequestsSchema = t.Record(t.String(), QuantitySchema)

export const EksContainerResourceRequirementsSchema = t.Object(
  {
    limits: t.Optional(t.Intersect([EksLimitsSchema, t.Unknown()])),
    requests: t.Optional(t.Intersect([EksRequestsSchema, t.Unknown()])),
  },
  {
    description:
      'The type and amount of resources to assign to a container. The supported resources include <code>memory</code>, <code>cpu</code>, and <code>nvidia.com/gpu</code>. For more information, see <a href="https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/">Resource management for pods and containers</a> in the <i>Kubernetes documentation</i>.',
  },
)

export const EksContainerVolumeMountSchema = t.Object(
  {
    name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    mountPath: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    readOnly: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      'The volume mounts for a container for an Amazon EKS job. For more information about volumes and volume mounts in Kubernetes, see <a href="https://kubernetes.io/docs/concepts/storage/volumes/">Volumes</a> in the <i>Kubernetes documentation</i>.',
  },
)

export const EksContainerVolumeMountsSchema = t.Array(EksContainerVolumeMountSchema)

export const LongSchema = t.Integer({ maximum: 9007199254740991 })

export const EksContainerSecurityContextSchema = t.Object(
  {
    runAsUser: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    runAsGroup: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    privileged: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    readOnlyRootFilesystem: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    runAsNonRoot: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      'The security context for a job. For more information, see <a href="https://kubernetes.io/docs/tasks/configure-pod-container/security-context/">Configure a security context for a pod or container</a> in the <i>Kubernetes documentation</i>.',
  },
)

export const EksContainerSchema = t.Object(
  {
    name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    image: t.Intersect([StringSchema, t.Unknown()]),
    imagePullPolicy: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    command: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    args: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    env: t.Optional(t.Intersect([EksContainerEnvironmentVariablesSchema, t.Unknown()])),
    resources: t.Optional(t.Intersect([EksContainerResourceRequirementsSchema, t.Unknown()])),
    volumeMounts: t.Optional(t.Intersect([EksContainerVolumeMountsSchema, t.Unknown()])),
    securityContext: t.Optional(t.Intersect([EksContainerSecurityContextSchema, t.Unknown()])),
  },
  {
    description:
      "EKS container properties are used in job definitions for Amazon EKS based job definitions to describe the properties for a container node in the pod that's launched as part of a job. This can't be specified for Amazon ECS based job definitions.",
  },
)

export const EksContainersSchema = t.Array(EksContainerSchema)

export const EksHostPathSchema = t.Object(
  { path: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  {
    description:
      'Specifies the configuration of a Kubernetes <code>hostPath</code> volume. A <code>hostPath</code> volume mounts an existing file or directory from the host node\'s filesystem into your pod. For more information, see <a href="https://kubernetes.io/docs/concepts/storage/volumes/#hostpath">hostPath</a> in the <i>Kubernetes documentation</i>.',
  },
)

export const EksEmptyDirSchema = t.Object(
  {
    medium: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    sizeLimit: t.Optional(t.Intersect([QuantitySchema, t.Unknown()])),
  },
  {
    description:
      'Specifies the configuration of a Kubernetes <code>emptyDir</code> volume. An <code>emptyDir</code> volume is first created when a pod is assigned to a node. It exists as long as that pod is running on that node. The <code>emptyDir</code> volume is initially empty. All containers in the pod can read and write the files in the <code>emptyDir</code> volume. However, the <code>emptyDir</code> volume can be mounted at the same or different paths in each container. When a pod is removed from a node for any reason, the data in the <code>emptyDir</code> is deleted permanently. For more information, see <a href="https://kubernetes.io/docs/concepts/storage/volumes/#emptydir">emptyDir</a> in the <i>Kubernetes documentation</i>.',
  },
)

export const EksSecretSchema = t.Object(
  {
    secretName: t.Intersect([StringSchema, t.Unknown()]),
    optional: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies the configuration of a Kubernetes <code>secret</code> volume. For more information, see <a href="https://kubernetes.io/docs/concepts/storage/volumes/#secret">secret</a> in the <i>Kubernetes documentation</i>.',
  },
)

export const EksVolumeSchema = t.Object(
  {
    name: t.Intersect([StringSchema, t.Unknown()]),
    hostPath: t.Optional(t.Intersect([EksHostPathSchema, t.Unknown()])),
    emptyDir: t.Optional(t.Intersect([EksEmptyDirSchema, t.Unknown()])),
    secret: t.Optional(t.Intersect([EksSecretSchema, t.Unknown()])),
  },
  { description: 'Specifies an Amazon EKS volume for a job definition.' },
)

export const EksVolumesSchema = t.Array(EksVolumeSchema)

export const EksLabelsMapSchema = t.Record(t.String(), StringSchema)

export const EksMetadataSchema = t.Object(
  { labels: t.Optional(t.Intersect([EksLabelsMapSchema, t.Unknown()])) },
  {
    description:
      'Describes and uniquely identifies Kubernetes resources. For example, the compute environment that a pod runs in or the <code>jobID</code> for a job running in the pod. For more information, see <a href="https://kubernetes.io/docs/concepts/overview/working-with-objects/kubernetes-objects/">Understanding Kubernetes Objects</a> in the <i>Kubernetes documentation</i>.',
  },
)

export const EksPodPropertiesSchema = t.Object(
  {
    serviceAccountName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    hostNetwork: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    dnsPolicy: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    containers: t.Optional(t.Intersect([EksContainersSchema, t.Unknown()])),
    volumes: t.Optional(t.Intersect([EksVolumesSchema, t.Unknown()])),
    metadata: t.Optional(t.Intersect([EksMetadataSchema, t.Unknown()])),
  },
  { description: 'The properties for the pod.' },
)

export const EksPropertiesSchema = t.Object(
  { podProperties: t.Optional(t.Intersect([EksPodPropertiesSchema, t.Unknown()])) },
  { description: 'An object that contains the properties for the Kubernetes resources of a job.' },
)

export const JobDefinitionSchema = t.Object(
  {
    jobDefinitionName: t.Intersect([StringSchema, t.Unknown()]),
    jobDefinitionArn: t.Intersect([StringSchema, t.Unknown()]),
    revision: t.Intersect([IntegerSchema, t.Unknown()]),
    status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    type: t.Intersect([StringSchema, t.Unknown()]),
    schedulingPriority: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    parameters: t.Optional(t.Intersect([ParametersMapSchema, t.Unknown()])),
    retryStrategy: t.Optional(t.Intersect([RetryStrategySchema, t.Unknown()])),
    containerProperties: t.Optional(t.Intersect([ContainerPropertiesSchema, t.Unknown()])),
    timeout: t.Optional(t.Intersect([JobTimeoutSchema, t.Unknown()])),
    nodeProperties: t.Optional(t.Intersect([NodePropertiesSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagrisTagsMapSchema, t.Unknown()])),
    propagateTags: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    platformCapabilities: t.Optional(t.Intersect([PlatformCapabilityListSchema, t.Unknown()])),
    eksProperties: t.Optional(t.Intersect([EksPropertiesSchema, t.Unknown()])),
    containerOrchestrationType: t.Optional(t.Intersect([OrchestrationTypeSchema, t.Unknown()])),
  },
  { description: 'An object that represents an Batch job definition.' },
)

export const JobDefinitionListSchema = t.Array(JobDefinitionSchema)

export const DescribeJobDefinitionsResponseSchema = t.Object(
  {
    jobDefinitions: t.Optional(t.Intersect([JobDefinitionListSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    example: {
      jobDefinitions: [
        {
          type: 'container',
          containerProperties: {
            command: ['sleep', '60'],
            environment: [],
            image: 'busybox',
            mountPoints: [],
            resourceRequirements: [
              { type: 'MEMORY', value: '128' },
              { type: 'VCPU', value: '1' },
            ],
            ulimits: [],
            volumes: [],
          },
          jobDefinitionArn: 'arn:aws:batch:us-east-1:012345678910:job-definition/sleep60:1',
          jobDefinitionName: 'sleep60',
          revision: 1,
          status: 'ACTIVE',
        },
      ],
    },
  },
)

export const JQStateSchema = t.UnionEnum(['ENABLED', 'DISABLED'], { default: undefined })

export const JQStatusSchema = t.UnionEnum(
  ['CREATING', 'UPDATING', 'DELETING', 'DELETED', 'VALID', 'INVALID'],
  { default: undefined },
)

export const ComputeEnvironmentOrdersSchema = t.Array(ComputeEnvironmentOrderSchema)

export const JobQueueDetailSchema = t.Object(
  {
    jobQueueName: t.Intersect([StringSchema, t.Unknown()]),
    jobQueueArn: t.Intersect([StringSchema, t.Unknown()]),
    state: t.Intersect([JQStateSchema, t.Unknown()]),
    schedulingPolicyArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([JQStatusSchema, t.Unknown()])),
    statusReason: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    priority: t.Intersect([IntegerSchema, t.Unknown()]),
    computeEnvironmentOrder: t.Intersect([ComputeEnvironmentOrdersSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagrisTagsMapSchema, t.Unknown()])),
  },
  { description: 'An object that represents the details for an Batch job queue.' },
)

export const JobQueueDetailListSchema = t.Array(JobQueueDetailSchema)

export const DescribeJobQueuesResponseSchema = t.Object(
  {
    jobQueues: t.Optional(t.Intersect([JobQueueDetailListSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    example: {
      jobQueues: [
        {
          computeEnvironmentOrder: [
            {
              computeEnvironment:
                'arn:aws:batch:us-east-1:012345678910:compute-environment/C4OnDemand',
              order: 1,
            },
          ],
          jobQueueArn: 'arn:aws:batch:us-east-1:012345678910:job-queue/HighPriority',
          jobQueueName: 'HighPriority',
          priority: 1,
          state: 'ENABLED',
          status: 'VALID',
          statusReason: 'JobQueue Healthy',
        },
      ],
    },
  },
)

export const JobStatusSchema = t.UnionEnum(
  ['SUBMITTED', 'PENDING', 'RUNNABLE', 'STARTING', 'RUNNING', 'SUCCEEDED', 'FAILED'],
  { default: undefined },
)

export const NetworkInterfaceSchema = t.Object(
  {
    attachmentId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ipv6Address: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    privateIpv4Address: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'An object that represents the elastic network interface for a multi-node parallel job node.',
  },
)

export const NetworkInterfaceListSchema = t.Array(NetworkInterfaceSchema)

export const AttemptContainerDetailSchema = t.Object(
  {
    containerInstanceArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    taskArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    exitCode: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    reason: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    logStreamName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    networkInterfaces: t.Optional(t.Intersect([NetworkInterfaceListSchema, t.Unknown()])),
  },
  {
    description:
      "An object that represents the details of a container that's part of a job attempt.",
  },
)

export const AttemptDetailSchema = t.Object(
  {
    container: t.Optional(t.Intersect([AttemptContainerDetailSchema, t.Unknown()])),
    startedAt: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    stoppedAt: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    statusReason: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'An object that represents a job attempt.' },
)

export const AttemptDetailsSchema = t.Array(AttemptDetailSchema)

export const ArrayJobDependencySchema = t.UnionEnum(['N_TO_N', 'SEQUENTIAL'], {
  default: undefined,
})

export const JobDependencySchema = t.Object(
  {
    jobId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    type: t.Optional(t.Intersect([ArrayJobDependencySchema, t.Unknown()])),
  },
  { description: 'An object that represents an Batch job dependency.' },
)

export const JobDependencyListSchema = t.Array(JobDependencySchema)

export const ContainerDetailSchema = t.Object(
  {
    image: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    vcpus: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    memory: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    command: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    jobRoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    executionRoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    volumes: t.Optional(t.Intersect([VolumesSchema, t.Unknown()])),
    environment: t.Optional(t.Intersect([EnvironmentVariablesSchema, t.Unknown()])),
    mountPoints: t.Optional(t.Intersect([MountPointsSchema, t.Unknown()])),
    readonlyRootFilesystem: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ulimits: t.Optional(t.Intersect([UlimitsSchema, t.Unknown()])),
    privileged: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    user: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    exitCode: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    reason: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    containerInstanceArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    taskArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    logStreamName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    instanceType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    networkInterfaces: t.Optional(t.Intersect([NetworkInterfaceListSchema, t.Unknown()])),
    resourceRequirements: t.Optional(t.Intersect([ResourceRequirementsSchema, t.Unknown()])),
    linuxParameters: t.Optional(t.Intersect([LinuxParametersSchema, t.Unknown()])),
    logConfiguration: t.Optional(t.Intersect([LogConfigurationSchema, t.Unknown()])),
    secrets: t.Optional(t.Intersect([SecretListSchema, t.Unknown()])),
    networkConfiguration: t.Optional(t.Intersect([NetworkConfigurationSchema, t.Unknown()])),
    fargatePlatformConfiguration: t.Optional(
      t.Intersect([FargatePlatformConfigurationSchema, t.Unknown()]),
    ),
    ephemeralStorage: t.Optional(t.Intersect([EphemeralStorageSchema, t.Unknown()])),
    runtimePlatform: t.Optional(RuntimePlatformSchema),
  },
  { description: "An object that represents the details of a container that's part of a job." },
)

export const NodeDetailsSchema = t.Object(
  {
    nodeIndex: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    isMainNode: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'An object that represents the details of a multi-node parallel job node.' },
)

export const ArrayJobStatusSummarySchema = t.Record(t.String(), IntegerSchema)

export const ArrayPropertiesDetailSchema = t.Object(
  {
    statusSummary: t.Optional(t.Intersect([ArrayJobStatusSummarySchema, t.Unknown()])),
    size: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    index: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'An object that represents the array properties of a job.' },
)

export const EksContainerDetailSchema = t.Object(
  {
    name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    image: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    imagePullPolicy: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    command: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    args: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    env: t.Optional(t.Intersect([EksContainerEnvironmentVariablesSchema, t.Unknown()])),
    resources: t.Optional(t.Intersect([EksContainerResourceRequirementsSchema, t.Unknown()])),
    exitCode: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    reason: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    volumeMounts: t.Optional(t.Intersect([EksContainerVolumeMountsSchema, t.Unknown()])),
    securityContext: t.Optional(t.Intersect([EksContainerSecurityContextSchema, t.Unknown()])),
  },
  {
    description:
      'The details for container properties that are returned by <code>DescribeJobs</code> for jobs that use Amazon EKS.',
  },
)

export const EksContainerDetailsSchema = t.Array(EksContainerDetailSchema)

export const EksPodPropertiesDetailSchema = t.Object(
  {
    serviceAccountName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    hostNetwork: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    dnsPolicy: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    containers: t.Optional(t.Intersect([EksContainerDetailsSchema, t.Unknown()])),
    volumes: t.Optional(t.Intersect([EksVolumesSchema, t.Unknown()])),
    podName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    nodeName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    metadata: t.Optional(EksMetadataSchema),
  },
  { description: 'The details for the pod.' },
)

export const EksPropertiesDetailSchema = t.Object(
  { podProperties: t.Optional(t.Intersect([EksPodPropertiesDetailSchema, t.Unknown()])) },
  { description: 'An object that contains the details for the Kubernetes resources of a job.' },
)

export const EksAttemptContainerDetailSchema = t.Object(
  {
    exitCode: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    reason: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'An object that represents the details for an attempt for a job attempt that an Amazon EKS container runs.',
  },
)

export const EksAttemptContainerDetailsSchema = t.Array(EksAttemptContainerDetailSchema)

export const EksAttemptDetailSchema = t.Object(
  {
    containers: t.Optional(t.Intersect([EksAttemptContainerDetailsSchema, t.Unknown()])),
    podName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    nodeName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    startedAt: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    stoppedAt: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    statusReason: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'An object that represents the details of a job attempt for a job attempt by an Amazon EKS container.',
  },
)

export const EksAttemptDetailsSchema = t.Array(EksAttemptDetailSchema)

export const JobDetailSchema = t.Object(
  {
    jobArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    jobName: t.Intersect([StringSchema, t.Unknown()]),
    jobId: t.Intersect([StringSchema, t.Unknown()]),
    jobQueue: t.Intersect([StringSchema, t.Unknown()]),
    status: t.Intersect([JobStatusSchema, t.Unknown()]),
    shareIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    schedulingPriority: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    attempts: t.Optional(t.Intersect([AttemptDetailsSchema, t.Unknown()])),
    statusReason: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    retryStrategy: t.Optional(t.Intersect([RetryStrategySchema, t.Unknown()])),
    startedAt: t.Intersect([LongSchema, t.Unknown()]),
    stoppedAt: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    dependsOn: t.Optional(t.Intersect([JobDependencyListSchema, t.Unknown()])),
    jobDefinition: t.Intersect([StringSchema, t.Unknown()]),
    parameters: t.Optional(t.Intersect([ParametersMapSchema, t.Unknown()])),
    container: t.Optional(t.Intersect([ContainerDetailSchema, t.Unknown()])),
    nodeDetails: t.Optional(t.Intersect([NodeDetailsSchema, t.Unknown()])),
    nodeProperties: t.Optional(t.Intersect([NodePropertiesSchema, t.Unknown()])),
    arrayProperties: t.Optional(t.Intersect([ArrayPropertiesDetailSchema, t.Unknown()])),
    timeout: t.Optional(t.Intersect([JobTimeoutSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagrisTagsMapSchema, t.Unknown()])),
    propagateTags: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    platformCapabilities: t.Optional(t.Intersect([PlatformCapabilityListSchema, t.Unknown()])),
    eksProperties: t.Optional(t.Intersect([EksPropertiesDetailSchema, t.Unknown()])),
    eksAttempts: t.Optional(t.Intersect([EksAttemptDetailsSchema, t.Unknown()])),
    isCancelled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    isTerminated: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'An object that represents an Batch job.' },
)

export const JobDetailListSchema = t.Array(JobDetailSchema)

export const DescribeJobsResponseSchema = t.Object(
  { jobs: t.Optional(t.Intersect([JobDetailListSchema, t.Unknown()])) },
  {
    example: {
      jobs: [
        {
          container: {
            command: ['sleep', '60'],
            containerInstanceArn:
              'arn:aws:ecs:us-east-1:012345678910:container-instance/5406d7cd-58bd-4b8f-9936-48d7c6b1526c',
            environment: [],
            exitCode: 0,
            image: 'busybox',
            memory: 128,
            mountPoints: [],
            ulimits: [],
            vcpus: 1,
            volumes: [],
          },
          createdAt: 1480460782010,
          dependsOn: [],
          jobDefinition: 'sleep60',
          jobId: '24fa2d7a-64c4-49d2-8b47-f8da4fbde8e9',
          jobName: 'example',
          jobQueue: 'arn:aws:batch:us-east-1:012345678910:job-queue/HighPriority',
          parameters: {},
          startedAt: 1480460816500,
          status: 'SUCCEEDED',
          stoppedAt: 1480460880699,
        },
      ],
    },
  },
)

export const FairsharePolicySchema = t.Object(
  {
    shareDecaySeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    computeReservation: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    shareDistribution: t.Optional(t.Intersect([ShareAttributesListSchema, t.Unknown()])),
  },
  { description: 'The fair share policy for a scheduling policy.' },
)

export const SchedulingPolicyDetailSchema = t.Object(
  {
    name: t.Intersect([StringSchema, t.Unknown()]),
    arn: t.Intersect([StringSchema, t.Unknown()]),
    fairsharePolicy: t.Optional(t.Intersect([FairsharePolicySchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagrisTagsMapSchema, t.Unknown()])),
  },
  { description: 'An object that represents a scheduling policy.' },
)

export const SchedulingPolicyDetailListSchema = t.Array(SchedulingPolicyDetailSchema)

export const DescribeSchedulingPoliciesResponseSchema = t.Object({
  schedulingPolicies: t.Optional(t.Intersect([SchedulingPolicyDetailListSchema, t.Unknown()])),
})

export const ContainerSummarySchema = t.Object(
  {
    exitCode: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    reason: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'An object that represents summary details of a container within a job.' },
)

export const ArrayPropertiesSummarySchema = t.Object(
  {
    size: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    index: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'An object that represents the array properties of a job.' },
)

export const NodePropertiesSummarySchema = t.Object(
  {
    isMainNode: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    numNodes: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    nodeIndex: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description:
      "An object that represents the properties of a node that's associated with a multi-node parallel job.",
  },
)

export const JobSummarySchema = t.Object(
  {
    jobArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    jobId: t.Intersect([StringSchema, t.Unknown()]),
    jobName: t.Intersect([StringSchema, t.Unknown()]),
    createdAt: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([JobStatusSchema, t.Unknown()])),
    statusReason: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    startedAt: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    stoppedAt: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    container: t.Optional(t.Intersect([ContainerSummarySchema, t.Unknown()])),
    arrayProperties: t.Optional(t.Intersect([ArrayPropertiesSummarySchema, t.Unknown()])),
    nodeProperties: t.Optional(t.Intersect([NodePropertiesSummarySchema, t.Unknown()])),
    jobDefinition: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'An object that represents summary details of a job.' },
)

export const JobSummaryListSchema = t.Array(JobSummarySchema)

export const ListJobsResponseSchema = t.Object(
  {
    jobSummaryList: t.Intersect([JobSummaryListSchema, t.Unknown()]),
    nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    example: {
      jobSummaryList: [{ jobId: '68f0c163-fbd4-44e6-9fd1-25b14a434786', jobName: 'example' }],
    },
  },
)

export const KeyValuesPairSchema = t.Object(
  {
    name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    values: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
  },
  {
    description:
      "A filter name and value pair that's used to return a more specific list of results from a <code>ListJobs</code> API operation.",
  },
)

export const SchedulingPolicyListingDetailSchema = t.Object(
  { arn: t.Intersect([StringSchema, t.Unknown()]) },
  {
    description:
      "An object that contains the details of a scheduling policy that's returned in a <code>ListSchedulingPolicy</code> action.",
  },
)

export const SchedulingPolicyListingDetailListSchema = t.Array(SchedulingPolicyListingDetailSchema)

export const ListSchedulingPoliciesResponseSchema = t.Object({
  schedulingPolicies: t.Optional(
    t.Intersect([SchedulingPolicyListingDetailListSchema, t.Unknown()]),
  ),
  nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ListTagsForResourceResponseSchema = t.Object(
  { tags: t.Optional(t.Intersect([TagrisTagsMapSchema, t.Unknown()])) },
  { example: { tags: { Department: 'Engineering', Stage: 'Alpha', User: 'JaneDoe' } } },
)

export const RegisterJobDefinitionResponseSchema = t.Object(
  {
    jobDefinitionName: t.Intersect([StringSchema, t.Unknown()]),
    jobDefinitionArn: t.Intersect([StringSchema, t.Unknown()]),
    revision: t.Intersect([IntegerSchema, t.Unknown()]),
  },
  {
    example: {
      jobDefinitionArn: 'arn:aws:batch:us-east-1:012345678910:job-definition/sleep30:1',
      jobDefinitionName: 'sleep30',
      revision: 1,
    },
  },
)

export const SubmitJobResponseSchema = t.Object(
  {
    jobArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    jobName: t.Intersect([StringSchema, t.Unknown()]),
    jobId: t.Intersect([StringSchema, t.Unknown()]),
  },
  { example: { jobId: '876da822-4198-45f2-a252-6cea32512ea8', jobName: 'example' } },
)

export const ContainerOverridesSchema = t.Object(
  {
    vcpus: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    memory: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    command: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    instanceType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    environment: t.Optional(t.Intersect([EnvironmentVariablesSchema, t.Unknown()])),
    resourceRequirements: t.Optional(t.Intersect([ResourceRequirementsSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The overrides that should be sent to a container.</p> <p>For information about using Batch overrides when you connect event sources to targets, see <a href="https://docs.aws.amazon.com/eventbridge/latest/pipes-reference/API_BatchContainerOverrides.html">BatchContainerOverrides</a>.</p>',
  },
)

export const NodePropertyOverrideSchema = t.Object(
  {
    targetNodes: t.Intersect([StringSchema, t.Unknown()]),
    containerOverrides: t.Optional(t.Intersect([ContainerOverridesSchema, t.Unknown()])),
  },
  {
    description:
      "The object that represents any node overrides to a job definition that's used in a <a>SubmitJob</a> API operation.",
  },
)

export const NodePropertyOverridesSchema = t.Array(NodePropertyOverrideSchema)

export const EksContainerOverrideSchema = t.Object(
  {
    image: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    command: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    args: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    env: t.Optional(t.Intersect([EksContainerEnvironmentVariablesSchema, t.Unknown()])),
    resources: t.Optional(t.Intersect([EksContainerResourceRequirementsSchema, t.Unknown()])),
  },
  {
    description:
      "Object representing any Kubernetes overrides to a job definition that's used in a <a>SubmitJob</a> API operation.",
  },
)

export const EksContainerOverrideListSchema = t.Array(EksContainerOverrideSchema)

export const EksPodPropertiesOverrideSchema = t.Object(
  {
    containers: t.Optional(t.Intersect([EksContainerOverrideListSchema, t.Unknown()])),
    metadata: t.Optional(t.Intersect([EksMetadataSchema, t.Unknown()])),
  },
  { description: 'An object that contains overrides for the Kubernetes pod properties of a job.' },
)

export const TagResourceResponseSchema = t.Object({}, { example: {} })

export const TerminateJobResponseSchema = t.Object({}, { example: {} })

export const UntagResourceResponseSchema = t.Object({}, { example: {} })

export const TagKeySchema = t.String({ minLength: 1, maxLength: 128 })

export const UpdateComputeEnvironmentResponseSchema = t.Object(
  {
    computeEnvironmentName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    computeEnvironmentArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    example: {
      computeEnvironmentArn: 'arn:aws:batch:us-east-1:012345678910:compute-environment/P2OnDemand',
      computeEnvironmentName: 'P2OnDemand',
    },
  },
)

export const CRUpdateAllocationStrategySchema = t.UnionEnum(
  ['BEST_FIT_PROGRESSIVE', 'SPOT_CAPACITY_OPTIMIZED', 'SPOT_PRICE_CAPACITY_OPTIMIZED'],
  { default: undefined },
)

export const UpdateJobQueueResponseSchema = t.Object(
  {
    jobQueueName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    jobQueueArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    example: {
      jobQueueArn: 'arn:aws:batch:us-east-1:012345678910:job-queue/GPGPU',
      jobQueueName: 'GPGPU',
    },
  },
)

export const UpdateSchedulingPolicyResponseSchema = t.Object({})

export const ArrayPropertiesSchema = t.Object(
  { size: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])) },
  { description: 'An object that represents an Batch array job.' },
)

export const CancelJobRequestSchema = t.Object(
  {
    jobId: t.Intersect([StringSchema, t.Unknown()]),
    reason: t.Intersect([StringSchema, t.Unknown()]),
  },
  { title: 'CancelJobRequest', description: 'Contains the parameters for <code>CancelJob</code>.' },
)

export const ComputeResourceUpdateSchema = t.Object(
  {
    minvCpus: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    maxvCpus: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    desiredvCpus: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    subnets: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    securityGroupIds: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    allocationStrategy: t.Optional(t.Intersect([CRUpdateAllocationStrategySchema, t.Unknown()])),
    instanceTypes: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    ec2KeyPair: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    instanceRole: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagsMapSchema, t.Unknown()])),
    placementGroup: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    bidPercentage: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    launchTemplate: t.Optional(t.Intersect([LaunchTemplateSpecificationSchema, t.Unknown()])),
    ec2Configuration: t.Optional(t.Intersect([Ec2ConfigurationListSchema, t.Unknown()])),
    updateToLatestImageVersion: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    type: t.Optional(t.Intersect([CRTypeSchema, t.Unknown()])),
    imageId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'An object that represents the attributes of a compute environment that can be updated. For more information, see <a href="https://docs.aws.amazon.com/batch/latest/userguide/updating-compute-environments.html">Updating compute environments</a> in the <i>Batch User Guide</i>.',
  },
)

export const CreateComputeEnvironmentRequestSchema = t.Object(
  {
    computeEnvironmentName: t.Intersect([StringSchema, t.Unknown()]),
    type: t.Intersect([CETypeSchema, t.Unknown()]),
    state: t.Optional(t.Intersect([CEStateSchema, t.Unknown()])),
    unmanagedvCpus: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    computeResources: t.Optional(t.Intersect([ComputeResourceSchema, t.Unknown()])),
    serviceRole: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagrisTagsMapSchema, t.Unknown()])),
    eksConfiguration: t.Optional(t.Intersect([EksConfigurationSchema, t.Unknown()])),
  },
  {
    title: 'CreateComputeEnvironmentRequest',
    description: 'Contains the parameters for <code>CreateComputeEnvironment</code>.',
  },
)

export const CreateJobQueueRequestSchema = t.Object(
  {
    jobQueueName: t.Intersect([StringSchema, t.Unknown()]),
    state: t.Optional(t.Intersect([JQStateSchema, t.Unknown()])),
    schedulingPolicyArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    priority: t.Intersect([IntegerSchema, t.Unknown()]),
    computeEnvironmentOrder: t.Intersect([ComputeEnvironmentOrdersSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagrisTagsMapSchema, t.Unknown()])),
  },
  {
    title: 'CreateJobQueueRequest',
    description: 'Contains the parameters for <code>CreateJobQueue</code>.',
  },
)

export const CreateSchedulingPolicyRequestSchema = t.Object(
  {
    name: t.Intersect([StringSchema, t.Unknown()]),
    fairsharePolicy: t.Optional(t.Intersect([FairsharePolicySchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagrisTagsMapSchema, t.Unknown()])),
  },
  {
    title: 'CreateSchedulingPolicyRequest',
    description: 'Contains the parameters for <code>CreateSchedulingPolicy</code>.',
  },
)

export const DeleteComputeEnvironmentRequestSchema = t.Object(
  { computeEnvironment: t.Intersect([StringSchema, t.Unknown()]) },
  {
    title: 'DeleteComputeEnvironmentRequest',
    description: 'Contains the parameters for <code>DeleteComputeEnvironment</code>.',
  },
)

export const DeleteJobQueueRequestSchema = t.Object(
  { jobQueue: t.Intersect([StringSchema, t.Unknown()]) },
  {
    title: 'DeleteJobQueueRequest',
    description: 'Contains the parameters for <code>DeleteJobQueue</code>.',
  },
)

export const DeleteSchedulingPolicyRequestSchema = t.Object(
  { arn: t.Intersect([StringSchema, t.Unknown()]) },
  {
    title: 'DeleteSchedulingPolicyRequest',
    description: 'Contains the parameters for <code>DeleteSchedulingPolicy</code>.',
  },
)

export const DeregisterJobDefinitionRequestSchema = t.Object(
  { jobDefinition: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'DeregisterJobDefinitionRequest' },
)

export const DescribeComputeEnvironmentsRequestSchema = t.Object(
  {
    computeEnvironments: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    title: 'DescribeComputeEnvironmentsRequest',
    description: 'Contains the parameters for <code>DescribeComputeEnvironments</code>.',
  },
)

export const DescribeJobDefinitionsRequestSchema = t.Object(
  {
    jobDefinitions: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    jobDefinitionName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    title: 'DescribeJobDefinitionsRequest',
    description: 'Contains the parameters for <code>DescribeJobDefinitions</code>.',
  },
)

export const DescribeJobQueuesRequestSchema = t.Object(
  {
    jobQueues: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    title: 'DescribeJobQueuesRequest',
    description: 'Contains the parameters for <code>DescribeJobQueues</code>.',
  },
)

export const DescribeJobsRequestSchema = t.Object(
  { jobs: t.Intersect([StringListSchema, t.Unknown()]) },
  {
    title: 'DescribeJobsRequest',
    description: 'Contains the parameters for <code>DescribeJobs</code>.',
  },
)

export const DescribeSchedulingPoliciesRequestSchema = t.Object(
  { arns: t.Intersect([StringListSchema, t.Unknown()]) },
  {
    title: 'DescribeSchedulingPoliciesRequest',
    description: 'Contains the parameters for <code>DescribeSchedulingPolicies</code>.',
  },
)

export const EksPropertiesOverrideSchema = t.Object(
  { podProperties: t.Optional(t.Intersect([EksPodPropertiesOverrideSchema, t.Unknown()])) },
  { description: 'An object that contains overrides for the Kubernetes resources of a job.' },
)

export const JobDefinitionTypeSchema = t.UnionEnum(['container', 'multinode'], {
  default: undefined,
})

export const ListJobsFilterListSchema = t.Array(KeyValuesPairSchema)

export const ListJobsRequestSchema = t.Object(
  {
    jobQueue: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    arrayJobId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    multiNodeJobId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    jobStatus: t.Optional(t.Intersect([JobStatusSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    filters: t.Optional(t.Intersect([ListJobsFilterListSchema, t.Unknown()])),
  },
  { title: 'ListJobsRequest', description: 'Contains the parameters for <code>ListJobs</code>.' },
)

export const ListSchedulingPoliciesRequestSchema = t.Object(
  {
    maxResults: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    title: 'ListSchedulingPoliciesRequest',
    description: 'Contains the parameters for <code>ListSchedulingPolicies</code>.',
  },
)

export const ListTagsForResourceRequestSchema = t.Object(
  {},
  {
    title: 'ListTagsForResourceRequest',
    description: 'Contains the parameters for <code>ListTagsForResource</code>.',
  },
)

export const NodeOverridesSchema = t.Object(
  {
    numNodes: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    nodePropertyOverrides: t.Optional(t.Intersect([NodePropertyOverridesSchema, t.Unknown()])),
  },
  {
    description:
      "<p>An object that represents any node overrides to a job definition that's used in a <a>SubmitJob</a> API operation.</p> <note> <p>This parameter isn't applicable to jobs that are running on Fargate resources. Don't provide it for these jobs. Rather, use <code>containerOverrides</code> instead.</p> </note>",
  },
)

export const RegisterJobDefinitionRequestSchema = t.Object(
  {
    jobDefinitionName: t.Intersect([StringSchema, t.Unknown()]),
    type: t.Intersect([JobDefinitionTypeSchema, t.Unknown()]),
    parameters: t.Optional(t.Intersect([ParametersMapSchema, t.Unknown()])),
    schedulingPriority: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    containerProperties: t.Optional(t.Intersect([ContainerPropertiesSchema, t.Unknown()])),
    nodeProperties: t.Optional(t.Intersect([NodePropertiesSchema, t.Unknown()])),
    retryStrategy: t.Optional(t.Intersect([RetryStrategySchema, t.Unknown()])),
    propagateTags: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    timeout: t.Optional(t.Intersect([JobTimeoutSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagrisTagsMapSchema, t.Unknown()])),
    platformCapabilities: t.Optional(t.Intersect([PlatformCapabilityListSchema, t.Unknown()])),
    eksProperties: t.Optional(t.Intersect([EksPropertiesSchema, t.Unknown()])),
  },
  {
    title: 'RegisterJobDefinitionRequest',
    description: 'Contains the parameters for <code>RegisterJobDefinition</code>.',
  },
)

export const SubmitJobRequestSchema = t.Object(
  {
    jobName: t.Intersect([StringSchema, t.Unknown()]),
    jobQueue: t.Intersect([StringSchema, t.Unknown()]),
    shareIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    schedulingPriorityOverride: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    arrayProperties: t.Optional(t.Intersect([ArrayPropertiesSchema, t.Unknown()])),
    dependsOn: t.Optional(t.Intersect([JobDependencyListSchema, t.Unknown()])),
    jobDefinition: t.Intersect([StringSchema, t.Unknown()]),
    parameters: t.Optional(t.Intersect([ParametersMapSchema, t.Unknown()])),
    containerOverrides: t.Optional(t.Intersect([ContainerOverridesSchema, t.Unknown()])),
    nodeOverrides: t.Optional(t.Intersect([NodeOverridesSchema, t.Unknown()])),
    retryStrategy: t.Optional(t.Intersect([RetryStrategySchema, t.Unknown()])),
    propagateTags: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    timeout: t.Optional(t.Intersect([JobTimeoutSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagrisTagsMapSchema, t.Unknown()])),
    eksPropertiesOverride: t.Optional(t.Intersect([EksPropertiesOverrideSchema, t.Unknown()])),
  },
  { title: 'SubmitJobRequest', description: 'Contains the parameters for <code>SubmitJob</code>.' },
)

export const TagKeysListSchema = t.Array(TagKeySchema, { minItems: 1, maxItems: 50 })

export const TagResourceRequestSchema = t.Object(
  { tags: t.Intersect([TagrisTagsMapSchema, t.Unknown()]) },
  {
    title: 'TagResourceRequest',
    description: 'Contains the parameters for <code>TagResource</code>.',
  },
)

export const TerminateJobRequestSchema = t.Object(
  {
    jobId: t.Intersect([StringSchema, t.Unknown()]),
    reason: t.Intersect([StringSchema, t.Unknown()]),
  },
  {
    title: 'TerminateJobRequest',
    description: 'Contains the parameters for <code>TerminateJob</code>.',
  },
)

export const UntagResourceRequestSchema = t.Object(
  {},
  {
    title: 'UntagResourceRequest',
    description: 'Contains the parameters for <code>UntagResource</code>.',
  },
)

export const UpdateComputeEnvironmentRequestSchema = t.Object(
  {
    computeEnvironment: t.Intersect([StringSchema, t.Unknown()]),
    state: t.Optional(t.Intersect([CEStateSchema, t.Unknown()])),
    unmanagedvCpus: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    computeResources: t.Optional(t.Intersect([ComputeResourceUpdateSchema, t.Unknown()])),
    serviceRole: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    updatePolicy: t.Optional(t.Intersect([UpdatePolicySchema, t.Unknown()])),
  },
  {
    title: 'UpdateComputeEnvironmentRequest',
    description: 'Contains the parameters for <code>UpdateComputeEnvironment</code>.',
  },
)

export const UpdateJobQueueRequestSchema = t.Object(
  {
    jobQueue: t.Intersect([StringSchema, t.Unknown()]),
    state: t.Optional(t.Intersect([JQStateSchema, t.Unknown()])),
    schedulingPolicyArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    priority: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    computeEnvironmentOrder: t.Optional(t.Intersect([ComputeEnvironmentOrdersSchema, t.Unknown()])),
  },
  {
    title: 'UpdateJobQueueRequest',
    description: 'Contains the parameters for <code>UpdateJobQueue</code>.',
  },
)

export const UpdateSchedulingPolicyRequestSchema = t.Object(
  {
    arn: t.Intersect([StringSchema, t.Unknown()]),
    fairsharePolicy: t.Optional(t.Intersect([FairsharePolicySchema, t.Unknown()])),
  },
  {
    title: 'UpdateSchedulingPolicyRequest',
    description: 'Contains the parameters for <code>UpdateSchedulingPolicy</code>.',
  },
)
