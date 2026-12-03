import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AcceleratorConfigSchema = type({
  'acceleratorCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The number of the accelerator cards of this type exposed to this instance.'),
  'acceleratorTypeUri?': type('string').describe(
    'Full URL, partial URI, or short name of the accelerator type resource to expose to this instance. See Compute Engine AcceleratorTypes (https://cloud.google.com/compute/docs/reference/v1/acceleratorTypes).Examples: https://www.googleapis.com/compute/v1/projects/[project_id]/zones/[zone]/acceleratorTypes/nvidia-tesla-k80 projects/[project_id]/zones/[zone]/acceleratorTypes/nvidia-tesla-k80 nvidia-tesla-k80Auto Zone Exception: If you are using the Dataproc Auto Zone Placement (https://cloud.google.com/dataproc/docs/concepts/configuring-clusters/auto-zone#using_auto_zone_placement) feature, you must use the short name of the accelerator type resource, for example, nvidia-tesla-k80.',
  ),
}).describe(
  'Specifies the type and number of accelerator cards attached to the instances of an instance. See GPUs on Compute Engine (https://cloud.google.com/compute/docs/gpus/).',
)

export type AcceleratorConfig = typeof AcceleratorConfigSchema.infer

export const AutoscalingConfigSchema = type({
  'policyUri?': type('string').describe(
    'Optional. The autoscaling policy used by the cluster.Only resource names including projectid and location (region) are valid. Examples: https://www.googleapis.com/compute/v1/projects/[project_id]/locations/[dataproc_region]/autoscalingPolicies/[policy_id] projects/[project_id]/locations/[dataproc_region]/autoscalingPolicies/[policy_id]Note that the policy must be in the same project and Dataproc region.',
  ),
}).describe('Autoscaling Policy config associated with the cluster.')

export type AutoscalingConfig = typeof AutoscalingConfigSchema.infer

export const SparkStandaloneAutoscalingConfigSchema = type({
  'gracefulDecommissionTimeout?': type('string').describe(
    'Required. Timeout for Spark graceful decommissioning of spark workers. Specifies the duration to wait for spark worker to complete spark decommissioning tasks before forcefully removing workers. Only applicable to downscaling operations.Bounds: 0s, 1d.',
  ),
  'scaleDownFactor?': type('number').describe(
    'Required. Fraction of required executors to remove from Spark Serverless clusters. A scale-down factor of 1.0 will result in scaling down so that there are no more executors for the Spark Job.(more aggressive scaling). A scale-down factor closer to 0 will result in a smaller magnitude of scaling donw (less aggressive scaling).Bounds: 0.0, 1.0.',
  ),
  'scaleDownMinWorkerFraction?': type('number').describe(
    'Optional. Minimum scale-down threshold as a fraction of total cluster size before scaling occurs. For example, in a 20-worker cluster, a threshold of 0.1 means the autoscaler must recommend at least a 2 worker scale-down for the cluster to scale. A threshold of 0 means the autoscaler will scale down on any recommended change.Bounds: 0.0, 1.0. Default: 0.0.',
  ),
  'scaleUpFactor?': type('number').describe(
    'Required. Fraction of required workers to add to Spark Standalone clusters. A scale-up factor of 1.0 will result in scaling up so that there are no more required workers for the Spark Job (more aggressive scaling). A scale-up factor closer to 0 will result in a smaller magnitude of scaling up (less aggressive scaling).Bounds: 0.0, 1.0.',
  ),
  'scaleUpMinWorkerFraction?': type('number').describe(
    'Optional. Minimum scale-up threshold as a fraction of total cluster size before scaling occurs. For example, in a 20-worker cluster, a threshold of 0.1 means the autoscaler must recommend at least a 2-worker scale-up for the cluster to scale. A threshold of 0 means the autoscaler will scale up on any recommended change.Bounds: 0.0, 1.0. Default: 0.0.',
  ),
}).describe('Basic autoscaling configurations for Spark Standalone.')

export type SparkStandaloneAutoscalingConfig = typeof SparkStandaloneAutoscalingConfigSchema.infer

export const BasicYarnAutoscalingConfigSchema = type({
  'gracefulDecommissionTimeout?': type('string').describe(
    'Required. Timeout for YARN graceful decommissioning of Node Managers. Specifies the duration to wait for jobs to complete before forcefully removing workers (and potentially interrupting jobs). Only applicable to downscaling operations.Bounds: 0s, 1d.',
  ),
  'scaleDownFactor?': type('number').describe(
    'Required. Fraction of average YARN pending memory in the last cooldown period for which to remove workers. A scale-down factor of 1 will result in scaling down so that there is no available memory remaining after the update (more aggressive scaling). A scale-down factor of 0 disables removing workers, which can be beneficial for autoscaling a single job. See How autoscaling works (https://cloud.google.com/dataproc/docs/concepts/configuring-clusters/autoscaling#how_autoscaling_works) for more information.Bounds: 0.0, 1.0.',
  ),
  'scaleDownMinWorkerFraction?': type('number').describe(
    'Optional. Minimum scale-down threshold as a fraction of total cluster size before scaling occurs. For example, in a 20-worker cluster, a threshold of 0.1 means the autoscaler must recommend at least a 2 worker scale-down for the cluster to scale. A threshold of 0 means the autoscaler will scale down on any recommended change.Bounds: 0.0, 1.0. Default: 0.0.',
  ),
  'scaleUpFactor?': type('number').describe(
    'Required. Fraction of average YARN pending memory in the last cooldown period for which to add workers. A scale-up factor of 1.0 will result in scaling up so that there is no pending memory remaining after the update (more aggressive scaling). A scale-up factor closer to 0 will result in a smaller magnitude of scaling up (less aggressive scaling). See How autoscaling works (https://cloud.google.com/dataproc/docs/concepts/configuring-clusters/autoscaling#how_autoscaling_works) for more information.Bounds: 0.0, 1.0.',
  ),
  'scaleUpMinWorkerFraction?': type('number').describe(
    'Optional. Minimum scale-up threshold as a fraction of total cluster size before scaling occurs. For example, in a 20-worker cluster, a threshold of 0.1 means the autoscaler must recommend at least a 2-worker scale-up for the cluster to scale. A threshold of 0 means the autoscaler will scale up on any recommended change.Bounds: 0.0, 1.0. Default: 0.0.',
  ),
}).describe('Basic autoscaling configurations for YARN.')

export type BasicYarnAutoscalingConfig = typeof BasicYarnAutoscalingConfigSchema.infer

export const BasicAutoscalingAlgorithmSchema = type({
  'cooldownPeriod?': type('string').describe(
    'Optional. Duration between scaling events. A scaling period starts after the update operation from the previous event has completed.Bounds: 2m, 1d. Default: 2m.',
  ),
  'sparkStandaloneConfig?': SparkStandaloneAutoscalingConfigSchema.describe(
    'Optional. Spark Standalone autoscaling configuration',
  ),
  'yarnConfig?': BasicYarnAutoscalingConfigSchema.describe(
    'Optional. YARN autoscaling configuration.',
  ),
}).describe('Basic algorithm for autoscaling.')

export type BasicAutoscalingAlgorithm = typeof BasicAutoscalingAlgorithmSchema.infer

export const InstanceGroupAutoscalingPolicyConfigSchema = type({
  'maxInstances?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Required. Maximum number of instances for this group. Required for primary workers. Note that by default, clusters will not use secondary workers. Required for secondary workers if the minimum secondary instances is set.Primary workers - Bounds: [min_instances, ). Secondary workers - Bounds: [min_instances, ). Default: 0.',
  ),
  'minInstances?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Optional. Minimum number of instances for this group.Primary workers - Bounds: 2, max_instances. Default: 2. Secondary workers - Bounds: 0, max_instances. Default: 0.',
  ),
  'weight?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Optional. Weight for the instance group, which is used to determine the fraction of total workers in the cluster from this instance group. For example, if primary workers have weight 2, and secondary workers have weight 1, the cluster will have approximately 2 primary workers for each secondary worker.The cluster may not reach the specified balance if constrained by min/max bounds or other autoscaling settings. For example, if max_instances for secondary workers is 0, then only primary workers will be added. The cluster can also be out of balance when created.If weight is not set on any instance group, the cluster will default to equal weight for all groups: the cluster will attempt to maintain an equal number of workers in each group within the configured size bounds for each group. If weight is set for one group only, the cluster will default to zero weight on the unset group. For example if weight is set only on primary workers, the cluster will use primary workers only and no secondary workers.',
  ),
}).describe(
  'Configuration for the size bounds of an instance group, including its proportional size to other groups.',
)

export type InstanceGroupAutoscalingPolicyConfig =
  typeof InstanceGroupAutoscalingPolicyConfigSchema.infer

export const AutoscalingPolicySchema = type({
  'basicAlgorithm?': BasicAutoscalingAlgorithmSchema,
  'id?': type('string').describe(
    'Required. The policy id.The id must contain only letters (a-z, A-Z), numbers (0-9), underscores (_), and hyphens (-). Cannot begin or end with underscore or hyphen. Must consist of between 3 and 50 characters.',
  ),
  'labels?': type({ '[string]': 'string' }).describe(
    'Optional. The labels to associate with this autoscaling policy. Label keys must contain 1 to 63 characters, and must conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt). Label values may be empty, but, if present, must contain 1 to 63 characters, and must conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt). No more than 32 labels can be associated with an autoscaling policy.',
  ),
  'name?': type('string').describe(
    'Output only. The "resource name" of the autoscaling policy, as described in https://cloud.google.com/apis/design/resource_names. For projects.regions.autoscalingPolicies, the resource name of the policy has the following format: projects/{project_id}/regions/{region}/autoscalingPolicies/{policy_id} For projects.locations.autoscalingPolicies, the resource name of the policy has the following format: projects/{project_id}/locations/{location}/autoscalingPolicies/{policy_id}',
  ),
  'secondaryWorkerConfig?': InstanceGroupAutoscalingPolicyConfigSchema.describe(
    'Optional. Describes how the autoscaler will operate for secondary workers.',
  ),
  'workerConfig?': InstanceGroupAutoscalingPolicyConfigSchema.describe(
    'Required. Describes how the autoscaler will operate for primary workers.',
  ),
}).describe('Describes an autoscaling policy for Dataproc cluster autoscaler.')

export type AutoscalingPolicy = typeof AutoscalingPolicySchema.infer

export const DiskConfigSchema = type({
  'bootDiskSizeGb?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Optional. Size in GB of the boot disk (default is 500GB).',
  ),
  'bootDiskType?': type('string').describe(
    'Optional. Type of the boot disk (default is "pd-standard"). Valid values: "pd-balanced" (Persistent Disk Balanced Solid State Drive), "pd-ssd" (Persistent Disk Solid State Drive), or "pd-standard" (Persistent Disk Hard Disk Drive). See Disk types (https://cloud.google.com/compute/docs/disks#disk-types).',
  ),
  'localSsdInterface?': type('string').describe(
    'Optional. Interface type of local SSDs (default is "scsi"). Valid values: "scsi" (Small Computer System Interface), "nvme" (Non-Volatile Memory Express). See local SSD performance (https://cloud.google.com/compute/docs/disks/local-ssd#performance).',
  ),
  'numLocalSsds?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Optional. Number of attached SSDs, from 0 to 8 (default is 0). If SSDs are not attached, the boot disk is used to store runtime logs and HDFS (https://hadoop.apache.org/docs/r1.2.1/hdfs_user_guide.html) data. If one or more SSDs are attached, this runtime bulk data is spread across them, and the boot disk contains only basic config and installed binaries.Note: Local SSD options may vary by machine type and number of vCPUs selected.',
  ),
}).describe('Specifies the config of disk options for a group of VM instances.')

export type DiskConfig = typeof DiskConfigSchema.infer

export const InstanceReferenceSchema = type({
  'instanceId?': type('string').describe('The unique identifier of the Compute Engine instance.'),
  'instanceName?': type('string').describe(
    'The user-friendly name of the Compute Engine instance.',
  ),
  'publicEciesKey?': type('string').describe(
    'The public ECIES key used for sharing data with this instance.',
  ),
  'publicKey?': type('string').describe(
    'The public RSA key used for sharing data with this instance.',
  ),
}).describe('A reference to a Compute Engine instance.')

export type InstanceReference = typeof InstanceReferenceSchema.infer

export const ManagedGroupConfigSchema = type({
  'instanceGroupManagerName?': type('string').describe(
    'Output only. The name of the Instance Group Manager for this group.',
  ),
  'instanceTemplateName?': type('string').describe(
    'Output only. The name of the Instance Template used for the Managed Instance Group.',
  ),
}).describe('Specifies the resources used to actively manage an instance group.')

export type ManagedGroupConfig = typeof ManagedGroupConfigSchema.infer

export const InstanceGroupConfigSchema = type({
  'accelerators?': type(AcceleratorConfigSchema)
    .array()
    .describe('Optional. The Compute Engine accelerator configuration for these instances.'),
  'diskConfig?': DiskConfigSchema.describe('Optional. Disk option config settings.'),
  'imageUri?': type('string').describe(
    'Optional. The Compute Engine image resource used for cluster instances.The URI can represent an image or image family.Image examples: https://www.googleapis.com/compute/v1/projects/[project_id]/global/images/[image-id] projects/[project_id]/global/images/[image-id] image-idImage family examples. Dataproc will use the most recent image from the family: https://www.googleapis.com/compute/v1/projects/[project_id]/global/images/family/[custom-image-family-name] projects/[project_id]/global/images/family/[custom-image-family-name]If the URI is unspecified, it will be inferred from SoftwareConfig.image_version or the system default.',
  ),
  'instanceNames?': type('string[]').describe(
    'Output only. The list of instance names. Dataproc derives the names from cluster_name, num_instances, and the instance group.',
  ),
  'instanceReferences?': type(InstanceReferenceSchema)
    .array()
    .describe('Output only. List of references to Compute Engine instances.'),
  'isPreemptible?': type('boolean').describe(
    'Output only. Specifies that this instance group contains preemptible instances.',
  ),
  'machineTypeUri?': type('string').describe(
    'Optional. The Compute Engine machine type used for cluster instances.A full URL, partial URI, or short name are valid. Examples: https://www.googleapis.com/compute/v1/projects/[project_id]/zones/[zone]/machineTypes/n1-standard-2 projects/[project_id]/zones/[zone]/machineTypes/n1-standard-2 n1-standard-2Auto Zone Exception: If you are using the Dataproc Auto Zone Placement (https://cloud.google.com/dataproc/docs/concepts/configuring-clusters/auto-zone#using_auto_zone_placement) feature, you must use the short name of the machine type resource, for example, n1-standard-2.',
  ),
  'managedGroupConfig?': ManagedGroupConfigSchema.describe(
    'Output only. The config for Compute Engine Instance Group Manager that manages this group. This is only used for preemptible instance groups.',
  ),
  'minCpuPlatform?': type('string').describe(
    'Optional. Specifies the minimum cpu platform for the Instance Group. See Dataproc -> Minimum CPU Platform (https://cloud.google.com/dataproc/docs/concepts/compute/dataproc-min-cpu).',
  ),
  'numInstances?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Optional. The number of VM instances in the instance group. For HA cluster master_config groups, must be set to 3. For standard cluster master_config groups, must be set to 1.',
  ),
  'preemptibility?': type(
    "'PREEMPTIBILITY_UNSPECIFIED' | 'NON_PREEMPTIBLE' | 'PREEMPTIBLE' | 'SPOT'",
  ).describe(
    'Optional. Specifies the preemptibility of the instance group.The default value for master and worker groups is NON_PREEMPTIBLE. This default cannot be changed.The default value for secondary instances is PREEMPTIBLE.',
  ),
}).describe(
  'The config settings for Compute Engine resources in an instance group, such as a master or worker group.',
)

export type InstanceGroupConfig = typeof InstanceGroupConfigSchema.infer

export const NodeGroupSchema = type({
  'labels?': type({ '[string]': 'string' }).describe(
    'Optional. Node group labels. Label keys must consist of from 1 to 63 characters and conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt). Label values can be empty. If specified, they must consist of from 1 to 63 characters and conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt). The node group must have no more than 32 labelsn.',
  ),
  'name?': type('string').describe('The Node group resource name (https://aip.dev/122).'),
  'nodeGroupConfig?': InstanceGroupConfigSchema.describe(
    'Optional. The node group instance group configuration.',
  ),
  'roles?': type("'ROLE_UNSPECIFIED' | 'DRIVER'").array().describe('Required. Node group roles.'),
}).describe(
  'Dataproc Node Group. The Dataproc NodeGroup resource is not related to the Dataproc NodeGroupAffinity resource.',
)

export type NodeGroup = typeof NodeGroupSchema.infer

export const AuxiliaryNodeGroupSchema = type({
  'nodeGroup?': NodeGroupSchema.describe('Required. Node group configuration.'),
  'nodeGroupId?': type('string').describe(
    'Optional. A node group ID. Generated if not specified.The ID must contain only letters (a-z, A-Z), numbers (0-9), underscores (_), and hyphens (-). Cannot begin or end with underscore or hyphen. Must consist of from 3 to 33 characters.',
  ),
}).describe('Node group identification and configuration information.')

export type AuxiliaryNodeGroup = typeof AuxiliaryNodeGroupSchema.infer

export const MetastoreConfigSchema = type({
  'dataprocMetastoreService?': type('string').describe(
    'Required. Resource name of an existing Dataproc Metastore service.Example: projects/[project_id]/locations/[dataproc_region]/services/[service-name]',
  ),
}).describe('Specifies a Metastore configuration.')

export type MetastoreConfig = typeof MetastoreConfigSchema.infer

export const SparkHistoryServerConfigSchema = type({
  'dataprocCluster?': type('string').describe(
    'Optional. Resource name of an existing Dataproc Cluster to act as a Spark History Server for the workload.Example: projects/[project_id]/regions/[region]/clusters/[cluster_name]',
  ),
}).describe('Spark History Server configuration for the workload.')

export type SparkHistoryServerConfig = typeof SparkHistoryServerConfigSchema.infer

export const AuxiliaryServicesConfigSchema = type({
  'metastoreConfig?': MetastoreConfigSchema.describe(
    'Optional. The Hive Metastore configuration for this workload.',
  ),
  'sparkHistoryServerConfig?': SparkHistoryServerConfigSchema.describe(
    'Optional. The Spark History Server configuration for the workload.',
  ),
}).describe('Auxiliary services configuration for a Cluster.')

export type AuxiliaryServicesConfig = typeof AuxiliaryServicesConfigSchema.infer

export const ExecutionConfigSchema = type({
  'idleTtl?': type('string').describe(
    "Optional. The duration to keep the session alive while it's idling. Exceeding this threshold causes the session to terminate. This field cannot be set on a batch workload. Minimum value is 10 minutes; maximum value is 14 days (see JSON representation of Duration (https://developers.google.com/protocol-buffers/docs/proto3#json)). Defaults to 4 hours if not set. If both ttl and idle_ttl are specified, the conditions are treated as OR conditions: the workload will be terminated when it has been idle for idle_ttl or when ttl has been exceed, whichever occurs first.",
  ),
  'kmsKey?': type('string').describe('Optional. The Cloud KMS key to use for encryption.'),
  'networkTags?': type('string[]').describe('Optional. Tags used for network traffic control.'),
  'networkUri?': type('string').describe('Optional. Network URI to connect workload to.'),
  'serviceAccount?': type('string').describe(
    'Optional. Service account that used to execute workload.',
  ),
  'stagingBucket?': type('string').describe(
    'Optional. A Cloud Storage bucket used to stage workload dependencies, config files, and store workload output and other ephemeral data, such as Spark history files. If you do not specify a staging bucket, Cloud Dataproc will determine a Cloud Storage location according to the region where your workload is running, and then create and manage project-level, per-location staging and temporary buckets. This field requires a Cloud Storage bucket name, not a gs://... URI to a Cloud Storage bucket.',
  ),
  'subnetworkUri?': type('string').describe('Optional. Subnetwork URI to connect workload to.'),
  'ttl?': type('string').describe(
    'Optional. The duration after which the workload will be terminated. When the workload exceeds this duration, it will be unconditionally terminated without waiting for ongoing work to finish. If ttl is not specified for a batch workload, the workload will be allowed to run until it exits naturally (or runs forever without exiting). If ttl is not specified for an interactive session, it defaults to 24h. Minimum value is 10 minutes; maximum value is 14 days (see JSON representation of Duration (https://developers.google.com/protocol-buffers/docs/proto3#json)). If both ttl and idle_ttl are specified (for an interactive session), the conditions are treated as OR conditions: the workload will be terminated when it has been idle for idle_ttl or when ttl has been exceeded, whichever occurs first.',
  ),
}).describe('Execution configuration for a workload.')

export type ExecutionConfig = typeof ExecutionConfigSchema.infer

export const PeripheralsConfigSchema = type({
  'metastoreService?': type('string').describe(
    'Optional. Resource name of an existing Dataproc Metastore service.Example: projects/[project_id]/locations/[region]/services/[service_id]',
  ),
  'sparkHistoryServerConfig?': SparkHistoryServerConfigSchema.describe(
    'Optional. The Spark History Server configuration for the workload.',
  ),
}).describe('Auxiliary services configuration for a workload.')

export type PeripheralsConfig = typeof PeripheralsConfigSchema.infer

export const EnvironmentConfigSchema = type({
  'executionConfig?': ExecutionConfigSchema.describe(
    'Optional. Execution configuration for a workload.',
  ),
  'peripheralsConfig?': PeripheralsConfigSchema.describe(
    'Optional. Peripherals configuration that workload has access to.',
  ),
}).describe('Environment configuration for a workload.')

export type EnvironmentConfig = typeof EnvironmentConfigSchema.infer

export const PySparkBatchSchema = type({
  'archiveUris?': type('string[]').describe(
    'Optional. HCFS URIs of archives to be extracted into the working directory of each executor. Supported file types: .jar, .tar, .tar.gz, .tgz, and .zip.',
  ),
  'args?': type('string[]').describe(
    'Optional. The arguments to pass to the driver. Do not include arguments that can be set as batch properties, such as --conf, since a collision can occur that causes an incorrect batch submission.',
  ),
  'fileUris?': type('string[]').describe(
    'Optional. HCFS URIs of files to be placed in the working directory of each executor.',
  ),
  'jarFileUris?': type('string[]').describe(
    'Optional. HCFS URIs of jar files to add to the classpath of the Spark driver and tasks.',
  ),
  'mainPythonFileUri?': type('string').describe(
    'Required. The HCFS URI of the main Python file to use as the Spark driver. Must be a .py file.',
  ),
  'pythonFileUris?': type('string[]').describe(
    'Optional. HCFS file URIs of Python files to pass to the PySpark framework. Supported file types: .py, .egg, and .zip.',
  ),
}).describe(
  'A configuration for running an Apache PySpark (https://spark.apache.org/docs/latest/api/python/getting_started/quickstart.html) batch workload.',
)

export type PySparkBatch = typeof PySparkBatchSchema.infer

export const RuntimeConfigSchema = type({
  'containerImage?': type('string').describe(
    'Optional. Optional custom container image for the job runtime environment. If not specified, a default container image will be used.',
  ),
  'properties?': type({ '[string]': 'string' }).describe(
    'Optional. A mapping of property names to values, which are used to configure workload execution.',
  ),
  'version?': type('string').describe('Optional. Version of the batch runtime.'),
}).describe('Runtime configuration for a workload.')

export type RuntimeConfig = typeof RuntimeConfigSchema.infer

export const UsageMetricsSchema = type({
  'milliDcuSeconds?': type('string').describe(
    'Optional. DCU (Dataproc Compute Units) usage in (milliDCU x seconds) (see Dataproc Serverless pricing (https://cloud.google.com/dataproc-serverless/pricing)).',
  ),
  'shuffleStorageGbSeconds?': type('string').describe(
    'Optional. Shuffle storage usage in (GB x seconds) (see Dataproc Serverless pricing (https://cloud.google.com/dataproc-serverless/pricing)).',
  ),
}).describe('Usage metrics represent approximate total resources consumed by a workload.')

export type UsageMetrics = typeof UsageMetricsSchema.infer

export const UsageSnapshotSchema = type({
  'milliDcu?': type('string').describe(
    'Optional. Milli (one-thousandth) Dataproc Compute Units (DCUs) (see Dataproc Serverless pricing (https://cloud.google.com/dataproc-serverless/pricing)).',
  ),
  'shuffleStorageGb?': type('string').describe(
    'Optional. Shuffle Storage in gigabytes (GB). (see Dataproc Serverless pricing (https://cloud.google.com/dataproc-serverless/pricing))',
  ),
  'snapshotTime?': type('string').describe('Optional. The timestamp of the usage snapshot.'),
}).describe(
  'The usage snaphot represents the resources consumed by a workload at a specified time.',
)

export type UsageSnapshot = typeof UsageSnapshotSchema.infer

export const RuntimeInfoSchema = type({
  'approximateUsage?': UsageMetricsSchema.describe(
    'Output only. Approximate workload resource usage calculated after workload finishes (see Dataproc Serverless pricing (https://cloud.google.com/dataproc-serverless/pricing)).',
  ),
  'currentUsage?': UsageSnapshotSchema.describe(
    'Output only. Snapshot of current workload resource usage.',
  ),
  'diagnosticOutputUri?': type('string').describe(
    'Output only. A URI pointing to the location of the diagnostics tarball.',
  ),
  'endpoints?': type({ '[string]': 'string' }).describe(
    'Output only. Map of remote access endpoints (such as web interfaces and APIs) to their URIs.',
  ),
  'outputUri?': type('string').describe(
    'Output only. A URI pointing to the location of the stdout and stderr of the workload.',
  ),
}).describe('Runtime information about workload execution.')

export type RuntimeInfo = typeof RuntimeInfoSchema.infer

export const SparkBatchSchema = type({
  'archiveUris?': type('string[]').describe(
    'Optional. HCFS URIs of archives to be extracted into the working directory of each executor. Supported file types: .jar, .tar, .tar.gz, .tgz, and .zip.',
  ),
  'args?': type('string[]').describe(
    'Optional. The arguments to pass to the driver. Do not include arguments that can be set as batch properties, such as --conf, since a collision can occur that causes an incorrect batch submission.',
  ),
  'fileUris?': type('string[]').describe(
    'Optional. HCFS URIs of files to be placed in the working directory of each executor.',
  ),
  'jarFileUris?': type('string[]').describe(
    'Optional. HCFS URIs of jar files to add to the classpath of the Spark driver and tasks.',
  ),
  'mainClass?': type('string').describe(
    'Optional. The name of the driver main class. The jar file that contains the class must be in the classpath or specified in jar_file_uris.',
  ),
  'mainJarFileUri?': type('string').describe(
    'Optional. The HCFS URI of the jar file that contains the main class.',
  ),
}).describe(
  'A configuration for running an Apache Spark (https://spark.apache.org/) batch workload.',
)

export type SparkBatch = typeof SparkBatchSchema.infer

export const SparkRBatchSchema = type({
  'archiveUris?': type('string[]').describe(
    'Optional. HCFS URIs of archives to be extracted into the working directory of each executor. Supported file types: .jar, .tar, .tar.gz, .tgz, and .zip.',
  ),
  'args?': type('string[]').describe(
    'Optional. The arguments to pass to the Spark driver. Do not include arguments that can be set as batch properties, such as --conf, since a collision can occur that causes an incorrect batch submission.',
  ),
  'fileUris?': type('string[]').describe(
    'Optional. HCFS URIs of files to be placed in the working directory of each executor.',
  ),
  'mainRFileUri?': type('string').describe(
    'Required. The HCFS URI of the main R file to use as the driver. Must be a .R or .r file.',
  ),
}).describe(
  'A configuration for running an Apache SparkR (https://spark.apache.org/docs/latest/sparkr.html) batch workload.',
)

export type SparkRBatch = typeof SparkRBatchSchema.infer

export const SparkSqlBatchSchema = type({
  'jarFileUris?': type('string[]').describe(
    'Optional. HCFS URIs of jar files to be added to the Spark CLASSPATH.',
  ),
  'queryFileUri?': type('string').describe(
    'Required. The HCFS URI of the script that contains Spark SQL queries to execute.',
  ),
  'queryVariables?': type({ '[string]': 'string' }).describe(
    'Optional. Mapping of query variable names to values (equivalent to the Spark SQL command: SET name="value";).',
  ),
}).describe(
  'A configuration for running Apache Spark SQL (https://spark.apache.org/sql/) queries as a batch workload.',
)

export type SparkSqlBatch = typeof SparkSqlBatchSchema.infer

export const StateHistorySchema = type({
  'state?': type(
    "'STATE_UNSPECIFIED' | 'PENDING' | 'RUNNING' | 'CANCELLING' | 'CANCELLED' | 'SUCCEEDED' | 'FAILED'",
  ).describe('Output only. The state of the batch at this point in history.'),
  'stateMessage?': type('string').describe(
    'Output only. Details about the state at this point in history.',
  ),
  'stateStartTime?': type('string').describe(
    'Output only. The time when the batch entered the historical state.',
  ),
}).describe('Historical state information.')

export type StateHistory = typeof StateHistorySchema.infer

export const BatchSchema = type({
  'createTime?': type('string').describe('Output only. The time when the batch was created.'),
  'creator?': type('string').describe(
    'Output only. The email address of the user who created the batch.',
  ),
  'environmentConfig?': EnvironmentConfigSchema.describe(
    'Optional. Environment configuration for the batch execution.',
  ),
  'labels?': type({ '[string]': 'string' }).describe(
    'Optional. The labels to associate with this batch. Label keys must contain 1 to 63 characters, and must conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt). Label values may be empty, but, if present, must contain 1 to 63 characters, and must conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt). No more than 32 labels can be associated with a batch.',
  ),
  'name?': type('string').describe('Output only. The resource name of the batch.'),
  'operation?': type('string').describe(
    'Output only. The resource name of the operation associated with this batch.',
  ),
  'pysparkBatch?': PySparkBatchSchema.describe('Optional. PySpark batch config.'),
  'runtimeConfig?': RuntimeConfigSchema.describe(
    'Optional. Runtime configuration for the batch execution.',
  ),
  'runtimeInfo?': RuntimeInfoSchema.describe(
    'Output only. Runtime information about batch execution.',
  ),
  'sparkBatch?': SparkBatchSchema.describe('Optional. Spark batch config.'),
  'sparkRBatch?': SparkRBatchSchema.describe('Optional. SparkR batch config.'),
  'sparkSqlBatch?': SparkSqlBatchSchema.describe('Optional. SparkSql batch config.'),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'PENDING' | 'RUNNING' | 'CANCELLING' | 'CANCELLED' | 'SUCCEEDED' | 'FAILED'",
  ).describe('Output only. The state of the batch.'),
  'stateHistory?': type(StateHistorySchema)
    .array()
    .describe('Output only. Historical state information for the batch.'),
  'stateMessage?': type('string').describe(
    'Output only. Batch state details, such as a failure description if the state is FAILED.',
  ),
  'stateTime?': type('string').describe(
    'Output only. The time when the batch entered a current state.',
  ),
  'uuid?': type('string').describe(
    'Output only. A batch UUID (Unique Universal Identifier). The service generates this value when it creates the batch.',
  ),
}).describe('A representation of a batch workload in the service.')

export type Batch = typeof BatchSchema.infer

export const BatchOperationMetadataSchema = type({
  'batch?': type('string').describe('Name of the batch for the operation.'),
  'batchUuid?': type('string').describe('Batch UUID for the operation.'),
  'createTime?': type('string').describe('The time when the operation was created.'),
  'description?': type('string').describe('Short description of the operation.'),
  'doneTime?': type('string').describe('The time when the operation finished.'),
  'labels?': type({ '[string]': 'string' }).describe('Labels associated with the operation.'),
  'operationType?': type("'BATCH_OPERATION_TYPE_UNSPECIFIED' | 'BATCH'").describe(
    'The operation type.',
  ),
  'warnings?': type('string[]').describe('Warnings encountered during operation execution.'),
}).describe('Metadata describing the Batch operation.')

export type BatchOperationMetadata = typeof BatchOperationMetadataSchema.infer

export const ExprSchema = type({
  'description?': type('string').describe(
    'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
  ),
  'expression?': type('string').describe(
    'Textual representation of an expression in Common Expression Language syntax.',
  ),
  'location?': type('string').describe(
    'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
  ),
  'title?': type('string').describe(
    'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
  ),
}).describe(
  'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec.Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
)

export type Expr = typeof ExprSchema.infer

export const BindingSchema = type({
  'condition?': ExprSchema.describe(
    'The condition that is associated with this binding.If the condition evaluates to true, then this binding applies to the current request.If the condition evaluates to false, then this binding does not apply to the current request. However, a different role binding might grant the same role to one or more of the principals in this binding.To learn which resources support conditions in their IAM policies, see the IAM documentation (https://cloud.google.com/iam/help/conditions/resource-policies).',
  ),
  'members?': type('string[]').describe(
    'Specifies the principals requesting access for a Google Cloud resource. members can have the following values: allUsers: A special identifier that represents anyone who is on the internet; with or without a Google account. allAuthenticatedUsers: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. user:{emailid}: An email address that represents a specific Google account. For example, alice@example.com . serviceAccount:{emailid}: An email address that represents a Google service account. For example, my-other-app@appspot.gserviceaccount.com. serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]: An identifier for a Kubernetes service account (https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, my-project.svc.id.goog[my-namespace/my-kubernetes-sa]. group:{emailid}: An email address that represents a Google group. For example, admins@example.com. domain:{domain}: The G Suite domain (primary) that represents all the users of that domain. For example, google.com or example.com. deleted:user:{emailid}?uid={uniqueid}: An email address (plus unique identifier) representing a user that has been recently deleted. For example, alice@example.com?uid=123456789012345678901. If the user is recovered, this value reverts to user:{emailid} and the recovered user retains the role in the binding. deleted:serviceAccount:{emailid}?uid={uniqueid}: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901. If the service account is undeleted, this value reverts to serviceAccount:{emailid} and the undeleted service account retains the role in the binding. deleted:group:{emailid}?uid={uniqueid}: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, admins@example.com?uid=123456789012345678901. If the group is recovered, this value reverts to group:{emailid} and the recovered group retains the role in the binding.',
  ),
  'role?': type('string').describe(
    'Role that is assigned to the list of members, or principals. For example, roles/viewer, roles/editor, or roles/owner.',
  ),
}).describe('Associates members, or principals, with a role.')

export type Binding = typeof BindingSchema.infer

export const CancelJobRequestSchema = type({}).describe('A request to cancel a job.')

export type CancelJobRequest = typeof CancelJobRequestSchema.infer

export const MetricSchema = type({
  'metricOverrides?': type('string[]').describe(
    'Optional. Specify one or more available OSS metrics (https://cloud.google.com/dataproc/docs/guides/monitoring#available_oss_metrics) to collect for the metric course (for the SPARK metric source, any Spark metric (https://spark.apache.org/docs/latest/monitoring.html#metrics) can be specified).Provide metrics in the following format: METRIC_SOURCE: INSTANCE:GROUP:METRIC Use camelcase as appropriate.Examples: yarn:ResourceManager:QueueMetrics:AppsCompleted spark:driver:DAGScheduler:job.allJobs sparkHistoryServer:JVM:Memory:NonHeapMemoryUsage.committed hiveserver2:JVM:Memory:NonHeapMemoryUsage.used Notes: Only the specified overridden metrics will be collected for the metric source. For example, if one or more spark:executive metrics are listed as metric overrides, other SPARK metrics will not be collected. The collection of the default metrics for other OSS metric sources is unaffected. For example, if both SPARK andd YARN metric sources are enabled, and overrides are provided for Spark metrics only, all default YARN metrics will be collected.',
  ),
  'metricSource?': type(
    "'METRIC_SOURCE_UNSPECIFIED' | 'MONITORING_AGENT_DEFAULTS' | 'HDFS' | 'SPARK' | 'YARN' | 'SPARK_HISTORY_SERVER' | 'HIVESERVER2' | 'HIVEMETASTORE'",
  ).describe(
    'Required. Default metrics are collected unless metricOverrides are specified for the metric source (see Available OSS metrics (https://cloud.google.com/dataproc/docs/guides/monitoring#available_oss_metrics) for more information).',
  ),
}).describe('A Dataproc OSS metric.')

export type Metric = typeof MetricSchema.infer

export const DataprocMetricConfigSchema = type({
  'metrics?': type(MetricSchema).array().describe('Required. Metrics sources to enable.'),
}).describe('Dataproc metric config.')

export type DataprocMetricConfig = typeof DataprocMetricConfigSchema.infer

export const EncryptionConfigSchema = type({
  'gcePdKmsKeyName?': type('string').describe(
    'Optional. The Cloud KMS key name to use for PD disk encryption for all instances in the cluster.',
  ),
  'kmsKey?': type('string').describe(
    'Optional. The Cloud KMS key name to use for encrypting customer core content and cluster PD disk for all instances in the cluster.',
  ),
}).describe('Encryption settings for the cluster.')

export type EncryptionConfig = typeof EncryptionConfigSchema.infer

export const EndpointConfigSchema = type({
  'enableHttpPortAccess?': type('boolean').describe(
    'Optional. If true, enable http access to specific ports on the cluster from external sources. Defaults to false.',
  ),
  'httpPorts?': type({ '[string]': 'string' }).describe(
    'Output only. The map of port descriptions to URLs. Will only be populated if enable_http_port_access is true.',
  ),
}).describe('Endpoint config for this cluster')

export type EndpointConfig = typeof EndpointConfigSchema.infer

export const ConfidentialInstanceConfigSchema = type({
  'enableConfidentialCompute?': type('boolean').describe(
    'Optional. Defines whether the instance should have confidential compute enabled.',
  ),
}).describe(
  'Confidential Instance Config for clusters using Confidential VMs (https://cloud.google.com/compute/confidential-vm/docs)',
)

export type ConfidentialInstanceConfig = typeof ConfidentialInstanceConfigSchema.infer

export const NodeGroupAffinitySchema = type({
  'nodeGroupUri?': type('string').describe(
    'Required. The URI of a sole-tenant node group resource (https://cloud.google.com/compute/docs/reference/rest/v1/nodeGroups) that the cluster will be created on.A full URL, partial URI, or node group name are valid. Examples: https://www.googleapis.com/compute/v1/projects/[project_id]/zones/[zone]/nodeGroups/node-group-1 projects/[project_id]/zones/[zone]/nodeGroups/node-group-1 node-group-1',
  ),
}).describe(
  'Node Group Affinity for clusters using sole-tenant node groups. The Dataproc NodeGroupAffinity resource is not related to the Dataproc NodeGroup resource.',
)

export type NodeGroupAffinity = typeof NodeGroupAffinitySchema.infer

export const ReservationAffinitySchema = type({
  'consumeReservationType?': type(
    "'TYPE_UNSPECIFIED' | 'NO_RESERVATION' | 'ANY_RESERVATION' | 'SPECIFIC_RESERVATION'",
  ).describe('Optional. Type of reservation to consume'),
  'key?': type('string').describe(
    'Optional. Corresponds to the label key of reservation resource.',
  ),
  'values?': type('string[]').describe(
    'Optional. Corresponds to the label values of reservation resource.',
  ),
}).describe('Reservation Affinity for consuming Zonal reservation.')

export type ReservationAffinity = typeof ReservationAffinitySchema.infer

export const ShieldedInstanceConfigSchema = type({
  'enableIntegrityMonitoring?': type('boolean').describe(
    'Optional. Defines whether instances have integrity monitoring enabled.',
  ),
  'enableSecureBoot?': type('boolean').describe(
    'Optional. Defines whether instances have Secure Boot enabled.',
  ),
  'enableVtpm?': type('boolean').describe(
    'Optional. Defines whether instances have the vTPM enabled.',
  ),
}).describe(
  'Shielded Instance Config for clusters using Compute Engine Shielded VMs (https://cloud.google.com/security/shielded-cloud/shielded-vm).',
)

export type ShieldedInstanceConfig = typeof ShieldedInstanceConfigSchema.infer

export const GceClusterConfigSchema = type({
  'confidentialInstanceConfig?': ConfidentialInstanceConfigSchema.describe(
    'Optional. Confidential Instance Config for clusters using Confidential VMs (https://cloud.google.com/compute/confidential-vm/docs).',
  ),
  'internalIpOnly?': type('boolean').describe(
    'Optional. If true, all instances in the cluster will only have internal IP addresses. By default, clusters are not restricted to internal IP addresses, and will have ephemeral external IP addresses assigned to each instance. This internal_ip_only restriction can only be enabled for subnetwork enabled networks, and all off-cluster dependencies must be configured to be accessible without external IP addresses.',
  ),
  'metadata?': type({ '[string]': 'string' }).describe(
    'The Compute Engine metadata entries to add to all instances (see Project and instance metadata (https://cloud.google.com/compute/docs/storing-retrieving-metadata#project_and_instance_metadata)).',
  ),
  'networkUri?': type('string').describe(
    'Optional. The Compute Engine network to be used for machine communications. Cannot be specified with subnetwork_uri. If neither network_uri nor subnetwork_uri is specified, the "default" network of the project is used, if it exists. Cannot be a "Custom Subnet Network" (see Using Subnetworks (https://cloud.google.com/compute/docs/subnetworks) for more information).A full URL, partial URI, or short name are valid. Examples: https://www.googleapis.com/compute/v1/projects/[project_id]/global/networks/default projects/[project_id]/global/networks/default default',
  ),
  'nodeGroupAffinity?': NodeGroupAffinitySchema.describe(
    'Optional. Node Group Affinity for sole-tenant clusters.',
  ),
  'privateIpv6GoogleAccess?': type(
    "'PRIVATE_IPV6_GOOGLE_ACCESS_UNSPECIFIED' | 'INHERIT_FROM_SUBNETWORK' | 'OUTBOUND' | 'BIDIRECTIONAL'",
  ).describe('Optional. The type of IPv6 access for a cluster.'),
  'reservationAffinity?': ReservationAffinitySchema.describe(
    'Optional. Reservation Affinity for consuming Zonal reservation.',
  ),
  'serviceAccount?': type('string').describe(
    'Optional. The Dataproc service account (https://cloud.google.com/dataproc/docs/concepts/configuring-clusters/service-accounts#service_accounts_in_dataproc) (also see VM Data Plane identity (https://cloud.google.com/dataproc/docs/concepts/iam/dataproc-principals#vm_service_account_data_plane_identity)) used by Dataproc cluster VM instances to access Google Cloud Platform services.If not specified, the Compute Engine default service account (https://cloud.google.com/compute/docs/access/service-accounts#default_service_account) is used.',
  ),
  'serviceAccountScopes?': type('string[]').describe(
    'Optional. The URIs of service account scopes to be included in Compute Engine instances. The following base set of scopes is always included: https://www.googleapis.com/auth/cloud.useraccounts.readonly https://www.googleapis.com/auth/devstorage.read_write https://www.googleapis.com/auth/logging.writeIf no scopes are specified, the following defaults are also provided: https://www.googleapis.com/auth/bigquery https://www.googleapis.com/auth/bigtable.admin.table https://www.googleapis.com/auth/bigtable.data https://www.googleapis.com/auth/devstorage.full_control',
  ),
  'shieldedInstanceConfig?': ShieldedInstanceConfigSchema.describe(
    'Optional. Shielded Instance Config for clusters using Compute Engine Shielded VMs (https://cloud.google.com/security/shielded-cloud/shielded-vm).',
  ),
  'subnetworkUri?': type('string').describe(
    'Optional. The Compute Engine subnetwork to be used for machine communications. Cannot be specified with network_uri.A full URL, partial URI, or short name are valid. Examples: https://www.googleapis.com/compute/v1/projects/[project_id]/regions/[region]/subnetworks/sub0 projects/[project_id]/regions/[region]/subnetworks/sub0 sub0',
  ),
  'tags?': type('string[]').describe(
    'The Compute Engine tags to add to all instances (see Tagging instances (https://cloud.google.com/compute/docs/label-or-tag-resources#tags)).',
  ),
  'zoneUri?': type('string').describe(
    "Optional. The Compute Engine zone where the Dataproc cluster will be located. If omitted, the service will pick a zone in the cluster's Compute Engine region. On a get request, zone will always be present.A full URL, partial URI, or short name are valid. Examples: https://www.googleapis.com/compute/v1/projects/[project_id]/zones/[zone] projects/[project_id]/zones/[zone] [zone]",
  ),
}).describe(
  'Common config settings for resources of Compute Engine cluster instances, applicable to all instances in the cluster.',
)

export type GceClusterConfig = typeof GceClusterConfigSchema.infer

export const NamespacedGkeDeploymentTargetSchema = type({
  'clusterNamespace?': type('string').describe(
    'Optional. A namespace within the GKE cluster to deploy into.',
  ),
  'targetGkeCluster?': type('string').describe(
    "Optional. The target GKE cluster to deploy to. Format: 'projects/{project}/locations/{location}/clusters/{cluster_id}'",
  ),
}).describe(
  'Deprecated. Used only for the deprecated beta. A full, namespace-isolated deployment target for an existing GKE cluster.',
)

export type NamespacedGkeDeploymentTarget = typeof NamespacedGkeDeploymentTargetSchema.infer

export const GkeNodePoolAutoscalingConfigSchema = type({
  'maxNodeCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of nodes in the node pool. Must be >= min_node_count, and must be > 0. Note: Quota must be sufficient to scale up the cluster.',
  ),
  'minNodeCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The minimum number of nodes in the node pool. Must be >= 0 and <= max_node_count.',
  ),
}).describe(
  'GkeNodePoolAutoscaling contains information the cluster autoscaler needs to adjust the size of the node pool to the current cluster usage.',
)

export type GkeNodePoolAutoscalingConfig = typeof GkeNodePoolAutoscalingConfigSchema.infer

export const GkeNodePoolAcceleratorConfigSchema = type({
  'acceleratorCount?': type('string').describe(
    'The number of accelerator cards exposed to an instance.',
  ),
  'acceleratorType?': type('string').describe(
    'The accelerator type resource namename (see GPUs on Compute Engine).',
  ),
  'gpuPartitionSize?': type('string').describe(
    'Size of partitions to create on the GPU. Valid values are described in the NVIDIA mig user guide (https://docs.nvidia.com/datacenter/tesla/mig-user-guide/#partitioning).',
  ),
}).describe(
  'A GkeNodeConfigAcceleratorConfig represents a Hardware Accelerator request for a node pool.',
)

export type GkeNodePoolAcceleratorConfig = typeof GkeNodePoolAcceleratorConfigSchema.infer

export const GkeNodeConfigSchema = type({
  'accelerators?': type(GkeNodePoolAcceleratorConfigSchema)
    .array()
    .describe(
      'Optional. A list of hardware accelerators (https://cloud.google.com/compute/docs/gpus) to attach to each node.',
    ),
  'bootDiskKmsKey?': type('string').describe(
    'Optional. The Customer Managed Encryption Key (CMEK) (https://cloud.google.com/kubernetes-engine/docs/how-to/using-cmek) used to encrypt the boot disk attached to each node in the node pool. Specify the key using the following format: projects/KEY_PROJECT_ID/locations/LOCATION /keyRings/RING_NAME/cryptoKeys/KEY_NAME.',
  ),
  'localSsdCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Optional. The number of local SSD disks to attach to the node, which is limited by the maximum number of disks allowable per zone (see Adding Local SSDs (https://cloud.google.com/compute/docs/disks/local-ssd)).',
  ),
  'machineType?': type('string').describe(
    'Optional. The name of a Compute Engine machine type (https://cloud.google.com/compute/docs/machine-types).',
  ),
  'minCpuPlatform?': type('string').describe(
    'Optional. Minimum CPU platform (https://cloud.google.com/compute/docs/instances/specify-min-cpu-platform) to be used by this instance. The instance may be scheduled on the specified or a newer CPU platform. Specify the friendly names of CPU platforms, such as "Intel Haswell"` or Intel Sandy Bridge".',
  ),
  'preemptible?': type('boolean').describe(
    'Optional. Whether the nodes are created as legacy preemptible VM instances (https://cloud.google.com/compute/docs/instances/preemptible). Also see Spot VMs, preemptible VM instances without a maximum lifetime. Legacy and Spot preemptible nodes cannot be used in a node pool with the CONTROLLER role or in the DEFAULT node pool if the CONTROLLER role is not assigned (the DEFAULT node pool will assume the CONTROLLER role).',
  ),
  'spot?': type('boolean').describe(
    'Optional. Whether the nodes are created as Spot VM instances (https://cloud.google.com/compute/docs/instances/spot). Spot VMs are the latest update to legacy preemptible VMs. Spot VMs do not have a maximum lifetime. Legacy and Spot preemptible nodes cannot be used in a node pool with the CONTROLLER role or in the DEFAULT node pool if the CONTROLLER role is not assigned (the DEFAULT node pool will assume the CONTROLLER role).',
  ),
}).describe('Parameters that describe cluster nodes.')

export type GkeNodeConfig = typeof GkeNodeConfigSchema.infer

export const GkeNodePoolConfigSchema = type({
  'autoscaling?': GkeNodePoolAutoscalingConfigSchema.describe(
    'Optional. The autoscaler configuration for this node pool. The autoscaler is enabled only when a valid configuration is present.',
  ),
  'config?': GkeNodeConfigSchema.describe('Optional. The node pool configuration.'),
  'locations?': type('string[]').describe(
    'Optional. The list of Compute Engine zones (https://cloud.google.com/compute/docs/zones#available) where node pool nodes associated with a Dataproc on GKE virtual cluster will be located.Note: All node pools associated with a virtual cluster must be located in the same region as the virtual cluster, and they must be located in the same zone within that region.If a location is not specified during node pool creation, Dataproc on GKE will choose the zone.',
  ),
}).describe(
  'The configuration of a GKE node pool used by a Dataproc-on-GKE cluster (https://cloud.google.com/dataproc/docs/concepts/jobs/dataproc-gke#create-a-dataproc-on-gke-cluster).',
)

export type GkeNodePoolConfig = typeof GkeNodePoolConfigSchema.infer

export const GkeNodePoolTargetSchema = type({
  'nodePool?': type('string').describe(
    "Required. The target GKE node pool. Format: 'projects/{project}/locations/{location}/clusters/{cluster}/nodePools/{node_pool}'",
  ),
  'nodePoolConfig?': GkeNodePoolConfigSchema.describe(
    'Input only. The configuration for the GKE node pool.If specified, Dataproc attempts to create a node pool with the specified shape. If one with the same name already exists, it is verified against all specified fields. If a field differs, the virtual cluster creation will fail.If omitted, any node pool with the specified name is used. If a node pool with the specified name does not exist, Dataproc create a node pool with default values.This is an input only field. It will not be returned by the API.',
  ),
  'roles?': type(
    "'ROLE_UNSPECIFIED' | 'DEFAULT' | 'CONTROLLER' | 'SPARK_DRIVER' | 'SPARK_EXECUTOR'",
  )
    .array()
    .describe('Required. The roles associated with the GKE node pool.'),
}).describe('GKE node pools that Dataproc workloads run on.')

export type GkeNodePoolTarget = typeof GkeNodePoolTargetSchema.infer

export const GkeClusterConfigSchema = type({
  'gkeClusterTarget?': type('string').describe(
    "Optional. A target GKE cluster to deploy to. It must be in the same project and region as the Dataproc cluster (the GKE cluster can be zonal or regional). Format: 'projects/{project}/locations/{location}/clusters/{cluster_id}'",
  ),
  'namespacedGkeDeploymentTarget?': NamespacedGkeDeploymentTargetSchema.describe(
    'Optional. Deprecated. Use gkeClusterTarget. Used only for the deprecated beta. A target for the deployment.',
  ),
  'nodePoolTarget?': type(GkeNodePoolTargetSchema)
    .array()
    .describe(
      'Optional. GKE node pools where workloads will be scheduled. At least one node pool must be assigned the DEFAULT GkeNodePoolTarget.Role. If a GkeNodePoolTarget is not specified, Dataproc constructs a DEFAULT GkeNodePoolTarget. Each role can be given to only one GkeNodePoolTarget. All node pools must have the same location settings.',
    ),
}).describe("The cluster's GKE config.")

export type GkeClusterConfig = typeof GkeClusterConfigSchema.infer

export const NodeInitializationActionSchema = type({
  'executableFile?': type('string').describe('Required. Cloud Storage URI of executable file.'),
  'executionTimeout?': type('string').describe(
    'Optional. Amount of time executable has to complete. Default is 10 minutes (see JSON representation of Duration (https://developers.google.com/protocol-buffers/docs/proto3#json)).Cluster creation fails with an explanatory error message (the name of the executable that caused the error and the exceeded timeout period) if the executable is not completed at end of the timeout period.',
  ),
}).describe(
  'Specifies an executable to run on a fully configured node and a timeout period for executable completion.',
)

export type NodeInitializationAction = typeof NodeInitializationActionSchema.infer

export const LifecycleConfigSchema = type({
  'autoDeleteTime?': type('string').describe(
    'Optional. The time when cluster will be auto-deleted (see JSON representation of Timestamp (https://developers.google.com/protocol-buffers/docs/proto3#json)).',
  ),
  'autoDeleteTtl?': type('string').describe(
    'Optional. The lifetime duration of cluster. The cluster will be auto-deleted at the end of this period. Minimum value is 10 minutes; maximum value is 14 days (see JSON representation of Duration (https://developers.google.com/protocol-buffers/docs/proto3#json)).',
  ),
  'idleDeleteTtl?': type('string').describe(
    'Optional. The duration to keep the cluster alive while idling (when no jobs are running). Passing this threshold will cause the cluster to be deleted. Minimum value is 5 minutes; maximum value is 14 days (see JSON representation of Duration (https://developers.google.com/protocol-buffers/docs/proto3#json)).',
  ),
  'idleStartTime?': type('string').describe(
    'Output only. The time when cluster became idle (most recent job finished) and became eligible for deletion due to idleness (see JSON representation of Timestamp (https://developers.google.com/protocol-buffers/docs/proto3#json)).',
  ),
}).describe('Specifies the cluster auto-delete schedule configuration.')

export type LifecycleConfig = typeof LifecycleConfigSchema.infer

export const IdentityConfigSchema = type({
  'userServiceAccountMapping?': type({ '[string]': 'string' }).describe(
    'Required. Map of user to service account.',
  ),
}).describe(
  'Identity related configuration, including service account based secure multi-tenancy user mappings.',
)

export type IdentityConfig = typeof IdentityConfigSchema.infer

export const KerberosConfigSchema = type({
  'crossRealmTrustAdminServer?': type('string').describe(
    'Optional. The admin server (IP or hostname) for the remote trusted realm in a cross realm trust relationship.',
  ),
  'crossRealmTrustKdc?': type('string').describe(
    'Optional. The KDC (IP or hostname) for the remote trusted realm in a cross realm trust relationship.',
  ),
  'crossRealmTrustRealm?': type('string').describe(
    'Optional. The remote realm the Dataproc on-cluster KDC will trust, should the user enable cross realm trust.',
  ),
  'crossRealmTrustSharedPasswordUri?': type('string').describe(
    'Optional. The Cloud Storage URI of a KMS encrypted file containing the shared password between the on-cluster Kerberos realm and the remote trusted realm, in a cross realm trust relationship.',
  ),
  'enableKerberos?': type('boolean').describe(
    'Optional. Flag to indicate whether to Kerberize the cluster (default: false). Set this field to true to enable Kerberos on a cluster.',
  ),
  'kdcDbKeyUri?': type('string').describe(
    'Optional. The Cloud Storage URI of a KMS encrypted file containing the master key of the KDC database.',
  ),
  'keyPasswordUri?': type('string').describe(
    'Optional. The Cloud Storage URI of a KMS encrypted file containing the password to the user provided key. For the self-signed certificate, this password is generated by Dataproc.',
  ),
  'keystorePasswordUri?': type('string').describe(
    'Optional. The Cloud Storage URI of a KMS encrypted file containing the password to the user provided keystore. For the self-signed certificate, this password is generated by Dataproc.',
  ),
  'keystoreUri?': type('string').describe(
    'Optional. The Cloud Storage URI of the keystore file used for SSL encryption. If not provided, Dataproc will provide a self-signed certificate.',
  ),
  'kmsKeyUri?': type('string').describe(
    'Optional. The uri of the KMS key used to encrypt various sensitive files.',
  ),
  'realm?': type('string').describe(
    'Optional. The name of the on-cluster Kerberos realm. If not specified, the uppercased domain of hostnames will be the realm.',
  ),
  'rootPrincipalPasswordUri?': type('string').describe(
    'Optional. The Cloud Storage URI of a KMS encrypted file containing the root principal password.',
  ),
  'tgtLifetimeHours?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Optional. The lifetime of the ticket granting ticket, in hours. If not specified, or user specifies 0, then default value 10 will be used.',
  ),
  'truststorePasswordUri?': type('string').describe(
    'Optional. The Cloud Storage URI of a KMS encrypted file containing the password to the user provided truststore. For the self-signed certificate, this password is generated by Dataproc.',
  ),
  'truststoreUri?': type('string').describe(
    'Optional. The Cloud Storage URI of the truststore file used for SSL encryption. If not provided, Dataproc will provide a self-signed certificate.',
  ),
}).describe('Specifies Kerberos related configuration.')

export type KerberosConfig = typeof KerberosConfigSchema.infer

export const SecurityConfigSchema = type({
  'identityConfig?': IdentityConfigSchema.describe(
    'Optional. Identity related configuration, including service account based secure multi-tenancy user mappings.',
  ),
  'kerberosConfig?': KerberosConfigSchema.describe('Optional. Kerberos related configuration.'),
}).describe('Security related configuration, including encryption, Kerberos, etc.')

export type SecurityConfig = typeof SecurityConfigSchema.infer

export const SoftwareConfigSchema = type({
  'imageVersion?': type('string').describe(
    'Optional. The version of software inside the cluster. It must be one of the supported Dataproc Versions (https://cloud.google.com/dataproc/docs/concepts/versioning/dataproc-versions#supported_dataproc_versions), such as "1.2" (including a subminor version, such as "1.2.29"), or the "preview" version (https://cloud.google.com/dataproc/docs/concepts/versioning/dataproc-versions#other_versions). If unspecified, it defaults to the latest Debian version.',
  ),
  'optionalComponents?': type(
    "'COMPONENT_UNSPECIFIED' | 'ANACONDA' | 'DOCKER' | 'DRUID' | 'FLINK' | 'HBASE' | 'HIVE_WEBHCAT' | 'HUDI' | 'JUPYTER' | 'PRESTO' | 'TRINO' | 'RANGER' | 'SOLR' | 'ZEPPELIN' | 'ZOOKEEPER'",
  )
    .array()
    .describe('Optional. The set of components to activate on the cluster.'),
  'properties?': type({ '[string]': 'string' }).describe(
    'Optional. The properties to set on daemon config files.Property keys are specified in prefix:property format, for example core:hadoop.tmp.dir. The following are supported prefixes and their mappings: capacity-scheduler: capacity-scheduler.xml core: core-site.xml distcp: distcp-default.xml hdfs: hdfs-site.xml hive: hive-site.xml mapred: mapred-site.xml pig: pig.properties spark: spark-defaults.conf yarn: yarn-site.xmlFor more information, see Cluster properties (https://cloud.google.com/dataproc/docs/concepts/cluster-properties).',
  ),
}).describe('Specifies the selection and config of software inside the cluster.')

export type SoftwareConfig = typeof SoftwareConfigSchema.infer

export const ClusterConfigSchema = type({
  'autoscalingConfig?': AutoscalingConfigSchema.describe(
    'Optional. Autoscaling config for the policy associated with the cluster. Cluster does not autoscale if this field is unset.',
  ),
  'auxiliaryNodeGroups?': type(AuxiliaryNodeGroupSchema)
    .array()
    .describe('Optional. The node group settings.'),
  'configBucket?': type('string').describe(
    "Optional. A Cloud Storage bucket used to stage job dependencies, config files, and job driver console output. If you do not specify a staging bucket, Cloud Dataproc will determine a Cloud Storage location (US, ASIA, or EU) for your cluster's staging bucket according to the Compute Engine zone where your cluster is deployed, and then create and manage this project-level, per-location bucket (see Dataproc staging and temp buckets (https://cloud.google.com/dataproc/docs/concepts/configuring-clusters/staging-bucket)). This field requires a Cloud Storage bucket name, not a gs://... URI to a Cloud Storage bucket.",
  ),
  'dataprocMetricConfig?': DataprocMetricConfigSchema.describe(
    'Optional. The config for Dataproc metrics.',
  ),
  'encryptionConfig?': EncryptionConfigSchema.describe(
    'Optional. Encryption settings for the cluster.',
  ),
  'endpointConfig?': EndpointConfigSchema.describe(
    'Optional. Port/endpoint configuration for this cluster',
  ),
  'gceClusterConfig?': GceClusterConfigSchema.describe(
    'Optional. The shared Compute Engine config settings for all instances in a cluster.',
  ),
  'gkeClusterConfig?': GkeClusterConfigSchema.describe(
    'Optional. BETA. The Kubernetes Engine config for Dataproc clusters deployed to The Kubernetes Engine config for Dataproc clusters deployed to Kubernetes. These config settings are mutually exclusive with Compute Engine-based options, such as gce_cluster_config, master_config, worker_config, secondary_worker_config, and autoscaling_config.',
  ),
  'initializationActions?': type(NodeInitializationActionSchema)
    .array()
    .describe(
      "Optional. Commands to execute on each node after config is completed. By default, executables are run on master and all worker nodes. You can test a node's role metadata to run an executable on a master or worker node, as shown below using curl (you can also use wget): ROLE=$(curl -H Metadata-Flavor:Google http://metadata/computeMetadata/v1/instance/attributes/dataproc-role) if [[ \"${ROLE}\" == 'Master' ]]; then ... master specific actions ... else ... worker specific actions ... fi ",
    ),
  'lifecycleConfig?': LifecycleConfigSchema.describe(
    'Optional. Lifecycle setting for the cluster.',
  ),
  'masterConfig?': InstanceGroupConfigSchema.describe(
    "Optional. The Compute Engine config settings for the cluster's master instance.",
  ),
  'metastoreConfig?': MetastoreConfigSchema.describe('Optional. Metastore configuration.'),
  'secondaryWorkerConfig?': InstanceGroupConfigSchema.describe(
    "Optional. The Compute Engine config settings for a cluster's secondary worker instances",
  ),
  'securityConfig?': SecurityConfigSchema.describe('Optional. Security settings for the cluster.'),
  'softwareConfig?': SoftwareConfigSchema.describe(
    'Optional. The config settings for cluster software.',
  ),
  'tempBucket?': type('string').describe(
    "Optional. A Cloud Storage bucket used to store ephemeral cluster and jobs data, such as Spark and MapReduce history files. If you do not specify a temp bucket, Dataproc will determine a Cloud Storage location (US, ASIA, or EU) for your cluster's temp bucket according to the Compute Engine zone where your cluster is deployed, and then create and manage this project-level, per-location bucket. The default bucket has a TTL of 90 days, but you can use any TTL (or none) if you specify a bucket (see Dataproc staging and temp buckets (https://cloud.google.com/dataproc/docs/concepts/configuring-clusters/staging-bucket)). This field requires a Cloud Storage bucket name, not a gs://... URI to a Cloud Storage bucket.",
  ),
  'workerConfig?': InstanceGroupConfigSchema.describe(
    "Optional. The Compute Engine config settings for the cluster's worker instances.",
  ),
}).describe('The cluster config.')

export type ClusterConfig = typeof ClusterConfigSchema.infer

export const ClusterMetricsSchema = type({
  'hdfsMetrics?': type({ '[string]': 'string' }).describe('The HDFS metrics.'),
  'yarnMetrics?': type({ '[string]': 'string' }).describe('YARN metrics.'),
}).describe(
  'Contains cluster daemon metrics, such as HDFS and YARN stats.Beta Feature: This report is available for testing purposes only. It may be changed before final release.',
)

export type ClusterMetrics = typeof ClusterMetricsSchema.infer

export const ClusterStatusSchema = type({
  'detail?': type('string').describe("Optional. Output only. Details of cluster's state."),
  'state?': type(
    "'UNKNOWN' | 'CREATING' | 'RUNNING' | 'ERROR' | 'ERROR_DUE_TO_UPDATE' | 'DELETING' | 'UPDATING' | 'STOPPING' | 'STOPPED' | 'STARTING' | 'REPAIRING'",
  ).describe("Output only. The cluster's state."),
  'stateStartTime?': type('string').describe(
    'Output only. Time when this state was entered (see JSON representation of Timestamp (https://developers.google.com/protocol-buffers/docs/proto3#json)).',
  ),
  'substate?': type("'UNSPECIFIED' | 'UNHEALTHY' | 'STALE_STATUS'").describe(
    'Output only. Additional state information that includes status reported by the agent.',
  ),
}).describe('The status of a cluster and its instances.')

export type ClusterStatus = typeof ClusterStatusSchema.infer

export const KubernetesSoftwareConfigSchema = type({
  'componentVersion?': type({ '[string]': 'string' }).describe(
    'The components that should be installed in this Dataproc cluster. The key must be a string from the KubernetesComponent enumeration. The value is the version of the software to be installed. At least one entry must be specified.',
  ),
  'properties?': type({ '[string]': 'string' }).describe(
    'The properties to set on daemon config files.Property keys are specified in prefix:property format, for example spark:spark.kubernetes.container.image. The following are supported prefixes and their mappings: spark: spark-defaults.confFor more information, see Cluster properties (https://cloud.google.com/dataproc/docs/concepts/cluster-properties).',
  ),
}).describe('The software configuration for this Dataproc cluster running on Kubernetes.')

export type KubernetesSoftwareConfig = typeof KubernetesSoftwareConfigSchema.infer

export const KubernetesClusterConfigSchema = type({
  'gkeClusterConfig?': GkeClusterConfigSchema.describe(
    'Required. The configuration for running the Dataproc cluster on GKE.',
  ),
  'kubernetesNamespace?': type('string').describe(
    'Optional. A namespace within the Kubernetes cluster to deploy into. If this namespace does not exist, it is created. If it exists, Dataproc verifies that another Dataproc VirtualCluster is not installed into it. If not specified, the name of the Dataproc Cluster is used.',
  ),
  'kubernetesSoftwareConfig?': KubernetesSoftwareConfigSchema.describe(
    'Optional. The software configuration for this Dataproc cluster running on Kubernetes.',
  ),
}).describe('The configuration for running the Dataproc cluster on Kubernetes.')

export type KubernetesClusterConfig = typeof KubernetesClusterConfigSchema.infer

export const VirtualClusterConfigSchema = type({
  'auxiliaryServicesConfig?': AuxiliaryServicesConfigSchema.describe(
    'Optional. Configuration of auxiliary services used by this cluster.',
  ),
  'kubernetesClusterConfig?': KubernetesClusterConfigSchema.describe(
    'Required. The configuration for running the Dataproc cluster on Kubernetes.',
  ),
  'stagingBucket?': type('string').describe(
    "Optional. A Cloud Storage bucket used to stage job dependencies, config files, and job driver console output. If you do not specify a staging bucket, Cloud Dataproc will determine a Cloud Storage location (US, ASIA, or EU) for your cluster's staging bucket according to the Compute Engine zone where your cluster is deployed, and then create and manage this project-level, per-location bucket (see Dataproc staging and temp buckets (https://cloud.google.com/dataproc/docs/concepts/configuring-clusters/staging-bucket)). This field requires a Cloud Storage bucket name, not a gs://... URI to a Cloud Storage bucket.",
  ),
}).describe(
  'The Dataproc cluster config for a cluster that does not directly control the underlying compute resources, such as a Dataproc-on-GKE cluster (https://cloud.google.com/dataproc/docs/guides/dpgke/dataproc-gke-overview).',
)

export type VirtualClusterConfig = typeof VirtualClusterConfigSchema.infer

export const ClusterSchema = type({
  'clusterName?': type('string').describe(
    'Required. The cluster name, which must be unique within a project. The name must start with a lowercase letter, and can contain up to 51 lowercase letters, numbers, and hyphens. It cannot end with a hyphen. The name of a deleted cluster can be reused.',
  ),
  'clusterUuid?': type('string').describe(
    'Output only. A cluster UUID (Unique Universal Identifier). Dataproc generates this value when it creates the cluster.',
  ),
  'config?': ClusterConfigSchema.describe(
    'Optional. The cluster config for a cluster of Compute Engine Instances. Note that Dataproc may set default values, and values may change when clusters are updated.Exactly one of ClusterConfig or VirtualClusterConfig must be specified.',
  ),
  'labels?': type({ '[string]': 'string' }).describe(
    'Optional. The labels to associate with this cluster. Label keys must contain 1 to 63 characters, and must conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt). Label values may be empty, but, if present, must contain 1 to 63 characters, and must conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt). No more than 32 labels can be associated with a cluster.',
  ),
  'metrics?': ClusterMetricsSchema.describe(
    'Output only. Contains cluster daemon metrics such as HDFS and YARN stats.Beta Feature: This report is available for testing purposes only. It may be changed before final release.',
  ),
  'projectId?': type('string').describe(
    'Required. The Google Cloud Platform project ID that the cluster belongs to.',
  ),
  'status?': ClusterStatusSchema.describe('Output only. Cluster status.'),
  'statusHistory?': type(ClusterStatusSchema)
    .array()
    .describe('Output only. The previous cluster status.'),
  'virtualClusterConfig?': VirtualClusterConfigSchema.describe(
    'Optional. The virtual cluster config is used when creating a Dataproc cluster that does not directly control the underlying compute resources, for example, when creating a Dataproc-on-GKE cluster (https://cloud.google.com/dataproc/docs/guides/dpgke/dataproc-gke-overview). Dataproc may set default values, and values may change when clusters are updated. Exactly one of config or virtual_cluster_config must be specified.',
  ),
}).describe('Describes the identifying information, config, and status of a Dataproc cluster')

export type Cluster = typeof ClusterSchema.infer

export const ClusterOperationSchema = type({
  'done?': type('boolean').describe('Output only. Indicates the operation is done.'),
  'error?': type('string').describe('Output only. Error, if operation failed.'),
  'operationId?': type('string').describe('Output only. The id of the cluster operation.'),
}).describe('The cluster operation triggered by a workflow.')

export type ClusterOperation = typeof ClusterOperationSchema.infer

export const ClusterOperationStatusSchema = type({
  'details?': type('string').describe(
    'Output only. A message containing any operation metadata details.',
  ),
  'innerState?': type('string').describe(
    'Output only. A message containing the detailed operation state.',
  ),
  'state?': type("'UNKNOWN' | 'PENDING' | 'RUNNING' | 'DONE'").describe(
    'Output only. A message containing the operation state.',
  ),
  'stateStartTime?': type('string').describe('Output only. The time this state was entered.'),
}).describe('The status of the operation.')

export type ClusterOperationStatus = typeof ClusterOperationStatusSchema.infer

export const ClusterOperationMetadataSchema = type({
  'childOperationIds?': type('string[]').describe('Output only. Child operation ids'),
  'clusterName?': type('string').describe('Output only. Name of the cluster for the operation.'),
  'clusterUuid?': type('string').describe('Output only. Cluster UUID for the operation.'),
  'description?': type('string').describe('Output only. Short description of operation.'),
  'labels?': type({ '[string]': 'string' }).describe(
    'Output only. Labels associated with the operation',
  ),
  'operationType?': type('string').describe('Output only. The operation type.'),
  'status?': ClusterOperationStatusSchema.describe('Output only. Current operation status.'),
  'statusHistory?': type(ClusterOperationStatusSchema)
    .array()
    .describe('Output only. The previous operation status.'),
  'warnings?': type('string[]').describe(
    'Output only. Errors encountered during operation execution.',
  ),
}).describe('Metadata describing the operation.')

export type ClusterOperationMetadata = typeof ClusterOperationMetadataSchema.infer

export const ClusterSelectorSchema = type({
  'clusterLabels?': type({ '[string]': 'string' }).describe(
    'Required. The cluster labels. Cluster must have all labels to match.',
  ),
  'zone?': type('string').describe(
    'Optional. The zone where workflow process executes. This parameter does not affect the selection of the cluster.If unspecified, the zone of the first cluster matching the selector is used.',
  ),
}).describe('A selector that chooses target cluster for jobs based on metadata.')

export type ClusterSelector = typeof ClusterSelectorSchema.infer

export const IntervalSchema = type({
  'endTime?': type('string').describe(
    'Optional. Exclusive end of the interval.If specified, a Timestamp matching this interval will have to be before the end.',
  ),
  'startTime?': type('string').describe(
    'Optional. Inclusive start of the interval.If specified, a Timestamp matching this interval will have to be the same or after the start.',
  ),
}).describe(
  'Represents a time interval, encoded as a Timestamp start (inclusive) and a Timestamp end (exclusive).The start must be less than or equal to the end. When the start equals the end, the interval is empty (matches no time). When both start and end are unspecified, the interval matches any time.',
)

export type Interval = typeof IntervalSchema.infer

export const DiagnoseClusterRequestSchema = type({
  'diagnosisInterval?': IntervalSchema.describe(
    'Optional. Time interval in which diagnosis should be carried out on the cluster.',
  ),
  'job?': type('string').describe(
    'Optional. DEPRECATED Specifies the job on which diagnosis is to be performed. Format: projects/{project}/regions/{region}/jobs/{job}',
  ),
  'jobs?': type('string[]').describe(
    'Optional. Specifies a list of jobs on which diagnosis is to be performed. Format: projects/{project}/regions/{region}/jobs/{job}',
  ),
  'yarnApplicationId?': type('string').describe(
    'Optional. DEPRECATED Specifies the yarn application on which diagnosis is to be performed.',
  ),
  'yarnApplicationIds?': type('string[]').describe(
    'Optional. Specifies a list of yarn applications on which diagnosis is to be performed.',
  ),
}).describe('A request to collect cluster diagnostic information.')

export type DiagnoseClusterRequest = typeof DiagnoseClusterRequestSchema.infer

export const DiagnoseClusterResultsSchema = type({
  'outputUri?': type('string').describe(
    'Output only. The Cloud Storage URI of the diagnostic output. The output report is a plain text file with a summary of collected diagnostics.',
  ),
}).describe('The location of diagnostic output.')

export type DiagnoseClusterResults = typeof DiagnoseClusterResultsSchema.infer

export const DriverSchedulingConfigSchema = type({
  'memoryMb?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Required. The amount of memory in MB the driver is requesting.',
  ),
  'vcores?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Required. The number of vCPUs the driver is requesting.',
  ),
}).describe('Driver scheduling configuration.')

export type DriverSchedulingConfig = typeof DriverSchedulingConfigSchema.infer

export const EmptySchema = type({}).describe(
  'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); } ',
)

export type Empty = typeof EmptySchema.infer

export const GetPolicyOptionsSchema = type({
  'requestedPolicyVersion?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Optional. The maximum policy version that will be used to format the policy.Valid values are 0, 1, and 3. Requests specifying an invalid value will be rejected.Requests for policies with any conditional role bindings must specify version 3. Policies with no conditional role bindings may specify any valid value or leave the field unset.The policy in the response might use the policy version that you specified, or it might use a lower policy version. For example, if you specify version 3, but the policy has no conditional role bindings, the response uses version 1.To learn which resources support conditions in their IAM policies, see the IAM documentation (https://cloud.google.com/iam/help/conditions/resource-policies).',
  ),
}).describe('Encapsulates settings provided to GetIamPolicy.')

export type GetPolicyOptions = typeof GetPolicyOptionsSchema.infer

export const GetIamPolicyRequestSchema = type({
  'options?': GetPolicyOptionsSchema.describe(
    'OPTIONAL: A GetPolicyOptions object for specifying options to GetIamPolicy.',
  ),
}).describe('Request message for GetIamPolicy method.')

export type GetIamPolicyRequest = typeof GetIamPolicyRequestSchema.infer

export const LoggingConfigSchema = type({
  'driverLogLevels?': type({
    '[string]':
      "'LEVEL_UNSPECIFIED' | 'ALL' | 'TRACE' | 'DEBUG' | 'INFO' | 'WARN' | 'ERROR' | 'FATAL' | 'OFF'",
  }).describe(
    "The per-package log levels for the driver. This may include \"root\" package name to configure rootLogger. Examples: 'com.google = FATAL', 'root = INFO', 'org.apache = DEBUG'",
  ),
}).describe('The runtime logging config of the job.')

export type LoggingConfig = typeof LoggingConfigSchema.infer

export const HadoopJobSchema = type({
  'archiveUris?': type('string[]').describe(
    'Optional. HCFS URIs of archives to be extracted in the working directory of Hadoop drivers and tasks. Supported file types: .jar, .tar, .tar.gz, .tgz, or .zip.',
  ),
  'args?': type('string[]').describe(
    'Optional. The arguments to pass to the driver. Do not include arguments, such as -libjars or -Dfoo=bar, that can be set as job properties, since a collision may occur that causes an incorrect job submission.',
  ),
  'fileUris?': type('string[]').describe(
    'Optional. HCFS (Hadoop Compatible Filesystem) URIs of files to be copied to the working directory of Hadoop drivers and distributed tasks. Useful for naively parallel tasks.',
  ),
  'jarFileUris?': type('string[]').describe(
    'Optional. Jar file URIs to add to the CLASSPATHs of the Hadoop driver and tasks.',
  ),
  'loggingConfig?': LoggingConfigSchema.describe(
    'Optional. The runtime log config for job execution.',
  ),
  'mainClass?': type('string').describe(
    "The name of the driver's main class. The jar file containing the class must be in the default CLASSPATH or specified in jar_file_uris.",
  ),
  'mainJarFileUri?': type('string').describe(
    "The HCFS URI of the jar file containing the main class. Examples: 'gs://foo-bucket/analytics-binaries/extract-useful-metrics-mr.jar' 'hdfs:/tmp/test-samples/custom-wordcount.jar' 'file:///home/usr/lib/hadoop-mapreduce/hadoop-mapreduce-examples.jar'",
  ),
  'properties?': type({ '[string]': 'string' }).describe(
    'Optional. A mapping of property names to values, used to configure Hadoop. Properties that conflict with values set by the Dataproc API may be overwritten. Can include properties set in /etc/hadoop/conf/*-site and classes in user code.',
  ),
}).describe(
  'A Dataproc job for running Apache Hadoop MapReduce (https://hadoop.apache.org/docs/current/hadoop-mapreduce-client/hadoop-mapreduce-client-core/MapReduceTutorial.html) jobs on Apache Hadoop YARN (https://hadoop.apache.org/docs/r2.7.1/hadoop-yarn/hadoop-yarn-site/YARN.html).',
)

export type HadoopJob = typeof HadoopJobSchema.infer

export const QueryListSchema = type({
  'queries?': type('string[]').describe(
    'Required. The queries to execute. You do not need to end a query expression with a semicolon. Multiple queries can be specified in one string by separating each with a semicolon. Here is an example of a Dataproc API snippet that uses a QueryList to specify a HiveJob: "hiveJob": { "queryList": { "queries": [ "query1", "query2", "query3;query4", ] } } ',
  ),
}).describe('A list of queries to run on a cluster.')

export type QueryList = typeof QueryListSchema.infer

export const HiveJobSchema = type({
  'continueOnFailure?': type('boolean').describe(
    'Optional. Whether to continue executing queries if a query fails. The default value is false. Setting to true can be useful when executing independent parallel queries.',
  ),
  'jarFileUris?': type('string[]').describe(
    'Optional. HCFS URIs of jar files to add to the CLASSPATH of the Hive server and Hadoop MapReduce (MR) tasks. Can contain Hive SerDes and UDFs.',
  ),
  'properties?': type({ '[string]': 'string' }).describe(
    'Optional. A mapping of property names and values, used to configure Hive. Properties that conflict with values set by the Dataproc API may be overwritten. Can include properties set in /etc/hadoop/conf/*-site.xml, /etc/hive/conf/hive-site.xml, and classes in user code.',
  ),
  'queryFileUri?': type('string').describe(
    'The HCFS URI of the script that contains Hive queries.',
  ),
  'queryList?': QueryListSchema.describe('A list of queries.'),
  'scriptVariables?': type({ '[string]': 'string' }).describe(
    'Optional. Mapping of query variable names to values (equivalent to the Hive command: SET name="value";).',
  ),
}).describe('A Dataproc job for running Apache Hive (https://hive.apache.org/) queries on YARN.')

export type HiveJob = typeof HiveJobSchema.infer

export const InjectCredentialsRequestSchema = type({
  'clusterUuid?': type('string').describe('Required. The cluster UUID.'),
  'credentialsCiphertext?': type('string').describe(
    'Required. The encrypted credentials being injected in to the cluster.The client is responsible for encrypting the credentials in a way that is supported by the cluster.A wrapped value is used here so that the actual contents of the encrypted credentials are not written to audit logs.',
  ),
}).describe('A request to inject credentials into a cluster.')

export type InjectCredentialsRequest = typeof InjectCredentialsRequestSchema.infer

export const InstantiateWorkflowTemplateRequestSchema = type({
  'parameters?': type({ '[string]': 'string' }).describe(
    'Optional. Map from parameter names to values that should be used for those parameters. Values may not exceed 1000 characters.',
  ),
  'requestId?': type('string').describe(
    'Optional. A tag that prevents multiple concurrent workflow instances with the same tag from running. This mitigates risk of concurrent instances started due to retries.It is recommended to always set this value to a UUID (https://en.wikipedia.org/wiki/Universally_unique_identifier).The tag must contain only letters (a-z, A-Z), numbers (0-9), underscores (_), and hyphens (-). The maximum length is 40 characters.',
  ),
  'version?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Optional. The version of workflow template to instantiate. If specified, the workflow will be instantiated only if the current version of the workflow template has the supplied version.This option cannot be used to instantiate a previous version of workflow template.',
  ),
}).describe('A request to instantiate a workflow template.')

export type InstantiateWorkflowTemplateRequest =
  typeof InstantiateWorkflowTemplateRequestSchema.infer

export const PigJobSchema = type({
  'continueOnFailure?': type('boolean').describe(
    'Optional. Whether to continue executing queries if a query fails. The default value is false. Setting to true can be useful when executing independent parallel queries.',
  ),
  'jarFileUris?': type('string[]').describe(
    'Optional. HCFS URIs of jar files to add to the CLASSPATH of the Pig Client and Hadoop MapReduce (MR) tasks. Can contain Pig UDFs.',
  ),
  'loggingConfig?': LoggingConfigSchema.describe(
    'Optional. The runtime log config for job execution.',
  ),
  'properties?': type({ '[string]': 'string' }).describe(
    'Optional. A mapping of property names to values, used to configure Pig. Properties that conflict with values set by the Dataproc API may be overwritten. Can include properties set in /etc/hadoop/conf/*-site.xml, /etc/pig/conf/pig.properties, and classes in user code.',
  ),
  'queryFileUri?': type('string').describe(
    'The HCFS URI of the script that contains the Pig queries.',
  ),
  'queryList?': QueryListSchema.describe('A list of queries.'),
  'scriptVariables?': type({ '[string]': 'string' }).describe(
    'Optional. Mapping of query variable names to values (equivalent to the Pig command: name=[value]).',
  ),
}).describe('A Dataproc job for running Apache Pig (https://pig.apache.org/) queries on YARN.')

export type PigJob = typeof PigJobSchema.infer

export const JobPlacementSchema = type({
  'clusterLabels?': type({ '[string]': 'string' }).describe(
    'Optional. Cluster labels to identify a cluster where the job will be submitted.',
  ),
  'clusterName?': type('string').describe(
    'Required. The name of the cluster where the job will be submitted.',
  ),
  'clusterUuid?': type('string').describe(
    'Output only. A cluster UUID generated by the Dataproc service when the job is submitted.',
  ),
}).describe('Dataproc job config.')

export type JobPlacement = typeof JobPlacementSchema.infer

export const PrestoJobSchema = type({
  'clientTags?': type('string[]').describe('Optional. Presto client tags to attach to this query'),
  'continueOnFailure?': type('boolean').describe(
    'Optional. Whether to continue executing queries if a query fails. The default value is false. Setting to true can be useful when executing independent parallel queries.',
  ),
  'loggingConfig?': LoggingConfigSchema.describe(
    'Optional. The runtime log config for job execution.',
  ),
  'outputFormat?': type('string').describe(
    'Optional. The format in which query output will be displayed. See the Presto documentation for supported output formats',
  ),
  'properties?': type({ '[string]': 'string' }).describe(
    'Optional. A mapping of property names to values. Used to set Presto session properties (https://prestodb.io/docs/current/sql/set-session.html) Equivalent to using the --session flag in the Presto CLI',
  ),
  'queryFileUri?': type('string').describe('The HCFS URI of the script that contains SQL queries.'),
  'queryList?': QueryListSchema.describe('A list of queries.'),
}).describe(
  'A Dataproc job for running Presto (https://prestosql.io/) queries. IMPORTANT: The Dataproc Presto Optional Component (https://cloud.google.com/dataproc/docs/concepts/components/presto) must be enabled when the cluster is created to submit a Presto job to the cluster.',
)

export type PrestoJob = typeof PrestoJobSchema.infer

export const PySparkJobSchema = type({
  'archiveUris?': type('string[]').describe(
    'Optional. HCFS URIs of archives to be extracted into the working directory of each executor. Supported file types: .jar, .tar, .tar.gz, .tgz, and .zip.',
  ),
  'args?': type('string[]').describe(
    'Optional. The arguments to pass to the driver. Do not include arguments, such as --conf, that can be set as job properties, since a collision may occur that causes an incorrect job submission.',
  ),
  'fileUris?': type('string[]').describe(
    'Optional. HCFS URIs of files to be placed in the working directory of each executor. Useful for naively parallel tasks.',
  ),
  'jarFileUris?': type('string[]').describe(
    'Optional. HCFS URIs of jar files to add to the CLASSPATHs of the Python driver and tasks.',
  ),
  'loggingConfig?': LoggingConfigSchema.describe(
    'Optional. The runtime log config for job execution.',
  ),
  'mainPythonFileUri?': type('string').describe(
    'Required. The HCFS URI of the main Python file to use as the driver. Must be a .py file.',
  ),
  'properties?': type({ '[string]': 'string' }).describe(
    'Optional. A mapping of property names to values, used to configure PySpark. Properties that conflict with values set by the Dataproc API may be overwritten. Can include properties set in /etc/spark/conf/spark-defaults.conf and classes in user code.',
  ),
  'pythonFileUris?': type('string[]').describe(
    'Optional. HCFS file URIs of Python files to pass to the PySpark framework. Supported file types: .py, .egg, and .zip.',
  ),
}).describe(
  'A Dataproc job for running Apache PySpark (https://spark.apache.org/docs/0.9.0/python-programming-guide.html) applications on YARN.',
)

export type PySparkJob = typeof PySparkJobSchema.infer

export const JobReferenceSchema = type({
  'jobId?': type('string').describe(
    'Optional. The job ID, which must be unique within the project.The ID must contain only letters (a-z, A-Z), numbers (0-9), underscores (_), or hyphens (-). The maximum length is 100 characters.If not specified by the caller, the job ID will be provided by the server.',
  ),
  'projectId?': type('string').describe(
    'Optional. The ID of the Google Cloud Platform project that the job belongs to. If specified, must match the request project ID.',
  ),
}).describe('Encapsulates the full scoping used to reference a job.')

export type JobReference = typeof JobReferenceSchema.infer

export const JobSchedulingSchema = type({
  'maxFailuresPerHour?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Optional. Maximum number of times per hour a driver may be restarted as a result of driver exiting with non-zero code before job is reported failed.A job may be reported as thrashing if the driver exits with a non-zero code four times within a 10-minute window.Maximum value is 10.Note: This restartable job option is not supported in Dataproc workflow templates (https://cloud.google.com/dataproc/docs/concepts/workflows/using-workflows#adding_jobs_to_a_template).',
  ),
  'maxFailuresTotal?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Optional. Maximum total number of times a driver may be restarted as a result of the driver exiting with a non-zero code. After the maximum number is reached, the job will be reported as failed.Maximum value is 240.Note: Currently, this restartable job option is not supported in Dataproc workflow templates (https://cloud.google.com/dataproc/docs/concepts/workflows/using-workflows#adding_jobs_to_a_template).',
  ),
}).describe('Job scheduling options.')

export type JobScheduling = typeof JobSchedulingSchema.infer

export const SparkJobSchema = type({
  'archiveUris?': type('string[]').describe(
    'Optional. HCFS URIs of archives to be extracted into the working directory of each executor. Supported file types: .jar, .tar, .tar.gz, .tgz, and .zip.',
  ),
  'args?': type('string[]').describe(
    'Optional. The arguments to pass to the driver. Do not include arguments, such as --conf, that can be set as job properties, since a collision may occur that causes an incorrect job submission.',
  ),
  'fileUris?': type('string[]').describe(
    'Optional. HCFS URIs of files to be placed in the working directory of each executor. Useful for naively parallel tasks.',
  ),
  'jarFileUris?': type('string[]').describe(
    'Optional. HCFS URIs of jar files to add to the CLASSPATHs of the Spark driver and tasks.',
  ),
  'loggingConfig?': LoggingConfigSchema.describe(
    'Optional. The runtime log config for job execution.',
  ),
  'mainClass?': type('string').describe(
    "The name of the driver's main class. The jar file that contains the class must be in the default CLASSPATH or specified in jar_file_uris.",
  ),
  'mainJarFileUri?': type('string').describe(
    'The HCFS URI of the jar file that contains the main class.',
  ),
  'properties?': type({ '[string]': 'string' }).describe(
    'Optional. A mapping of property names to values, used to configure Spark. Properties that conflict with values set by the Dataproc API may be overwritten. Can include properties set in /etc/spark/conf/spark-defaults.conf and classes in user code.',
  ),
}).describe(
  'A Dataproc job for running Apache Spark (https://spark.apache.org/) applications on YARN.',
)

export type SparkJob = typeof SparkJobSchema.infer

export const SparkRJobSchema = type({
  'archiveUris?': type('string[]').describe(
    'Optional. HCFS URIs of archives to be extracted into the working directory of each executor. Supported file types: .jar, .tar, .tar.gz, .tgz, and .zip.',
  ),
  'args?': type('string[]').describe(
    'Optional. The arguments to pass to the driver. Do not include arguments, such as --conf, that can be set as job properties, since a collision may occur that causes an incorrect job submission.',
  ),
  'fileUris?': type('string[]').describe(
    'Optional. HCFS URIs of files to be placed in the working directory of each executor. Useful for naively parallel tasks.',
  ),
  'loggingConfig?': LoggingConfigSchema.describe(
    'Optional. The runtime log config for job execution.',
  ),
  'mainRFileUri?': type('string').describe(
    'Required. The HCFS URI of the main R file to use as the driver. Must be a .R file.',
  ),
  'properties?': type({ '[string]': 'string' }).describe(
    'Optional. A mapping of property names to values, used to configure SparkR. Properties that conflict with values set by the Dataproc API may be overwritten. Can include properties set in /etc/spark/conf/spark-defaults.conf and classes in user code.',
  ),
}).describe(
  'A Dataproc job for running Apache SparkR (https://spark.apache.org/docs/latest/sparkr.html) applications on YARN.',
)

export type SparkRJob = typeof SparkRJobSchema.infer

export const SparkSqlJobSchema = type({
  'jarFileUris?': type('string[]').describe(
    'Optional. HCFS URIs of jar files to be added to the Spark CLASSPATH.',
  ),
  'loggingConfig?': LoggingConfigSchema.describe(
    'Optional. The runtime log config for job execution.',
  ),
  'properties?': type({ '[string]': 'string' }).describe(
    "Optional. A mapping of property names to values, used to configure Spark SQL's SparkConf. Properties that conflict with values set by the Dataproc API may be overwritten.",
  ),
  'queryFileUri?': type('string').describe('The HCFS URI of the script that contains SQL queries.'),
  'queryList?': QueryListSchema.describe('A list of queries.'),
  'scriptVariables?': type({ '[string]': 'string' }).describe(
    'Optional. Mapping of query variable names to values (equivalent to the Spark SQL command: SET name="value";).',
  ),
}).describe('A Dataproc job for running Apache Spark SQL (https://spark.apache.org/sql/) queries.')

export type SparkSqlJob = typeof SparkSqlJobSchema.infer

export const JobStatusSchema = type({
  'details?': type('string').describe(
    'Optional. Output only. Job state details, such as an error description if the state is ERROR.',
  ),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'PENDING' | 'SETUP_DONE' | 'RUNNING' | 'CANCEL_PENDING' | 'CANCEL_STARTED' | 'CANCELLED' | 'DONE' | 'ERROR' | 'ATTEMPT_FAILURE'",
  ).describe('Output only. A state message specifying the overall job state.'),
  'stateStartTime?': type('string').describe('Output only. The time when this state was entered.'),
  'substate?': type("'UNSPECIFIED' | 'SUBMITTED' | 'QUEUED' | 'STALE_STATUS'").describe(
    'Output only. Additional state information, which includes status reported by the agent.',
  ),
}).describe('Dataproc job status.')

export type JobStatus = typeof JobStatusSchema.infer

export const TrinoJobSchema = type({
  'clientTags?': type('string[]').describe('Optional. Trino client tags to attach to this query'),
  'continueOnFailure?': type('boolean').describe(
    'Optional. Whether to continue executing queries if a query fails. The default value is false. Setting to true can be useful when executing independent parallel queries.',
  ),
  'loggingConfig?': LoggingConfigSchema.describe(
    'Optional. The runtime log config for job execution.',
  ),
  'outputFormat?': type('string').describe(
    'Optional. The format in which query output will be displayed. See the Trino documentation for supported output formats',
  ),
  'properties?': type({ '[string]': 'string' }).describe(
    'Optional. A mapping of property names to values. Used to set Trino session properties (https://trino.io/docs/current/sql/set-session.html) Equivalent to using the --session flag in the Trino CLI',
  ),
  'queryFileUri?': type('string').describe('The HCFS URI of the script that contains SQL queries.'),
  'queryList?': QueryListSchema.describe('A list of queries.'),
}).describe(
  'A Dataproc job for running Trino (https://trino.io/) queries. IMPORTANT: The Dataproc Trino Optional Component (https://cloud.google.com/dataproc/docs/concepts/components/trino) must be enabled when the cluster is created to submit a Trino job to the cluster.',
)

export type TrinoJob = typeof TrinoJobSchema.infer

export const YarnApplicationSchema = type({
  'name?': type('string').describe('Required. The application name.'),
  'progress?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Required. The numerical progress of the application, from 1 to 100.'),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'NEW' | 'NEW_SAVING' | 'SUBMITTED' | 'ACCEPTED' | 'RUNNING' | 'FINISHED' | 'FAILED' | 'KILLED'",
  ).describe('Required. The application state.'),
  'trackingUrl?': type('string').describe(
    'Optional. The HTTP URL of the ApplicationMaster, HistoryServer, or TimelineServer that provides application-specific information. The URL uses the internal hostname, and requires a proxy server for resolution and, possibly, access.',
  ),
}).describe(
  'A YARN application created by a job. Application information is a subset of org.apache.hadoop.yarn.proto.YarnProtos.ApplicationReportProto.Beta Feature: This report is available for testing purposes only. It may be changed before final release.',
)

export type YarnApplication = typeof YarnApplicationSchema.infer

export const JobSchema = type({
  'done?': type('boolean').describe(
    'Output only. Indicates whether the job is completed. If the value is false, the job is still in progress. If true, the job is completed, and status.state field will indicate if it was successful, failed, or cancelled.',
  ),
  'driverControlFilesUri?': type('string').describe(
    'Output only. If present, the location of miscellaneous control files which may be used as part of job setup and handling. If not present, control files may be placed in the same location as driver_output_uri.',
  ),
  'driverOutputResourceUri?': type('string').describe(
    "Output only. A URI pointing to the location of the stdout of the job's driver program.",
  ),
  'driverSchedulingConfig?': DriverSchedulingConfigSchema.describe(
    'Optional. Driver scheduling configuration.',
  ),
  'hadoopJob?': HadoopJobSchema.describe('Optional. Job is a Hadoop job.'),
  'hiveJob?': HiveJobSchema.describe('Optional. Job is a Hive job.'),
  'jobUuid?': type('string').describe(
    'Output only. A UUID that uniquely identifies a job within the project over time. This is in contrast to a user-settable reference.job_id that may be reused over time.',
  ),
  'labels?': type({ '[string]': 'string' }).describe(
    'Optional. The labels to associate with this job. Label keys must contain 1 to 63 characters, and must conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt). Label values may be empty, but, if present, must contain 1 to 63 characters, and must conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt). No more than 32 labels can be associated with a job.',
  ),
  'pigJob?': PigJobSchema.describe('Optional. Job is a Pig job.'),
  'placement?': JobPlacementSchema.describe(
    'Required. Job information, including how, when, and where to run the job.',
  ),
  'prestoJob?': PrestoJobSchema.describe('Optional. Job is a Presto job.'),
  'pysparkJob?': PySparkJobSchema.describe('Optional. Job is a PySpark job.'),
  'reference?': JobReferenceSchema.describe(
    'Optional. The fully qualified reference to the job, which can be used to obtain the equivalent REST path of the job resource. If this property is not specified when a job is created, the server generates a job_id.',
  ),
  'scheduling?': JobSchedulingSchema.describe('Optional. Job scheduling configuration.'),
  'sparkJob?': SparkJobSchema.describe('Optional. Job is a Spark job.'),
  'sparkRJob?': SparkRJobSchema.describe('Optional. Job is a SparkR job.'),
  'sparkSqlJob?': SparkSqlJobSchema.describe('Optional. Job is a SparkSql job.'),
  'status?': JobStatusSchema.describe(
    'Output only. The job status. Additional application-specific status information may be contained in the type_job and yarn_applications fields.',
  ),
  'statusHistory?': type(JobStatusSchema).array().describe('Output only. The previous job status.'),
  'trinoJob?': TrinoJobSchema.describe('Optional. Job is a Trino job.'),
  'yarnApplications?': type(YarnApplicationSchema)
    .array()
    .describe(
      'Output only. The collection of YARN applications spun up by this job.Beta Feature: This report is available for testing purposes only. It may be changed before final release.',
    ),
}).describe('A Dataproc job resource.')

export type Job = typeof JobSchema.infer

export const JobMetadataSchema = type({
  'jobId?': type('string').describe('Output only. The job id.'),
  'operationType?': type('string').describe('Output only. Operation type.'),
  'startTime?': type('string').describe('Output only. Job submission time.'),
  'status?': JobStatusSchema.describe('Output only. Most recent job status.'),
}).describe('Job Operation metadata.')

export type JobMetadata = typeof JobMetadataSchema.infer

export const ListAutoscalingPoliciesResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'Output only. This token is included in the response if there are more results to fetch.',
  ),
  'policies?': type(AutoscalingPolicySchema)
    .array()
    .describe('Output only. Autoscaling policies list.'),
}).describe('A response to a request to list autoscaling policies in a project.')

export type ListAutoscalingPoliciesResponse = typeof ListAutoscalingPoliciesResponseSchema.infer

export const ListBatchesResponseSchema = type({
  'batches?': type(BatchSchema).array().describe('The batches from the specified collection.'),
  'nextPageToken?': type('string').describe(
    'A token, which can be sent as page_token to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
}).describe('A list of batch workloads.')

export type ListBatchesResponse = typeof ListBatchesResponseSchema.infer

export const ListClustersResponseSchema = type({
  'clusters?': type(ClusterSchema).array().describe('Output only. The clusters in the project.'),
  'nextPageToken?': type('string').describe(
    'Output only. This token is included in the response if there are more results to fetch. To fetch additional results, provide this value as the page_token in a subsequent ListClustersRequest.',
  ),
}).describe('The list of all clusters in a project.')

export type ListClustersResponse = typeof ListClustersResponseSchema.infer

export const ListJobsResponseSchema = type({
  'jobs?': type(JobSchema).array().describe('Output only. Jobs list.'),
  'nextPageToken?': type('string').describe(
    'Optional. This token is included in the response if there are more results to fetch. To fetch additional results, provide this value as the page_token in a subsequent ListJobsRequest.',
  ),
}).describe('A list of jobs in a project.')

export type ListJobsResponse = typeof ListJobsResponseSchema.infer

export const StatusSchema = type({
  'code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The status code, which should be an enum value of google.rpc.Code.',
  ),
  'details?': type(
    type({
      '[string]': type('unknown').describe(
        'Properties of the object. Contains field @type with type URL.',
      ),
    }),
  )
    .array()
    .describe(
      'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
    ),
  'message?': type('string').describe(
    'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
  ),
}).describe(
  'The Status type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by gRPC (https://github.com/grpc). Each Status message contains three pieces of data: error code, error message, and error details.You can find out more about this error model and how to work with it in the API Design Guide (https://cloud.google.com/apis/design/errors).',
)

export type Status = typeof StatusSchema.infer

export const OperationSchema = type({
  'done?': type('boolean').describe(
    'If the value is false, it means the operation is still in progress. If true, the operation is completed, and either error or response is available.',
  ),
  'error?': StatusSchema.describe(
    'The error result of the operation in case of failure or cancellation.',
  ),
  'metadata?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
  ),
  'name?': type('string').describe(
    'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the name should be a resource name ending with operations/{unique_id}.',
  ),
  'response?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'The normal response of the operation in case of success. If the original method returns no data on success, such as Delete, the response is google.protobuf.Empty. If the original method is standard Get/Create/Update, the response should be the resource. For other methods, the response should have the type XxxResponse, where Xxx is the original method name. For example, if the original method name is TakeSnapshot(), the inferred response type is TakeSnapshotResponse.',
  ),
}).describe(
  'This resource represents a long-running operation that is the result of a network API call.',
)

export type Operation = typeof OperationSchema.infer

export const ListOperationsResponseSchema = type({
  'nextPageToken?': type('string').describe('The standard List next-page token.'),
  'operations?': type(OperationSchema)
    .array()
    .describe('A list of operations that matches the specified filter in the request.'),
}).describe('The response message for Operations.ListOperations.')

export type ListOperationsResponse = typeof ListOperationsResponseSchema.infer

export const OrderedJobSchema = type({
  'hadoopJob?': HadoopJobSchema.describe('Optional. Job is a Hadoop job.'),
  'hiveJob?': HiveJobSchema.describe('Optional. Job is a Hive job.'),
  'labels?': type({ '[string]': 'string' }).describe(
    'Optional. The labels to associate with this job.Label keys must be between 1 and 63 characters long, and must conform to the following regular expression: \\p{Ll}\\p{Lo}{0,62}Label values must be between 1 and 63 characters long, and must conform to the following regular expression: \\p{Ll}\\p{Lo}\\p{N}_-{0,63}No more than 32 labels can be associated with a given job.',
  ),
  'pigJob?': PigJobSchema.describe('Optional. Job is a Pig job.'),
  'prerequisiteStepIds?': type('string[]').describe(
    'Optional. The optional list of prerequisite job step_ids. If not specified, the job will start at the beginning of workflow.',
  ),
  'prestoJob?': PrestoJobSchema.describe('Optional. Job is a Presto job.'),
  'pysparkJob?': PySparkJobSchema.describe('Optional. Job is a PySpark job.'),
  'scheduling?': JobSchedulingSchema.describe('Optional. Job scheduling configuration.'),
  'sparkJob?': SparkJobSchema.describe('Optional. Job is a Spark job.'),
  'sparkRJob?': SparkRJobSchema.describe('Optional. Job is a SparkR job.'),
  'sparkSqlJob?': SparkSqlJobSchema.describe('Optional. Job is a SparkSql job.'),
  'stepId?': type('string').describe(
    'Required. The step id. The id must be unique among all jobs within the template.The step id is used as prefix for job id, as job goog-dataproc-workflow-step-id label, and in prerequisiteStepIds field from other steps.The id must contain only letters (a-z, A-Z), numbers (0-9), underscores (_), and hyphens (-). Cannot begin or end with underscore or hyphen. Must consist of between 3 and 50 characters.',
  ),
  'trinoJob?': TrinoJobSchema.describe('Optional. Job is a Trino job.'),
}).describe('A job executed by the workflow.')

export type OrderedJob = typeof OrderedJobSchema.infer

export const RegexValidationSchema = type({
  'regexes?': type('string[]').describe(
    "Required. RE2 regular expressions used to validate the parameter's value. The value must match the regex in its entirety (substring matches are not sufficient).",
  ),
}).describe('Validation based on regular expressions.')

export type RegexValidation = typeof RegexValidationSchema.infer

export const ValueValidationSchema = type({
  'values?': type('string[]').describe('Required. List of allowed values for the parameter.'),
}).describe('Validation based on a list of allowed values.')

export type ValueValidation = typeof ValueValidationSchema.infer

export const ParameterValidationSchema = type({
  'regex?': RegexValidationSchema.describe('Validation based on regular expressions.'),
  'values?': ValueValidationSchema.describe('Validation based on a list of allowed values.'),
}).describe('Configuration for parameter validation.')

export type ParameterValidation = typeof ParameterValidationSchema.infer

export const TemplateParameterSchema = type({
  'description?': type('string').describe(
    'Optional. Brief description of the parameter. Must not exceed 1024 characters.',
  ),
  'fields?': type('string[]').describe(
    "Required. Paths to all fields that the parameter replaces. A field is allowed to appear in at most one parameter's list of field paths.A field path is similar in syntax to a google.protobuf.FieldMask. For example, a field path that references the zone field of a workflow template's cluster selector would be specified as placement.clusterSelector.zone.Also, field paths can reference fields using the following syntax: Values in maps can be referenced by key: labels'key' placement.clusterSelector.clusterLabels'key' placement.managedCluster.labels'key' placement.clusterSelector.clusterLabels'key' jobs'step-id'.labels'key' Jobs in the jobs list can be referenced by step-id: jobs'step-id'.hadoopJob.mainJarFileUri jobs'step-id'.hiveJob.queryFileUri jobs'step-id'.pySparkJob.mainPythonFileUri jobs'step-id'.hadoopJob.jarFileUris0 jobs'step-id'.hadoopJob.archiveUris0 jobs'step-id'.hadoopJob.fileUris0 jobs'step-id'.pySparkJob.pythonFileUris0 Items in repeated fields can be referenced by a zero-based index: jobs'step-id'.sparkJob.args0 Other examples: jobs'step-id'.hadoopJob.properties'key' jobs'step-id'.hadoopJob.args0 jobs'step-id'.hiveJob.scriptVariables'key' jobs'step-id'.hadoopJob.mainJarFileUri placement.clusterSelector.zoneIt may not be possible to parameterize maps and repeated fields in their entirety since only individual map values and individual items in repeated fields can be referenced. For example, the following field paths are invalid: placement.clusterSelector.clusterLabels jobs'step-id'.sparkJob.args",
  ),
  'name?': type('string').describe(
    'Required. Parameter name. The parameter name is used as the key, and paired with the parameter value, which are passed to the template when the template is instantiated. The name must contain only capital letters (A-Z), numbers (0-9), and underscores (_), and must not start with a number. The maximum length is 40 characters.',
  ),
  'validation?': ParameterValidationSchema.describe(
    "Optional. Validation rules to be applied to this parameter's value.",
  ),
}).describe(
  'A configurable parameter that replaces one or more fields in the template. Parameterizable fields: - Labels - File uris - Job properties - Job arguments - Script variables - Main class (in HadoopJob and SparkJob) - Zone (in ClusterSelector)',
)

export type TemplateParameter = typeof TemplateParameterSchema.infer

export const ManagedClusterSchema = type({
  'clusterName?': type('string').describe(
    'Required. The cluster name prefix. A unique cluster name will be formed by appending a random suffix.The name must contain only lower-case letters (a-z), numbers (0-9), and hyphens (-). Must begin with a letter. Cannot begin or end with hyphen. Must consist of between 2 and 35 characters.',
  ),
  'config?': ClusterConfigSchema.describe('Required. The cluster configuration.'),
  'labels?': type({ '[string]': 'string' }).describe(
    'Optional. The labels to associate with this cluster.Label keys must be between 1 and 63 characters long, and must conform to the following PCRE regular expression: \\p{Ll}\\p{Lo}{0,62}Label values must be between 1 and 63 characters long, and must conform to the following PCRE regular expression: \\p{Ll}\\p{Lo}\\p{N}_-{0,63}No more than 32 labels can be associated with a given cluster.',
  ),
}).describe('Cluster that is managed by the workflow.')

export type ManagedCluster = typeof ManagedClusterSchema.infer

export const WorkflowTemplatePlacementSchema = type({
  'clusterSelector?': ClusterSelectorSchema.describe(
    'Optional. A selector that chooses target cluster for jobs based on metadata.The selector is evaluated at the time each job is submitted.',
  ),
  'managedCluster?': ManagedClusterSchema.describe('A cluster that is managed by the workflow.'),
}).describe(
  'Specifies workflow execution target.Either managed_cluster or cluster_selector is required.',
)

export type WorkflowTemplatePlacement = typeof WorkflowTemplatePlacementSchema.infer

export const WorkflowTemplateSchema = type({
  'createTime?': type('string').describe('Output only. The time template was created.'),
  'dagTimeout?': type('string').describe(
    'Optional. Timeout duration for the DAG of jobs, expressed in seconds (see JSON representation of duration (https://developers.google.com/protocol-buffers/docs/proto3#json)). The timeout duration must be from 10 minutes ("600s") to 24 hours ("86400s"). The timer begins when the first job is submitted. If the workflow is running at the end of the timeout period, any remaining jobs are cancelled, the workflow is ended, and if the workflow was running on a managed cluster, the cluster is deleted.',
  ),
  'id?': 'string',
  'jobs?': type(OrderedJobSchema)
    .array()
    .describe('Required. The Directed Acyclic Graph of Jobs to submit.'),
  'labels?': type({ '[string]': 'string' }).describe(
    'Optional. The labels to associate with this template. These labels will be propagated to all jobs and clusters created by the workflow instance.Label keys must contain 1 to 63 characters, and must conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt).Label values may be empty, but, if present, must contain 1 to 63 characters, and must conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt).No more than 32 labels can be associated with a template.',
  ),
  'name?': type('string').describe(
    'Output only. The resource name of the workflow template, as described in https://cloud.google.com/apis/design/resource_names. For projects.regions.workflowTemplates, the resource name of the template has the following format: projects/{project_id}/regions/{region}/workflowTemplates/{template_id} For projects.locations.workflowTemplates, the resource name of the template has the following format: projects/{project_id}/locations/{location}/workflowTemplates/{template_id}',
  ),
  'parameters?': type(TemplateParameterSchema)
    .array()
    .describe(
      'Optional. Template parameters whose values are substituted into the template. Values for parameters must be provided when the template is instantiated.',
    ),
  'placement?': WorkflowTemplatePlacementSchema.describe(
    'Required. WorkflowTemplate scheduling information.',
  ),
  'updateTime?': type('string').describe('Output only. The time template was last updated.'),
  'version?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Optional. Used to perform a consistent read-modify-write.This field should be left blank for a CreateWorkflowTemplate request. It is required for an UpdateWorkflowTemplate request, and must match the current server version. A typical update template flow would fetch the current template with a GetWorkflowTemplate request, which will return the current template with the version field filled in with the current server version. The user updates other fields in the template, then returns it as part of the UpdateWorkflowTemplate request.',
  ),
}).describe('A Dataproc workflow template resource.')

export type WorkflowTemplate = typeof WorkflowTemplateSchema.infer

export const ListWorkflowTemplatesResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'Output only. This token is included in the response if there are more results to fetch. To fetch additional results, provide this value as the page_token in a subsequent ListWorkflowTemplatesRequest.',
  ),
  'templates?': type(WorkflowTemplateSchema)
    .array()
    .describe('Output only. WorkflowTemplates list.'),
}).describe('A response to a request to list workflow templates in a project.')

export type ListWorkflowTemplatesResponse = typeof ListWorkflowTemplatesResponseSchema.infer

export const NodeGroupOperationMetadataSchema = type({
  'clusterUuid?': type('string').describe(
    'Output only. Cluster UUID associated with the node group operation.',
  ),
  'description?': type('string').describe('Output only. Short description of operation.'),
  'labels?': type({ '[string]': 'string' }).describe(
    'Output only. Labels associated with the operation.',
  ),
  'nodeGroupId?': type('string').describe('Output only. Node group ID for the operation.'),
  'operationType?': type(
    "'NODE_GROUP_OPERATION_TYPE_UNSPECIFIED' | 'CREATE' | 'UPDATE' | 'DELETE' | 'RESIZE'",
  ).describe('The operation type.'),
  'status?': ClusterOperationStatusSchema.describe('Output only. Current operation status.'),
  'statusHistory?': type(ClusterOperationStatusSchema)
    .array()
    .describe('Output only. The previous operation status.'),
  'warnings?': type('string[]').describe(
    'Output only. Errors encountered during operation execution.',
  ),
}).describe('Metadata describing the node group operation.')

export type NodeGroupOperationMetadata = typeof NodeGroupOperationMetadataSchema.infer

export const NodePoolSchema = type({
  'id?': type('string').describe(
    'Required. A unique id of the node pool. Primary and Secondary workers can be specified using special reserved ids PRIMARY_WORKER_POOL and SECONDARY_WORKER_POOL respectively. Aux node pools can be referenced using corresponding pool id.',
  ),
  'instanceNames?': type('string[]').describe(
    'Name of instances to be repaired. These instances must belong to specified node pool.',
  ),
  'repairAction?': type("'REPAIR_ACTION_UNSPECIFIED' | 'DELETE'").describe(
    'Required. Repair action to take on specified resources of the node pool.',
  ),
}).describe('indicating a list of workers of same type')

export type NodePool = typeof NodePoolSchema.infer

export const PolicySchema = type({
  'bindings?': type(BindingSchema)
    .array()
    .describe(
      'Associates a list of members, or principals, with a role. Optionally, may specify a condition that determines how and when the bindings are applied. Each of the bindings must contain at least one principal.The bindings in a Policy can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the bindings grant 50 different roles to user:alice@example.com, and not to any other principal, then you can add another 1,450 principals to the bindings in the Policy.',
    ),
  'etag?': type('string').describe(
    'etag is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the etag in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An etag is returned in the response to getIamPolicy, and systems are expected to put that etag in the request to setIamPolicy to ensure that their change will be applied to the same version of the policy.Important: If you use IAM Conditions, you must include the etag field whenever you call setIamPolicy. If you omit this field, then IAM allows you to overwrite a version 3 policy with a version 1 policy, and all of the conditions in the version 3 policy are lost.',
  ),
  'version?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Specifies the format of the policy.Valid values are 0, 1, and 3. Requests that specify an invalid value are rejected.Any operation that affects conditional role bindings must specify version 3. This requirement applies to the following operations: Getting a policy that includes a conditional role binding Adding a conditional role binding to a policy Changing a conditional role binding in a policy Removing any role binding, with or without a condition, from a policy that includes conditionsImportant: If you use IAM Conditions, you must include the etag field whenever you call setIamPolicy. If you omit this field, then IAM allows you to overwrite a version 3 policy with a version 1 policy, and all of the conditions in the version 3 policy are lost.If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset.To learn which resources support conditions in their IAM policies, see the IAM documentation (https://cloud.google.com/iam/help/conditions/resource-policies).',
  ),
}).describe(
  'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources.A Policy is a collection of bindings. A binding binds one or more members, or principals, to a single role. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A role is a named list of permissions; each role can be an IAM predefined role or a user-created custom role.For some types of Google Cloud resources, a binding can also specify a condition, which is a logical expression that allows access to a resource only if the expression evaluates to true. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the IAM documentation (https://cloud.google.com/iam/help/conditions/resource-policies).JSON example: { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } YAML example: bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the IAM documentation (https://cloud.google.com/iam/docs/).',
)

export type Policy = typeof PolicySchema.infer

export const RepairClusterRequestSchema = type({
  'clusterUuid?': type('string').describe(
    'Optional. Specifying the cluster_uuid means the RPC will fail (with error NOT_FOUND) if a cluster with the specified UUID does not exist.',
  ),
  'gracefulDecommissionTimeout?': type('string').describe(
    'Optional. Timeout for graceful YARN decommissioning. Graceful decommissioning facilitates the removal of cluster nodes without interrupting jobs in progress. The timeout specifies the amount of time to wait for jobs finish before forcefully removing nodes. The default timeout is 0 for forceful decommissioning, and the maximum timeout period is 1 day. (see JSON Mapping—Duration (https://developers.google.com/protocol-buffers/docs/proto3#json)).graceful_decommission_timeout is supported in Dataproc image versions 1.2+.',
  ),
  'nodePools?': type(NodePoolSchema)
    .array()
    .describe(
      'Optional. Node pools and corresponding repair action to be taken. All node pools should be unique in this request. i.e. Multiple entries for the same node pool id are not allowed.',
    ),
  'parentOperationId?': type('string').describe(
    'Optional. operation id of the parent operation sending the repair request',
  ),
  'requestId?': type('string').describe(
    'Optional. A unique ID used to identify the request. If the server receives two RepairClusterRequests with the same ID, the second request is ignored, and the first google.longrunning.Operation created and stored in the backend is returned.Recommendation: Set this value to a UUID (https://en.wikipedia.org/wiki/Universally_unique_identifier).The ID must contain only letters (a-z, A-Z), numbers (0-9), underscores (_), and hyphens (-). The maximum length is 40 characters.',
  ),
}).describe('A request to repair a cluster.')

export type RepairClusterRequest = typeof RepairClusterRequestSchema.infer

export const ResizeNodeGroupRequestSchema = type({
  'gracefulDecommissionTimeout?': type('string').describe(
    'Optional. Timeout for graceful YARN decommissioning. Graceful decommissioning (https://cloud.google.com/dataproc/docs/concepts/configuring-clusters/scaling-clusters#graceful_decommissioning) allows the removal of nodes from the Compute Engine node group without interrupting jobs in progress. This timeout specifies how long to wait for jobs in progress to finish before forcefully removing nodes (and potentially interrupting jobs). Default timeout is 0 (for forceful decommission), and the maximum allowed timeout is 1 day. (see JSON representation of Duration (https://developers.google.com/protocol-buffers/docs/proto3#json)).Only supported on Dataproc image versions 1.2 and higher.',
  ),
  'requestId?': type('string').describe(
    'Optional. A unique ID used to identify the request. If the server receives two ResizeNodeGroupRequest (https://cloud.google.com/dataproc/docs/reference/rpc/google.cloud.dataproc.v1#google.cloud.dataproc.v1.ResizeNodeGroupRequests) with the same ID, the second request is ignored and the first google.longrunning.Operation created and stored in the backend is returned.Recommendation: Set this value to a UUID (https://en.wikipedia.org/wiki/Universally_unique_identifier).The ID must contain only letters (a-z, A-Z), numbers (0-9), underscores (_), and hyphens (-). The maximum length is 40 characters.',
  ),
  'size?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Required. The number of running instances for the node group to maintain. The group adds or removes instances to maintain the number of instances specified by this parameter.',
  ),
}).describe('A request to resize a node group.')

export type ResizeNodeGroupRequest = typeof ResizeNodeGroupRequestSchema.infer

export const SessionOperationMetadataSchema = type({
  'createTime?': type('string').describe('The time when the operation was created.'),
  'description?': type('string').describe('Short description of the operation.'),
  'doneTime?': type('string').describe('The time when the operation was finished.'),
  'labels?': type({ '[string]': 'string' }).describe('Labels associated with the operation.'),
  'operationType?': type(
    "'SESSION_OPERATION_TYPE_UNSPECIFIED' | 'CREATE' | 'TERMINATE' | 'DELETE'",
  ).describe('The operation type.'),
  'session?': type('string').describe('Name of the session for the operation.'),
  'sessionUuid?': type('string').describe('Session UUID for the operation.'),
  'warnings?': type('string[]').describe('Warnings encountered during operation execution.'),
}).describe('Metadata describing the Session operation.')

export type SessionOperationMetadata = typeof SessionOperationMetadataSchema.infer

export const SetIamPolicyRequestSchema = type({
  'policy?': PolicySchema.describe(
    'REQUIRED: The complete policy to be applied to the resource. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
  ),
}).describe('Request message for SetIamPolicy method.')

export type SetIamPolicyRequest = typeof SetIamPolicyRequestSchema.infer

export const StartClusterRequestSchema = type({
  'clusterUuid?': type('string').describe(
    'Optional. Specifying the cluster_uuid means the RPC will fail (with error NOT_FOUND) if a cluster with the specified UUID does not exist.',
  ),
  'requestId?': type('string').describe(
    'Optional. A unique ID used to identify the request. If the server receives two StartClusterRequest (https://cloud.google.com/dataproc/docs/reference/rpc/google.cloud.dataproc.v1#google.cloud.dataproc.v1.StartClusterRequest)s with the same id, then the second request will be ignored and the first google.longrunning.Operation created and stored in the backend is returned.Recommendation: Set this value to a UUID (https://en.wikipedia.org/wiki/Universally_unique_identifier).The ID must contain only letters (a-z, A-Z), numbers (0-9), underscores (_), and hyphens (-). The maximum length is 40 characters.',
  ),
}).describe('A request to start a cluster.')

export type StartClusterRequest = typeof StartClusterRequestSchema.infer

export const StopClusterRequestSchema = type({
  'clusterUuid?': type('string').describe(
    'Optional. Specifying the cluster_uuid means the RPC will fail (with error NOT_FOUND) if a cluster with the specified UUID does not exist.',
  ),
  'requestId?': type('string').describe(
    'Optional. A unique ID used to identify the request. If the server receives two StopClusterRequest (https://cloud.google.com/dataproc/docs/reference/rpc/google.cloud.dataproc.v1#google.cloud.dataproc.v1.StopClusterRequest)s with the same id, then the second request will be ignored and the first google.longrunning.Operation created and stored in the backend is returned.Recommendation: Set this value to a UUID (https://en.wikipedia.org/wiki/Universally_unique_identifier).The ID must contain only letters (a-z, A-Z), numbers (0-9), underscores (_), and hyphens (-). The maximum length is 40 characters.',
  ),
}).describe('A request to stop a cluster.')

export type StopClusterRequest = typeof StopClusterRequestSchema.infer

export const SubmitJobRequestSchema = type({
  'job?': JobSchema.describe('Required. The job resource.'),
  'requestId?': type('string').describe(
    'Optional. A unique id used to identify the request. If the server receives two SubmitJobRequest (https://cloud.google.com/dataproc/docs/reference/rpc/google.cloud.dataproc.v1#google.cloud.dataproc.v1.SubmitJobRequest)s with the same id, then the second request will be ignored and the first Job created and stored in the backend is returned.It is recommended to always set this value to a UUID (https://en.wikipedia.org/wiki/Universally_unique_identifier).The id must contain only letters (a-z, A-Z), numbers (0-9), underscores (_), and hyphens (-). The maximum length is 40 characters.',
  ),
}).describe('A request to submit a job.')

export type SubmitJobRequest = typeof SubmitJobRequestSchema.infer

export const TestIamPermissionsRequestSchema = type({
  'permissions?': type('string[]').describe(
    'The set of permissions to check for the resource. Permissions with wildcards (such as * or storage.*) are not allowed. For more information see IAM Overview (https://cloud.google.com/iam/docs/overview#permissions).',
  ),
}).describe('Request message for TestIamPermissions method.')

export type TestIamPermissionsRequest = typeof TestIamPermissionsRequestSchema.infer

export const TestIamPermissionsResponseSchema = type({
  'permissions?': type('string[]').describe(
    'A subset of TestPermissionsRequest.permissions that the caller is allowed.',
  ),
}).describe('Response message for TestIamPermissions method.')

export type TestIamPermissionsResponse = typeof TestIamPermissionsResponseSchema.infer

export const WorkflowNodeSchema = type({
  'error?': type('string').describe('Output only. The error detail.'),
  'jobId?': type('string').describe(
    'Output only. The job id; populated after the node enters RUNNING state.',
  ),
  'prerequisiteStepIds?': type('string[]').describe("Output only. Node's prerequisite nodes."),
  'state?': type(
    "'NODE_STATE_UNSPECIFIED' | 'BLOCKED' | 'RUNNABLE' | 'RUNNING' | 'COMPLETED' | 'FAILED'",
  ).describe('Output only. The node state.'),
  'stepId?': type('string').describe('Output only. The name of the node.'),
}).describe('The workflow node.')

export type WorkflowNode = typeof WorkflowNodeSchema.infer

export const WorkflowGraphSchema = type({
  'nodes?': type(WorkflowNodeSchema).array().describe('Output only. The workflow nodes.'),
}).describe('The workflow graph.')

export type WorkflowGraph = typeof WorkflowGraphSchema.infer

export const WorkflowMetadataSchema = type({
  'clusterName?': type('string').describe('Output only. The name of the target cluster.'),
  'clusterUuid?': type('string').describe('Output only. The UUID of target cluster.'),
  'createCluster?': ClusterOperationSchema.describe(
    'Output only. The create cluster operation metadata.',
  ),
  'dagEndTime?': type('string').describe(
    'Output only. DAG end time, only set for workflows with dag_timeout when DAG ends.',
  ),
  'dagStartTime?': type('string').describe(
    'Output only. DAG start time, only set for workflows with dag_timeout when DAG begins.',
  ),
  'dagTimeout?': type('string').describe(
    'Output only. The timeout duration for the DAG of jobs, expressed in seconds (see JSON representation of duration (https://developers.google.com/protocol-buffers/docs/proto3#json)).',
  ),
  'deleteCluster?': ClusterOperationSchema.describe(
    'Output only. The delete cluster operation metadata.',
  ),
  'endTime?': type('string').describe('Output only. Workflow end time.'),
  'graph?': WorkflowGraphSchema.describe('Output only. The workflow graph.'),
  'parameters?': type({ '[string]': 'string' }).describe(
    'Map from parameter names to values that were used for those parameters.',
  ),
  'startTime?': type('string').describe('Output only. Workflow start time.'),
  'state?': type("'UNKNOWN' | 'PENDING' | 'RUNNING' | 'DONE'").describe(
    'Output only. The workflow state.',
  ),
  'template?': type('string').describe(
    'Output only. The resource name of the workflow template as described in https://cloud.google.com/apis/design/resource_names. For projects.regions.workflowTemplates, the resource name of the template has the following format: projects/{project_id}/regions/{region}/workflowTemplates/{template_id} For projects.locations.workflowTemplates, the resource name of the template has the following format: projects/{project_id}/locations/{location}/workflowTemplates/{template_id}',
  ),
  'version?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. The version of template at the time of workflow instantiation.',
  ),
}).describe('A Dataproc workflow template resource.')

export type WorkflowMetadata = typeof WorkflowMetadataSchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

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

export const getV1ProjectsProjectIdRegionsRegionClustersHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string', region: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListClustersResponseSchema['~standard'] },
})

export const postV1ProjectsProjectIdRegionsRegionClustersHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string', region: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'actionOnFailedPrimaryWorkers?': "'FAILURE_ACTION_UNSPECIFIED' | 'NO_ACTION' | 'DELETE'",
      'requestId?': 'string',
    })['~standard'],
  },
  json: { '~standard': ClusterSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1ProjectsProjectIdRegionsRegionClustersClusterNameHandler = defineHandler({
  param: {
    '~standard': type({ projectId: 'string', region: 'string', clusterName: 'string' })[
      '~standard'
    ],
  },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': ClusterSchema['~standard'] },
})

export const deleteV1ProjectsProjectIdRegionsRegionClustersClusterNameHandler = defineHandler({
  param: {
    '~standard': type({ projectId: 'string', region: 'string', clusterName: 'string' })[
      '~standard'
    ],
  },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'clusterUuid?': 'string',
      'requestId?': 'string',
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const patchV1ProjectsProjectIdRegionsRegionClustersClusterNameHandler = defineHandler({
  param: {
    '~standard': type({ projectId: 'string', region: 'string', clusterName: 'string' })[
      '~standard'
    ],
  },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'gracefulDecommissionTimeout?': 'string',
      'requestId?': 'string',
      'updateMask?': 'string',
    })['~standard'],
  },
  json: { '~standard': ClusterSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1ProjectsProjectIdRegionsRegionClustersClusterNameDiagnoseHandler = defineHandler(
  {
    param: {
      '~standard': type({ projectId: 'string', region: 'string', clusterName: 'string' })[
        '~standard'
      ],
    },
    query: {
      '~standard': type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
      })['~standard'],
    },
    json: { '~standard': DiagnoseClusterRequestSchema['~standard'] },
    response: { '~standard': OperationSchema['~standard'] },
  },
)

export const postV1ProjectsProjectIdRegionsRegionClustersClusterNameRepairHandler = defineHandler({
  param: {
    '~standard': type({ projectId: 'string', region: 'string', clusterName: 'string' })[
      '~standard'
    ],
  },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': RepairClusterRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1ProjectsProjectIdRegionsRegionClustersClusterNameStartHandler = defineHandler({
  param: {
    '~standard': type({ projectId: 'string', region: 'string', clusterName: 'string' })[
      '~standard'
    ],
  },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': StartClusterRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1ProjectsProjectIdRegionsRegionClustersClusterNameStopHandler = defineHandler({
  param: {
    '~standard': type({ projectId: 'string', region: 'string', clusterName: 'string' })[
      '~standard'
    ],
  },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': StopClusterRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1ProjectsProjectIdRegionsRegionJobsHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string', region: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'clusterName?': 'string',
      'filter?': 'string',
      'jobStateMatcher?': "'ALL' | 'ACTIVE' | 'NON_ACTIVE'",
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListJobsResponseSchema['~standard'] },
})

export const getV1ProjectsProjectIdRegionsRegionJobsJobIdHandler = defineHandler({
  param: {
    '~standard': type({ projectId: 'string', region: 'string', jobId: 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': JobSchema['~standard'] },
})

export const deleteV1ProjectsProjectIdRegionsRegionJobsJobIdHandler = defineHandler({
  param: {
    '~standard': type({ projectId: 'string', region: 'string', jobId: 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': EmptySchema['~standard'] },
})

export const patchV1ProjectsProjectIdRegionsRegionJobsJobIdHandler = defineHandler({
  param: {
    '~standard': type({ projectId: 'string', region: 'string', jobId: 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'updateMask?': 'string',
    })['~standard'],
  },
  json: { '~standard': JobSchema['~standard'] },
  response: { '~standard': JobSchema['~standard'] },
})

export const postV1ProjectsProjectIdRegionsRegionJobsJobIdCancelHandler = defineHandler({
  param: {
    '~standard': type({ projectId: 'string', region: 'string', jobId: 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': CancelJobRequestSchema['~standard'] },
  response: { '~standard': JobSchema['~standard'] },
})

export const postV1ProjectsProjectIdRegionsRegionJobsSubmitHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string', region: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': SubmitJobRequestSchema['~standard'] },
  response: { '~standard': JobSchema['~standard'] },
})

export const postV1ProjectsProjectIdRegionsRegionJobsSubmitAsOperationHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string', region: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': SubmitJobRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'version?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': WorkflowTemplateSchema['~standard'] },
})

export const putV1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': WorkflowTemplateSchema['~standard'] },
  response: { '~standard': WorkflowTemplateSchema['~standard'] },
})

export const deleteV1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'version?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': EmptySchema['~standard'] },
})

export const postV1NameCancelHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': EmptySchema['~standard'] },
})

export const postV1NameInstantiateHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': InstantiateWorkflowTemplateRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1NameResizeHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ResizeNodeGroupRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1ParentAutoscalingPoliciesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListAutoscalingPoliciesResponseSchema['~standard'] },
})

export const postV1ParentAutoscalingPoliciesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': AutoscalingPolicySchema['~standard'] },
  response: { '~standard': AutoscalingPolicySchema['~standard'] },
})

export const getV1ParentBatchesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListBatchesResponseSchema['~standard'] },
})

export const postV1ParentBatchesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'batchId?': 'string',
      'requestId?': 'string',
    })['~standard'],
  },
  json: { '~standard': BatchSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1ParentNodeGroupsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'nodeGroupId?': 'string',
      'requestId?': 'string',
    })['~standard'],
  },
  json: { '~standard': NodeGroupSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1ParentWorkflowTemplatesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListWorkflowTemplatesResponseSchema['~standard'] },
})

export const postV1ParentWorkflowTemplatesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': WorkflowTemplateSchema['~standard'] },
  response: { '~standard': WorkflowTemplateSchema['~standard'] },
})

export const postV1ParentWorkflowTemplatesInstantiateInlineHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'requestId?': 'string',
    })['~standard'],
  },
  json: { '~standard': WorkflowTemplateSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1ProjectRegionClusterInjectCredentialsHandler = defineHandler({
  param: {
    '~standard': type({ project: 'string', region: 'string', cluster: 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': InjectCredentialsRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1ResourceGetIamPolicyHandler = defineHandler({
  param: { '~standard': type({ resource: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GetIamPolicyRequestSchema['~standard'] },
  response: { '~standard': PolicySchema['~standard'] },
})

export const postV1ResourceSetIamPolicyHandler = defineHandler({
  param: { '~standard': type({ resource: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': SetIamPolicyRequestSchema['~standard'] },
  response: { '~standard': PolicySchema['~standard'] },
})

export const postV1ResourceTestIamPermissionsHandler = defineHandler({
  param: { '~standard': type({ resource: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': TestIamPermissionsRequestSchema['~standard'] },
  response: { '~standard': TestIamPermissionsResponseSchema['~standard'] },
})
