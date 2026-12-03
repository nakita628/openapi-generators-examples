import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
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

export const AcceleratorConfigSchema = Type.Object(
  {
    acceleratorCount: Type.Optional(
      Type.Integer({
        description: 'The number of the accelerator cards of this type exposed to this instance.',
      }),
    ),
    acceleratorTypeUri: Type.Optional(
      Type.String({
        description:
          'Full URL, partial URI, or short name of the accelerator type resource to expose to this instance. See Compute Engine AcceleratorTypes (https://cloud.google.com/compute/docs/reference/v1/acceleratorTypes).Examples: https://www.googleapis.com/compute/v1/projects/[project_id]/zones/[zone]/acceleratorTypes/nvidia-tesla-k80 projects/[project_id]/zones/[zone]/acceleratorTypes/nvidia-tesla-k80 nvidia-tesla-k80Auto Zone Exception: If you are using the Dataproc Auto Zone Placement (https://cloud.google.com/dataproc/docs/concepts/configuring-clusters/auto-zone#using_auto_zone_placement) feature, you must use the short name of the accelerator type resource, for example, nvidia-tesla-k80.',
      }),
    ),
  },
  {
    ref: 'AcceleratorConfig',
    description:
      'Specifies the type and number of accelerator cards attached to the instances of an instance. See GPUs on Compute Engine (https://cloud.google.com/compute/docs/gpus/).',
  },
)

export type AcceleratorConfig = Static<typeof AcceleratorConfigSchema>

export const AutoscalingConfigSchema = Type.Object(
  {
    policyUri: Type.Optional(
      Type.String({
        description:
          'Optional. The autoscaling policy used by the cluster.Only resource names including projectid and location (region) are valid. Examples: https://www.googleapis.com/compute/v1/projects/[project_id]/locations/[dataproc_region]/autoscalingPolicies/[policy_id] projects/[project_id]/locations/[dataproc_region]/autoscalingPolicies/[policy_id]Note that the policy must be in the same project and Dataproc region.',
      }),
    ),
  },
  {
    ref: 'AutoscalingConfig',
    description: 'Autoscaling Policy config associated with the cluster.',
  },
)

export type AutoscalingConfig = Static<typeof AutoscalingConfigSchema>

export const SparkStandaloneAutoscalingConfigSchema = Type.Object(
  {
    gracefulDecommissionTimeout: Type.Optional(
      Type.String({
        description:
          'Required. Timeout for Spark graceful decommissioning of spark workers. Specifies the duration to wait for spark worker to complete spark decommissioning tasks before forcefully removing workers. Only applicable to downscaling operations.Bounds: 0s, 1d.',
      }),
    ),
    scaleDownFactor: Type.Optional(
      Type.Number({
        description:
          'Required. Fraction of required executors to remove from Spark Serverless clusters. A scale-down factor of 1.0 will result in scaling down so that there are no more executors for the Spark Job.(more aggressive scaling). A scale-down factor closer to 0 will result in a smaller magnitude of scaling donw (less aggressive scaling).Bounds: 0.0, 1.0.',
      }),
    ),
    scaleDownMinWorkerFraction: Type.Optional(
      Type.Number({
        description:
          'Optional. Minimum scale-down threshold as a fraction of total cluster size before scaling occurs. For example, in a 20-worker cluster, a threshold of 0.1 means the autoscaler must recommend at least a 2 worker scale-down for the cluster to scale. A threshold of 0 means the autoscaler will scale down on any recommended change.Bounds: 0.0, 1.0. Default: 0.0.',
      }),
    ),
    scaleUpFactor: Type.Optional(
      Type.Number({
        description:
          'Required. Fraction of required workers to add to Spark Standalone clusters. A scale-up factor of 1.0 will result in scaling up so that there are no more required workers for the Spark Job (more aggressive scaling). A scale-up factor closer to 0 will result in a smaller magnitude of scaling up (less aggressive scaling).Bounds: 0.0, 1.0.',
      }),
    ),
    scaleUpMinWorkerFraction: Type.Optional(
      Type.Number({
        description:
          'Optional. Minimum scale-up threshold as a fraction of total cluster size before scaling occurs. For example, in a 20-worker cluster, a threshold of 0.1 means the autoscaler must recommend at least a 2-worker scale-up for the cluster to scale. A threshold of 0 means the autoscaler will scale up on any recommended change.Bounds: 0.0, 1.0. Default: 0.0.',
      }),
    ),
  },
  {
    ref: 'SparkStandaloneAutoscalingConfig',
    description: 'Basic autoscaling configurations for Spark Standalone.',
  },
)

export type SparkStandaloneAutoscalingConfig = Static<typeof SparkStandaloneAutoscalingConfigSchema>

export const BasicYarnAutoscalingConfigSchema = Type.Object(
  {
    gracefulDecommissionTimeout: Type.Optional(
      Type.String({
        description:
          'Required. Timeout for YARN graceful decommissioning of Node Managers. Specifies the duration to wait for jobs to complete before forcefully removing workers (and potentially interrupting jobs). Only applicable to downscaling operations.Bounds: 0s, 1d.',
      }),
    ),
    scaleDownFactor: Type.Optional(
      Type.Number({
        description:
          'Required. Fraction of average YARN pending memory in the last cooldown period for which to remove workers. A scale-down factor of 1 will result in scaling down so that there is no available memory remaining after the update (more aggressive scaling). A scale-down factor of 0 disables removing workers, which can be beneficial for autoscaling a single job. See How autoscaling works (https://cloud.google.com/dataproc/docs/concepts/configuring-clusters/autoscaling#how_autoscaling_works) for more information.Bounds: 0.0, 1.0.',
      }),
    ),
    scaleDownMinWorkerFraction: Type.Optional(
      Type.Number({
        description:
          'Optional. Minimum scale-down threshold as a fraction of total cluster size before scaling occurs. For example, in a 20-worker cluster, a threshold of 0.1 means the autoscaler must recommend at least a 2 worker scale-down for the cluster to scale. A threshold of 0 means the autoscaler will scale down on any recommended change.Bounds: 0.0, 1.0. Default: 0.0.',
      }),
    ),
    scaleUpFactor: Type.Optional(
      Type.Number({
        description:
          'Required. Fraction of average YARN pending memory in the last cooldown period for which to add workers. A scale-up factor of 1.0 will result in scaling up so that there is no pending memory remaining after the update (more aggressive scaling). A scale-up factor closer to 0 will result in a smaller magnitude of scaling up (less aggressive scaling). See How autoscaling works (https://cloud.google.com/dataproc/docs/concepts/configuring-clusters/autoscaling#how_autoscaling_works) for more information.Bounds: 0.0, 1.0.',
      }),
    ),
    scaleUpMinWorkerFraction: Type.Optional(
      Type.Number({
        description:
          'Optional. Minimum scale-up threshold as a fraction of total cluster size before scaling occurs. For example, in a 20-worker cluster, a threshold of 0.1 means the autoscaler must recommend at least a 2-worker scale-up for the cluster to scale. A threshold of 0 means the autoscaler will scale up on any recommended change.Bounds: 0.0, 1.0. Default: 0.0.',
      }),
    ),
  },
  { ref: 'BasicYarnAutoscalingConfig', description: 'Basic autoscaling configurations for YARN.' },
)

export type BasicYarnAutoscalingConfig = Static<typeof BasicYarnAutoscalingConfigSchema>

export const BasicAutoscalingAlgorithmSchema = Type.Object(
  {
    cooldownPeriod: Type.Optional(
      Type.String({
        description:
          'Optional. Duration between scaling events. A scaling period starts after the update operation from the previous event has completed.Bounds: 2m, 1d. Default: 2m.',
      }),
    ),
    sparkStandaloneConfig: Type.Optional(SparkStandaloneAutoscalingConfigSchema),
    yarnConfig: Type.Optional(BasicYarnAutoscalingConfigSchema),
  },
  { ref: 'BasicAutoscalingAlgorithm', description: 'Basic algorithm for autoscaling.' },
)

export type BasicAutoscalingAlgorithm = Static<typeof BasicAutoscalingAlgorithmSchema>

export const InstanceGroupAutoscalingPolicyConfigSchema = Type.Object(
  {
    maxInstances: Type.Optional(
      Type.Integer({
        description:
          'Required. Maximum number of instances for this group. Required for primary workers. Note that by default, clusters will not use secondary workers. Required for secondary workers if the minimum secondary instances is set.Primary workers - Bounds: [min_instances, ). Secondary workers - Bounds: [min_instances, ). Default: 0.',
      }),
    ),
    minInstances: Type.Optional(
      Type.Integer({
        description:
          'Optional. Minimum number of instances for this group.Primary workers - Bounds: 2, max_instances. Default: 2. Secondary workers - Bounds: 0, max_instances. Default: 0.',
      }),
    ),
    weight: Type.Optional(
      Type.Integer({
        description:
          'Optional. Weight for the instance group, which is used to determine the fraction of total workers in the cluster from this instance group. For example, if primary workers have weight 2, and secondary workers have weight 1, the cluster will have approximately 2 primary workers for each secondary worker.The cluster may not reach the specified balance if constrained by min/max bounds or other autoscaling settings. For example, if max_instances for secondary workers is 0, then only primary workers will be added. The cluster can also be out of balance when created.If weight is not set on any instance group, the cluster will default to equal weight for all groups: the cluster will attempt to maintain an equal number of workers in each group within the configured size bounds for each group. If weight is set for one group only, the cluster will default to zero weight on the unset group. For example if weight is set only on primary workers, the cluster will use primary workers only and no secondary workers.',
      }),
    ),
  },
  {
    ref: 'InstanceGroupAutoscalingPolicyConfig',
    description:
      'Configuration for the size bounds of an instance group, including its proportional size to other groups.',
  },
)

export type InstanceGroupAutoscalingPolicyConfig = Static<
  typeof InstanceGroupAutoscalingPolicyConfigSchema
>

export const AutoscalingPolicySchema = Type.Object(
  {
    basicAlgorithm: Type.Optional(BasicAutoscalingAlgorithmSchema),
    id: Type.Optional(
      Type.String({
        description:
          'Required. The policy id.The id must contain only letters (a-z, A-Z), numbers (0-9), underscores (_), and hyphens (-). Cannot begin or end with underscore or hyphen. Must consist of between 3 and 50 characters.',
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Optional. The labels to associate with this autoscaling policy. Label keys must contain 1 to 63 characters, and must conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt). Label values may be empty, but, if present, must contain 1 to 63 characters, and must conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt). No more than 32 labels can be associated with an autoscaling policy.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. The "resource name" of the autoscaling policy, as described in https://cloud.google.com/apis/design/resource_names. For projects.regions.autoscalingPolicies, the resource name of the policy has the following format: projects/{project_id}/regions/{region}/autoscalingPolicies/{policy_id} For projects.locations.autoscalingPolicies, the resource name of the policy has the following format: projects/{project_id}/locations/{location}/autoscalingPolicies/{policy_id}',
        readOnly: true,
      }),
    ),
    secondaryWorkerConfig: Type.Optional(InstanceGroupAutoscalingPolicyConfigSchema),
    workerConfig: Type.Optional(InstanceGroupAutoscalingPolicyConfigSchema),
  },
  {
    ref: 'AutoscalingPolicy',
    description: 'Describes an autoscaling policy for Dataproc cluster autoscaler.',
  },
)

export type AutoscalingPolicy = Static<typeof AutoscalingPolicySchema>

export const DiskConfigSchema = Type.Object(
  {
    bootDiskSizeGb: Type.Optional(
      Type.Integer({ description: 'Optional. Size in GB of the boot disk (default is 500GB).' }),
    ),
    bootDiskType: Type.Optional(
      Type.String({
        description:
          'Optional. Type of the boot disk (default is "pd-standard"). Valid values: "pd-balanced" (Persistent Disk Balanced Solid State Drive), "pd-ssd" (Persistent Disk Solid State Drive), or "pd-standard" (Persistent Disk Hard Disk Drive). See Disk types (https://cloud.google.com/compute/docs/disks#disk-types).',
      }),
    ),
    localSsdInterface: Type.Optional(
      Type.String({
        description:
          'Optional. Interface type of local SSDs (default is "scsi"). Valid values: "scsi" (Small Computer System Interface), "nvme" (Non-Volatile Memory Express). See local SSD performance (https://cloud.google.com/compute/docs/disks/local-ssd#performance).',
      }),
    ),
    numLocalSsds: Type.Optional(
      Type.Integer({
        description:
          'Optional. Number of attached SSDs, from 0 to 8 (default is 0). If SSDs are not attached, the boot disk is used to store runtime logs and HDFS (https://hadoop.apache.org/docs/r1.2.1/hdfs_user_guide.html) data. If one or more SSDs are attached, this runtime bulk data is spread across them, and the boot disk contains only basic config and installed binaries.Note: Local SSD options may vary by machine type and number of vCPUs selected.',
      }),
    ),
  },
  {
    ref: 'DiskConfig',
    description: 'Specifies the config of disk options for a group of VM instances.',
  },
)

export type DiskConfig = Static<typeof DiskConfigSchema>

export const InstanceReferenceSchema = Type.Object(
  {
    instanceId: Type.Optional(
      Type.String({ description: 'The unique identifier of the Compute Engine instance.' }),
    ),
    instanceName: Type.Optional(
      Type.String({ description: 'The user-friendly name of the Compute Engine instance.' }),
    ),
    publicEciesKey: Type.Optional(
      Type.String({
        description: 'The public ECIES key used for sharing data with this instance.',
      }),
    ),
    publicKey: Type.Optional(
      Type.String({ description: 'The public RSA key used for sharing data with this instance.' }),
    ),
  },
  { ref: 'InstanceReference', description: 'A reference to a Compute Engine instance.' },
)

export type InstanceReference = Static<typeof InstanceReferenceSchema>

export const ManagedGroupConfigSchema = Type.Object(
  {
    instanceGroupManagerName: Type.Optional(
      Type.String({
        description: 'Output only. The name of the Instance Group Manager for this group.',
        readOnly: true,
      }),
    ),
    instanceTemplateName: Type.Optional(
      Type.String({
        description:
          'Output only. The name of the Instance Template used for the Managed Instance Group.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'ManagedGroupConfig',
    description: 'Specifies the resources used to actively manage an instance group.',
  },
)

export type ManagedGroupConfig = Static<typeof ManagedGroupConfigSchema>

export const InstanceGroupConfigSchema = Type.Object(
  {
    accelerators: Type.Optional(
      Type.Array(AcceleratorConfigSchema, {
        description: 'Optional. The Compute Engine accelerator configuration for these instances.',
      }),
    ),
    diskConfig: Type.Optional(DiskConfigSchema),
    imageUri: Type.Optional(
      Type.String({
        description:
          'Optional. The Compute Engine image resource used for cluster instances.The URI can represent an image or image family.Image examples: https://www.googleapis.com/compute/v1/projects/[project_id]/global/images/[image-id] projects/[project_id]/global/images/[image-id] image-idImage family examples. Dataproc will use the most recent image from the family: https://www.googleapis.com/compute/v1/projects/[project_id]/global/images/family/[custom-image-family-name] projects/[project_id]/global/images/family/[custom-image-family-name]If the URI is unspecified, it will be inferred from SoftwareConfig.image_version or the system default.',
      }),
    ),
    instanceNames: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Output only. The list of instance names. Dataproc derives the names from cluster_name, num_instances, and the instance group.',
        readOnly: true,
      }),
    ),
    instanceReferences: Type.Optional(
      Type.Array(InstanceReferenceSchema, {
        description: 'Output only. List of references to Compute Engine instances.',
        readOnly: true,
      }),
    ),
    isPreemptible: Type.Optional(
      Type.Boolean({
        description:
          'Output only. Specifies that this instance group contains preemptible instances.',
        readOnly: true,
      }),
    ),
    machineTypeUri: Type.Optional(
      Type.String({
        description:
          'Optional. The Compute Engine machine type used for cluster instances.A full URL, partial URI, or short name are valid. Examples: https://www.googleapis.com/compute/v1/projects/[project_id]/zones/[zone]/machineTypes/n1-standard-2 projects/[project_id]/zones/[zone]/machineTypes/n1-standard-2 n1-standard-2Auto Zone Exception: If you are using the Dataproc Auto Zone Placement (https://cloud.google.com/dataproc/docs/concepts/configuring-clusters/auto-zone#using_auto_zone_placement) feature, you must use the short name of the machine type resource, for example, n1-standard-2.',
      }),
    ),
    managedGroupConfig: Type.Optional(ManagedGroupConfigSchema),
    minCpuPlatform: Type.Optional(
      Type.String({
        description:
          'Optional. Specifies the minimum cpu platform for the Instance Group. See Dataproc -> Minimum CPU Platform (https://cloud.google.com/dataproc/docs/concepts/compute/dataproc-min-cpu).',
      }),
    ),
    numInstances: Type.Optional(
      Type.Integer({
        description:
          'Optional. The number of VM instances in the instance group. For HA cluster master_config groups, must be set to 3. For standard cluster master_config groups, must be set to 1.',
      }),
    ),
    preemptibility: Type.Optional(
      Type.Union(
        [
          Type.Literal('PREEMPTIBILITY_UNSPECIFIED'),
          Type.Literal('NON_PREEMPTIBLE'),
          Type.Literal('PREEMPTIBLE'),
          Type.Literal('SPOT'),
        ],
        {
          description:
            'Optional. Specifies the preemptibility of the instance group.The default value for master and worker groups is NON_PREEMPTIBLE. This default cannot be changed.The default value for secondary instances is PREEMPTIBLE.',
        },
      ),
    ),
  },
  {
    ref: 'InstanceGroupConfig',
    description:
      'The config settings for Compute Engine resources in an instance group, such as a master or worker group.',
  },
)

export type InstanceGroupConfig = Static<typeof InstanceGroupConfigSchema>

export const NodeGroupSchema = Type.Object(
  {
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Optional. Node group labels. Label keys must consist of from 1 to 63 characters and conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt). Label values can be empty. If specified, they must consist of from 1 to 63 characters and conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt). The node group must have no more than 32 labelsn.',
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The Node group resource name (https://aip.dev/122).' }),
    ),
    nodeGroupConfig: Type.Optional(InstanceGroupConfigSchema),
    roles: Type.Optional(
      Type.Array(Type.Union([Type.Literal('ROLE_UNSPECIFIED'), Type.Literal('DRIVER')]), {
        description: 'Required. Node group roles.',
      }),
    ),
  },
  {
    ref: 'NodeGroup',
    description:
      'Dataproc Node Group. The Dataproc NodeGroup resource is not related to the Dataproc NodeGroupAffinity resource.',
  },
)

export type NodeGroup = Static<typeof NodeGroupSchema>

export const AuxiliaryNodeGroupSchema = Type.Object(
  {
    nodeGroup: Type.Optional(NodeGroupSchema),
    nodeGroupId: Type.Optional(
      Type.String({
        description:
          'Optional. A node group ID. Generated if not specified.The ID must contain only letters (a-z, A-Z), numbers (0-9), underscores (_), and hyphens (-). Cannot begin or end with underscore or hyphen. Must consist of from 3 to 33 characters.',
      }),
    ),
  },
  {
    ref: 'AuxiliaryNodeGroup',
    description: 'Node group identification and configuration information.',
  },
)

export type AuxiliaryNodeGroup = Static<typeof AuxiliaryNodeGroupSchema>

export const MetastoreConfigSchema = Type.Object(
  {
    dataprocMetastoreService: Type.Optional(
      Type.String({
        description:
          'Required. Resource name of an existing Dataproc Metastore service.Example: projects/[project_id]/locations/[dataproc_region]/services/[service-name]',
      }),
    ),
  },
  { ref: 'MetastoreConfig', description: 'Specifies a Metastore configuration.' },
)

export type MetastoreConfig = Static<typeof MetastoreConfigSchema>

export const SparkHistoryServerConfigSchema = Type.Object(
  {
    dataprocCluster: Type.Optional(
      Type.String({
        description:
          'Optional. Resource name of an existing Dataproc Cluster to act as a Spark History Server for the workload.Example: projects/[project_id]/regions/[region]/clusters/[cluster_name]',
      }),
    ),
  },
  {
    ref: 'SparkHistoryServerConfig',
    description: 'Spark History Server configuration for the workload.',
  },
)

export type SparkHistoryServerConfig = Static<typeof SparkHistoryServerConfigSchema>

export const AuxiliaryServicesConfigSchema = Type.Object(
  {
    metastoreConfig: Type.Optional(MetastoreConfigSchema),
    sparkHistoryServerConfig: Type.Optional(SparkHistoryServerConfigSchema),
  },
  {
    ref: 'AuxiliaryServicesConfig',
    description: 'Auxiliary services configuration for a Cluster.',
  },
)

export type AuxiliaryServicesConfig = Static<typeof AuxiliaryServicesConfigSchema>

export const ExecutionConfigSchema = Type.Object(
  {
    idleTtl: Type.Optional(
      Type.String({
        description:
          "Optional. The duration to keep the session alive while it's idling. Exceeding this threshold causes the session to terminate. This field cannot be set on a batch workload. Minimum value is 10 minutes; maximum value is 14 days (see JSON representation of Duration (https://developers.google.com/protocol-buffers/docs/proto3#json)). Defaults to 4 hours if not set. If both ttl and idle_ttl are specified, the conditions are treated as OR conditions: the workload will be terminated when it has been idle for idle_ttl or when ttl has been exceed, whichever occurs first.",
      }),
    ),
    kmsKey: Type.Optional(
      Type.String({ description: 'Optional. The Cloud KMS key to use for encryption.' }),
    ),
    networkTags: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Optional. Tags used for network traffic control.',
      }),
    ),
    networkUri: Type.Optional(
      Type.String({ description: 'Optional. Network URI to connect workload to.' }),
    ),
    serviceAccount: Type.Optional(
      Type.String({ description: 'Optional. Service account that used to execute workload.' }),
    ),
    stagingBucket: Type.Optional(
      Type.String({
        description:
          'Optional. A Cloud Storage bucket used to stage workload dependencies, config files, and store workload output and other ephemeral data, such as Spark history files. If you do not specify a staging bucket, Cloud Dataproc will determine a Cloud Storage location according to the region where your workload is running, and then create and manage project-level, per-location staging and temporary buckets. This field requires a Cloud Storage bucket name, not a gs://... URI to a Cloud Storage bucket.',
      }),
    ),
    subnetworkUri: Type.Optional(
      Type.String({ description: 'Optional. Subnetwork URI to connect workload to.' }),
    ),
    ttl: Type.Optional(
      Type.String({
        description:
          'Optional. The duration after which the workload will be terminated. When the workload exceeds this duration, it will be unconditionally terminated without waiting for ongoing work to finish. If ttl is not specified for a batch workload, the workload will be allowed to run until it exits naturally (or runs forever without exiting). If ttl is not specified for an interactive session, it defaults to 24h. Minimum value is 10 minutes; maximum value is 14 days (see JSON representation of Duration (https://developers.google.com/protocol-buffers/docs/proto3#json)). If both ttl and idle_ttl are specified (for an interactive session), the conditions are treated as OR conditions: the workload will be terminated when it has been idle for idle_ttl or when ttl has been exceeded, whichever occurs first.',
      }),
    ),
  },
  { ref: 'ExecutionConfig', description: 'Execution configuration for a workload.' },
)

export type ExecutionConfig = Static<typeof ExecutionConfigSchema>

export const PeripheralsConfigSchema = Type.Object(
  {
    metastoreService: Type.Optional(
      Type.String({
        description:
          'Optional. Resource name of an existing Dataproc Metastore service.Example: projects/[project_id]/locations/[region]/services/[service_id]',
      }),
    ),
    sparkHistoryServerConfig: Type.Optional(SparkHistoryServerConfigSchema),
  },
  { ref: 'PeripheralsConfig', description: 'Auxiliary services configuration for a workload.' },
)

export type PeripheralsConfig = Static<typeof PeripheralsConfigSchema>

export const EnvironmentConfigSchema = Type.Object(
  {
    executionConfig: Type.Optional(ExecutionConfigSchema),
    peripheralsConfig: Type.Optional(PeripheralsConfigSchema),
  },
  { ref: 'EnvironmentConfig', description: 'Environment configuration for a workload.' },
)

export type EnvironmentConfig = Static<typeof EnvironmentConfigSchema>

export const PySparkBatchSchema = Type.Object(
  {
    archiveUris: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. HCFS URIs of archives to be extracted into the working directory of each executor. Supported file types: .jar, .tar, .tar.gz, .tgz, and .zip.',
      }),
    ),
    args: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. The arguments to pass to the driver. Do not include arguments that can be set as batch properties, such as --conf, since a collision can occur that causes an incorrect batch submission.',
      }),
    ),
    fileUris: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. HCFS URIs of files to be placed in the working directory of each executor.',
      }),
    ),
    jarFileUris: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. HCFS URIs of jar files to add to the classpath of the Spark driver and tasks.',
      }),
    ),
    mainPythonFileUri: Type.Optional(
      Type.String({
        description:
          'Required. The HCFS URI of the main Python file to use as the Spark driver. Must be a .py file.',
      }),
    ),
    pythonFileUris: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. HCFS file URIs of Python files to pass to the PySpark framework. Supported file types: .py, .egg, and .zip.',
      }),
    ),
  },
  {
    ref: 'PySparkBatch',
    description:
      'A configuration for running an Apache PySpark (https://spark.apache.org/docs/latest/api/python/getting_started/quickstart.html) batch workload.',
  },
)

export type PySparkBatch = Static<typeof PySparkBatchSchema>

export const RuntimeConfigSchema = Type.Object(
  {
    containerImage: Type.Optional(
      Type.String({
        description:
          'Optional. Optional custom container image for the job runtime environment. If not specified, a default container image will be used.',
      }),
    ),
    properties: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Optional. A mapping of property names to values, which are used to configure workload execution.',
      }),
    ),
    version: Type.Optional(Type.String({ description: 'Optional. Version of the batch runtime.' })),
  },
  { ref: 'RuntimeConfig', description: 'Runtime configuration for a workload.' },
)

export type RuntimeConfig = Static<typeof RuntimeConfigSchema>

export const UsageMetricsSchema = Type.Object(
  {
    milliDcuSeconds: Type.Optional(
      Type.String({
        description:
          'Optional. DCU (Dataproc Compute Units) usage in (milliDCU x seconds) (see Dataproc Serverless pricing (https://cloud.google.com/dataproc-serverless/pricing)).',
      }),
    ),
    shuffleStorageGbSeconds: Type.Optional(
      Type.String({
        description:
          'Optional. Shuffle storage usage in (GB x seconds) (see Dataproc Serverless pricing (https://cloud.google.com/dataproc-serverless/pricing)).',
      }),
    ),
  },
  {
    ref: 'UsageMetrics',
    description: 'Usage metrics represent approximate total resources consumed by a workload.',
  },
)

export type UsageMetrics = Static<typeof UsageMetricsSchema>

export const UsageSnapshotSchema = Type.Object(
  {
    milliDcu: Type.Optional(
      Type.String({
        description:
          'Optional. Milli (one-thousandth) Dataproc Compute Units (DCUs) (see Dataproc Serverless pricing (https://cloud.google.com/dataproc-serverless/pricing)).',
      }),
    ),
    shuffleStorageGb: Type.Optional(
      Type.String({
        description:
          'Optional. Shuffle Storage in gigabytes (GB). (see Dataproc Serverless pricing (https://cloud.google.com/dataproc-serverless/pricing))',
      }),
    ),
    snapshotTime: Type.Optional(
      Type.String({ description: 'Optional. The timestamp of the usage snapshot.' }),
    ),
  },
  {
    ref: 'UsageSnapshot',
    description:
      'The usage snaphot represents the resources consumed by a workload at a specified time.',
  },
)

export type UsageSnapshot = Static<typeof UsageSnapshotSchema>

export const RuntimeInfoSchema = Type.Object(
  {
    approximateUsage: Type.Optional(UsageMetricsSchema),
    currentUsage: Type.Optional(UsageSnapshotSchema),
    diagnosticOutputUri: Type.Optional(
      Type.String({
        description: 'Output only. A URI pointing to the location of the diagnostics tarball.',
        readOnly: true,
      }),
    ),
    endpoints: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Output only. Map of remote access endpoints (such as web interfaces and APIs) to their URIs.',
        readOnly: true,
      }),
    ),
    outputUri: Type.Optional(
      Type.String({
        description:
          'Output only. A URI pointing to the location of the stdout and stderr of the workload.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'RuntimeInfo', description: 'Runtime information about workload execution.' },
)

export type RuntimeInfo = Static<typeof RuntimeInfoSchema>

export const SparkBatchSchema = Type.Object(
  {
    archiveUris: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. HCFS URIs of archives to be extracted into the working directory of each executor. Supported file types: .jar, .tar, .tar.gz, .tgz, and .zip.',
      }),
    ),
    args: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. The arguments to pass to the driver. Do not include arguments that can be set as batch properties, such as --conf, since a collision can occur that causes an incorrect batch submission.',
      }),
    ),
    fileUris: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. HCFS URIs of files to be placed in the working directory of each executor.',
      }),
    ),
    jarFileUris: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. HCFS URIs of jar files to add to the classpath of the Spark driver and tasks.',
      }),
    ),
    mainClass: Type.Optional(
      Type.String({
        description:
          'Optional. The name of the driver main class. The jar file that contains the class must be in the classpath or specified in jar_file_uris.',
      }),
    ),
    mainJarFileUri: Type.Optional(
      Type.String({
        description: 'Optional. The HCFS URI of the jar file that contains the main class.',
      }),
    ),
  },
  {
    ref: 'SparkBatch',
    description:
      'A configuration for running an Apache Spark (https://spark.apache.org/) batch workload.',
  },
)

export type SparkBatch = Static<typeof SparkBatchSchema>

export const SparkRBatchSchema = Type.Object(
  {
    archiveUris: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. HCFS URIs of archives to be extracted into the working directory of each executor. Supported file types: .jar, .tar, .tar.gz, .tgz, and .zip.',
      }),
    ),
    args: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. The arguments to pass to the Spark driver. Do not include arguments that can be set as batch properties, such as --conf, since a collision can occur that causes an incorrect batch submission.',
      }),
    ),
    fileUris: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. HCFS URIs of files to be placed in the working directory of each executor.',
      }),
    ),
    mainRFileUri: Type.Optional(
      Type.String({
        description:
          'Required. The HCFS URI of the main R file to use as the driver. Must be a .R or .r file.',
      }),
    ),
  },
  {
    ref: 'SparkRBatch',
    description:
      'A configuration for running an Apache SparkR (https://spark.apache.org/docs/latest/sparkr.html) batch workload.',
  },
)

export type SparkRBatch = Static<typeof SparkRBatchSchema>

export const SparkSqlBatchSchema = Type.Object(
  {
    jarFileUris: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Optional. HCFS URIs of jar files to be added to the Spark CLASSPATH.',
      }),
    ),
    queryFileUri: Type.Optional(
      Type.String({
        description:
          'Required. The HCFS URI of the script that contains Spark SQL queries to execute.',
      }),
    ),
    queryVariables: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Optional. Mapping of query variable names to values (equivalent to the Spark SQL command: SET name="value";).',
      }),
    ),
  },
  {
    ref: 'SparkSqlBatch',
    description:
      'A configuration for running Apache Spark SQL (https://spark.apache.org/sql/) queries as a batch workload.',
  },
)

export type SparkSqlBatch = Static<typeof SparkSqlBatchSchema>

export const StateHistorySchema = Type.Object(
  {
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('PENDING'),
          Type.Literal('RUNNING'),
          Type.Literal('CANCELLING'),
          Type.Literal('CANCELLED'),
          Type.Literal('SUCCEEDED'),
          Type.Literal('FAILED'),
        ],
        {
          description: 'Output only. The state of the batch at this point in history.',
          readOnly: true,
        },
      ),
    ),
    stateMessage: Type.Optional(
      Type.String({
        description: 'Output only. Details about the state at this point in history.',
        readOnly: true,
      }),
    ),
    stateStartTime: Type.Optional(
      Type.String({
        description: 'Output only. The time when the batch entered the historical state.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'StateHistory', description: 'Historical state information.' },
)

export type StateHistory = Static<typeof StateHistorySchema>

export const BatchSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time when the batch was created.',
        readOnly: true,
      }),
    ),
    creator: Type.Optional(
      Type.String({
        description: 'Output only. The email address of the user who created the batch.',
        readOnly: true,
      }),
    ),
    environmentConfig: Type.Optional(EnvironmentConfigSchema),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Optional. The labels to associate with this batch. Label keys must contain 1 to 63 characters, and must conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt). Label values may be empty, but, if present, must contain 1 to 63 characters, and must conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt). No more than 32 labels can be associated with a batch.',
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Output only. The resource name of the batch.', readOnly: true }),
    ),
    operation: Type.Optional(
      Type.String({
        description: 'Output only. The resource name of the operation associated with this batch.',
        readOnly: true,
      }),
    ),
    pysparkBatch: Type.Optional(PySparkBatchSchema),
    runtimeConfig: Type.Optional(RuntimeConfigSchema),
    runtimeInfo: Type.Optional(RuntimeInfoSchema),
    sparkBatch: Type.Optional(SparkBatchSchema),
    sparkRBatch: Type.Optional(SparkRBatchSchema),
    sparkSqlBatch: Type.Optional(SparkSqlBatchSchema),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('PENDING'),
          Type.Literal('RUNNING'),
          Type.Literal('CANCELLING'),
          Type.Literal('CANCELLED'),
          Type.Literal('SUCCEEDED'),
          Type.Literal('FAILED'),
        ],
        { description: 'Output only. The state of the batch.', readOnly: true },
      ),
    ),
    stateHistory: Type.Optional(
      Type.Array(StateHistorySchema, {
        description: 'Output only. Historical state information for the batch.',
        readOnly: true,
      }),
    ),
    stateMessage: Type.Optional(
      Type.String({
        description:
          'Output only. Batch state details, such as a failure description if the state is FAILED.',
        readOnly: true,
      }),
    ),
    stateTime: Type.Optional(
      Type.String({
        description: 'Output only. The time when the batch entered a current state.',
        readOnly: true,
      }),
    ),
    uuid: Type.Optional(
      Type.String({
        description:
          'Output only. A batch UUID (Unique Universal Identifier). The service generates this value when it creates the batch.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'Batch', description: 'A representation of a batch workload in the service.' },
)

export type Batch = Static<typeof BatchSchema>

export const BatchOperationMetadataSchema = Type.Object(
  {
    batch: Type.Optional(Type.String({ description: 'Name of the batch for the operation.' })),
    batchUuid: Type.Optional(Type.String({ description: 'Batch UUID for the operation.' })),
    createTime: Type.Optional(
      Type.String({ description: 'The time when the operation was created.' }),
    ),
    description: Type.Optional(Type.String({ description: 'Short description of the operation.' })),
    doneTime: Type.Optional(Type.String({ description: 'The time when the operation finished.' })),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Labels associated with the operation.',
      }),
    ),
    operationType: Type.Optional(
      Type.Union([Type.Literal('BATCH_OPERATION_TYPE_UNSPECIFIED'), Type.Literal('BATCH')], {
        description: 'The operation type.',
      }),
    ),
    warnings: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Warnings encountered during operation execution.',
      }),
    ),
  },
  { ref: 'BatchOperationMetadata', description: 'Metadata describing the Batch operation.' },
)

export type BatchOperationMetadata = Static<typeof BatchOperationMetadataSchema>

export const ExprSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description:
          'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
      }),
    ),
    expression: Type.Optional(
      Type.String({
        description:
          'Textual representation of an expression in Common Expression Language syntax.',
      }),
    ),
    location: Type.Optional(
      Type.String({
        description:
          'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
      }),
    ),
    title: Type.Optional(
      Type.String({
        description:
          'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
      }),
    ),
  },
  {
    ref: 'Expr',
    description:
      'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec.Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
  },
)

export type Expr = Static<typeof ExprSchema>

export const BindingSchema = Type.Object(
  {
    condition: Type.Optional(ExprSchema),
    members: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Specifies the principals requesting access for a Google Cloud resource. members can have the following values: allUsers: A special identifier that represents anyone who is on the internet; with or without a Google account. allAuthenticatedUsers: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. user:{emailid}: An email address that represents a specific Google account. For example, alice@example.com . serviceAccount:{emailid}: An email address that represents a Google service account. For example, my-other-app@appspot.gserviceaccount.com. serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]: An identifier for a Kubernetes service account (https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, my-project.svc.id.goog[my-namespace/my-kubernetes-sa]. group:{emailid}: An email address that represents a Google group. For example, admins@example.com. domain:{domain}: The G Suite domain (primary) that represents all the users of that domain. For example, google.com or example.com. deleted:user:{emailid}?uid={uniqueid}: An email address (plus unique identifier) representing a user that has been recently deleted. For example, alice@example.com?uid=123456789012345678901. If the user is recovered, this value reverts to user:{emailid} and the recovered user retains the role in the binding. deleted:serviceAccount:{emailid}?uid={uniqueid}: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901. If the service account is undeleted, this value reverts to serviceAccount:{emailid} and the undeleted service account retains the role in the binding. deleted:group:{emailid}?uid={uniqueid}: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, admins@example.com?uid=123456789012345678901. If the group is recovered, this value reverts to group:{emailid} and the recovered group retains the role in the binding.',
      }),
    ),
    role: Type.Optional(
      Type.String({
        description:
          'Role that is assigned to the list of members, or principals. For example, roles/viewer, roles/editor, or roles/owner.',
      }),
    ),
  },
  { ref: 'Binding', description: 'Associates members, or principals, with a role.' },
)

export type Binding = Static<typeof BindingSchema>

export const CancelJobRequestSchema = Type.Object(
  {},
  { ref: 'CancelJobRequest', description: 'A request to cancel a job.' },
)

export type CancelJobRequest = Static<typeof CancelJobRequestSchema>

export const MetricSchema = Type.Object(
  {
    metricOverrides: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. Specify one or more available OSS metrics (https://cloud.google.com/dataproc/docs/guides/monitoring#available_oss_metrics) to collect for the metric course (for the SPARK metric source, any Spark metric (https://spark.apache.org/docs/latest/monitoring.html#metrics) can be specified).Provide metrics in the following format: METRIC_SOURCE: INSTANCE:GROUP:METRIC Use camelcase as appropriate.Examples: yarn:ResourceManager:QueueMetrics:AppsCompleted spark:driver:DAGScheduler:job.allJobs sparkHistoryServer:JVM:Memory:NonHeapMemoryUsage.committed hiveserver2:JVM:Memory:NonHeapMemoryUsage.used Notes: Only the specified overridden metrics will be collected for the metric source. For example, if one or more spark:executive metrics are listed as metric overrides, other SPARK metrics will not be collected. The collection of the default metrics for other OSS metric sources is unaffected. For example, if both SPARK andd YARN metric sources are enabled, and overrides are provided for Spark metrics only, all default YARN metrics will be collected.',
      }),
    ),
    metricSource: Type.Optional(
      Type.Union(
        [
          Type.Literal('METRIC_SOURCE_UNSPECIFIED'),
          Type.Literal('MONITORING_AGENT_DEFAULTS'),
          Type.Literal('HDFS'),
          Type.Literal('SPARK'),
          Type.Literal('YARN'),
          Type.Literal('SPARK_HISTORY_SERVER'),
          Type.Literal('HIVESERVER2'),
          Type.Literal('HIVEMETASTORE'),
        ],
        {
          description:
            'Required. Default metrics are collected unless metricOverrides are specified for the metric source (see Available OSS metrics (https://cloud.google.com/dataproc/docs/guides/monitoring#available_oss_metrics) for more information).',
        },
      ),
    ),
  },
  { ref: 'Metric', description: 'A Dataproc OSS metric.' },
)

export type Metric = Static<typeof MetricSchema>

export const DataprocMetricConfigSchema = Type.Object(
  {
    metrics: Type.Optional(
      Type.Array(MetricSchema, { description: 'Required. Metrics sources to enable.' }),
    ),
  },
  { ref: 'DataprocMetricConfig', description: 'Dataproc metric config.' },
)

export type DataprocMetricConfig = Static<typeof DataprocMetricConfigSchema>

export const EncryptionConfigSchema = Type.Object(
  {
    gcePdKmsKeyName: Type.Optional(
      Type.String({
        description:
          'Optional. The Cloud KMS key name to use for PD disk encryption for all instances in the cluster.',
      }),
    ),
    kmsKey: Type.Optional(
      Type.String({
        description:
          'Optional. The Cloud KMS key name to use for encrypting customer core content and cluster PD disk for all instances in the cluster.',
      }),
    ),
  },
  { ref: 'EncryptionConfig', description: 'Encryption settings for the cluster.' },
)

export type EncryptionConfig = Static<typeof EncryptionConfigSchema>

export const EndpointConfigSchema = Type.Object(
  {
    enableHttpPortAccess: Type.Optional(
      Type.Boolean({
        description:
          'Optional. If true, enable http access to specific ports on the cluster from external sources. Defaults to false.',
      }),
    ),
    httpPorts: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Output only. The map of port descriptions to URLs. Will only be populated if enable_http_port_access is true.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'EndpointConfig', description: 'Endpoint config for this cluster' },
)

export type EndpointConfig = Static<typeof EndpointConfigSchema>

export const ConfidentialInstanceConfigSchema = Type.Object(
  {
    enableConfidentialCompute: Type.Optional(
      Type.Boolean({
        description:
          'Optional. Defines whether the instance should have confidential compute enabled.',
      }),
    ),
  },
  {
    ref: 'ConfidentialInstanceConfig',
    description:
      'Confidential Instance Config for clusters using Confidential VMs (https://cloud.google.com/compute/confidential-vm/docs)',
  },
)

export type ConfidentialInstanceConfig = Static<typeof ConfidentialInstanceConfigSchema>

export const NodeGroupAffinitySchema = Type.Object(
  {
    nodeGroupUri: Type.Optional(
      Type.String({
        description:
          'Required. The URI of a sole-tenant node group resource (https://cloud.google.com/compute/docs/reference/rest/v1/nodeGroups) that the cluster will be created on.A full URL, partial URI, or node group name are valid. Examples: https://www.googleapis.com/compute/v1/projects/[project_id]/zones/[zone]/nodeGroups/node-group-1 projects/[project_id]/zones/[zone]/nodeGroups/node-group-1 node-group-1',
      }),
    ),
  },
  {
    ref: 'NodeGroupAffinity',
    description:
      'Node Group Affinity for clusters using sole-tenant node groups. The Dataproc NodeGroupAffinity resource is not related to the Dataproc NodeGroup resource.',
  },
)

export type NodeGroupAffinity = Static<typeof NodeGroupAffinitySchema>

export const ReservationAffinitySchema = Type.Object(
  {
    consumeReservationType: Type.Optional(
      Type.Union(
        [
          Type.Literal('TYPE_UNSPECIFIED'),
          Type.Literal('NO_RESERVATION'),
          Type.Literal('ANY_RESERVATION'),
          Type.Literal('SPECIFIC_RESERVATION'),
        ],
        { description: 'Optional. Type of reservation to consume' },
      ),
    ),
    key: Type.Optional(
      Type.String({
        description: 'Optional. Corresponds to the label key of reservation resource.',
      }),
    ),
    values: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Optional. Corresponds to the label values of reservation resource.',
      }),
    ),
  },
  {
    ref: 'ReservationAffinity',
    description: 'Reservation Affinity for consuming Zonal reservation.',
  },
)

export type ReservationAffinity = Static<typeof ReservationAffinitySchema>

export const ShieldedInstanceConfigSchema = Type.Object(
  {
    enableIntegrityMonitoring: Type.Optional(
      Type.Boolean({
        description: 'Optional. Defines whether instances have integrity monitoring enabled.',
      }),
    ),
    enableSecureBoot: Type.Optional(
      Type.Boolean({
        description: 'Optional. Defines whether instances have Secure Boot enabled.',
      }),
    ),
    enableVtpm: Type.Optional(
      Type.Boolean({ description: 'Optional. Defines whether instances have the vTPM enabled.' }),
    ),
  },
  {
    ref: 'ShieldedInstanceConfig',
    description:
      'Shielded Instance Config for clusters using Compute Engine Shielded VMs (https://cloud.google.com/security/shielded-cloud/shielded-vm).',
  },
)

export type ShieldedInstanceConfig = Static<typeof ShieldedInstanceConfigSchema>

export const GceClusterConfigSchema = Type.Object(
  {
    confidentialInstanceConfig: Type.Optional(ConfidentialInstanceConfigSchema),
    internalIpOnly: Type.Optional(
      Type.Boolean({
        description:
          'Optional. If true, all instances in the cluster will only have internal IP addresses. By default, clusters are not restricted to internal IP addresses, and will have ephemeral external IP addresses assigned to each instance. This internal_ip_only restriction can only be enabled for subnetwork enabled networks, and all off-cluster dependencies must be configured to be accessible without external IP addresses.',
      }),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'The Compute Engine metadata entries to add to all instances (see Project and instance metadata (https://cloud.google.com/compute/docs/storing-retrieving-metadata#project_and_instance_metadata)).',
      }),
    ),
    networkUri: Type.Optional(
      Type.String({
        description:
          'Optional. The Compute Engine network to be used for machine communications. Cannot be specified with subnetwork_uri. If neither network_uri nor subnetwork_uri is specified, the "default" network of the project is used, if it exists. Cannot be a "Custom Subnet Network" (see Using Subnetworks (https://cloud.google.com/compute/docs/subnetworks) for more information).A full URL, partial URI, or short name are valid. Examples: https://www.googleapis.com/compute/v1/projects/[project_id]/global/networks/default projects/[project_id]/global/networks/default default',
      }),
    ),
    nodeGroupAffinity: Type.Optional(NodeGroupAffinitySchema),
    privateIpv6GoogleAccess: Type.Optional(
      Type.Union(
        [
          Type.Literal('PRIVATE_IPV6_GOOGLE_ACCESS_UNSPECIFIED'),
          Type.Literal('INHERIT_FROM_SUBNETWORK'),
          Type.Literal('OUTBOUND'),
          Type.Literal('BIDIRECTIONAL'),
        ],
        { description: 'Optional. The type of IPv6 access for a cluster.' },
      ),
    ),
    reservationAffinity: Type.Optional(ReservationAffinitySchema),
    serviceAccount: Type.Optional(
      Type.String({
        description:
          'Optional. The Dataproc service account (https://cloud.google.com/dataproc/docs/concepts/configuring-clusters/service-accounts#service_accounts_in_dataproc) (also see VM Data Plane identity (https://cloud.google.com/dataproc/docs/concepts/iam/dataproc-principals#vm_service_account_data_plane_identity)) used by Dataproc cluster VM instances to access Google Cloud Platform services.If not specified, the Compute Engine default service account (https://cloud.google.com/compute/docs/access/service-accounts#default_service_account) is used.',
      }),
    ),
    serviceAccountScopes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. The URIs of service account scopes to be included in Compute Engine instances. The following base set of scopes is always included: https://www.googleapis.com/auth/cloud.useraccounts.readonly https://www.googleapis.com/auth/devstorage.read_write https://www.googleapis.com/auth/logging.writeIf no scopes are specified, the following defaults are also provided: https://www.googleapis.com/auth/bigquery https://www.googleapis.com/auth/bigtable.admin.table https://www.googleapis.com/auth/bigtable.data https://www.googleapis.com/auth/devstorage.full_control',
      }),
    ),
    shieldedInstanceConfig: Type.Optional(ShieldedInstanceConfigSchema),
    subnetworkUri: Type.Optional(
      Type.String({
        description:
          'Optional. The Compute Engine subnetwork to be used for machine communications. Cannot be specified with network_uri.A full URL, partial URI, or short name are valid. Examples: https://www.googleapis.com/compute/v1/projects/[project_id]/regions/[region]/subnetworks/sub0 projects/[project_id]/regions/[region]/subnetworks/sub0 sub0',
      }),
    ),
    tags: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The Compute Engine tags to add to all instances (see Tagging instances (https://cloud.google.com/compute/docs/label-or-tag-resources#tags)).',
      }),
    ),
    zoneUri: Type.Optional(
      Type.String({
        description:
          "Optional. The Compute Engine zone where the Dataproc cluster will be located. If omitted, the service will pick a zone in the cluster's Compute Engine region. On a get request, zone will always be present.A full URL, partial URI, or short name are valid. Examples: https://www.googleapis.com/compute/v1/projects/[project_id]/zones/[zone] projects/[project_id]/zones/[zone] [zone]",
      }),
    ),
  },
  {
    ref: 'GceClusterConfig',
    description:
      'Common config settings for resources of Compute Engine cluster instances, applicable to all instances in the cluster.',
  },
)

export type GceClusterConfig = Static<typeof GceClusterConfigSchema>

export const NamespacedGkeDeploymentTargetSchema = Type.Object(
  {
    clusterNamespace: Type.Optional(
      Type.String({ description: 'Optional. A namespace within the GKE cluster to deploy into.' }),
    ),
    targetGkeCluster: Type.Optional(
      Type.String({
        description:
          "Optional. The target GKE cluster to deploy to. Format: 'projects/{project}/locations/{location}/clusters/{cluster_id}'",
      }),
    ),
  },
  {
    ref: 'NamespacedGkeDeploymentTarget',
    description:
      'Deprecated. Used only for the deprecated beta. A full, namespace-isolated deployment target for an existing GKE cluster.',
  },
)

export type NamespacedGkeDeploymentTarget = Static<typeof NamespacedGkeDeploymentTargetSchema>

export const GkeNodePoolAutoscalingConfigSchema = Type.Object(
  {
    maxNodeCount: Type.Optional(
      Type.Integer({
        description:
          'The maximum number of nodes in the node pool. Must be >= min_node_count, and must be > 0. Note: Quota must be sufficient to scale up the cluster.',
      }),
    ),
    minNodeCount: Type.Optional(
      Type.Integer({
        description:
          'The minimum number of nodes in the node pool. Must be >= 0 and <= max_node_count.',
      }),
    ),
  },
  {
    ref: 'GkeNodePoolAutoscalingConfig',
    description:
      'GkeNodePoolAutoscaling contains information the cluster autoscaler needs to adjust the size of the node pool to the current cluster usage.',
  },
)

export type GkeNodePoolAutoscalingConfig = Static<typeof GkeNodePoolAutoscalingConfigSchema>

export const GkeNodePoolAcceleratorConfigSchema = Type.Object(
  {
    acceleratorCount: Type.Optional(
      Type.String({ description: 'The number of accelerator cards exposed to an instance.' }),
    ),
    acceleratorType: Type.Optional(
      Type.String({
        description: 'The accelerator type resource namename (see GPUs on Compute Engine).',
      }),
    ),
    gpuPartitionSize: Type.Optional(
      Type.String({
        description:
          'Size of partitions to create on the GPU. Valid values are described in the NVIDIA mig user guide (https://docs.nvidia.com/datacenter/tesla/mig-user-guide/#partitioning).',
      }),
    ),
  },
  {
    ref: 'GkeNodePoolAcceleratorConfig',
    description:
      'A GkeNodeConfigAcceleratorConfig represents a Hardware Accelerator request for a node pool.',
  },
)

export type GkeNodePoolAcceleratorConfig = Static<typeof GkeNodePoolAcceleratorConfigSchema>

export const GkeNodeConfigSchema = Type.Object(
  {
    accelerators: Type.Optional(
      Type.Array(GkeNodePoolAcceleratorConfigSchema, {
        description:
          'Optional. A list of hardware accelerators (https://cloud.google.com/compute/docs/gpus) to attach to each node.',
      }),
    ),
    bootDiskKmsKey: Type.Optional(
      Type.String({
        description:
          'Optional. The Customer Managed Encryption Key (CMEK) (https://cloud.google.com/kubernetes-engine/docs/how-to/using-cmek) used to encrypt the boot disk attached to each node in the node pool. Specify the key using the following format: projects/KEY_PROJECT_ID/locations/LOCATION /keyRings/RING_NAME/cryptoKeys/KEY_NAME.',
      }),
    ),
    localSsdCount: Type.Optional(
      Type.Integer({
        description:
          'Optional. The number of local SSD disks to attach to the node, which is limited by the maximum number of disks allowable per zone (see Adding Local SSDs (https://cloud.google.com/compute/docs/disks/local-ssd)).',
      }),
    ),
    machineType: Type.Optional(
      Type.String({
        description:
          'Optional. The name of a Compute Engine machine type (https://cloud.google.com/compute/docs/machine-types).',
      }),
    ),
    minCpuPlatform: Type.Optional(
      Type.String({
        description:
          'Optional. Minimum CPU platform (https://cloud.google.com/compute/docs/instances/specify-min-cpu-platform) to be used by this instance. The instance may be scheduled on the specified or a newer CPU platform. Specify the friendly names of CPU platforms, such as "Intel Haswell"` or Intel Sandy Bridge".',
      }),
    ),
    preemptible: Type.Optional(
      Type.Boolean({
        description:
          'Optional. Whether the nodes are created as legacy preemptible VM instances (https://cloud.google.com/compute/docs/instances/preemptible). Also see Spot VMs, preemptible VM instances without a maximum lifetime. Legacy and Spot preemptible nodes cannot be used in a node pool with the CONTROLLER role or in the DEFAULT node pool if the CONTROLLER role is not assigned (the DEFAULT node pool will assume the CONTROLLER role).',
      }),
    ),
    spot: Type.Optional(
      Type.Boolean({
        description:
          'Optional. Whether the nodes are created as Spot VM instances (https://cloud.google.com/compute/docs/instances/spot). Spot VMs are the latest update to legacy preemptible VMs. Spot VMs do not have a maximum lifetime. Legacy and Spot preemptible nodes cannot be used in a node pool with the CONTROLLER role or in the DEFAULT node pool if the CONTROLLER role is not assigned (the DEFAULT node pool will assume the CONTROLLER role).',
      }),
    ),
  },
  { ref: 'GkeNodeConfig', description: 'Parameters that describe cluster nodes.' },
)

export type GkeNodeConfig = Static<typeof GkeNodeConfigSchema>

export const GkeNodePoolConfigSchema = Type.Object(
  {
    autoscaling: Type.Optional(GkeNodePoolAutoscalingConfigSchema),
    config: Type.Optional(GkeNodeConfigSchema),
    locations: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. The list of Compute Engine zones (https://cloud.google.com/compute/docs/zones#available) where node pool nodes associated with a Dataproc on GKE virtual cluster will be located.Note: All node pools associated with a virtual cluster must be located in the same region as the virtual cluster, and they must be located in the same zone within that region.If a location is not specified during node pool creation, Dataproc on GKE will choose the zone.',
      }),
    ),
  },
  {
    ref: 'GkeNodePoolConfig',
    description:
      'The configuration of a GKE node pool used by a Dataproc-on-GKE cluster (https://cloud.google.com/dataproc/docs/concepts/jobs/dataproc-gke#create-a-dataproc-on-gke-cluster).',
  },
)

export type GkeNodePoolConfig = Static<typeof GkeNodePoolConfigSchema>

export const GkeNodePoolTargetSchema = Type.Object(
  {
    nodePool: Type.Optional(
      Type.String({
        description:
          "Required. The target GKE node pool. Format: 'projects/{project}/locations/{location}/clusters/{cluster}/nodePools/{node_pool}'",
      }),
    ),
    nodePoolConfig: Type.Optional(GkeNodePoolConfigSchema),
    roles: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('ROLE_UNSPECIFIED'),
          Type.Literal('DEFAULT'),
          Type.Literal('CONTROLLER'),
          Type.Literal('SPARK_DRIVER'),
          Type.Literal('SPARK_EXECUTOR'),
        ]),
        { description: 'Required. The roles associated with the GKE node pool.' },
      ),
    ),
  },
  { ref: 'GkeNodePoolTarget', description: 'GKE node pools that Dataproc workloads run on.' },
)

export type GkeNodePoolTarget = Static<typeof GkeNodePoolTargetSchema>

export const GkeClusterConfigSchema = Type.Object(
  {
    gkeClusterTarget: Type.Optional(
      Type.String({
        description:
          "Optional. A target GKE cluster to deploy to. It must be in the same project and region as the Dataproc cluster (the GKE cluster can be zonal or regional). Format: 'projects/{project}/locations/{location}/clusters/{cluster_id}'",
      }),
    ),
    namespacedGkeDeploymentTarget: Type.Optional(NamespacedGkeDeploymentTargetSchema),
    nodePoolTarget: Type.Optional(
      Type.Array(GkeNodePoolTargetSchema, {
        description:
          'Optional. GKE node pools where workloads will be scheduled. At least one node pool must be assigned the DEFAULT GkeNodePoolTarget.Role. If a GkeNodePoolTarget is not specified, Dataproc constructs a DEFAULT GkeNodePoolTarget. Each role can be given to only one GkeNodePoolTarget. All node pools must have the same location settings.',
      }),
    ),
  },
  { ref: 'GkeClusterConfig', description: "The cluster's GKE config." },
)

export type GkeClusterConfig = Static<typeof GkeClusterConfigSchema>

export const NodeInitializationActionSchema = Type.Object(
  {
    executableFile: Type.Optional(
      Type.String({ description: 'Required. Cloud Storage URI of executable file.' }),
    ),
    executionTimeout: Type.Optional(
      Type.String({
        description:
          'Optional. Amount of time executable has to complete. Default is 10 minutes (see JSON representation of Duration (https://developers.google.com/protocol-buffers/docs/proto3#json)).Cluster creation fails with an explanatory error message (the name of the executable that caused the error and the exceeded timeout period) if the executable is not completed at end of the timeout period.',
      }),
    ),
  },
  {
    ref: 'NodeInitializationAction',
    description:
      'Specifies an executable to run on a fully configured node and a timeout period for executable completion.',
  },
)

export type NodeInitializationAction = Static<typeof NodeInitializationActionSchema>

export const LifecycleConfigSchema = Type.Object(
  {
    autoDeleteTime: Type.Optional(
      Type.String({
        description:
          'Optional. The time when cluster will be auto-deleted (see JSON representation of Timestamp (https://developers.google.com/protocol-buffers/docs/proto3#json)).',
      }),
    ),
    autoDeleteTtl: Type.Optional(
      Type.String({
        description:
          'Optional. The lifetime duration of cluster. The cluster will be auto-deleted at the end of this period. Minimum value is 10 minutes; maximum value is 14 days (see JSON representation of Duration (https://developers.google.com/protocol-buffers/docs/proto3#json)).',
      }),
    ),
    idleDeleteTtl: Type.Optional(
      Type.String({
        description:
          'Optional. The duration to keep the cluster alive while idling (when no jobs are running). Passing this threshold will cause the cluster to be deleted. Minimum value is 5 minutes; maximum value is 14 days (see JSON representation of Duration (https://developers.google.com/protocol-buffers/docs/proto3#json)).',
      }),
    ),
    idleStartTime: Type.Optional(
      Type.String({
        description:
          'Output only. The time when cluster became idle (most recent job finished) and became eligible for deletion due to idleness (see JSON representation of Timestamp (https://developers.google.com/protocol-buffers/docs/proto3#json)).',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'LifecycleConfig',
    description: 'Specifies the cluster auto-delete schedule configuration.',
  },
)

export type LifecycleConfig = Static<typeof LifecycleConfigSchema>

export const IdentityConfigSchema = Type.Object(
  {
    userServiceAccountMapping: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Required. Map of user to service account.',
      }),
    ),
  },
  {
    ref: 'IdentityConfig',
    description:
      'Identity related configuration, including service account based secure multi-tenancy user mappings.',
  },
)

export type IdentityConfig = Static<typeof IdentityConfigSchema>

export const KerberosConfigSchema = Type.Object(
  {
    crossRealmTrustAdminServer: Type.Optional(
      Type.String({
        description:
          'Optional. The admin server (IP or hostname) for the remote trusted realm in a cross realm trust relationship.',
      }),
    ),
    crossRealmTrustKdc: Type.Optional(
      Type.String({
        description:
          'Optional. The KDC (IP or hostname) for the remote trusted realm in a cross realm trust relationship.',
      }),
    ),
    crossRealmTrustRealm: Type.Optional(
      Type.String({
        description:
          'Optional. The remote realm the Dataproc on-cluster KDC will trust, should the user enable cross realm trust.',
      }),
    ),
    crossRealmTrustSharedPasswordUri: Type.Optional(
      Type.String({
        description:
          'Optional. The Cloud Storage URI of a KMS encrypted file containing the shared password between the on-cluster Kerberos realm and the remote trusted realm, in a cross realm trust relationship.',
      }),
    ),
    enableKerberos: Type.Optional(
      Type.Boolean({
        description:
          'Optional. Flag to indicate whether to Kerberize the cluster (default: false). Set this field to true to enable Kerberos on a cluster.',
      }),
    ),
    kdcDbKeyUri: Type.Optional(
      Type.String({
        description:
          'Optional. The Cloud Storage URI of a KMS encrypted file containing the master key of the KDC database.',
      }),
    ),
    keyPasswordUri: Type.Optional(
      Type.String({
        description:
          'Optional. The Cloud Storage URI of a KMS encrypted file containing the password to the user provided key. For the self-signed certificate, this password is generated by Dataproc.',
      }),
    ),
    keystorePasswordUri: Type.Optional(
      Type.String({
        description:
          'Optional. The Cloud Storage URI of a KMS encrypted file containing the password to the user provided keystore. For the self-signed certificate, this password is generated by Dataproc.',
      }),
    ),
    keystoreUri: Type.Optional(
      Type.String({
        description:
          'Optional. The Cloud Storage URI of the keystore file used for SSL encryption. If not provided, Dataproc will provide a self-signed certificate.',
      }),
    ),
    kmsKeyUri: Type.Optional(
      Type.String({
        description: 'Optional. The uri of the KMS key used to encrypt various sensitive files.',
      }),
    ),
    realm: Type.Optional(
      Type.String({
        description:
          'Optional. The name of the on-cluster Kerberos realm. If not specified, the uppercased domain of hostnames will be the realm.',
      }),
    ),
    rootPrincipalPasswordUri: Type.Optional(
      Type.String({
        description:
          'Optional. The Cloud Storage URI of a KMS encrypted file containing the root principal password.',
      }),
    ),
    tgtLifetimeHours: Type.Optional(
      Type.Integer({
        description:
          'Optional. The lifetime of the ticket granting ticket, in hours. If not specified, or user specifies 0, then default value 10 will be used.',
      }),
    ),
    truststorePasswordUri: Type.Optional(
      Type.String({
        description:
          'Optional. The Cloud Storage URI of a KMS encrypted file containing the password to the user provided truststore. For the self-signed certificate, this password is generated by Dataproc.',
      }),
    ),
    truststoreUri: Type.Optional(
      Type.String({
        description:
          'Optional. The Cloud Storage URI of the truststore file used for SSL encryption. If not provided, Dataproc will provide a self-signed certificate.',
      }),
    ),
  },
  { ref: 'KerberosConfig', description: 'Specifies Kerberos related configuration.' },
)

export type KerberosConfig = Static<typeof KerberosConfigSchema>

export const SecurityConfigSchema = Type.Object(
  {
    identityConfig: Type.Optional(IdentityConfigSchema),
    kerberosConfig: Type.Optional(KerberosConfigSchema),
  },
  {
    ref: 'SecurityConfig',
    description: 'Security related configuration, including encryption, Kerberos, etc.',
  },
)

export type SecurityConfig = Static<typeof SecurityConfigSchema>

export const SoftwareConfigSchema = Type.Object(
  {
    imageVersion: Type.Optional(
      Type.String({
        description:
          'Optional. The version of software inside the cluster. It must be one of the supported Dataproc Versions (https://cloud.google.com/dataproc/docs/concepts/versioning/dataproc-versions#supported_dataproc_versions), such as "1.2" (including a subminor version, such as "1.2.29"), or the "preview" version (https://cloud.google.com/dataproc/docs/concepts/versioning/dataproc-versions#other_versions). If unspecified, it defaults to the latest Debian version.',
      }),
    ),
    optionalComponents: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('COMPONENT_UNSPECIFIED'),
          Type.Literal('ANACONDA'),
          Type.Literal('DOCKER'),
          Type.Literal('DRUID'),
          Type.Literal('FLINK'),
          Type.Literal('HBASE'),
          Type.Literal('HIVE_WEBHCAT'),
          Type.Literal('HUDI'),
          Type.Literal('JUPYTER'),
          Type.Literal('PRESTO'),
          Type.Literal('TRINO'),
          Type.Literal('RANGER'),
          Type.Literal('SOLR'),
          Type.Literal('ZEPPELIN'),
          Type.Literal('ZOOKEEPER'),
        ]),
        { description: 'Optional. The set of components to activate on the cluster.' },
      ),
    ),
    properties: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Optional. The properties to set on daemon config files.Property keys are specified in prefix:property format, for example core:hadoop.tmp.dir. The following are supported prefixes and their mappings: capacity-scheduler: capacity-scheduler.xml core: core-site.xml distcp: distcp-default.xml hdfs: hdfs-site.xml hive: hive-site.xml mapred: mapred-site.xml pig: pig.properties spark: spark-defaults.conf yarn: yarn-site.xmlFor more information, see Cluster properties (https://cloud.google.com/dataproc/docs/concepts/cluster-properties).',
      }),
    ),
  },
  {
    ref: 'SoftwareConfig',
    description: 'Specifies the selection and config of software inside the cluster.',
  },
)

export type SoftwareConfig = Static<typeof SoftwareConfigSchema>

export const ClusterConfigSchema = Type.Object(
  {
    autoscalingConfig: Type.Optional(AutoscalingConfigSchema),
    auxiliaryNodeGroups: Type.Optional(
      Type.Array(AuxiliaryNodeGroupSchema, { description: 'Optional. The node group settings.' }),
    ),
    configBucket: Type.Optional(
      Type.String({
        description:
          "Optional. A Cloud Storage bucket used to stage job dependencies, config files, and job driver console output. If you do not specify a staging bucket, Cloud Dataproc will determine a Cloud Storage location (US, ASIA, or EU) for your cluster's staging bucket according to the Compute Engine zone where your cluster is deployed, and then create and manage this project-level, per-location bucket (see Dataproc staging and temp buckets (https://cloud.google.com/dataproc/docs/concepts/configuring-clusters/staging-bucket)). This field requires a Cloud Storage bucket name, not a gs://... URI to a Cloud Storage bucket.",
      }),
    ),
    dataprocMetricConfig: Type.Optional(DataprocMetricConfigSchema),
    encryptionConfig: Type.Optional(EncryptionConfigSchema),
    endpointConfig: Type.Optional(EndpointConfigSchema),
    gceClusterConfig: Type.Optional(GceClusterConfigSchema),
    gkeClusterConfig: Type.Optional(GkeClusterConfigSchema),
    initializationActions: Type.Optional(
      Type.Array(NodeInitializationActionSchema, {
        description:
          "Optional. Commands to execute on each node after config is completed. By default, executables are run on master and all worker nodes. You can test a node's role metadata to run an executable on a master or worker node, as shown below using curl (you can also use wget): ROLE=$(curl -H Metadata-Flavor:Google http://metadata/computeMetadata/v1/instance/attributes/dataproc-role) if [[ \"${ROLE}\" == 'Master' ]]; then ... master specific actions ... else ... worker specific actions ... fi ",
      }),
    ),
    lifecycleConfig: Type.Optional(LifecycleConfigSchema),
    masterConfig: Type.Optional(InstanceGroupConfigSchema),
    metastoreConfig: Type.Optional(MetastoreConfigSchema),
    secondaryWorkerConfig: Type.Optional(InstanceGroupConfigSchema),
    securityConfig: Type.Optional(SecurityConfigSchema),
    softwareConfig: Type.Optional(SoftwareConfigSchema),
    tempBucket: Type.Optional(
      Type.String({
        description:
          "Optional. A Cloud Storage bucket used to store ephemeral cluster and jobs data, such as Spark and MapReduce history files. If you do not specify a temp bucket, Dataproc will determine a Cloud Storage location (US, ASIA, or EU) for your cluster's temp bucket according to the Compute Engine zone where your cluster is deployed, and then create and manage this project-level, per-location bucket. The default bucket has a TTL of 90 days, but you can use any TTL (or none) if you specify a bucket (see Dataproc staging and temp buckets (https://cloud.google.com/dataproc/docs/concepts/configuring-clusters/staging-bucket)). This field requires a Cloud Storage bucket name, not a gs://... URI to a Cloud Storage bucket.",
      }),
    ),
    workerConfig: Type.Optional(InstanceGroupConfigSchema),
  },
  { ref: 'ClusterConfig', description: 'The cluster config.' },
)

export type ClusterConfig = Static<typeof ClusterConfigSchema>

export const ClusterMetricsSchema = Type.Object(
  {
    hdfsMetrics: Type.Optional(
      Type.Record(Type.String(), Type.String(), { description: 'The HDFS metrics.' }),
    ),
    yarnMetrics: Type.Optional(
      Type.Record(Type.String(), Type.String(), { description: 'YARN metrics.' }),
    ),
  },
  {
    ref: 'ClusterMetrics',
    description:
      'Contains cluster daemon metrics, such as HDFS and YARN stats.Beta Feature: This report is available for testing purposes only. It may be changed before final release.',
  },
)

export type ClusterMetrics = Static<typeof ClusterMetricsSchema>

export const ClusterStatusSchema = Type.Object(
  {
    detail: Type.Optional(
      Type.String({
        description: "Optional. Output only. Details of cluster's state.",
        readOnly: true,
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('CREATING'),
          Type.Literal('RUNNING'),
          Type.Literal('ERROR'),
          Type.Literal('ERROR_DUE_TO_UPDATE'),
          Type.Literal('DELETING'),
          Type.Literal('UPDATING'),
          Type.Literal('STOPPING'),
          Type.Literal('STOPPED'),
          Type.Literal('STARTING'),
          Type.Literal('REPAIRING'),
        ],
        { description: "Output only. The cluster's state.", readOnly: true },
      ),
    ),
    stateStartTime: Type.Optional(
      Type.String({
        description:
          'Output only. Time when this state was entered (see JSON representation of Timestamp (https://developers.google.com/protocol-buffers/docs/proto3#json)).',
        readOnly: true,
      }),
    ),
    substate: Type.Optional(
      Type.Union(
        [Type.Literal('UNSPECIFIED'), Type.Literal('UNHEALTHY'), Type.Literal('STALE_STATUS')],
        {
          description:
            'Output only. Additional state information that includes status reported by the agent.',
          readOnly: true,
        },
      ),
    ),
  },
  { ref: 'ClusterStatus', description: 'The status of a cluster and its instances.' },
)

export type ClusterStatus = Static<typeof ClusterStatusSchema>

export const KubernetesSoftwareConfigSchema = Type.Object(
  {
    componentVersion: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'The components that should be installed in this Dataproc cluster. The key must be a string from the KubernetesComponent enumeration. The value is the version of the software to be installed. At least one entry must be specified.',
      }),
    ),
    properties: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'The properties to set on daemon config files.Property keys are specified in prefix:property format, for example spark:spark.kubernetes.container.image. The following are supported prefixes and their mappings: spark: spark-defaults.confFor more information, see Cluster properties (https://cloud.google.com/dataproc/docs/concepts/cluster-properties).',
      }),
    ),
  },
  {
    ref: 'KubernetesSoftwareConfig',
    description: 'The software configuration for this Dataproc cluster running on Kubernetes.',
  },
)

export type KubernetesSoftwareConfig = Static<typeof KubernetesSoftwareConfigSchema>

export const KubernetesClusterConfigSchema = Type.Object(
  {
    gkeClusterConfig: Type.Optional(GkeClusterConfigSchema),
    kubernetesNamespace: Type.Optional(
      Type.String({
        description:
          'Optional. A namespace within the Kubernetes cluster to deploy into. If this namespace does not exist, it is created. If it exists, Dataproc verifies that another Dataproc VirtualCluster is not installed into it. If not specified, the name of the Dataproc Cluster is used.',
      }),
    ),
    kubernetesSoftwareConfig: Type.Optional(KubernetesSoftwareConfigSchema),
  },
  {
    ref: 'KubernetesClusterConfig',
    description: 'The configuration for running the Dataproc cluster on Kubernetes.',
  },
)

export type KubernetesClusterConfig = Static<typeof KubernetesClusterConfigSchema>

export const VirtualClusterConfigSchema = Type.Object(
  {
    auxiliaryServicesConfig: Type.Optional(AuxiliaryServicesConfigSchema),
    kubernetesClusterConfig: Type.Optional(KubernetesClusterConfigSchema),
    stagingBucket: Type.Optional(
      Type.String({
        description:
          "Optional. A Cloud Storage bucket used to stage job dependencies, config files, and job driver console output. If you do not specify a staging bucket, Cloud Dataproc will determine a Cloud Storage location (US, ASIA, or EU) for your cluster's staging bucket according to the Compute Engine zone where your cluster is deployed, and then create and manage this project-level, per-location bucket (see Dataproc staging and temp buckets (https://cloud.google.com/dataproc/docs/concepts/configuring-clusters/staging-bucket)). This field requires a Cloud Storage bucket name, not a gs://... URI to a Cloud Storage bucket.",
      }),
    ),
  },
  {
    ref: 'VirtualClusterConfig',
    description:
      'The Dataproc cluster config for a cluster that does not directly control the underlying compute resources, such as a Dataproc-on-GKE cluster (https://cloud.google.com/dataproc/docs/guides/dpgke/dataproc-gke-overview).',
  },
)

export type VirtualClusterConfig = Static<typeof VirtualClusterConfigSchema>

export const ClusterSchema = Type.Object(
  {
    clusterName: Type.Optional(
      Type.String({
        description:
          'Required. The cluster name, which must be unique within a project. The name must start with a lowercase letter, and can contain up to 51 lowercase letters, numbers, and hyphens. It cannot end with a hyphen. The name of a deleted cluster can be reused.',
      }),
    ),
    clusterUuid: Type.Optional(
      Type.String({
        description:
          'Output only. A cluster UUID (Unique Universal Identifier). Dataproc generates this value when it creates the cluster.',
        readOnly: true,
      }),
    ),
    config: Type.Optional(ClusterConfigSchema),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Optional. The labels to associate with this cluster. Label keys must contain 1 to 63 characters, and must conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt). Label values may be empty, but, if present, must contain 1 to 63 characters, and must conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt). No more than 32 labels can be associated with a cluster.',
      }),
    ),
    metrics: Type.Optional(ClusterMetricsSchema),
    projectId: Type.Optional(
      Type.String({
        description: 'Required. The Google Cloud Platform project ID that the cluster belongs to.',
      }),
    ),
    status: Type.Optional(ClusterStatusSchema),
    statusHistory: Type.Optional(
      Type.Array(ClusterStatusSchema, {
        description: 'Output only. The previous cluster status.',
        readOnly: true,
      }),
    ),
    virtualClusterConfig: Type.Optional(VirtualClusterConfigSchema),
  },
  {
    ref: 'Cluster',
    description: 'Describes the identifying information, config, and status of a Dataproc cluster',
  },
)

export type Cluster = Static<typeof ClusterSchema>

export const ClusterOperationSchema = Type.Object(
  {
    done: Type.Optional(
      Type.Boolean({
        description: 'Output only. Indicates the operation is done.',
        readOnly: true,
      }),
    ),
    error: Type.Optional(
      Type.String({ description: 'Output only. Error, if operation failed.', readOnly: true }),
    ),
    operationId: Type.Optional(
      Type.String({ description: 'Output only. The id of the cluster operation.', readOnly: true }),
    ),
  },
  { ref: 'ClusterOperation', description: 'The cluster operation triggered by a workflow.' },
)

export type ClusterOperation = Static<typeof ClusterOperationSchema>

export const ClusterOperationStatusSchema = Type.Object(
  {
    details: Type.Optional(
      Type.String({
        description: 'Output only. A message containing any operation metadata details.',
        readOnly: true,
      }),
    ),
    innerState: Type.Optional(
      Type.String({
        description: 'Output only. A message containing the detailed operation state.',
        readOnly: true,
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('PENDING'),
          Type.Literal('RUNNING'),
          Type.Literal('DONE'),
        ],
        { description: 'Output only. A message containing the operation state.', readOnly: true },
      ),
    ),
    stateStartTime: Type.Optional(
      Type.String({ description: 'Output only. The time this state was entered.', readOnly: true }),
    ),
  },
  { ref: 'ClusterOperationStatus', description: 'The status of the operation.' },
)

export type ClusterOperationStatus = Static<typeof ClusterOperationStatusSchema>

export const ClusterOperationMetadataSchema = Type.Object(
  {
    childOperationIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Output only. Child operation ids',
        readOnly: true,
      }),
    ),
    clusterName: Type.Optional(
      Type.String({
        description: 'Output only. Name of the cluster for the operation.',
        readOnly: true,
      }),
    ),
    clusterUuid: Type.Optional(
      Type.String({ description: 'Output only. Cluster UUID for the operation.', readOnly: true }),
    ),
    description: Type.Optional(
      Type.String({ description: 'Output only. Short description of operation.', readOnly: true }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Output only. Labels associated with the operation',
        readOnly: true,
      }),
    ),
    operationType: Type.Optional(
      Type.String({ description: 'Output only. The operation type.', readOnly: true }),
    ),
    status: Type.Optional(ClusterOperationStatusSchema),
    statusHistory: Type.Optional(
      Type.Array(ClusterOperationStatusSchema, {
        description: 'Output only. The previous operation status.',
        readOnly: true,
      }),
    ),
    warnings: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Output only. Errors encountered during operation execution.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'ClusterOperationMetadata', description: 'Metadata describing the operation.' },
)

export type ClusterOperationMetadata = Static<typeof ClusterOperationMetadataSchema>

export const ClusterSelectorSchema = Type.Object(
  {
    clusterLabels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Required. The cluster labels. Cluster must have all labels to match.',
      }),
    ),
    zone: Type.Optional(
      Type.String({
        description:
          'Optional. The zone where workflow process executes. This parameter does not affect the selection of the cluster.If unspecified, the zone of the first cluster matching the selector is used.',
      }),
    ),
  },
  {
    ref: 'ClusterSelector',
    description: 'A selector that chooses target cluster for jobs based on metadata.',
  },
)

export type ClusterSelector = Static<typeof ClusterSelectorSchema>

export const IntervalSchema = Type.Object(
  {
    endTime: Type.Optional(
      Type.String({
        description:
          'Optional. Exclusive end of the interval.If specified, a Timestamp matching this interval will have to be before the end.',
      }),
    ),
    startTime: Type.Optional(
      Type.String({
        description:
          'Optional. Inclusive start of the interval.If specified, a Timestamp matching this interval will have to be the same or after the start.',
      }),
    ),
  },
  {
    ref: 'Interval',
    description:
      'Represents a time interval, encoded as a Timestamp start (inclusive) and a Timestamp end (exclusive).The start must be less than or equal to the end. When the start equals the end, the interval is empty (matches no time). When both start and end are unspecified, the interval matches any time.',
  },
)

export type Interval = Static<typeof IntervalSchema>

export const DiagnoseClusterRequestSchema = Type.Object(
  {
    diagnosisInterval: Type.Optional(IntervalSchema),
    job: Type.Optional(
      Type.String({
        description:
          'Optional. DEPRECATED Specifies the job on which diagnosis is to be performed. Format: projects/{project}/regions/{region}/jobs/{job}',
      }),
    ),
    jobs: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. Specifies a list of jobs on which diagnosis is to be performed. Format: projects/{project}/regions/{region}/jobs/{job}',
      }),
    ),
    yarnApplicationId: Type.Optional(
      Type.String({
        description:
          'Optional. DEPRECATED Specifies the yarn application on which diagnosis is to be performed.',
      }),
    ),
    yarnApplicationIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. Specifies a list of yarn applications on which diagnosis is to be performed.',
      }),
    ),
  },
  {
    ref: 'DiagnoseClusterRequest',
    description: 'A request to collect cluster diagnostic information.',
  },
)

export type DiagnoseClusterRequest = Static<typeof DiagnoseClusterRequestSchema>

export const DiagnoseClusterResultsSchema = Type.Object(
  {
    outputUri: Type.Optional(
      Type.String({
        description:
          'Output only. The Cloud Storage URI of the diagnostic output. The output report is a plain text file with a summary of collected diagnostics.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'DiagnoseClusterResults', description: 'The location of diagnostic output.' },
)

export type DiagnoseClusterResults = Static<typeof DiagnoseClusterResultsSchema>

export const DriverSchedulingConfigSchema = Type.Object(
  {
    memoryMb: Type.Optional(
      Type.Integer({
        description: 'Required. The amount of memory in MB the driver is requesting.',
      }),
    ),
    vcores: Type.Optional(
      Type.Integer({ description: 'Required. The number of vCPUs the driver is requesting.' }),
    ),
  },
  { ref: 'DriverSchedulingConfig', description: 'Driver scheduling configuration.' },
)

export type DriverSchedulingConfig = Static<typeof DriverSchedulingConfigSchema>

export const EmptySchema = Type.Object(
  {},
  {
    ref: 'Empty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); } ',
  },
)

export type Empty = Static<typeof EmptySchema>

export const GetPolicyOptionsSchema = Type.Object(
  {
    requestedPolicyVersion: Type.Optional(
      Type.Integer({
        description:
          'Optional. The maximum policy version that will be used to format the policy.Valid values are 0, 1, and 3. Requests specifying an invalid value will be rejected.Requests for policies with any conditional role bindings must specify version 3. Policies with no conditional role bindings may specify any valid value or leave the field unset.The policy in the response might use the policy version that you specified, or it might use a lower policy version. For example, if you specify version 3, but the policy has no conditional role bindings, the response uses version 1.To learn which resources support conditions in their IAM policies, see the IAM documentation (https://cloud.google.com/iam/help/conditions/resource-policies).',
      }),
    ),
  },
  { ref: 'GetPolicyOptions', description: 'Encapsulates settings provided to GetIamPolicy.' },
)

export type GetPolicyOptions = Static<typeof GetPolicyOptionsSchema>

export const GetIamPolicyRequestSchema = Type.Object(
  { options: Type.Optional(GetPolicyOptionsSchema) },
  { ref: 'GetIamPolicyRequest', description: 'Request message for GetIamPolicy method.' },
)

export type GetIamPolicyRequest = Static<typeof GetIamPolicyRequestSchema>

export const LoggingConfigSchema = Type.Object(
  {
    driverLogLevels: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Union([
          Type.Literal('LEVEL_UNSPECIFIED'),
          Type.Literal('ALL'),
          Type.Literal('TRACE'),
          Type.Literal('DEBUG'),
          Type.Literal('INFO'),
          Type.Literal('WARN'),
          Type.Literal('ERROR'),
          Type.Literal('FATAL'),
          Type.Literal('OFF'),
        ]),
        {
          description:
            "The per-package log levels for the driver. This may include \"root\" package name to configure rootLogger. Examples: 'com.google = FATAL', 'root = INFO', 'org.apache = DEBUG'",
        },
      ),
    ),
  },
  { ref: 'LoggingConfig', description: 'The runtime logging config of the job.' },
)

export type LoggingConfig = Static<typeof LoggingConfigSchema>

export const HadoopJobSchema = Type.Object(
  {
    archiveUris: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. HCFS URIs of archives to be extracted in the working directory of Hadoop drivers and tasks. Supported file types: .jar, .tar, .tar.gz, .tgz, or .zip.',
      }),
    ),
    args: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. The arguments to pass to the driver. Do not include arguments, such as -libjars or -Dfoo=bar, that can be set as job properties, since a collision may occur that causes an incorrect job submission.',
      }),
    ),
    fileUris: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. HCFS (Hadoop Compatible Filesystem) URIs of files to be copied to the working directory of Hadoop drivers and distributed tasks. Useful for naively parallel tasks.',
      }),
    ),
    jarFileUris: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. Jar file URIs to add to the CLASSPATHs of the Hadoop driver and tasks.',
      }),
    ),
    loggingConfig: Type.Optional(LoggingConfigSchema),
    mainClass: Type.Optional(
      Type.String({
        description:
          "The name of the driver's main class. The jar file containing the class must be in the default CLASSPATH or specified in jar_file_uris.",
      }),
    ),
    mainJarFileUri: Type.Optional(
      Type.String({
        description:
          "The HCFS URI of the jar file containing the main class. Examples: 'gs://foo-bucket/analytics-binaries/extract-useful-metrics-mr.jar' 'hdfs:/tmp/test-samples/custom-wordcount.jar' 'file:///home/usr/lib/hadoop-mapreduce/hadoop-mapreduce-examples.jar'",
      }),
    ),
    properties: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Optional. A mapping of property names to values, used to configure Hadoop. Properties that conflict with values set by the Dataproc API may be overwritten. Can include properties set in /etc/hadoop/conf/*-site and classes in user code.',
      }),
    ),
  },
  {
    ref: 'HadoopJob',
    description:
      'A Dataproc job for running Apache Hadoop MapReduce (https://hadoop.apache.org/docs/current/hadoop-mapreduce-client/hadoop-mapreduce-client-core/MapReduceTutorial.html) jobs on Apache Hadoop YARN (https://hadoop.apache.org/docs/r2.7.1/hadoop-yarn/hadoop-yarn-site/YARN.html).',
  },
)

export type HadoopJob = Static<typeof HadoopJobSchema>

export const QueryListSchema = Type.Object(
  {
    queries: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Required. The queries to execute. You do not need to end a query expression with a semicolon. Multiple queries can be specified in one string by separating each with a semicolon. Here is an example of a Dataproc API snippet that uses a QueryList to specify a HiveJob: "hiveJob": { "queryList": { "queries": [ "query1", "query2", "query3;query4", ] } } ',
      }),
    ),
  },
  { ref: 'QueryList', description: 'A list of queries to run on a cluster.' },
)

export type QueryList = Static<typeof QueryListSchema>

export const HiveJobSchema = Type.Object(
  {
    continueOnFailure: Type.Optional(
      Type.Boolean({
        description:
          'Optional. Whether to continue executing queries if a query fails. The default value is false. Setting to true can be useful when executing independent parallel queries.',
      }),
    ),
    jarFileUris: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. HCFS URIs of jar files to add to the CLASSPATH of the Hive server and Hadoop MapReduce (MR) tasks. Can contain Hive SerDes and UDFs.',
      }),
    ),
    properties: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Optional. A mapping of property names and values, used to configure Hive. Properties that conflict with values set by the Dataproc API may be overwritten. Can include properties set in /etc/hadoop/conf/*-site.xml, /etc/hive/conf/hive-site.xml, and classes in user code.',
      }),
    ),
    queryFileUri: Type.Optional(
      Type.String({ description: 'The HCFS URI of the script that contains Hive queries.' }),
    ),
    queryList: Type.Optional(QueryListSchema),
    scriptVariables: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Optional. Mapping of query variable names to values (equivalent to the Hive command: SET name="value";).',
      }),
    ),
  },
  {
    ref: 'HiveJob',
    description:
      'A Dataproc job for running Apache Hive (https://hive.apache.org/) queries on YARN.',
  },
)

export type HiveJob = Static<typeof HiveJobSchema>

export const InjectCredentialsRequestSchema = Type.Object(
  {
    clusterUuid: Type.Optional(Type.String({ description: 'Required. The cluster UUID.' })),
    credentialsCiphertext: Type.Optional(
      Type.String({
        description:
          'Required. The encrypted credentials being injected in to the cluster.The client is responsible for encrypting the credentials in a way that is supported by the cluster.A wrapped value is used here so that the actual contents of the encrypted credentials are not written to audit logs.',
      }),
    ),
  },
  {
    ref: 'InjectCredentialsRequest',
    description: 'A request to inject credentials into a cluster.',
  },
)

export type InjectCredentialsRequest = Static<typeof InjectCredentialsRequestSchema>

export const InstantiateWorkflowTemplateRequestSchema = Type.Object(
  {
    parameters: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Optional. Map from parameter names to values that should be used for those parameters. Values may not exceed 1000 characters.',
      }),
    ),
    requestId: Type.Optional(
      Type.String({
        description:
          'Optional. A tag that prevents multiple concurrent workflow instances with the same tag from running. This mitigates risk of concurrent instances started due to retries.It is recommended to always set this value to a UUID (https://en.wikipedia.org/wiki/Universally_unique_identifier).The tag must contain only letters (a-z, A-Z), numbers (0-9), underscores (_), and hyphens (-). The maximum length is 40 characters.',
      }),
    ),
    version: Type.Optional(
      Type.Integer({
        description:
          'Optional. The version of workflow template to instantiate. If specified, the workflow will be instantiated only if the current version of the workflow template has the supplied version.This option cannot be used to instantiate a previous version of workflow template.',
      }),
    ),
  },
  {
    ref: 'InstantiateWorkflowTemplateRequest',
    description: 'A request to instantiate a workflow template.',
  },
)

export type InstantiateWorkflowTemplateRequest = Static<
  typeof InstantiateWorkflowTemplateRequestSchema
>

export const PigJobSchema = Type.Object(
  {
    continueOnFailure: Type.Optional(
      Type.Boolean({
        description:
          'Optional. Whether to continue executing queries if a query fails. The default value is false. Setting to true can be useful when executing independent parallel queries.',
      }),
    ),
    jarFileUris: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. HCFS URIs of jar files to add to the CLASSPATH of the Pig Client and Hadoop MapReduce (MR) tasks. Can contain Pig UDFs.',
      }),
    ),
    loggingConfig: Type.Optional(LoggingConfigSchema),
    properties: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Optional. A mapping of property names to values, used to configure Pig. Properties that conflict with values set by the Dataproc API may be overwritten. Can include properties set in /etc/hadoop/conf/*-site.xml, /etc/pig/conf/pig.properties, and classes in user code.',
      }),
    ),
    queryFileUri: Type.Optional(
      Type.String({ description: 'The HCFS URI of the script that contains the Pig queries.' }),
    ),
    queryList: Type.Optional(QueryListSchema),
    scriptVariables: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Optional. Mapping of query variable names to values (equivalent to the Pig command: name=[value]).',
      }),
    ),
  },
  {
    ref: 'PigJob',
    description: 'A Dataproc job for running Apache Pig (https://pig.apache.org/) queries on YARN.',
  },
)

export type PigJob = Static<typeof PigJobSchema>

export const JobPlacementSchema = Type.Object(
  {
    clusterLabels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Optional. Cluster labels to identify a cluster where the job will be submitted.',
      }),
    ),
    clusterName: Type.Optional(
      Type.String({
        description: 'Required. The name of the cluster where the job will be submitted.',
      }),
    ),
    clusterUuid: Type.Optional(
      Type.String({
        description:
          'Output only. A cluster UUID generated by the Dataproc service when the job is submitted.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'JobPlacement', description: 'Dataproc job config.' },
)

export type JobPlacement = Static<typeof JobPlacementSchema>

export const PrestoJobSchema = Type.Object(
  {
    clientTags: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Optional. Presto client tags to attach to this query',
      }),
    ),
    continueOnFailure: Type.Optional(
      Type.Boolean({
        description:
          'Optional. Whether to continue executing queries if a query fails. The default value is false. Setting to true can be useful when executing independent parallel queries.',
      }),
    ),
    loggingConfig: Type.Optional(LoggingConfigSchema),
    outputFormat: Type.Optional(
      Type.String({
        description:
          'Optional. The format in which query output will be displayed. See the Presto documentation for supported output formats',
      }),
    ),
    properties: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Optional. A mapping of property names to values. Used to set Presto session properties (https://prestodb.io/docs/current/sql/set-session.html) Equivalent to using the --session flag in the Presto CLI',
      }),
    ),
    queryFileUri: Type.Optional(
      Type.String({ description: 'The HCFS URI of the script that contains SQL queries.' }),
    ),
    queryList: Type.Optional(QueryListSchema),
  },
  {
    ref: 'PrestoJob',
    description:
      'A Dataproc job for running Presto (https://prestosql.io/) queries. IMPORTANT: The Dataproc Presto Optional Component (https://cloud.google.com/dataproc/docs/concepts/components/presto) must be enabled when the cluster is created to submit a Presto job to the cluster.',
  },
)

export type PrestoJob = Static<typeof PrestoJobSchema>

export const PySparkJobSchema = Type.Object(
  {
    archiveUris: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. HCFS URIs of archives to be extracted into the working directory of each executor. Supported file types: .jar, .tar, .tar.gz, .tgz, and .zip.',
      }),
    ),
    args: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. The arguments to pass to the driver. Do not include arguments, such as --conf, that can be set as job properties, since a collision may occur that causes an incorrect job submission.',
      }),
    ),
    fileUris: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. HCFS URIs of files to be placed in the working directory of each executor. Useful for naively parallel tasks.',
      }),
    ),
    jarFileUris: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. HCFS URIs of jar files to add to the CLASSPATHs of the Python driver and tasks.',
      }),
    ),
    loggingConfig: Type.Optional(LoggingConfigSchema),
    mainPythonFileUri: Type.Optional(
      Type.String({
        description:
          'Required. The HCFS URI of the main Python file to use as the driver. Must be a .py file.',
      }),
    ),
    properties: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Optional. A mapping of property names to values, used to configure PySpark. Properties that conflict with values set by the Dataproc API may be overwritten. Can include properties set in /etc/spark/conf/spark-defaults.conf and classes in user code.',
      }),
    ),
    pythonFileUris: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. HCFS file URIs of Python files to pass to the PySpark framework. Supported file types: .py, .egg, and .zip.',
      }),
    ),
  },
  {
    ref: 'PySparkJob',
    description:
      'A Dataproc job for running Apache PySpark (https://spark.apache.org/docs/0.9.0/python-programming-guide.html) applications on YARN.',
  },
)

export type PySparkJob = Static<typeof PySparkJobSchema>

export const JobReferenceSchema = Type.Object(
  {
    jobId: Type.Optional(
      Type.String({
        description:
          'Optional. The job ID, which must be unique within the project.The ID must contain only letters (a-z, A-Z), numbers (0-9), underscores (_), or hyphens (-). The maximum length is 100 characters.If not specified by the caller, the job ID will be provided by the server.',
      }),
    ),
    projectId: Type.Optional(
      Type.String({
        description:
          'Optional. The ID of the Google Cloud Platform project that the job belongs to. If specified, must match the request project ID.',
      }),
    ),
  },
  { ref: 'JobReference', description: 'Encapsulates the full scoping used to reference a job.' },
)

export type JobReference = Static<typeof JobReferenceSchema>

export const JobSchedulingSchema = Type.Object(
  {
    maxFailuresPerHour: Type.Optional(
      Type.Integer({
        description:
          'Optional. Maximum number of times per hour a driver may be restarted as a result of driver exiting with non-zero code before job is reported failed.A job may be reported as thrashing if the driver exits with a non-zero code four times within a 10-minute window.Maximum value is 10.Note: This restartable job option is not supported in Dataproc workflow templates (https://cloud.google.com/dataproc/docs/concepts/workflows/using-workflows#adding_jobs_to_a_template).',
      }),
    ),
    maxFailuresTotal: Type.Optional(
      Type.Integer({
        description:
          'Optional. Maximum total number of times a driver may be restarted as a result of the driver exiting with a non-zero code. After the maximum number is reached, the job will be reported as failed.Maximum value is 240.Note: Currently, this restartable job option is not supported in Dataproc workflow templates (https://cloud.google.com/dataproc/docs/concepts/workflows/using-workflows#adding_jobs_to_a_template).',
      }),
    ),
  },
  { ref: 'JobScheduling', description: 'Job scheduling options.' },
)

export type JobScheduling = Static<typeof JobSchedulingSchema>

export const SparkJobSchema = Type.Object(
  {
    archiveUris: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. HCFS URIs of archives to be extracted into the working directory of each executor. Supported file types: .jar, .tar, .tar.gz, .tgz, and .zip.',
      }),
    ),
    args: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. The arguments to pass to the driver. Do not include arguments, such as --conf, that can be set as job properties, since a collision may occur that causes an incorrect job submission.',
      }),
    ),
    fileUris: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. HCFS URIs of files to be placed in the working directory of each executor. Useful for naively parallel tasks.',
      }),
    ),
    jarFileUris: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. HCFS URIs of jar files to add to the CLASSPATHs of the Spark driver and tasks.',
      }),
    ),
    loggingConfig: Type.Optional(LoggingConfigSchema),
    mainClass: Type.Optional(
      Type.String({
        description:
          "The name of the driver's main class. The jar file that contains the class must be in the default CLASSPATH or specified in jar_file_uris.",
      }),
    ),
    mainJarFileUri: Type.Optional(
      Type.String({ description: 'The HCFS URI of the jar file that contains the main class.' }),
    ),
    properties: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Optional. A mapping of property names to values, used to configure Spark. Properties that conflict with values set by the Dataproc API may be overwritten. Can include properties set in /etc/spark/conf/spark-defaults.conf and classes in user code.',
      }),
    ),
  },
  {
    ref: 'SparkJob',
    description:
      'A Dataproc job for running Apache Spark (https://spark.apache.org/) applications on YARN.',
  },
)

export type SparkJob = Static<typeof SparkJobSchema>

export const SparkRJobSchema = Type.Object(
  {
    archiveUris: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. HCFS URIs of archives to be extracted into the working directory of each executor. Supported file types: .jar, .tar, .tar.gz, .tgz, and .zip.',
      }),
    ),
    args: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. The arguments to pass to the driver. Do not include arguments, such as --conf, that can be set as job properties, since a collision may occur that causes an incorrect job submission.',
      }),
    ),
    fileUris: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. HCFS URIs of files to be placed in the working directory of each executor. Useful for naively parallel tasks.',
      }),
    ),
    loggingConfig: Type.Optional(LoggingConfigSchema),
    mainRFileUri: Type.Optional(
      Type.String({
        description:
          'Required. The HCFS URI of the main R file to use as the driver. Must be a .R file.',
      }),
    ),
    properties: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Optional. A mapping of property names to values, used to configure SparkR. Properties that conflict with values set by the Dataproc API may be overwritten. Can include properties set in /etc/spark/conf/spark-defaults.conf and classes in user code.',
      }),
    ),
  },
  {
    ref: 'SparkRJob',
    description:
      'A Dataproc job for running Apache SparkR (https://spark.apache.org/docs/latest/sparkr.html) applications on YARN.',
  },
)

export type SparkRJob = Static<typeof SparkRJobSchema>

export const SparkSqlJobSchema = Type.Object(
  {
    jarFileUris: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Optional. HCFS URIs of jar files to be added to the Spark CLASSPATH.',
      }),
    ),
    loggingConfig: Type.Optional(LoggingConfigSchema),
    properties: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          "Optional. A mapping of property names to values, used to configure Spark SQL's SparkConf. Properties that conflict with values set by the Dataproc API may be overwritten.",
      }),
    ),
    queryFileUri: Type.Optional(
      Type.String({ description: 'The HCFS URI of the script that contains SQL queries.' }),
    ),
    queryList: Type.Optional(QueryListSchema),
    scriptVariables: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Optional. Mapping of query variable names to values (equivalent to the Spark SQL command: SET name="value";).',
      }),
    ),
  },
  {
    ref: 'SparkSqlJob',
    description:
      'A Dataproc job for running Apache Spark SQL (https://spark.apache.org/sql/) queries.',
  },
)

export type SparkSqlJob = Static<typeof SparkSqlJobSchema>

export const JobStatusSchema = Type.Object(
  {
    details: Type.Optional(
      Type.String({
        description:
          'Optional. Output only. Job state details, such as an error description if the state is ERROR.',
        readOnly: true,
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('PENDING'),
          Type.Literal('SETUP_DONE'),
          Type.Literal('RUNNING'),
          Type.Literal('CANCEL_PENDING'),
          Type.Literal('CANCEL_STARTED'),
          Type.Literal('CANCELLED'),
          Type.Literal('DONE'),
          Type.Literal('ERROR'),
          Type.Literal('ATTEMPT_FAILURE'),
        ],
        {
          description: 'Output only. A state message specifying the overall job state.',
          readOnly: true,
        },
      ),
    ),
    stateStartTime: Type.Optional(
      Type.String({
        description: 'Output only. The time when this state was entered.',
        readOnly: true,
      }),
    ),
    substate: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('SUBMITTED'),
          Type.Literal('QUEUED'),
          Type.Literal('STALE_STATUS'),
        ],
        {
          description:
            'Output only. Additional state information, which includes status reported by the agent.',
          readOnly: true,
        },
      ),
    ),
  },
  { ref: 'JobStatus', description: 'Dataproc job status.' },
)

export type JobStatus = Static<typeof JobStatusSchema>

export const TrinoJobSchema = Type.Object(
  {
    clientTags: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Optional. Trino client tags to attach to this query',
      }),
    ),
    continueOnFailure: Type.Optional(
      Type.Boolean({
        description:
          'Optional. Whether to continue executing queries if a query fails. The default value is false. Setting to true can be useful when executing independent parallel queries.',
      }),
    ),
    loggingConfig: Type.Optional(LoggingConfigSchema),
    outputFormat: Type.Optional(
      Type.String({
        description:
          'Optional. The format in which query output will be displayed. See the Trino documentation for supported output formats',
      }),
    ),
    properties: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Optional. A mapping of property names to values. Used to set Trino session properties (https://trino.io/docs/current/sql/set-session.html) Equivalent to using the --session flag in the Trino CLI',
      }),
    ),
    queryFileUri: Type.Optional(
      Type.String({ description: 'The HCFS URI of the script that contains SQL queries.' }),
    ),
    queryList: Type.Optional(QueryListSchema),
  },
  {
    ref: 'TrinoJob',
    description:
      'A Dataproc job for running Trino (https://trino.io/) queries. IMPORTANT: The Dataproc Trino Optional Component (https://cloud.google.com/dataproc/docs/concepts/components/trino) must be enabled when the cluster is created to submit a Trino job to the cluster.',
  },
)

export type TrinoJob = Static<typeof TrinoJobSchema>

export const YarnApplicationSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Required. The application name.' })),
    progress: Type.Optional(
      Type.Number({
        description: 'Required. The numerical progress of the application, from 1 to 100.',
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('NEW'),
          Type.Literal('NEW_SAVING'),
          Type.Literal('SUBMITTED'),
          Type.Literal('ACCEPTED'),
          Type.Literal('RUNNING'),
          Type.Literal('FINISHED'),
          Type.Literal('FAILED'),
          Type.Literal('KILLED'),
        ],
        { description: 'Required. The application state.' },
      ),
    ),
    trackingUrl: Type.Optional(
      Type.String({
        description:
          'Optional. The HTTP URL of the ApplicationMaster, HistoryServer, or TimelineServer that provides application-specific information. The URL uses the internal hostname, and requires a proxy server for resolution and, possibly, access.',
      }),
    ),
  },
  {
    ref: 'YarnApplication',
    description:
      'A YARN application created by a job. Application information is a subset of org.apache.hadoop.yarn.proto.YarnProtos.ApplicationReportProto.Beta Feature: This report is available for testing purposes only. It may be changed before final release.',
  },
)

export type YarnApplication = Static<typeof YarnApplicationSchema>

export const JobSchema = Type.Object(
  {
    done: Type.Optional(
      Type.Boolean({
        description:
          'Output only. Indicates whether the job is completed. If the value is false, the job is still in progress. If true, the job is completed, and status.state field will indicate if it was successful, failed, or cancelled.',
        readOnly: true,
      }),
    ),
    driverControlFilesUri: Type.Optional(
      Type.String({
        description:
          'Output only. If present, the location of miscellaneous control files which may be used as part of job setup and handling. If not present, control files may be placed in the same location as driver_output_uri.',
        readOnly: true,
      }),
    ),
    driverOutputResourceUri: Type.Optional(
      Type.String({
        description:
          "Output only. A URI pointing to the location of the stdout of the job's driver program.",
        readOnly: true,
      }),
    ),
    driverSchedulingConfig: Type.Optional(DriverSchedulingConfigSchema),
    hadoopJob: Type.Optional(HadoopJobSchema),
    hiveJob: Type.Optional(HiveJobSchema),
    jobUuid: Type.Optional(
      Type.String({
        description:
          'Output only. A UUID that uniquely identifies a job within the project over time. This is in contrast to a user-settable reference.job_id that may be reused over time.',
        readOnly: true,
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Optional. The labels to associate with this job. Label keys must contain 1 to 63 characters, and must conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt). Label values may be empty, but, if present, must contain 1 to 63 characters, and must conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt). No more than 32 labels can be associated with a job.',
      }),
    ),
    pigJob: Type.Optional(PigJobSchema),
    placement: Type.Optional(JobPlacementSchema),
    prestoJob: Type.Optional(PrestoJobSchema),
    pysparkJob: Type.Optional(PySparkJobSchema),
    reference: Type.Optional(JobReferenceSchema),
    scheduling: Type.Optional(JobSchedulingSchema),
    sparkJob: Type.Optional(SparkJobSchema),
    sparkRJob: Type.Optional(SparkRJobSchema),
    sparkSqlJob: Type.Optional(SparkSqlJobSchema),
    status: Type.Optional(JobStatusSchema),
    statusHistory: Type.Optional(
      Type.Array(JobStatusSchema, {
        description: 'Output only. The previous job status.',
        readOnly: true,
      }),
    ),
    trinoJob: Type.Optional(TrinoJobSchema),
    yarnApplications: Type.Optional(
      Type.Array(YarnApplicationSchema, {
        description:
          'Output only. The collection of YARN applications spun up by this job.Beta Feature: This report is available for testing purposes only. It may be changed before final release.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'Job', description: 'A Dataproc job resource.' },
)

export type Job = Static<typeof JobSchema>

export const JobMetadataSchema = Type.Object(
  {
    jobId: Type.Optional(Type.String({ description: 'Output only. The job id.', readOnly: true })),
    operationType: Type.Optional(
      Type.String({ description: 'Output only. Operation type.', readOnly: true }),
    ),
    startTime: Type.Optional(
      Type.String({ description: 'Output only. Job submission time.', readOnly: true }),
    ),
    status: Type.Optional(JobStatusSchema),
  },
  { ref: 'JobMetadata', description: 'Job Operation metadata.' },
)

export type JobMetadata = Static<typeof JobMetadataSchema>

export const ListAutoscalingPoliciesResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Output only. This token is included in the response if there are more results to fetch.',
        readOnly: true,
      }),
    ),
    policies: Type.Optional(
      Type.Array(AutoscalingPolicySchema, {
        description: 'Output only. Autoscaling policies list.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'ListAutoscalingPoliciesResponse',
    description: 'A response to a request to list autoscaling policies in a project.',
  },
)

export type ListAutoscalingPoliciesResponse = Static<typeof ListAutoscalingPoliciesResponseSchema>

export const ListBatchesResponseSchema = Type.Object(
  {
    batches: Type.Optional(
      Type.Array(BatchSchema, { description: 'The batches from the specified collection.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token, which can be sent as page_token to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
  },
  { ref: 'ListBatchesResponse', description: 'A list of batch workloads.' },
)

export type ListBatchesResponse = Static<typeof ListBatchesResponseSchema>

export const ListClustersResponseSchema = Type.Object(
  {
    clusters: Type.Optional(
      Type.Array(ClusterSchema, {
        description: 'Output only. The clusters in the project.',
        readOnly: true,
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Output only. This token is included in the response if there are more results to fetch. To fetch additional results, provide this value as the page_token in a subsequent ListClustersRequest.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'ListClustersResponse', description: 'The list of all clusters in a project.' },
)

export type ListClustersResponse = Static<typeof ListClustersResponseSchema>

export const ListJobsResponseSchema = Type.Object(
  {
    jobs: Type.Optional(
      Type.Array(JobSchema, { description: 'Output only. Jobs list.', readOnly: true }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Optional. This token is included in the response if there are more results to fetch. To fetch additional results, provide this value as the page_token in a subsequent ListJobsRequest.',
      }),
    ),
  },
  { ref: 'ListJobsResponse', description: 'A list of jobs in a project.' },
)

export type ListJobsResponse = Static<typeof ListJobsResponseSchema>

export const StatusSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Integer({
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: Type.Optional(
      Type.Array(
        Type.Record(
          Type.String(),
          Type.Any({
            description: 'Properties of the object. Contains field @type with type URL.',
          }),
        ),
        {
          description:
            'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
        },
      ),
    ),
    message: Type.Optional(
      Type.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    ref: 'Status',
    description:
      'The Status type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by gRPC (https://github.com/grpc). Each Status message contains three pieces of data: error code, error message, and error details.You can find out more about this error model and how to work with it in the API Design Guide (https://cloud.google.com/apis/design/errors).',
  },
)

export type Status = Static<typeof StatusSchema>

export const OperationSchema = Type.Object(
  {
    done: Type.Optional(
      Type.Boolean({
        description:
          'If the value is false, it means the operation is still in progress. If true, the operation is completed, and either error or response is available.',
      }),
    ),
    error: Type.Optional(StatusSchema),
    metadata: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the name should be a resource name ending with operations/{unique_id}.',
      }),
    ),
    response: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'The normal response of the operation in case of success. If the original method returns no data on success, such as Delete, the response is google.protobuf.Empty. If the original method is standard Get/Create/Update, the response should be the resource. For other methods, the response should have the type XxxResponse, where Xxx is the original method name. For example, if the original method name is TakeSnapshot(), the inferred response type is TakeSnapshotResponse.',
        },
      ),
    ),
  },
  {
    ref: 'Operation',
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export type Operation = Static<typeof OperationSchema>

export const ListOperationsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'The standard List next-page token.' }),
    ),
    operations: Type.Optional(
      Type.Array(OperationSchema, {
        description: 'A list of operations that matches the specified filter in the request.',
      }),
    ),
  },
  {
    ref: 'ListOperationsResponse',
    description: 'The response message for Operations.ListOperations.',
  },
)

export type ListOperationsResponse = Static<typeof ListOperationsResponseSchema>

export const OrderedJobSchema = Type.Object(
  {
    hadoopJob: Type.Optional(HadoopJobSchema),
    hiveJob: Type.Optional(HiveJobSchema),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Optional. The labels to associate with this job.Label keys must be between 1 and 63 characters long, and must conform to the following regular expression: \\p{Ll}\\p{Lo}{0,62}Label values must be between 1 and 63 characters long, and must conform to the following regular expression: \\p{Ll}\\p{Lo}\\p{N}_-{0,63}No more than 32 labels can be associated with a given job.',
      }),
    ),
    pigJob: Type.Optional(PigJobSchema),
    prerequisiteStepIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. The optional list of prerequisite job step_ids. If not specified, the job will start at the beginning of workflow.',
      }),
    ),
    prestoJob: Type.Optional(PrestoJobSchema),
    pysparkJob: Type.Optional(PySparkJobSchema),
    scheduling: Type.Optional(JobSchedulingSchema),
    sparkJob: Type.Optional(SparkJobSchema),
    sparkRJob: Type.Optional(SparkRJobSchema),
    sparkSqlJob: Type.Optional(SparkSqlJobSchema),
    stepId: Type.Optional(
      Type.String({
        description:
          'Required. The step id. The id must be unique among all jobs within the template.The step id is used as prefix for job id, as job goog-dataproc-workflow-step-id label, and in prerequisiteStepIds field from other steps.The id must contain only letters (a-z, A-Z), numbers (0-9), underscores (_), and hyphens (-). Cannot begin or end with underscore or hyphen. Must consist of between 3 and 50 characters.',
      }),
    ),
    trinoJob: Type.Optional(TrinoJobSchema),
  },
  { ref: 'OrderedJob', description: 'A job executed by the workflow.' },
)

export type OrderedJob = Static<typeof OrderedJobSchema>

export const RegexValidationSchema = Type.Object(
  {
    regexes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "Required. RE2 regular expressions used to validate the parameter's value. The value must match the regex in its entirety (substring matches are not sufficient).",
      }),
    ),
  },
  { ref: 'RegexValidation', description: 'Validation based on regular expressions.' },
)

export type RegexValidation = Static<typeof RegexValidationSchema>

export const ValueValidationSchema = Type.Object(
  {
    values: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Required. List of allowed values for the parameter.',
      }),
    ),
  },
  { ref: 'ValueValidation', description: 'Validation based on a list of allowed values.' },
)

export type ValueValidation = Static<typeof ValueValidationSchema>

export const ParameterValidationSchema = Type.Object(
  { regex: Type.Optional(RegexValidationSchema), values: Type.Optional(ValueValidationSchema) },
  { ref: 'ParameterValidation', description: 'Configuration for parameter validation.' },
)

export type ParameterValidation = Static<typeof ParameterValidationSchema>

export const TemplateParameterSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description:
          'Optional. Brief description of the parameter. Must not exceed 1024 characters.',
      }),
    ),
    fields: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "Required. Paths to all fields that the parameter replaces. A field is allowed to appear in at most one parameter's list of field paths.A field path is similar in syntax to a google.protobuf.FieldMask. For example, a field path that references the zone field of a workflow template's cluster selector would be specified as placement.clusterSelector.zone.Also, field paths can reference fields using the following syntax: Values in maps can be referenced by key: labels'key' placement.clusterSelector.clusterLabels'key' placement.managedCluster.labels'key' placement.clusterSelector.clusterLabels'key' jobs'step-id'.labels'key' Jobs in the jobs list can be referenced by step-id: jobs'step-id'.hadoopJob.mainJarFileUri jobs'step-id'.hiveJob.queryFileUri jobs'step-id'.pySparkJob.mainPythonFileUri jobs'step-id'.hadoopJob.jarFileUris0 jobs'step-id'.hadoopJob.archiveUris0 jobs'step-id'.hadoopJob.fileUris0 jobs'step-id'.pySparkJob.pythonFileUris0 Items in repeated fields can be referenced by a zero-based index: jobs'step-id'.sparkJob.args0 Other examples: jobs'step-id'.hadoopJob.properties'key' jobs'step-id'.hadoopJob.args0 jobs'step-id'.hiveJob.scriptVariables'key' jobs'step-id'.hadoopJob.mainJarFileUri placement.clusterSelector.zoneIt may not be possible to parameterize maps and repeated fields in their entirety since only individual map values and individual items in repeated fields can be referenced. For example, the following field paths are invalid: placement.clusterSelector.clusterLabels jobs'step-id'.sparkJob.args",
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Required. Parameter name. The parameter name is used as the key, and paired with the parameter value, which are passed to the template when the template is instantiated. The name must contain only capital letters (A-Z), numbers (0-9), and underscores (_), and must not start with a number. The maximum length is 40 characters.',
      }),
    ),
    validation: Type.Optional(ParameterValidationSchema),
  },
  {
    ref: 'TemplateParameter',
    description:
      'A configurable parameter that replaces one or more fields in the template. Parameterizable fields: - Labels - File uris - Job properties - Job arguments - Script variables - Main class (in HadoopJob and SparkJob) - Zone (in ClusterSelector)',
  },
)

export type TemplateParameter = Static<typeof TemplateParameterSchema>

export const ManagedClusterSchema = Type.Object(
  {
    clusterName: Type.Optional(
      Type.String({
        description:
          'Required. The cluster name prefix. A unique cluster name will be formed by appending a random suffix.The name must contain only lower-case letters (a-z), numbers (0-9), and hyphens (-). Must begin with a letter. Cannot begin or end with hyphen. Must consist of between 2 and 35 characters.',
      }),
    ),
    config: Type.Optional(ClusterConfigSchema),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Optional. The labels to associate with this cluster.Label keys must be between 1 and 63 characters long, and must conform to the following PCRE regular expression: \\p{Ll}\\p{Lo}{0,62}Label values must be between 1 and 63 characters long, and must conform to the following PCRE regular expression: \\p{Ll}\\p{Lo}\\p{N}_-{0,63}No more than 32 labels can be associated with a given cluster.',
      }),
    ),
  },
  { ref: 'ManagedCluster', description: 'Cluster that is managed by the workflow.' },
)

export type ManagedCluster = Static<typeof ManagedClusterSchema>

export const WorkflowTemplatePlacementSchema = Type.Object(
  {
    clusterSelector: Type.Optional(ClusterSelectorSchema),
    managedCluster: Type.Optional(ManagedClusterSchema),
  },
  {
    ref: 'WorkflowTemplatePlacement',
    description:
      'Specifies workflow execution target.Either managed_cluster or cluster_selector is required.',
  },
)

export type WorkflowTemplatePlacement = Static<typeof WorkflowTemplatePlacementSchema>

export const WorkflowTemplateSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({ description: 'Output only. The time template was created.', readOnly: true }),
    ),
    dagTimeout: Type.Optional(
      Type.String({
        description:
          'Optional. Timeout duration for the DAG of jobs, expressed in seconds (see JSON representation of duration (https://developers.google.com/protocol-buffers/docs/proto3#json)). The timeout duration must be from 10 minutes ("600s") to 24 hours ("86400s"). The timer begins when the first job is submitted. If the workflow is running at the end of the timeout period, any remaining jobs are cancelled, the workflow is ended, and if the workflow was running on a managed cluster, the cluster is deleted.',
      }),
    ),
    id: Type.Optional(Type.String()),
    jobs: Type.Optional(
      Type.Array(OrderedJobSchema, {
        description: 'Required. The Directed Acyclic Graph of Jobs to submit.',
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Optional. The labels to associate with this template. These labels will be propagated to all jobs and clusters created by the workflow instance.Label keys must contain 1 to 63 characters, and must conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt).Label values may be empty, but, if present, must contain 1 to 63 characters, and must conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt).No more than 32 labels can be associated with a template.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. The resource name of the workflow template, as described in https://cloud.google.com/apis/design/resource_names. For projects.regions.workflowTemplates, the resource name of the template has the following format: projects/{project_id}/regions/{region}/workflowTemplates/{template_id} For projects.locations.workflowTemplates, the resource name of the template has the following format: projects/{project_id}/locations/{location}/workflowTemplates/{template_id}',
        readOnly: true,
      }),
    ),
    parameters: Type.Optional(
      Type.Array(TemplateParameterSchema, {
        description:
          'Optional. Template parameters whose values are substituted into the template. Values for parameters must be provided when the template is instantiated.',
      }),
    ),
    placement: Type.Optional(WorkflowTemplatePlacementSchema),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. The time template was last updated.',
        readOnly: true,
      }),
    ),
    version: Type.Optional(
      Type.Integer({
        description:
          'Optional. Used to perform a consistent read-modify-write.This field should be left blank for a CreateWorkflowTemplate request. It is required for an UpdateWorkflowTemplate request, and must match the current server version. A typical update template flow would fetch the current template with a GetWorkflowTemplate request, which will return the current template with the version field filled in with the current server version. The user updates other fields in the template, then returns it as part of the UpdateWorkflowTemplate request.',
      }),
    ),
  },
  { ref: 'WorkflowTemplate', description: 'A Dataproc workflow template resource.' },
)

export type WorkflowTemplate = Static<typeof WorkflowTemplateSchema>

export const ListWorkflowTemplatesResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Output only. This token is included in the response if there are more results to fetch. To fetch additional results, provide this value as the page_token in a subsequent ListWorkflowTemplatesRequest.',
        readOnly: true,
      }),
    ),
    templates: Type.Optional(
      Type.Array(WorkflowTemplateSchema, {
        description: 'Output only. WorkflowTemplates list.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'ListWorkflowTemplatesResponse',
    description: 'A response to a request to list workflow templates in a project.',
  },
)

export type ListWorkflowTemplatesResponse = Static<typeof ListWorkflowTemplatesResponseSchema>

export const NodeGroupOperationMetadataSchema = Type.Object(
  {
    clusterUuid: Type.Optional(
      Type.String({
        description: 'Output only. Cluster UUID associated with the node group operation.',
        readOnly: true,
      }),
    ),
    description: Type.Optional(
      Type.String({ description: 'Output only. Short description of operation.', readOnly: true }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Output only. Labels associated with the operation.',
        readOnly: true,
      }),
    ),
    nodeGroupId: Type.Optional(
      Type.String({ description: 'Output only. Node group ID for the operation.', readOnly: true }),
    ),
    operationType: Type.Optional(
      Type.Union(
        [
          Type.Literal('NODE_GROUP_OPERATION_TYPE_UNSPECIFIED'),
          Type.Literal('CREATE'),
          Type.Literal('UPDATE'),
          Type.Literal('DELETE'),
          Type.Literal('RESIZE'),
        ],
        { description: 'The operation type.' },
      ),
    ),
    status: Type.Optional(ClusterOperationStatusSchema),
    statusHistory: Type.Optional(
      Type.Array(ClusterOperationStatusSchema, {
        description: 'Output only. The previous operation status.',
        readOnly: true,
      }),
    ),
    warnings: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Output only. Errors encountered during operation execution.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'NodeGroupOperationMetadata',
    description: 'Metadata describing the node group operation.',
  },
)

export type NodeGroupOperationMetadata = Static<typeof NodeGroupOperationMetadataSchema>

export const NodePoolSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description:
          'Required. A unique id of the node pool. Primary and Secondary workers can be specified using special reserved ids PRIMARY_WORKER_POOL and SECONDARY_WORKER_POOL respectively. Aux node pools can be referenced using corresponding pool id.',
      }),
    ),
    instanceNames: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Name of instances to be repaired. These instances must belong to specified node pool.',
      }),
    ),
    repairAction: Type.Optional(
      Type.Union([Type.Literal('REPAIR_ACTION_UNSPECIFIED'), Type.Literal('DELETE')], {
        description: 'Required. Repair action to take on specified resources of the node pool.',
      }),
    ),
  },
  { ref: 'NodePool', description: 'indicating a list of workers of same type' },
)

export type NodePool = Static<typeof NodePoolSchema>

export const PolicySchema = Type.Object(
  {
    bindings: Type.Optional(
      Type.Array(BindingSchema, {
        description:
          'Associates a list of members, or principals, with a role. Optionally, may specify a condition that determines how and when the bindings are applied. Each of the bindings must contain at least one principal.The bindings in a Policy can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the bindings grant 50 different roles to user:alice@example.com, and not to any other principal, then you can add another 1,450 principals to the bindings in the Policy.',
      }),
    ),
    etag: Type.Optional(
      Type.String({
        description:
          'etag is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the etag in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An etag is returned in the response to getIamPolicy, and systems are expected to put that etag in the request to setIamPolicy to ensure that their change will be applied to the same version of the policy.Important: If you use IAM Conditions, you must include the etag field whenever you call setIamPolicy. If you omit this field, then IAM allows you to overwrite a version 3 policy with a version 1 policy, and all of the conditions in the version 3 policy are lost.',
      }),
    ),
    version: Type.Optional(
      Type.Integer({
        description:
          'Specifies the format of the policy.Valid values are 0, 1, and 3. Requests that specify an invalid value are rejected.Any operation that affects conditional role bindings must specify version 3. This requirement applies to the following operations: Getting a policy that includes a conditional role binding Adding a conditional role binding to a policy Changing a conditional role binding in a policy Removing any role binding, with or without a condition, from a policy that includes conditionsImportant: If you use IAM Conditions, you must include the etag field whenever you call setIamPolicy. If you omit this field, then IAM allows you to overwrite a version 3 policy with a version 1 policy, and all of the conditions in the version 3 policy are lost.If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset.To learn which resources support conditions in their IAM policies, see the IAM documentation (https://cloud.google.com/iam/help/conditions/resource-policies).',
      }),
    ),
  },
  {
    ref: 'Policy',
    description:
      'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources.A Policy is a collection of bindings. A binding binds one or more members, or principals, to a single role. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A role is a named list of permissions; each role can be an IAM predefined role or a user-created custom role.For some types of Google Cloud resources, a binding can also specify a condition, which is a logical expression that allows access to a resource only if the expression evaluates to true. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the IAM documentation (https://cloud.google.com/iam/help/conditions/resource-policies).JSON example: { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } YAML example: bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the IAM documentation (https://cloud.google.com/iam/docs/).',
  },
)

export type Policy = Static<typeof PolicySchema>

export const RepairClusterRequestSchema = Type.Object(
  {
    clusterUuid: Type.Optional(
      Type.String({
        description:
          'Optional. Specifying the cluster_uuid means the RPC will fail (with error NOT_FOUND) if a cluster with the specified UUID does not exist.',
      }),
    ),
    gracefulDecommissionTimeout: Type.Optional(
      Type.String({
        description:
          'Optional. Timeout for graceful YARN decommissioning. Graceful decommissioning facilitates the removal of cluster nodes without interrupting jobs in progress. The timeout specifies the amount of time to wait for jobs finish before forcefully removing nodes. The default timeout is 0 for forceful decommissioning, and the maximum timeout period is 1 day. (see JSON Mapping—Duration (https://developers.google.com/protocol-buffers/docs/proto3#json)).graceful_decommission_timeout is supported in Dataproc image versions 1.2+.',
      }),
    ),
    nodePools: Type.Optional(
      Type.Array(NodePoolSchema, {
        description:
          'Optional. Node pools and corresponding repair action to be taken. All node pools should be unique in this request. i.e. Multiple entries for the same node pool id are not allowed.',
      }),
    ),
    parentOperationId: Type.Optional(
      Type.String({
        description: 'Optional. operation id of the parent operation sending the repair request',
      }),
    ),
    requestId: Type.Optional(
      Type.String({
        description:
          'Optional. A unique ID used to identify the request. If the server receives two RepairClusterRequests with the same ID, the second request is ignored, and the first google.longrunning.Operation created and stored in the backend is returned.Recommendation: Set this value to a UUID (https://en.wikipedia.org/wiki/Universally_unique_identifier).The ID must contain only letters (a-z, A-Z), numbers (0-9), underscores (_), and hyphens (-). The maximum length is 40 characters.',
      }),
    ),
  },
  { ref: 'RepairClusterRequest', description: 'A request to repair a cluster.' },
)

export type RepairClusterRequest = Static<typeof RepairClusterRequestSchema>

export const ResizeNodeGroupRequestSchema = Type.Object(
  {
    gracefulDecommissionTimeout: Type.Optional(
      Type.String({
        description:
          'Optional. Timeout for graceful YARN decommissioning. Graceful decommissioning (https://cloud.google.com/dataproc/docs/concepts/configuring-clusters/scaling-clusters#graceful_decommissioning) allows the removal of nodes from the Compute Engine node group without interrupting jobs in progress. This timeout specifies how long to wait for jobs in progress to finish before forcefully removing nodes (and potentially interrupting jobs). Default timeout is 0 (for forceful decommission), and the maximum allowed timeout is 1 day. (see JSON representation of Duration (https://developers.google.com/protocol-buffers/docs/proto3#json)).Only supported on Dataproc image versions 1.2 and higher.',
      }),
    ),
    requestId: Type.Optional(
      Type.String({
        description:
          'Optional. A unique ID used to identify the request. If the server receives two ResizeNodeGroupRequest (https://cloud.google.com/dataproc/docs/reference/rpc/google.cloud.dataproc.v1#google.cloud.dataproc.v1.ResizeNodeGroupRequests) with the same ID, the second request is ignored and the first google.longrunning.Operation created and stored in the backend is returned.Recommendation: Set this value to a UUID (https://en.wikipedia.org/wiki/Universally_unique_identifier).The ID must contain only letters (a-z, A-Z), numbers (0-9), underscores (_), and hyphens (-). The maximum length is 40 characters.',
      }),
    ),
    size: Type.Optional(
      Type.Integer({
        description:
          'Required. The number of running instances for the node group to maintain. The group adds or removes instances to maintain the number of instances specified by this parameter.',
      }),
    ),
  },
  { ref: 'ResizeNodeGroupRequest', description: 'A request to resize a node group.' },
)

export type ResizeNodeGroupRequest = Static<typeof ResizeNodeGroupRequestSchema>

export const SessionOperationMetadataSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({ description: 'The time when the operation was created.' }),
    ),
    description: Type.Optional(Type.String({ description: 'Short description of the operation.' })),
    doneTime: Type.Optional(
      Type.String({ description: 'The time when the operation was finished.' }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Labels associated with the operation.',
      }),
    ),
    operationType: Type.Optional(
      Type.Union(
        [
          Type.Literal('SESSION_OPERATION_TYPE_UNSPECIFIED'),
          Type.Literal('CREATE'),
          Type.Literal('TERMINATE'),
          Type.Literal('DELETE'),
        ],
        { description: 'The operation type.' },
      ),
    ),
    session: Type.Optional(Type.String({ description: 'Name of the session for the operation.' })),
    sessionUuid: Type.Optional(Type.String({ description: 'Session UUID for the operation.' })),
    warnings: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Warnings encountered during operation execution.',
      }),
    ),
  },
  { ref: 'SessionOperationMetadata', description: 'Metadata describing the Session operation.' },
)

export type SessionOperationMetadata = Static<typeof SessionOperationMetadataSchema>

export const SetIamPolicyRequestSchema = Type.Object(
  { policy: Type.Optional(PolicySchema) },
  { ref: 'SetIamPolicyRequest', description: 'Request message for SetIamPolicy method.' },
)

export type SetIamPolicyRequest = Static<typeof SetIamPolicyRequestSchema>

export const StartClusterRequestSchema = Type.Object(
  {
    clusterUuid: Type.Optional(
      Type.String({
        description:
          'Optional. Specifying the cluster_uuid means the RPC will fail (with error NOT_FOUND) if a cluster with the specified UUID does not exist.',
      }),
    ),
    requestId: Type.Optional(
      Type.String({
        description:
          'Optional. A unique ID used to identify the request. If the server receives two StartClusterRequest (https://cloud.google.com/dataproc/docs/reference/rpc/google.cloud.dataproc.v1#google.cloud.dataproc.v1.StartClusterRequest)s with the same id, then the second request will be ignored and the first google.longrunning.Operation created and stored in the backend is returned.Recommendation: Set this value to a UUID (https://en.wikipedia.org/wiki/Universally_unique_identifier).The ID must contain only letters (a-z, A-Z), numbers (0-9), underscores (_), and hyphens (-). The maximum length is 40 characters.',
      }),
    ),
  },
  { ref: 'StartClusterRequest', description: 'A request to start a cluster.' },
)

export type StartClusterRequest = Static<typeof StartClusterRequestSchema>

export const StopClusterRequestSchema = Type.Object(
  {
    clusterUuid: Type.Optional(
      Type.String({
        description:
          'Optional. Specifying the cluster_uuid means the RPC will fail (with error NOT_FOUND) if a cluster with the specified UUID does not exist.',
      }),
    ),
    requestId: Type.Optional(
      Type.String({
        description:
          'Optional. A unique ID used to identify the request. If the server receives two StopClusterRequest (https://cloud.google.com/dataproc/docs/reference/rpc/google.cloud.dataproc.v1#google.cloud.dataproc.v1.StopClusterRequest)s with the same id, then the second request will be ignored and the first google.longrunning.Operation created and stored in the backend is returned.Recommendation: Set this value to a UUID (https://en.wikipedia.org/wiki/Universally_unique_identifier).The ID must contain only letters (a-z, A-Z), numbers (0-9), underscores (_), and hyphens (-). The maximum length is 40 characters.',
      }),
    ),
  },
  { ref: 'StopClusterRequest', description: 'A request to stop a cluster.' },
)

export type StopClusterRequest = Static<typeof StopClusterRequestSchema>

export const SubmitJobRequestSchema = Type.Object(
  {
    job: Type.Optional(JobSchema),
    requestId: Type.Optional(
      Type.String({
        description:
          'Optional. A unique id used to identify the request. If the server receives two SubmitJobRequest (https://cloud.google.com/dataproc/docs/reference/rpc/google.cloud.dataproc.v1#google.cloud.dataproc.v1.SubmitJobRequest)s with the same id, then the second request will be ignored and the first Job created and stored in the backend is returned.It is recommended to always set this value to a UUID (https://en.wikipedia.org/wiki/Universally_unique_identifier).The id must contain only letters (a-z, A-Z), numbers (0-9), underscores (_), and hyphens (-). The maximum length is 40 characters.',
      }),
    ),
  },
  { ref: 'SubmitJobRequest', description: 'A request to submit a job.' },
)

export type SubmitJobRequest = Static<typeof SubmitJobRequestSchema>

export const TestIamPermissionsRequestSchema = Type.Object(
  {
    permissions: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The set of permissions to check for the resource. Permissions with wildcards (such as * or storage.*) are not allowed. For more information see IAM Overview (https://cloud.google.com/iam/docs/overview#permissions).',
      }),
    ),
  },
  {
    ref: 'TestIamPermissionsRequest',
    description: 'Request message for TestIamPermissions method.',
  },
)

export type TestIamPermissionsRequest = Static<typeof TestIamPermissionsRequestSchema>

export const TestIamPermissionsResponseSchema = Type.Object(
  {
    permissions: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A subset of TestPermissionsRequest.permissions that the caller is allowed.',
      }),
    ),
  },
  {
    ref: 'TestIamPermissionsResponse',
    description: 'Response message for TestIamPermissions method.',
  },
)

export type TestIamPermissionsResponse = Static<typeof TestIamPermissionsResponseSchema>

export const WorkflowNodeSchema = Type.Object(
  {
    error: Type.Optional(
      Type.String({ description: 'Output only. The error detail.', readOnly: true }),
    ),
    jobId: Type.Optional(
      Type.String({
        description: 'Output only. The job id; populated after the node enters RUNNING state.',
        readOnly: true,
      }),
    ),
    prerequisiteStepIds: Type.Optional(
      Type.Array(Type.String(), {
        description: "Output only. Node's prerequisite nodes.",
        readOnly: true,
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('NODE_STATE_UNSPECIFIED'),
          Type.Literal('BLOCKED'),
          Type.Literal('RUNNABLE'),
          Type.Literal('RUNNING'),
          Type.Literal('COMPLETED'),
          Type.Literal('FAILED'),
        ],
        { description: 'Output only. The node state.', readOnly: true },
      ),
    ),
    stepId: Type.Optional(
      Type.String({ description: 'Output only. The name of the node.', readOnly: true }),
    ),
  },
  { ref: 'WorkflowNode', description: 'The workflow node.' },
)

export type WorkflowNode = Static<typeof WorkflowNodeSchema>

export const WorkflowGraphSchema = Type.Object(
  {
    nodes: Type.Optional(
      Type.Array(WorkflowNodeSchema, {
        description: 'Output only. The workflow nodes.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'WorkflowGraph', description: 'The workflow graph.' },
)

export type WorkflowGraph = Static<typeof WorkflowGraphSchema>

export const WorkflowMetadataSchema = Type.Object(
  {
    clusterName: Type.Optional(
      Type.String({ description: 'Output only. The name of the target cluster.', readOnly: true }),
    ),
    clusterUuid: Type.Optional(
      Type.String({ description: 'Output only. The UUID of target cluster.', readOnly: true }),
    ),
    createCluster: Type.Optional(ClusterOperationSchema),
    dagEndTime: Type.Optional(
      Type.String({
        description:
          'Output only. DAG end time, only set for workflows with dag_timeout when DAG ends.',
        readOnly: true,
      }),
    ),
    dagStartTime: Type.Optional(
      Type.String({
        description:
          'Output only. DAG start time, only set for workflows with dag_timeout when DAG begins.',
        readOnly: true,
      }),
    ),
    dagTimeout: Type.Optional(
      Type.String({
        description:
          'Output only. The timeout duration for the DAG of jobs, expressed in seconds (see JSON representation of duration (https://developers.google.com/protocol-buffers/docs/proto3#json)).',
        readOnly: true,
      }),
    ),
    deleteCluster: Type.Optional(ClusterOperationSchema),
    endTime: Type.Optional(
      Type.String({ description: 'Output only. Workflow end time.', readOnly: true }),
    ),
    graph: Type.Optional(WorkflowGraphSchema),
    parameters: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Map from parameter names to values that were used for those parameters.',
      }),
    ),
    startTime: Type.Optional(
      Type.String({ description: 'Output only. Workflow start time.', readOnly: true }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('PENDING'),
          Type.Literal('RUNNING'),
          Type.Literal('DONE'),
        ],
        { description: 'Output only. The workflow state.', readOnly: true },
      ),
    ),
    template: Type.Optional(
      Type.String({
        description:
          'Output only. The resource name of the workflow template as described in https://cloud.google.com/apis/design/resource_names. For projects.regions.workflowTemplates, the resource name of the template has the following format: projects/{project_id}/regions/{region}/workflowTemplates/{template_id} For projects.locations.workflowTemplates, the resource name of the template has the following format: projects/{project_id}/locations/{location}/workflowTemplates/{template_id}',
        readOnly: true,
      }),
    ),
    version: Type.Optional(
      Type.Integer({
        description: 'Output only. The version of template at the time of workflow instantiation.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'WorkflowMetadata', description: 'A Dataproc workflow template resource.' },
)

export type WorkflowMetadata = Static<typeof WorkflowMetadataSchema>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}
