import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const AcceleratorConfigSchema = Schema.Struct({
  acceleratorCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of the accelerator cards of this type exposed to this instance.',
    }),
  ),
  acceleratorTypeUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Full URL, partial URI, or short name of the accelerator type resource to expose to this instance. See Compute Engine AcceleratorTypes (https://cloud.google.com/compute/docs/reference/v1/acceleratorTypes).Examples: https://www.googleapis.com/compute/v1/projects/[project_id]/zones/[zone]/acceleratorTypes/nvidia-tesla-k80 projects/[project_id]/zones/[zone]/acceleratorTypes/nvidia-tesla-k80 nvidia-tesla-k80Auto Zone Exception: If you are using the Dataproc Auto Zone Placement (https://cloud.google.com/dataproc/docs/concepts/configuring-clusters/auto-zone#using_auto_zone_placement) feature, you must use the short name of the accelerator type resource, for example, nvidia-tesla-k80.',
    }),
  ),
}).annotate({
  description:
    'Specifies the type and number of accelerator cards attached to the instances of an instance. See GPUs on Compute Engine (https://cloud.google.com/compute/docs/gpus/).',
})

export type AcceleratorConfig = Schema.Schema.Type<typeof AcceleratorConfigSchema>

export const AutoscalingConfigSchema = Schema.Struct({
  policyUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The autoscaling policy used by the cluster.Only resource names including projectid and location (region) are valid. Examples: https://www.googleapis.com/compute/v1/projects/[project_id]/locations/[dataproc_region]/autoscalingPolicies/[policy_id] projects/[project_id]/locations/[dataproc_region]/autoscalingPolicies/[policy_id]Note that the policy must be in the same project and Dataproc region.',
    }),
  ),
}).annotate({ description: 'Autoscaling Policy config associated with the cluster.' })

export type AutoscalingConfig = Schema.Schema.Type<typeof AutoscalingConfigSchema>

export const SparkStandaloneAutoscalingConfigSchema = Schema.Struct({
  gracefulDecommissionTimeout: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Timeout for Spark graceful decommissioning of spark workers. Specifies the duration to wait for spark worker to complete spark decommissioning tasks before forcefully removing workers. Only applicable to downscaling operations.Bounds: 0s, 1d.',
    }),
  ),
  scaleDownFactor: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Required. Fraction of required executors to remove from Spark Serverless clusters. A scale-down factor of 1.0 will result in scaling down so that there are no more executors for the Spark Job.(more aggressive scaling). A scale-down factor closer to 0 will result in a smaller magnitude of scaling donw (less aggressive scaling).Bounds: 0.0, 1.0.',
    }),
  ),
  scaleDownMinWorkerFraction: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Optional. Minimum scale-down threshold as a fraction of total cluster size before scaling occurs. For example, in a 20-worker cluster, a threshold of 0.1 means the autoscaler must recommend at least a 2 worker scale-down for the cluster to scale. A threshold of 0 means the autoscaler will scale down on any recommended change.Bounds: 0.0, 1.0. Default: 0.0.',
    }),
  ),
  scaleUpFactor: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Required. Fraction of required workers to add to Spark Standalone clusters. A scale-up factor of 1.0 will result in scaling up so that there are no more required workers for the Spark Job (more aggressive scaling). A scale-up factor closer to 0 will result in a smaller magnitude of scaling up (less aggressive scaling).Bounds: 0.0, 1.0.',
    }),
  ),
  scaleUpMinWorkerFraction: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Optional. Minimum scale-up threshold as a fraction of total cluster size before scaling occurs. For example, in a 20-worker cluster, a threshold of 0.1 means the autoscaler must recommend at least a 2-worker scale-up for the cluster to scale. A threshold of 0 means the autoscaler will scale up on any recommended change.Bounds: 0.0, 1.0. Default: 0.0.',
    }),
  ),
}).annotate({ description: 'Basic autoscaling configurations for Spark Standalone.' })

export type SparkStandaloneAutoscalingConfig = Schema.Schema.Type<
  typeof SparkStandaloneAutoscalingConfigSchema
>

export const BasicYarnAutoscalingConfigSchema = Schema.Struct({
  gracefulDecommissionTimeout: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Timeout for YARN graceful decommissioning of Node Managers. Specifies the duration to wait for jobs to complete before forcefully removing workers (and potentially interrupting jobs). Only applicable to downscaling operations.Bounds: 0s, 1d.',
    }),
  ),
  scaleDownFactor: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Required. Fraction of average YARN pending memory in the last cooldown period for which to remove workers. A scale-down factor of 1 will result in scaling down so that there is no available memory remaining after the update (more aggressive scaling). A scale-down factor of 0 disables removing workers, which can be beneficial for autoscaling a single job. See How autoscaling works (https://cloud.google.com/dataproc/docs/concepts/configuring-clusters/autoscaling#how_autoscaling_works) for more information.Bounds: 0.0, 1.0.',
    }),
  ),
  scaleDownMinWorkerFraction: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Optional. Minimum scale-down threshold as a fraction of total cluster size before scaling occurs. For example, in a 20-worker cluster, a threshold of 0.1 means the autoscaler must recommend at least a 2 worker scale-down for the cluster to scale. A threshold of 0 means the autoscaler will scale down on any recommended change.Bounds: 0.0, 1.0. Default: 0.0.',
    }),
  ),
  scaleUpFactor: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Required. Fraction of average YARN pending memory in the last cooldown period for which to add workers. A scale-up factor of 1.0 will result in scaling up so that there is no pending memory remaining after the update (more aggressive scaling). A scale-up factor closer to 0 will result in a smaller magnitude of scaling up (less aggressive scaling). See How autoscaling works (https://cloud.google.com/dataproc/docs/concepts/configuring-clusters/autoscaling#how_autoscaling_works) for more information.Bounds: 0.0, 1.0.',
    }),
  ),
  scaleUpMinWorkerFraction: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Optional. Minimum scale-up threshold as a fraction of total cluster size before scaling occurs. For example, in a 20-worker cluster, a threshold of 0.1 means the autoscaler must recommend at least a 2-worker scale-up for the cluster to scale. A threshold of 0 means the autoscaler will scale up on any recommended change.Bounds: 0.0, 1.0. Default: 0.0.',
    }),
  ),
}).annotate({ description: 'Basic autoscaling configurations for YARN.' })

export type BasicYarnAutoscalingConfig = Schema.Schema.Type<typeof BasicYarnAutoscalingConfigSchema>

export const BasicAutoscalingAlgorithmSchema = Schema.Struct({
  cooldownPeriod: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Duration between scaling events. A scaling period starts after the update operation from the previous event has completed.Bounds: 2m, 1d. Default: 2m.',
    }),
  ),
  sparkStandaloneConfig: Schema.optionalKey(
    SparkStandaloneAutoscalingConfigSchema.annotate({
      description: 'Optional. Spark Standalone autoscaling configuration',
    }),
  ),
  yarnConfig: Schema.optionalKey(
    BasicYarnAutoscalingConfigSchema.annotate({
      description: 'Optional. YARN autoscaling configuration.',
    }),
  ),
}).annotate({ description: 'Basic algorithm for autoscaling.' })

export type BasicAutoscalingAlgorithm = Schema.Schema.Type<typeof BasicAutoscalingAlgorithmSchema>

export const InstanceGroupAutoscalingPolicyConfigSchema = Schema.Struct({
  maxInstances: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Required. Maximum number of instances for this group. Required for primary workers. Note that by default, clusters will not use secondary workers. Required for secondary workers if the minimum secondary instances is set.Primary workers - Bounds: [min_instances, ). Secondary workers - Bounds: [min_instances, ). Default: 0.',
    }),
  ),
  minInstances: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optional. Minimum number of instances for this group.Primary workers - Bounds: 2, max_instances. Default: 2. Secondary workers - Bounds: 0, max_instances. Default: 0.',
    }),
  ),
  weight: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optional. Weight for the instance group, which is used to determine the fraction of total workers in the cluster from this instance group. For example, if primary workers have weight 2, and secondary workers have weight 1, the cluster will have approximately 2 primary workers for each secondary worker.The cluster may not reach the specified balance if constrained by min/max bounds or other autoscaling settings. For example, if max_instances for secondary workers is 0, then only primary workers will be added. The cluster can also be out of balance when created.If weight is not set on any instance group, the cluster will default to equal weight for all groups: the cluster will attempt to maintain an equal number of workers in each group within the configured size bounds for each group. If weight is set for one group only, the cluster will default to zero weight on the unset group. For example if weight is set only on primary workers, the cluster will use primary workers only and no secondary workers.',
    }),
  ),
}).annotate({
  description:
    'Configuration for the size bounds of an instance group, including its proportional size to other groups.',
})

export type InstanceGroupAutoscalingPolicyConfig = Schema.Schema.Type<
  typeof InstanceGroupAutoscalingPolicyConfigSchema
>

export const AutoscalingPolicySchema = Schema.Struct({
  basicAlgorithm: Schema.optionalKey(BasicAutoscalingAlgorithmSchema),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The policy id.The id must contain only letters (a-z, A-Z), numbers (0-9), underscores (_), and hyphens (-). Cannot begin or end with underscore or hyphen. Must consist of between 3 and 50 characters.',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Optional. The labels to associate with this autoscaling policy. Label keys must contain 1 to 63 characters, and must conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt). Label values may be empty, but, if present, must contain 1 to 63 characters, and must conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt). No more than 32 labels can be associated with an autoscaling policy.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The "resource name" of the autoscaling policy, as described in https://cloud.google.com/apis/design/resource_names. For projects.regions.autoscalingPolicies, the resource name of the policy has the following format: projects/{project_id}/regions/{region}/autoscalingPolicies/{policy_id} For projects.locations.autoscalingPolicies, the resource name of the policy has the following format: projects/{project_id}/locations/{location}/autoscalingPolicies/{policy_id}',
      readOnly: true,
    }),
  ),
  secondaryWorkerConfig: Schema.optionalKey(
    InstanceGroupAutoscalingPolicyConfigSchema.annotate({
      description: 'Optional. Describes how the autoscaler will operate for secondary workers.',
    }),
  ),
  workerConfig: Schema.optionalKey(
    InstanceGroupAutoscalingPolicyConfigSchema.annotate({
      description: 'Required. Describes how the autoscaler will operate for primary workers.',
    }),
  ),
}).annotate({ description: 'Describes an autoscaling policy for Dataproc cluster autoscaler.' })

export type AutoscalingPolicy = Schema.Schema.Type<typeof AutoscalingPolicySchema>

export const DiskConfigSchema = Schema.Struct({
  bootDiskSizeGb: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Optional. Size in GB of the boot disk (default is 500GB).',
    }),
  ),
  bootDiskType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Type of the boot disk (default is "pd-standard"). Valid values: "pd-balanced" (Persistent Disk Balanced Solid State Drive), "pd-ssd" (Persistent Disk Solid State Drive), or "pd-standard" (Persistent Disk Hard Disk Drive). See Disk types (https://cloud.google.com/compute/docs/disks#disk-types).',
    }),
  ),
  localSsdInterface: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Interface type of local SSDs (default is "scsi"). Valid values: "scsi" (Small Computer System Interface), "nvme" (Non-Volatile Memory Express). See local SSD performance (https://cloud.google.com/compute/docs/disks/local-ssd#performance).',
    }),
  ),
  numLocalSsds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optional. Number of attached SSDs, from 0 to 8 (default is 0). If SSDs are not attached, the boot disk is used to store runtime logs and HDFS (https://hadoop.apache.org/docs/r1.2.1/hdfs_user_guide.html) data. If one or more SSDs are attached, this runtime bulk data is spread across them, and the boot disk contains only basic config and installed binaries.Note: Local SSD options may vary by machine type and number of vCPUs selected.',
    }),
  ),
}).annotate({ description: 'Specifies the config of disk options for a group of VM instances.' })

export type DiskConfig = Schema.Schema.Type<typeof DiskConfigSchema>

export const InstanceReferenceSchema = Schema.Struct({
  instanceId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier of the Compute Engine instance.',
    }),
  ),
  instanceName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The user-friendly name of the Compute Engine instance.',
    }),
  ),
  publicEciesKey: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The public ECIES key used for sharing data with this instance.',
    }),
  ),
  publicKey: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The public RSA key used for sharing data with this instance.',
    }),
  ),
}).annotate({ description: 'A reference to a Compute Engine instance.' })

export type InstanceReference = Schema.Schema.Type<typeof InstanceReferenceSchema>

export const ManagedGroupConfigSchema = Schema.Struct({
  instanceGroupManagerName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The name of the Instance Group Manager for this group.',
      readOnly: true,
    }),
  ),
  instanceTemplateName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The name of the Instance Template used for the Managed Instance Group.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Specifies the resources used to actively manage an instance group.' })

export type ManagedGroupConfig = Schema.Schema.Type<typeof ManagedGroupConfigSchema>

export const InstanceGroupConfigSchema = Schema.Struct({
  accelerators: Schema.optionalKey(
    Schema.Array(AcceleratorConfigSchema).annotate({
      description: 'Optional. The Compute Engine accelerator configuration for these instances.',
    }),
  ),
  diskConfig: Schema.optionalKey(
    DiskConfigSchema.annotate({ description: 'Optional. Disk option config settings.' }),
  ),
  imageUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The Compute Engine image resource used for cluster instances.The URI can represent an image or image family.Image examples: https://www.googleapis.com/compute/v1/projects/[project_id]/global/images/[image-id] projects/[project_id]/global/images/[image-id] image-idImage family examples. Dataproc will use the most recent image from the family: https://www.googleapis.com/compute/v1/projects/[project_id]/global/images/family/[custom-image-family-name] projects/[project_id]/global/images/family/[custom-image-family-name]If the URI is unspecified, it will be inferred from SoftwareConfig.image_version or the system default.',
    }),
  ),
  instanceNames: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Output only. The list of instance names. Dataproc derives the names from cluster_name, num_instances, and the instance group.',
      readOnly: true,
    }),
  ),
  instanceReferences: Schema.optionalKey(
    Schema.Array(InstanceReferenceSchema).annotate({
      description: 'Output only. List of references to Compute Engine instances.',
      readOnly: true,
    }),
  ),
  isPreemptible: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. Specifies that this instance group contains preemptible instances.',
      readOnly: true,
    }),
  ),
  machineTypeUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The Compute Engine machine type used for cluster instances.A full URL, partial URI, or short name are valid. Examples: https://www.googleapis.com/compute/v1/projects/[project_id]/zones/[zone]/machineTypes/n1-standard-2 projects/[project_id]/zones/[zone]/machineTypes/n1-standard-2 n1-standard-2Auto Zone Exception: If you are using the Dataproc Auto Zone Placement (https://cloud.google.com/dataproc/docs/concepts/configuring-clusters/auto-zone#using_auto_zone_placement) feature, you must use the short name of the machine type resource, for example, n1-standard-2.',
    }),
  ),
  managedGroupConfig: Schema.optionalKey(
    ManagedGroupConfigSchema.annotate({
      description:
        'Output only. The config for Compute Engine Instance Group Manager that manages this group. This is only used for preemptible instance groups.',
      readOnly: true,
    }),
  ),
  minCpuPlatform: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Specifies the minimum cpu platform for the Instance Group. See Dataproc -> Minimum CPU Platform (https://cloud.google.com/dataproc/docs/concepts/compute/dataproc-min-cpu).',
    }),
  ),
  numInstances: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optional. The number of VM instances in the instance group. For HA cluster master_config groups, must be set to 3. For standard cluster master_config groups, must be set to 1.',
    }),
  ),
  preemptibility: Schema.optionalKey(
    Schema.Literals([
      'PREEMPTIBILITY_UNSPECIFIED',
      'NON_PREEMPTIBLE',
      'PREEMPTIBLE',
      'SPOT',
    ]).annotate({
      description:
        'Optional. Specifies the preemptibility of the instance group.The default value for master and worker groups is NON_PREEMPTIBLE. This default cannot be changed.The default value for secondary instances is PREEMPTIBLE.',
    }),
  ),
}).annotate({
  description:
    'The config settings for Compute Engine resources in an instance group, such as a master or worker group.',
})

export type InstanceGroupConfig = Schema.Schema.Type<typeof InstanceGroupConfigSchema>

export const NodeGroupSchema = Schema.Struct({
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Optional. Node group labels. Label keys must consist of from 1 to 63 characters and conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt). Label values can be empty. If specified, they must consist of from 1 to 63 characters and conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt). The node group must have no more than 32 labelsn.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Node group resource name (https://aip.dev/122).' }),
  ),
  nodeGroupConfig: Schema.optionalKey(
    InstanceGroupConfigSchema.annotate({
      description: 'Optional. The node group instance group configuration.',
    }),
  ),
  roles: Schema.optionalKey(
    Schema.Array(Schema.Literals(['ROLE_UNSPECIFIED', 'DRIVER'])).annotate({
      description: 'Required. Node group roles.',
    }),
  ),
}).annotate({
  description:
    'Dataproc Node Group. The Dataproc NodeGroup resource is not related to the Dataproc NodeGroupAffinity resource.',
})

export type NodeGroup = Schema.Schema.Type<typeof NodeGroupSchema>

export const AuxiliaryNodeGroupSchema = Schema.Struct({
  nodeGroup: Schema.optionalKey(
    NodeGroupSchema.annotate({ description: 'Required. Node group configuration.' }),
  ),
  nodeGroupId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. A node group ID. Generated if not specified.The ID must contain only letters (a-z, A-Z), numbers (0-9), underscores (_), and hyphens (-). Cannot begin or end with underscore or hyphen. Must consist of from 3 to 33 characters.',
    }),
  ),
}).annotate({ description: 'Node group identification and configuration information.' })

export type AuxiliaryNodeGroup = Schema.Schema.Type<typeof AuxiliaryNodeGroupSchema>

export const MetastoreConfigSchema = Schema.Struct({
  dataprocMetastoreService: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Resource name of an existing Dataproc Metastore service.Example: projects/[project_id]/locations/[dataproc_region]/services/[service-name]',
    }),
  ),
}).annotate({ description: 'Specifies a Metastore configuration.' })

export type MetastoreConfig = Schema.Schema.Type<typeof MetastoreConfigSchema>

export const SparkHistoryServerConfigSchema = Schema.Struct({
  dataprocCluster: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Resource name of an existing Dataproc Cluster to act as a Spark History Server for the workload.Example: projects/[project_id]/regions/[region]/clusters/[cluster_name]',
    }),
  ),
}).annotate({ description: 'Spark History Server configuration for the workload.' })

export type SparkHistoryServerConfig = Schema.Schema.Type<typeof SparkHistoryServerConfigSchema>

export const AuxiliaryServicesConfigSchema = Schema.Struct({
  metastoreConfig: Schema.optionalKey(
    MetastoreConfigSchema.annotate({
      description: 'Optional. The Hive Metastore configuration for this workload.',
    }),
  ),
  sparkHistoryServerConfig: Schema.optionalKey(
    SparkHistoryServerConfigSchema.annotate({
      description: 'Optional. The Spark History Server configuration for the workload.',
    }),
  ),
}).annotate({ description: 'Auxiliary services configuration for a Cluster.' })

export type AuxiliaryServicesConfig = Schema.Schema.Type<typeof AuxiliaryServicesConfigSchema>

export const ExecutionConfigSchema = Schema.Struct({
  idleTtl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. The duration to keep the session alive while it's idling. Exceeding this threshold causes the session to terminate. This field cannot be set on a batch workload. Minimum value is 10 minutes; maximum value is 14 days (see JSON representation of Duration (https://developers.google.com/protocol-buffers/docs/proto3#json)). Defaults to 4 hours if not set. If both ttl and idle_ttl are specified, the conditions are treated as OR conditions: the workload will be terminated when it has been idle for idle_ttl or when ttl has been exceed, whichever occurs first.",
    }),
  ),
  kmsKey: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. The Cloud KMS key to use for encryption.' }),
  ),
  networkTags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Optional. Tags used for network traffic control.',
    }),
  ),
  networkUri: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. Network URI to connect workload to.' }),
  ),
  serviceAccount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. Service account that used to execute workload.',
    }),
  ),
  stagingBucket: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. A Cloud Storage bucket used to stage workload dependencies, config files, and store workload output and other ephemeral data, such as Spark history files. If you do not specify a staging bucket, Cloud Dataproc will determine a Cloud Storage location according to the region where your workload is running, and then create and manage project-level, per-location staging and temporary buckets. This field requires a Cloud Storage bucket name, not a gs://... URI to a Cloud Storage bucket.',
    }),
  ),
  subnetworkUri: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. Subnetwork URI to connect workload to.' }),
  ),
  ttl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The duration after which the workload will be terminated. When the workload exceeds this duration, it will be unconditionally terminated without waiting for ongoing work to finish. If ttl is not specified for a batch workload, the workload will be allowed to run until it exits naturally (or runs forever without exiting). If ttl is not specified for an interactive session, it defaults to 24h. Minimum value is 10 minutes; maximum value is 14 days (see JSON representation of Duration (https://developers.google.com/protocol-buffers/docs/proto3#json)). If both ttl and idle_ttl are specified (for an interactive session), the conditions are treated as OR conditions: the workload will be terminated when it has been idle for idle_ttl or when ttl has been exceeded, whichever occurs first.',
    }),
  ),
}).annotate({ description: 'Execution configuration for a workload.' })

export type ExecutionConfig = Schema.Schema.Type<typeof ExecutionConfigSchema>

export const PeripheralsConfigSchema = Schema.Struct({
  metastoreService: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Resource name of an existing Dataproc Metastore service.Example: projects/[project_id]/locations/[region]/services/[service_id]',
    }),
  ),
  sparkHistoryServerConfig: Schema.optionalKey(
    SparkHistoryServerConfigSchema.annotate({
      description: 'Optional. The Spark History Server configuration for the workload.',
    }),
  ),
}).annotate({ description: 'Auxiliary services configuration for a workload.' })

export type PeripheralsConfig = Schema.Schema.Type<typeof PeripheralsConfigSchema>

export const EnvironmentConfigSchema = Schema.Struct({
  executionConfig: Schema.optionalKey(
    ExecutionConfigSchema.annotate({
      description: 'Optional. Execution configuration for a workload.',
    }),
  ),
  peripheralsConfig: Schema.optionalKey(
    PeripheralsConfigSchema.annotate({
      description: 'Optional. Peripherals configuration that workload has access to.',
    }),
  ),
}).annotate({ description: 'Environment configuration for a workload.' })

export type EnvironmentConfig = Schema.Schema.Type<typeof EnvironmentConfigSchema>

export const PySparkBatchSchema = Schema.Struct({
  archiveUris: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. HCFS URIs of archives to be extracted into the working directory of each executor. Supported file types: .jar, .tar, .tar.gz, .tgz, and .zip.',
    }),
  ),
  args: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. The arguments to pass to the driver. Do not include arguments that can be set as batch properties, such as --conf, since a collision can occur that causes an incorrect batch submission.',
    }),
  ),
  fileUris: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. HCFS URIs of files to be placed in the working directory of each executor.',
    }),
  ),
  jarFileUris: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. HCFS URIs of jar files to add to the classpath of the Spark driver and tasks.',
    }),
  ),
  mainPythonFileUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The HCFS URI of the main Python file to use as the Spark driver. Must be a .py file.',
    }),
  ),
  pythonFileUris: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. HCFS file URIs of Python files to pass to the PySpark framework. Supported file types: .py, .egg, and .zip.',
    }),
  ),
}).annotate({
  description:
    'A configuration for running an Apache PySpark (https://spark.apache.org/docs/latest/api/python/getting_started/quickstart.html) batch workload.',
})

export type PySparkBatch = Schema.Schema.Type<typeof PySparkBatchSchema>

export const RuntimeConfigSchema = Schema.Struct({
  containerImage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Optional custom container image for the job runtime environment. If not specified, a default container image will be used.',
    }),
  ),
  properties: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Optional. A mapping of property names to values, which are used to configure workload execution.',
    }),
  ),
  version: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. Version of the batch runtime.' }),
  ),
}).annotate({ description: 'Runtime configuration for a workload.' })

export type RuntimeConfig = Schema.Schema.Type<typeof RuntimeConfigSchema>

export const UsageMetricsSchema = Schema.Struct({
  milliDcuSeconds: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. DCU (Dataproc Compute Units) usage in (milliDCU x seconds) (see Dataproc Serverless pricing (https://cloud.google.com/dataproc-serverless/pricing)).',
    }),
  ),
  shuffleStorageGbSeconds: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Shuffle storage usage in (GB x seconds) (see Dataproc Serverless pricing (https://cloud.google.com/dataproc-serverless/pricing)).',
    }),
  ),
}).annotate({
  description: 'Usage metrics represent approximate total resources consumed by a workload.',
})

export type UsageMetrics = Schema.Schema.Type<typeof UsageMetricsSchema>

export const UsageSnapshotSchema = Schema.Struct({
  milliDcu: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Milli (one-thousandth) Dataproc Compute Units (DCUs) (see Dataproc Serverless pricing (https://cloud.google.com/dataproc-serverless/pricing)).',
    }),
  ),
  shuffleStorageGb: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Shuffle Storage in gigabytes (GB). (see Dataproc Serverless pricing (https://cloud.google.com/dataproc-serverless/pricing))',
    }),
  ),
  snapshotTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. The timestamp of the usage snapshot.' }),
  ),
}).annotate({
  description:
    'The usage snaphot represents the resources consumed by a workload at a specified time.',
})

export type UsageSnapshot = Schema.Schema.Type<typeof UsageSnapshotSchema>

export const RuntimeInfoSchema = Schema.Struct({
  approximateUsage: Schema.optionalKey(
    UsageMetricsSchema.annotate({
      description:
        'Output only. Approximate workload resource usage calculated after workload finishes (see Dataproc Serverless pricing (https://cloud.google.com/dataproc-serverless/pricing)).',
      readOnly: true,
    }),
  ),
  currentUsage: Schema.optionalKey(
    UsageSnapshotSchema.annotate({
      description: 'Output only. Snapshot of current workload resource usage.',
      readOnly: true,
    }),
  ),
  diagnosticOutputUri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. A URI pointing to the location of the diagnostics tarball.',
      readOnly: true,
    }),
  ),
  endpoints: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Output only. Map of remote access endpoints (such as web interfaces and APIs) to their URIs.',
      readOnly: true,
    }),
  ),
  outputUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. A URI pointing to the location of the stdout and stderr of the workload.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Runtime information about workload execution.' })

export type RuntimeInfo = Schema.Schema.Type<typeof RuntimeInfoSchema>

export const SparkBatchSchema = Schema.Struct({
  archiveUris: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. HCFS URIs of archives to be extracted into the working directory of each executor. Supported file types: .jar, .tar, .tar.gz, .tgz, and .zip.',
    }),
  ),
  args: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. The arguments to pass to the driver. Do not include arguments that can be set as batch properties, such as --conf, since a collision can occur that causes an incorrect batch submission.',
    }),
  ),
  fileUris: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. HCFS URIs of files to be placed in the working directory of each executor.',
    }),
  ),
  jarFileUris: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. HCFS URIs of jar files to add to the classpath of the Spark driver and tasks.',
    }),
  ),
  mainClass: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The name of the driver main class. The jar file that contains the class must be in the classpath or specified in jar_file_uris.',
    }),
  ),
  mainJarFileUri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. The HCFS URI of the jar file that contains the main class.',
    }),
  ),
}).annotate({
  description:
    'A configuration for running an Apache Spark (https://spark.apache.org/) batch workload.',
})

export type SparkBatch = Schema.Schema.Type<typeof SparkBatchSchema>

export const SparkRBatchSchema = Schema.Struct({
  archiveUris: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. HCFS URIs of archives to be extracted into the working directory of each executor. Supported file types: .jar, .tar, .tar.gz, .tgz, and .zip.',
    }),
  ),
  args: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. The arguments to pass to the Spark driver. Do not include arguments that can be set as batch properties, such as --conf, since a collision can occur that causes an incorrect batch submission.',
    }),
  ),
  fileUris: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. HCFS URIs of files to be placed in the working directory of each executor.',
    }),
  ),
  mainRFileUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The HCFS URI of the main R file to use as the driver. Must be a .R or .r file.',
    }),
  ),
}).annotate({
  description:
    'A configuration for running an Apache SparkR (https://spark.apache.org/docs/latest/sparkr.html) batch workload.',
})

export type SparkRBatch = Schema.Schema.Type<typeof SparkRBatchSchema>

export const SparkSqlBatchSchema = Schema.Struct({
  jarFileUris: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Optional. HCFS URIs of jar files to be added to the Spark CLASSPATH.',
    }),
  ),
  queryFileUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The HCFS URI of the script that contains Spark SQL queries to execute.',
    }),
  ),
  queryVariables: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Optional. Mapping of query variable names to values (equivalent to the Spark SQL command: SET name="value";).',
    }),
  ),
}).annotate({
  description:
    'A configuration for running Apache Spark SQL (https://spark.apache.org/sql/) queries as a batch workload.',
})

export type SparkSqlBatch = Schema.Schema.Type<typeof SparkSqlBatchSchema>

export const StateHistorySchema = Schema.Struct({
  state: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'PENDING',
      'RUNNING',
      'CANCELLING',
      'CANCELLED',
      'SUCCEEDED',
      'FAILED',
    ]).annotate({
      description: 'Output only. The state of the batch at this point in history.',
      readOnly: true,
    }),
  ),
  stateMessage: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Details about the state at this point in history.',
      readOnly: true,
    }),
  ),
  stateStartTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time when the batch entered the historical state.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Historical state information.' })

export type StateHistory = Schema.Schema.Type<typeof StateHistorySchema>

export const BatchSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time when the batch was created.',
      readOnly: true,
    }),
  ),
  creator: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The email address of the user who created the batch.',
      readOnly: true,
    }),
  ),
  environmentConfig: Schema.optionalKey(
    EnvironmentConfigSchema.annotate({
      description: 'Optional. Environment configuration for the batch execution.',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Optional. The labels to associate with this batch. Label keys must contain 1 to 63 characters, and must conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt). Label values may be empty, but, if present, must contain 1 to 63 characters, and must conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt). No more than 32 labels can be associated with a batch.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The resource name of the batch.',
      readOnly: true,
    }),
  ),
  operation: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The resource name of the operation associated with this batch.',
      readOnly: true,
    }),
  ),
  pysparkBatch: Schema.optionalKey(
    PySparkBatchSchema.annotate({ description: 'Optional. PySpark batch config.' }),
  ),
  runtimeConfig: Schema.optionalKey(
    RuntimeConfigSchema.annotate({
      description: 'Optional. Runtime configuration for the batch execution.',
    }),
  ),
  runtimeInfo: Schema.optionalKey(
    RuntimeInfoSchema.annotate({
      description: 'Output only. Runtime information about batch execution.',
      readOnly: true,
    }),
  ),
  sparkBatch: Schema.optionalKey(
    SparkBatchSchema.annotate({ description: 'Optional. Spark batch config.' }),
  ),
  sparkRBatch: Schema.optionalKey(
    SparkRBatchSchema.annotate({ description: 'Optional. SparkR batch config.' }),
  ),
  sparkSqlBatch: Schema.optionalKey(
    SparkSqlBatchSchema.annotate({ description: 'Optional. SparkSql batch config.' }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'PENDING',
      'RUNNING',
      'CANCELLING',
      'CANCELLED',
      'SUCCEEDED',
      'FAILED',
    ]).annotate({ description: 'Output only. The state of the batch.', readOnly: true }),
  ),
  stateHistory: Schema.optionalKey(
    Schema.Array(StateHistorySchema).annotate({
      description: 'Output only. Historical state information for the batch.',
      readOnly: true,
    }),
  ),
  stateMessage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Batch state details, such as a failure description if the state is FAILED.',
      readOnly: true,
    }),
  ),
  stateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time when the batch entered a current state.',
      readOnly: true,
    }),
  ),
  uuid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. A batch UUID (Unique Universal Identifier). The service generates this value when it creates the batch.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'A representation of a batch workload in the service.' })

export type Batch = Schema.Schema.Type<typeof BatchSchema>

export const BatchOperationMetadataSchema = Schema.Struct({
  batch: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the batch for the operation.' }),
  ),
  batchUuid: Schema.optionalKey(
    Schema.String.annotate({ description: 'Batch UUID for the operation.' }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time when the operation was created.' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Short description of the operation.' }),
  ),
  doneTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time when the operation finished.' }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Labels associated with the operation.',
    }),
  ),
  operationType: Schema.optionalKey(
    Schema.Literals(['BATCH_OPERATION_TYPE_UNSPECIFIED', 'BATCH']).annotate({
      description: 'The operation type.',
    }),
  ),
  warnings: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Warnings encountered during operation execution.',
    }),
  ),
}).annotate({ description: 'Metadata describing the Batch operation.' })

export type BatchOperationMetadata = Schema.Schema.Type<typeof BatchOperationMetadataSchema>

export const ExprSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
    }),
  ),
  expression: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Textual representation of an expression in Common Expression Language syntax.',
    }),
  ),
  location: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
    }),
  ),
}).annotate({
  description:
    'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec.Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
})

export type Expr = Schema.Schema.Type<typeof ExprSchema>

export const BindingSchema = Schema.Struct({
  condition: Schema.optionalKey(
    ExprSchema.annotate({
      description:
        'The condition that is associated with this binding.If the condition evaluates to true, then this binding applies to the current request.If the condition evaluates to false, then this binding does not apply to the current request. However, a different role binding might grant the same role to one or more of the principals in this binding.To learn which resources support conditions in their IAM policies, see the IAM documentation (https://cloud.google.com/iam/help/conditions/resource-policies).',
    }),
  ),
  members: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Specifies the principals requesting access for a Google Cloud resource. members can have the following values: allUsers: A special identifier that represents anyone who is on the internet; with or without a Google account. allAuthenticatedUsers: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. user:{emailid}: An email address that represents a specific Google account. For example, alice@example.com . serviceAccount:{emailid}: An email address that represents a Google service account. For example, my-other-app@appspot.gserviceaccount.com. serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]: An identifier for a Kubernetes service account (https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, my-project.svc.id.goog[my-namespace/my-kubernetes-sa]. group:{emailid}: An email address that represents a Google group. For example, admins@example.com. domain:{domain}: The G Suite domain (primary) that represents all the users of that domain. For example, google.com or example.com. deleted:user:{emailid}?uid={uniqueid}: An email address (plus unique identifier) representing a user that has been recently deleted. For example, alice@example.com?uid=123456789012345678901. If the user is recovered, this value reverts to user:{emailid} and the recovered user retains the role in the binding. deleted:serviceAccount:{emailid}?uid={uniqueid}: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901. If the service account is undeleted, this value reverts to serviceAccount:{emailid} and the undeleted service account retains the role in the binding. deleted:group:{emailid}?uid={uniqueid}: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, admins@example.com?uid=123456789012345678901. If the group is recovered, this value reverts to group:{emailid} and the recovered group retains the role in the binding.',
    }),
  ),
  role: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Role that is assigned to the list of members, or principals. For example, roles/viewer, roles/editor, or roles/owner.',
    }),
  ),
}).annotate({ description: 'Associates members, or principals, with a role.' })

export type Binding = Schema.Schema.Type<typeof BindingSchema>

export const CancelJobRequestSchema = Schema.Struct({}).annotate({
  description: 'A request to cancel a job.',
})

export type CancelJobRequest = Schema.Schema.Type<typeof CancelJobRequestSchema>

export const MetricSchema = Schema.Struct({
  metricOverrides: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. Specify one or more available OSS metrics (https://cloud.google.com/dataproc/docs/guides/monitoring#available_oss_metrics) to collect for the metric course (for the SPARK metric source, any Spark metric (https://spark.apache.org/docs/latest/monitoring.html#metrics) can be specified).Provide metrics in the following format: METRIC_SOURCE: INSTANCE:GROUP:METRIC Use camelcase as appropriate.Examples: yarn:ResourceManager:QueueMetrics:AppsCompleted spark:driver:DAGScheduler:job.allJobs sparkHistoryServer:JVM:Memory:NonHeapMemoryUsage.committed hiveserver2:JVM:Memory:NonHeapMemoryUsage.used Notes: Only the specified overridden metrics will be collected for the metric source. For example, if one or more spark:executive metrics are listed as metric overrides, other SPARK metrics will not be collected. The collection of the default metrics for other OSS metric sources is unaffected. For example, if both SPARK andd YARN metric sources are enabled, and overrides are provided for Spark metrics only, all default YARN metrics will be collected.',
    }),
  ),
  metricSource: Schema.optionalKey(
    Schema.Literals([
      'METRIC_SOURCE_UNSPECIFIED',
      'MONITORING_AGENT_DEFAULTS',
      'HDFS',
      'SPARK',
      'YARN',
      'SPARK_HISTORY_SERVER',
      'HIVESERVER2',
      'HIVEMETASTORE',
    ]).annotate({
      description:
        'Required. Default metrics are collected unless metricOverrides are specified for the metric source (see Available OSS metrics (https://cloud.google.com/dataproc/docs/guides/monitoring#available_oss_metrics) for more information).',
    }),
  ),
}).annotate({ description: 'A Dataproc OSS metric.' })

export type Metric = Schema.Schema.Type<typeof MetricSchema>

export const DataprocMetricConfigSchema = Schema.Struct({
  metrics: Schema.optionalKey(
    Schema.Array(MetricSchema).annotate({ description: 'Required. Metrics sources to enable.' }),
  ),
}).annotate({ description: 'Dataproc metric config.' })

export type DataprocMetricConfig = Schema.Schema.Type<typeof DataprocMetricConfigSchema>

export const EncryptionConfigSchema = Schema.Struct({
  gcePdKmsKeyName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The Cloud KMS key name to use for PD disk encryption for all instances in the cluster.',
    }),
  ),
  kmsKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The Cloud KMS key name to use for encrypting customer core content and cluster PD disk for all instances in the cluster.',
    }),
  ),
}).annotate({ description: 'Encryption settings for the cluster.' })

export type EncryptionConfig = Schema.Schema.Type<typeof EncryptionConfigSchema>

export const EndpointConfigSchema = Schema.Struct({
  enableHttpPortAccess: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. If true, enable http access to specific ports on the cluster from external sources. Defaults to false.',
    }),
  ),
  httpPorts: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Output only. The map of port descriptions to URLs. Will only be populated if enable_http_port_access is true.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Endpoint config for this cluster' })

export type EndpointConfig = Schema.Schema.Type<typeof EndpointConfigSchema>

export const ConfidentialInstanceConfigSchema = Schema.Struct({
  enableConfidentialCompute: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. Defines whether the instance should have confidential compute enabled.',
    }),
  ),
}).annotate({
  description:
    'Confidential Instance Config for clusters using Confidential VMs (https://cloud.google.com/compute/confidential-vm/docs)',
})

export type ConfidentialInstanceConfig = Schema.Schema.Type<typeof ConfidentialInstanceConfigSchema>

export const NodeGroupAffinitySchema = Schema.Struct({
  nodeGroupUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The URI of a sole-tenant node group resource (https://cloud.google.com/compute/docs/reference/rest/v1/nodeGroups) that the cluster will be created on.A full URL, partial URI, or node group name are valid. Examples: https://www.googleapis.com/compute/v1/projects/[project_id]/zones/[zone]/nodeGroups/node-group-1 projects/[project_id]/zones/[zone]/nodeGroups/node-group-1 node-group-1',
    }),
  ),
}).annotate({
  description:
    'Node Group Affinity for clusters using sole-tenant node groups. The Dataproc NodeGroupAffinity resource is not related to the Dataproc NodeGroup resource.',
})

export type NodeGroupAffinity = Schema.Schema.Type<typeof NodeGroupAffinitySchema>

export const ReservationAffinitySchema = Schema.Struct({
  consumeReservationType: Schema.optionalKey(
    Schema.Literals([
      'TYPE_UNSPECIFIED',
      'NO_RESERVATION',
      'ANY_RESERVATION',
      'SPECIFIC_RESERVATION',
    ]).annotate({ description: 'Optional. Type of reservation to consume' }),
  ),
  key: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. Corresponds to the label key of reservation resource.',
    }),
  ),
  values: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Optional. Corresponds to the label values of reservation resource.',
    }),
  ),
}).annotate({ description: 'Reservation Affinity for consuming Zonal reservation.' })

export type ReservationAffinity = Schema.Schema.Type<typeof ReservationAffinitySchema>

export const ShieldedInstanceConfigSchema = Schema.Struct({
  enableIntegrityMonitoring: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Optional. Defines whether instances have integrity monitoring enabled.',
    }),
  ),
  enableSecureBoot: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Optional. Defines whether instances have Secure Boot enabled.',
    }),
  ),
  enableVtpm: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Optional. Defines whether instances have the vTPM enabled.',
    }),
  ),
}).annotate({
  description:
    'Shielded Instance Config for clusters using Compute Engine Shielded VMs (https://cloud.google.com/security/shielded-cloud/shielded-vm).',
})

export type ShieldedInstanceConfig = Schema.Schema.Type<typeof ShieldedInstanceConfigSchema>

export const GceClusterConfigSchema = Schema.Struct({
  confidentialInstanceConfig: Schema.optionalKey(
    ConfidentialInstanceConfigSchema.annotate({
      description:
        'Optional. Confidential Instance Config for clusters using Confidential VMs (https://cloud.google.com/compute/confidential-vm/docs).',
    }),
  ),
  internalIpOnly: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. If true, all instances in the cluster will only have internal IP addresses. By default, clusters are not restricted to internal IP addresses, and will have ephemeral external IP addresses assigned to each instance. This internal_ip_only restriction can only be enabled for subnetwork enabled networks, and all off-cluster dependencies must be configured to be accessible without external IP addresses.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'The Compute Engine metadata entries to add to all instances (see Project and instance metadata (https://cloud.google.com/compute/docs/storing-retrieving-metadata#project_and_instance_metadata)).',
    }),
  ),
  networkUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The Compute Engine network to be used for machine communications. Cannot be specified with subnetwork_uri. If neither network_uri nor subnetwork_uri is specified, the "default" network of the project is used, if it exists. Cannot be a "Custom Subnet Network" (see Using Subnetworks (https://cloud.google.com/compute/docs/subnetworks) for more information).A full URL, partial URI, or short name are valid. Examples: https://www.googleapis.com/compute/v1/projects/[project_id]/global/networks/default projects/[project_id]/global/networks/default default',
    }),
  ),
  nodeGroupAffinity: Schema.optionalKey(
    NodeGroupAffinitySchema.annotate({
      description: 'Optional. Node Group Affinity for sole-tenant clusters.',
    }),
  ),
  privateIpv6GoogleAccess: Schema.optionalKey(
    Schema.Literals([
      'PRIVATE_IPV6_GOOGLE_ACCESS_UNSPECIFIED',
      'INHERIT_FROM_SUBNETWORK',
      'OUTBOUND',
      'BIDIRECTIONAL',
    ]).annotate({ description: 'Optional. The type of IPv6 access for a cluster.' }),
  ),
  reservationAffinity: Schema.optionalKey(
    ReservationAffinitySchema.annotate({
      description: 'Optional. Reservation Affinity for consuming Zonal reservation.',
    }),
  ),
  serviceAccount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The Dataproc service account (https://cloud.google.com/dataproc/docs/concepts/configuring-clusters/service-accounts#service_accounts_in_dataproc) (also see VM Data Plane identity (https://cloud.google.com/dataproc/docs/concepts/iam/dataproc-principals#vm_service_account_data_plane_identity)) used by Dataproc cluster VM instances to access Google Cloud Platform services.If not specified, the Compute Engine default service account (https://cloud.google.com/compute/docs/access/service-accounts#default_service_account) is used.',
    }),
  ),
  serviceAccountScopes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. The URIs of service account scopes to be included in Compute Engine instances. The following base set of scopes is always included: https://www.googleapis.com/auth/cloud.useraccounts.readonly https://www.googleapis.com/auth/devstorage.read_write https://www.googleapis.com/auth/logging.writeIf no scopes are specified, the following defaults are also provided: https://www.googleapis.com/auth/bigquery https://www.googleapis.com/auth/bigtable.admin.table https://www.googleapis.com/auth/bigtable.data https://www.googleapis.com/auth/devstorage.full_control',
    }),
  ),
  shieldedInstanceConfig: Schema.optionalKey(
    ShieldedInstanceConfigSchema.annotate({
      description:
        'Optional. Shielded Instance Config for clusters using Compute Engine Shielded VMs (https://cloud.google.com/security/shielded-cloud/shielded-vm).',
    }),
  ),
  subnetworkUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The Compute Engine subnetwork to be used for machine communications. Cannot be specified with network_uri.A full URL, partial URI, or short name are valid. Examples: https://www.googleapis.com/compute/v1/projects/[project_id]/regions/[region]/subnetworks/sub0 projects/[project_id]/regions/[region]/subnetworks/sub0 sub0',
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The Compute Engine tags to add to all instances (see Tagging instances (https://cloud.google.com/compute/docs/label-or-tag-resources#tags)).',
    }),
  ),
  zoneUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. The Compute Engine zone where the Dataproc cluster will be located. If omitted, the service will pick a zone in the cluster's Compute Engine region. On a get request, zone will always be present.A full URL, partial URI, or short name are valid. Examples: https://www.googleapis.com/compute/v1/projects/[project_id]/zones/[zone] projects/[project_id]/zones/[zone] [zone]",
    }),
  ),
}).annotate({
  description:
    'Common config settings for resources of Compute Engine cluster instances, applicable to all instances in the cluster.',
})

export type GceClusterConfig = Schema.Schema.Type<typeof GceClusterConfigSchema>

export const NamespacedGkeDeploymentTargetSchema = Schema.Struct({
  clusterNamespace: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. A namespace within the GKE cluster to deploy into.',
    }),
  ),
  targetGkeCluster: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. The target GKE cluster to deploy to. Format: 'projects/{project}/locations/{location}/clusters/{cluster_id}'",
    }),
  ),
}).annotate({
  description:
    'Deprecated. Used only for the deprecated beta. A full, namespace-isolated deployment target for an existing GKE cluster.',
})

export type NamespacedGkeDeploymentTarget = Schema.Schema.Type<
  typeof NamespacedGkeDeploymentTargetSchema
>

export const GkeNodePoolAutoscalingConfigSchema = Schema.Struct({
  maxNodeCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The maximum number of nodes in the node pool. Must be >= min_node_count, and must be > 0. Note: Quota must be sufficient to scale up the cluster.',
    }),
  ),
  minNodeCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The minimum number of nodes in the node pool. Must be >= 0 and <= max_node_count.',
    }),
  ),
}).annotate({
  description:
    'GkeNodePoolAutoscaling contains information the cluster autoscaler needs to adjust the size of the node pool to the current cluster usage.',
})

export type GkeNodePoolAutoscalingConfig = Schema.Schema.Type<
  typeof GkeNodePoolAutoscalingConfigSchema
>

export const GkeNodePoolAcceleratorConfigSchema = Schema.Struct({
  acceleratorCount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The number of accelerator cards exposed to an instance.',
    }),
  ),
  acceleratorType: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The accelerator type resource namename (see GPUs on Compute Engine).',
    }),
  ),
  gpuPartitionSize: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Size of partitions to create on the GPU. Valid values are described in the NVIDIA mig user guide (https://docs.nvidia.com/datacenter/tesla/mig-user-guide/#partitioning).',
    }),
  ),
}).annotate({
  description:
    'A GkeNodeConfigAcceleratorConfig represents a Hardware Accelerator request for a node pool.',
})

export type GkeNodePoolAcceleratorConfig = Schema.Schema.Type<
  typeof GkeNodePoolAcceleratorConfigSchema
>

export const GkeNodeConfigSchema = Schema.Struct({
  accelerators: Schema.optionalKey(
    Schema.Array(GkeNodePoolAcceleratorConfigSchema).annotate({
      description:
        'Optional. A list of hardware accelerators (https://cloud.google.com/compute/docs/gpus) to attach to each node.',
    }),
  ),
  bootDiskKmsKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The Customer Managed Encryption Key (CMEK) (https://cloud.google.com/kubernetes-engine/docs/how-to/using-cmek) used to encrypt the boot disk attached to each node in the node pool. Specify the key using the following format: projects/KEY_PROJECT_ID/locations/LOCATION /keyRings/RING_NAME/cryptoKeys/KEY_NAME.',
    }),
  ),
  localSsdCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optional. The number of local SSD disks to attach to the node, which is limited by the maximum number of disks allowable per zone (see Adding Local SSDs (https://cloud.google.com/compute/docs/disks/local-ssd)).',
    }),
  ),
  machineType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The name of a Compute Engine machine type (https://cloud.google.com/compute/docs/machine-types).',
    }),
  ),
  minCpuPlatform: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Minimum CPU platform (https://cloud.google.com/compute/docs/instances/specify-min-cpu-platform) to be used by this instance. The instance may be scheduled on the specified or a newer CPU platform. Specify the friendly names of CPU platforms, such as "Intel Haswell"` or Intel Sandy Bridge".',
    }),
  ),
  preemptible: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. Whether the nodes are created as legacy preemptible VM instances (https://cloud.google.com/compute/docs/instances/preemptible). Also see Spot VMs, preemptible VM instances without a maximum lifetime. Legacy and Spot preemptible nodes cannot be used in a node pool with the CONTROLLER role or in the DEFAULT node pool if the CONTROLLER role is not assigned (the DEFAULT node pool will assume the CONTROLLER role).',
    }),
  ),
  spot: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. Whether the nodes are created as Spot VM instances (https://cloud.google.com/compute/docs/instances/spot). Spot VMs are the latest update to legacy preemptible VMs. Spot VMs do not have a maximum lifetime. Legacy and Spot preemptible nodes cannot be used in a node pool with the CONTROLLER role or in the DEFAULT node pool if the CONTROLLER role is not assigned (the DEFAULT node pool will assume the CONTROLLER role).',
    }),
  ),
}).annotate({ description: 'Parameters that describe cluster nodes.' })

export type GkeNodeConfig = Schema.Schema.Type<typeof GkeNodeConfigSchema>

export const GkeNodePoolConfigSchema = Schema.Struct({
  autoscaling: Schema.optionalKey(
    GkeNodePoolAutoscalingConfigSchema.annotate({
      description:
        'Optional. The autoscaler configuration for this node pool. The autoscaler is enabled only when a valid configuration is present.',
    }),
  ),
  config: Schema.optionalKey(
    GkeNodeConfigSchema.annotate({ description: 'Optional. The node pool configuration.' }),
  ),
  locations: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. The list of Compute Engine zones (https://cloud.google.com/compute/docs/zones#available) where node pool nodes associated with a Dataproc on GKE virtual cluster will be located.Note: All node pools associated with a virtual cluster must be located in the same region as the virtual cluster, and they must be located in the same zone within that region.If a location is not specified during node pool creation, Dataproc on GKE will choose the zone.',
    }),
  ),
}).annotate({
  description:
    'The configuration of a GKE node pool used by a Dataproc-on-GKE cluster (https://cloud.google.com/dataproc/docs/concepts/jobs/dataproc-gke#create-a-dataproc-on-gke-cluster).',
})

export type GkeNodePoolConfig = Schema.Schema.Type<typeof GkeNodePoolConfigSchema>

export const GkeNodePoolTargetSchema = Schema.Struct({
  nodePool: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Required. The target GKE node pool. Format: 'projects/{project}/locations/{location}/clusters/{cluster}/nodePools/{node_pool}'",
    }),
  ),
  nodePoolConfig: Schema.optionalKey(
    GkeNodePoolConfigSchema.annotate({
      description:
        'Input only. The configuration for the GKE node pool.If specified, Dataproc attempts to create a node pool with the specified shape. If one with the same name already exists, it is verified against all specified fields. If a field differs, the virtual cluster creation will fail.If omitted, any node pool with the specified name is used. If a node pool with the specified name does not exist, Dataproc create a node pool with default values.This is an input only field. It will not be returned by the API.',
    }),
  ),
  roles: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'ROLE_UNSPECIFIED',
        'DEFAULT',
        'CONTROLLER',
        'SPARK_DRIVER',
        'SPARK_EXECUTOR',
      ]),
    ).annotate({ description: 'Required. The roles associated with the GKE node pool.' }),
  ),
}).annotate({ description: 'GKE node pools that Dataproc workloads run on.' })

export type GkeNodePoolTarget = Schema.Schema.Type<typeof GkeNodePoolTargetSchema>

export const GkeClusterConfigSchema = Schema.Struct({
  gkeClusterTarget: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. A target GKE cluster to deploy to. It must be in the same project and region as the Dataproc cluster (the GKE cluster can be zonal or regional). Format: 'projects/{project}/locations/{location}/clusters/{cluster_id}'",
    }),
  ),
  namespacedGkeDeploymentTarget: Schema.optionalKey(
    NamespacedGkeDeploymentTargetSchema.annotate({
      description:
        'Optional. Deprecated. Use gkeClusterTarget. Used only for the deprecated beta. A target for the deployment.',
    }),
  ),
  nodePoolTarget: Schema.optionalKey(
    Schema.Array(GkeNodePoolTargetSchema).annotate({
      description:
        'Optional. GKE node pools where workloads will be scheduled. At least one node pool must be assigned the DEFAULT GkeNodePoolTarget.Role. If a GkeNodePoolTarget is not specified, Dataproc constructs a DEFAULT GkeNodePoolTarget. Each role can be given to only one GkeNodePoolTarget. All node pools must have the same location settings.',
    }),
  ),
}).annotate({ description: "The cluster's GKE config." })

export type GkeClusterConfig = Schema.Schema.Type<typeof GkeClusterConfigSchema>

export const NodeInitializationActionSchema = Schema.Struct({
  executableFile: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Cloud Storage URI of executable file.' }),
  ),
  executionTimeout: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Amount of time executable has to complete. Default is 10 minutes (see JSON representation of Duration (https://developers.google.com/protocol-buffers/docs/proto3#json)).Cluster creation fails with an explanatory error message (the name of the executable that caused the error and the exceeded timeout period) if the executable is not completed at end of the timeout period.',
    }),
  ),
}).annotate({
  description:
    'Specifies an executable to run on a fully configured node and a timeout period for executable completion.',
})

export type NodeInitializationAction = Schema.Schema.Type<typeof NodeInitializationActionSchema>

export const LifecycleConfigSchema = Schema.Struct({
  autoDeleteTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The time when cluster will be auto-deleted (see JSON representation of Timestamp (https://developers.google.com/protocol-buffers/docs/proto3#json)).',
    }),
  ),
  autoDeleteTtl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The lifetime duration of cluster. The cluster will be auto-deleted at the end of this period. Minimum value is 10 minutes; maximum value is 14 days (see JSON representation of Duration (https://developers.google.com/protocol-buffers/docs/proto3#json)).',
    }),
  ),
  idleDeleteTtl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The duration to keep the cluster alive while idling (when no jobs are running). Passing this threshold will cause the cluster to be deleted. Minimum value is 5 minutes; maximum value is 14 days (see JSON representation of Duration (https://developers.google.com/protocol-buffers/docs/proto3#json)).',
    }),
  ),
  idleStartTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The time when cluster became idle (most recent job finished) and became eligible for deletion due to idleness (see JSON representation of Timestamp (https://developers.google.com/protocol-buffers/docs/proto3#json)).',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Specifies the cluster auto-delete schedule configuration.' })

export type LifecycleConfig = Schema.Schema.Type<typeof LifecycleConfigSchema>

export const IdentityConfigSchema = Schema.Struct({
  userServiceAccountMapping: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Required. Map of user to service account.',
    }),
  ),
}).annotate({
  description:
    'Identity related configuration, including service account based secure multi-tenancy user mappings.',
})

export type IdentityConfig = Schema.Schema.Type<typeof IdentityConfigSchema>

export const KerberosConfigSchema = Schema.Struct({
  crossRealmTrustAdminServer: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The admin server (IP or hostname) for the remote trusted realm in a cross realm trust relationship.',
    }),
  ),
  crossRealmTrustKdc: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The KDC (IP or hostname) for the remote trusted realm in a cross realm trust relationship.',
    }),
  ),
  crossRealmTrustRealm: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The remote realm the Dataproc on-cluster KDC will trust, should the user enable cross realm trust.',
    }),
  ),
  crossRealmTrustSharedPasswordUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The Cloud Storage URI of a KMS encrypted file containing the shared password between the on-cluster Kerberos realm and the remote trusted realm, in a cross realm trust relationship.',
    }),
  ),
  enableKerberos: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. Flag to indicate whether to Kerberize the cluster (default: false). Set this field to true to enable Kerberos on a cluster.',
    }),
  ),
  kdcDbKeyUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The Cloud Storage URI of a KMS encrypted file containing the master key of the KDC database.',
    }),
  ),
  keyPasswordUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The Cloud Storage URI of a KMS encrypted file containing the password to the user provided key. For the self-signed certificate, this password is generated by Dataproc.',
    }),
  ),
  keystorePasswordUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The Cloud Storage URI of a KMS encrypted file containing the password to the user provided keystore. For the self-signed certificate, this password is generated by Dataproc.',
    }),
  ),
  keystoreUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The Cloud Storage URI of the keystore file used for SSL encryption. If not provided, Dataproc will provide a self-signed certificate.',
    }),
  ),
  kmsKeyUri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. The uri of the KMS key used to encrypt various sensitive files.',
    }),
  ),
  realm: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The name of the on-cluster Kerberos realm. If not specified, the uppercased domain of hostnames will be the realm.',
    }),
  ),
  rootPrincipalPasswordUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The Cloud Storage URI of a KMS encrypted file containing the root principal password.',
    }),
  ),
  tgtLifetimeHours: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optional. The lifetime of the ticket granting ticket, in hours. If not specified, or user specifies 0, then default value 10 will be used.',
    }),
  ),
  truststorePasswordUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The Cloud Storage URI of a KMS encrypted file containing the password to the user provided truststore. For the self-signed certificate, this password is generated by Dataproc.',
    }),
  ),
  truststoreUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The Cloud Storage URI of the truststore file used for SSL encryption. If not provided, Dataproc will provide a self-signed certificate.',
    }),
  ),
}).annotate({ description: 'Specifies Kerberos related configuration.' })

export type KerberosConfig = Schema.Schema.Type<typeof KerberosConfigSchema>

export const SecurityConfigSchema = Schema.Struct({
  identityConfig: Schema.optionalKey(
    IdentityConfigSchema.annotate({
      description:
        'Optional. Identity related configuration, including service account based secure multi-tenancy user mappings.',
    }),
  ),
  kerberosConfig: Schema.optionalKey(
    KerberosConfigSchema.annotate({ description: 'Optional. Kerberos related configuration.' }),
  ),
}).annotate({ description: 'Security related configuration, including encryption, Kerberos, etc.' })

export type SecurityConfig = Schema.Schema.Type<typeof SecurityConfigSchema>

export const SoftwareConfigSchema = Schema.Struct({
  imageVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The version of software inside the cluster. It must be one of the supported Dataproc Versions (https://cloud.google.com/dataproc/docs/concepts/versioning/dataproc-versions#supported_dataproc_versions), such as "1.2" (including a subminor version, such as "1.2.29"), or the "preview" version (https://cloud.google.com/dataproc/docs/concepts/versioning/dataproc-versions#other_versions). If unspecified, it defaults to the latest Debian version.',
    }),
  ),
  optionalComponents: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'COMPONENT_UNSPECIFIED',
        'ANACONDA',
        'DOCKER',
        'DRUID',
        'FLINK',
        'HBASE',
        'HIVE_WEBHCAT',
        'HUDI',
        'JUPYTER',
        'PRESTO',
        'TRINO',
        'RANGER',
        'SOLR',
        'ZEPPELIN',
        'ZOOKEEPER',
      ]),
    ).annotate({ description: 'Optional. The set of components to activate on the cluster.' }),
  ),
  properties: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Optional. The properties to set on daemon config files.Property keys are specified in prefix:property format, for example core:hadoop.tmp.dir. The following are supported prefixes and their mappings: capacity-scheduler: capacity-scheduler.xml core: core-site.xml distcp: distcp-default.xml hdfs: hdfs-site.xml hive: hive-site.xml mapred: mapred-site.xml pig: pig.properties spark: spark-defaults.conf yarn: yarn-site.xmlFor more information, see Cluster properties (https://cloud.google.com/dataproc/docs/concepts/cluster-properties).',
    }),
  ),
}).annotate({ description: 'Specifies the selection and config of software inside the cluster.' })

export type SoftwareConfig = Schema.Schema.Type<typeof SoftwareConfigSchema>

export const ClusterConfigSchema = Schema.Struct({
  autoscalingConfig: Schema.optionalKey(
    AutoscalingConfigSchema.annotate({
      description:
        'Optional. Autoscaling config for the policy associated with the cluster. Cluster does not autoscale if this field is unset.',
    }),
  ),
  auxiliaryNodeGroups: Schema.optionalKey(
    Schema.Array(AuxiliaryNodeGroupSchema).annotate({
      description: 'Optional. The node group settings.',
    }),
  ),
  configBucket: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. A Cloud Storage bucket used to stage job dependencies, config files, and job driver console output. If you do not specify a staging bucket, Cloud Dataproc will determine a Cloud Storage location (US, ASIA, or EU) for your cluster's staging bucket according to the Compute Engine zone where your cluster is deployed, and then create and manage this project-level, per-location bucket (see Dataproc staging and temp buckets (https://cloud.google.com/dataproc/docs/concepts/configuring-clusters/staging-bucket)). This field requires a Cloud Storage bucket name, not a gs://... URI to a Cloud Storage bucket.",
    }),
  ),
  dataprocMetricConfig: Schema.optionalKey(
    DataprocMetricConfigSchema.annotate({
      description: 'Optional. The config for Dataproc metrics.',
    }),
  ),
  encryptionConfig: Schema.optionalKey(
    EncryptionConfigSchema.annotate({
      description: 'Optional. Encryption settings for the cluster.',
    }),
  ),
  endpointConfig: Schema.optionalKey(
    EndpointConfigSchema.annotate({
      description: 'Optional. Port/endpoint configuration for this cluster',
    }),
  ),
  gceClusterConfig: Schema.optionalKey(
    GceClusterConfigSchema.annotate({
      description:
        'Optional. The shared Compute Engine config settings for all instances in a cluster.',
    }),
  ),
  gkeClusterConfig: Schema.optionalKey(
    GkeClusterConfigSchema.annotate({
      description:
        'Optional. BETA. The Kubernetes Engine config for Dataproc clusters deployed to The Kubernetes Engine config for Dataproc clusters deployed to Kubernetes. These config settings are mutually exclusive with Compute Engine-based options, such as gce_cluster_config, master_config, worker_config, secondary_worker_config, and autoscaling_config.',
    }),
  ),
  initializationActions: Schema.optionalKey(
    Schema.Array(NodeInitializationActionSchema).annotate({
      description:
        "Optional. Commands to execute on each node after config is completed. By default, executables are run on master and all worker nodes. You can test a node's role metadata to run an executable on a master or worker node, as shown below using curl (you can also use wget): ROLE=$(curl -H Metadata-Flavor:Google http://metadata/computeMetadata/v1/instance/attributes/dataproc-role) if [[ \"${ROLE}\" == 'Master' ]]; then ... master specific actions ... else ... worker specific actions ... fi ",
    }),
  ),
  lifecycleConfig: Schema.optionalKey(
    LifecycleConfigSchema.annotate({ description: 'Optional. Lifecycle setting for the cluster.' }),
  ),
  masterConfig: Schema.optionalKey(
    InstanceGroupConfigSchema.annotate({
      description:
        "Optional. The Compute Engine config settings for the cluster's master instance.",
    }),
  ),
  metastoreConfig: Schema.optionalKey(
    MetastoreConfigSchema.annotate({ description: 'Optional. Metastore configuration.' }),
  ),
  secondaryWorkerConfig: Schema.optionalKey(
    InstanceGroupConfigSchema.annotate({
      description:
        "Optional. The Compute Engine config settings for a cluster's secondary worker instances",
    }),
  ),
  securityConfig: Schema.optionalKey(
    SecurityConfigSchema.annotate({ description: 'Optional. Security settings for the cluster.' }),
  ),
  softwareConfig: Schema.optionalKey(
    SoftwareConfigSchema.annotate({
      description: 'Optional. The config settings for cluster software.',
    }),
  ),
  tempBucket: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. A Cloud Storage bucket used to store ephemeral cluster and jobs data, such as Spark and MapReduce history files. If you do not specify a temp bucket, Dataproc will determine a Cloud Storage location (US, ASIA, or EU) for your cluster's temp bucket according to the Compute Engine zone where your cluster is deployed, and then create and manage this project-level, per-location bucket. The default bucket has a TTL of 90 days, but you can use any TTL (or none) if you specify a bucket (see Dataproc staging and temp buckets (https://cloud.google.com/dataproc/docs/concepts/configuring-clusters/staging-bucket)). This field requires a Cloud Storage bucket name, not a gs://... URI to a Cloud Storage bucket.",
    }),
  ),
  workerConfig: Schema.optionalKey(
    InstanceGroupConfigSchema.annotate({
      description:
        "Optional. The Compute Engine config settings for the cluster's worker instances.",
    }),
  ),
}).annotate({ description: 'The cluster config.' })

export type ClusterConfig = Schema.Schema.Type<typeof ClusterConfigSchema>

export const ClusterMetricsSchema = Schema.Struct({
  hdfsMetrics: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({ description: 'The HDFS metrics.' }),
  ),
  yarnMetrics: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({ description: 'YARN metrics.' }),
  ),
}).annotate({
  description:
    'Contains cluster daemon metrics, such as HDFS and YARN stats.Beta Feature: This report is available for testing purposes only. It may be changed before final release.',
})

export type ClusterMetrics = Schema.Schema.Type<typeof ClusterMetricsSchema>

export const ClusterStatusSchema = Schema.Struct({
  detail: Schema.optionalKey(
    Schema.String.annotate({
      description: "Optional. Output only. Details of cluster's state.",
      readOnly: true,
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'UNKNOWN',
      'CREATING',
      'RUNNING',
      'ERROR',
      'ERROR_DUE_TO_UPDATE',
      'DELETING',
      'UPDATING',
      'STOPPING',
      'STOPPED',
      'STARTING',
      'REPAIRING',
    ]).annotate({ description: "Output only. The cluster's state.", readOnly: true }),
  ),
  stateStartTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Time when this state was entered (see JSON representation of Timestamp (https://developers.google.com/protocol-buffers/docs/proto3#json)).',
      readOnly: true,
    }),
  ),
  substate: Schema.optionalKey(
    Schema.Literals(['UNSPECIFIED', 'UNHEALTHY', 'STALE_STATUS']).annotate({
      description:
        'Output only. Additional state information that includes status reported by the agent.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'The status of a cluster and its instances.' })

export type ClusterStatus = Schema.Schema.Type<typeof ClusterStatusSchema>

export const KubernetesSoftwareConfigSchema = Schema.Struct({
  componentVersion: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'The components that should be installed in this Dataproc cluster. The key must be a string from the KubernetesComponent enumeration. The value is the version of the software to be installed. At least one entry must be specified.',
    }),
  ),
  properties: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'The properties to set on daemon config files.Property keys are specified in prefix:property format, for example spark:spark.kubernetes.container.image. The following are supported prefixes and their mappings: spark: spark-defaults.confFor more information, see Cluster properties (https://cloud.google.com/dataproc/docs/concepts/cluster-properties).',
    }),
  ),
}).annotate({
  description: 'The software configuration for this Dataproc cluster running on Kubernetes.',
})

export type KubernetesSoftwareConfig = Schema.Schema.Type<typeof KubernetesSoftwareConfigSchema>

export const KubernetesClusterConfigSchema = Schema.Struct({
  gkeClusterConfig: Schema.optionalKey(
    GkeClusterConfigSchema.annotate({
      description: 'Required. The configuration for running the Dataproc cluster on GKE.',
    }),
  ),
  kubernetesNamespace: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. A namespace within the Kubernetes cluster to deploy into. If this namespace does not exist, it is created. If it exists, Dataproc verifies that another Dataproc VirtualCluster is not installed into it. If not specified, the name of the Dataproc Cluster is used.',
    }),
  ),
  kubernetesSoftwareConfig: Schema.optionalKey(
    KubernetesSoftwareConfigSchema.annotate({
      description:
        'Optional. The software configuration for this Dataproc cluster running on Kubernetes.',
    }),
  ),
}).annotate({ description: 'The configuration for running the Dataproc cluster on Kubernetes.' })

export type KubernetesClusterConfig = Schema.Schema.Type<typeof KubernetesClusterConfigSchema>

export const VirtualClusterConfigSchema = Schema.Struct({
  auxiliaryServicesConfig: Schema.optionalKey(
    AuxiliaryServicesConfigSchema.annotate({
      description: 'Optional. Configuration of auxiliary services used by this cluster.',
    }),
  ),
  kubernetesClusterConfig: Schema.optionalKey(
    KubernetesClusterConfigSchema.annotate({
      description: 'Required. The configuration for running the Dataproc cluster on Kubernetes.',
    }),
  ),
  stagingBucket: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. A Cloud Storage bucket used to stage job dependencies, config files, and job driver console output. If you do not specify a staging bucket, Cloud Dataproc will determine a Cloud Storage location (US, ASIA, or EU) for your cluster's staging bucket according to the Compute Engine zone where your cluster is deployed, and then create and manage this project-level, per-location bucket (see Dataproc staging and temp buckets (https://cloud.google.com/dataproc/docs/concepts/configuring-clusters/staging-bucket)). This field requires a Cloud Storage bucket name, not a gs://... URI to a Cloud Storage bucket.",
    }),
  ),
}).annotate({
  description:
    'The Dataproc cluster config for a cluster that does not directly control the underlying compute resources, such as a Dataproc-on-GKE cluster (https://cloud.google.com/dataproc/docs/guides/dpgke/dataproc-gke-overview).',
})

export type VirtualClusterConfig = Schema.Schema.Type<typeof VirtualClusterConfigSchema>

export const ClusterSchema = Schema.Struct({
  clusterName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The cluster name, which must be unique within a project. The name must start with a lowercase letter, and can contain up to 51 lowercase letters, numbers, and hyphens. It cannot end with a hyphen. The name of a deleted cluster can be reused.',
    }),
  ),
  clusterUuid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. A cluster UUID (Unique Universal Identifier). Dataproc generates this value when it creates the cluster.',
      readOnly: true,
    }),
  ),
  config: Schema.optionalKey(
    ClusterConfigSchema.annotate({
      description:
        'Optional. The cluster config for a cluster of Compute Engine Instances. Note that Dataproc may set default values, and values may change when clusters are updated.Exactly one of ClusterConfig or VirtualClusterConfig must be specified.',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Optional. The labels to associate with this cluster. Label keys must contain 1 to 63 characters, and must conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt). Label values may be empty, but, if present, must contain 1 to 63 characters, and must conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt). No more than 32 labels can be associated with a cluster.',
    }),
  ),
  metrics: Schema.optionalKey(
    ClusterMetricsSchema.annotate({
      description:
        'Output only. Contains cluster daemon metrics such as HDFS and YARN stats.Beta Feature: This report is available for testing purposes only. It may be changed before final release.',
      readOnly: true,
    }),
  ),
  projectId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The Google Cloud Platform project ID that the cluster belongs to.',
    }),
  ),
  status: Schema.optionalKey(
    ClusterStatusSchema.annotate({ description: 'Output only. Cluster status.', readOnly: true }),
  ),
  statusHistory: Schema.optionalKey(
    Schema.Array(ClusterStatusSchema).annotate({
      description: 'Output only. The previous cluster status.',
      readOnly: true,
    }),
  ),
  virtualClusterConfig: Schema.optionalKey(
    VirtualClusterConfigSchema.annotate({
      description:
        'Optional. The virtual cluster config is used when creating a Dataproc cluster that does not directly control the underlying compute resources, for example, when creating a Dataproc-on-GKE cluster (https://cloud.google.com/dataproc/docs/guides/dpgke/dataproc-gke-overview). Dataproc may set default values, and values may change when clusters are updated. Exactly one of config or virtual_cluster_config must be specified.',
    }),
  ),
}).annotate({
  description: 'Describes the identifying information, config, and status of a Dataproc cluster',
})

export type Cluster = Schema.Schema.Type<typeof ClusterSchema>

export const ClusterOperationSchema = Schema.Struct({
  done: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. Indicates the operation is done.',
      readOnly: true,
    }),
  ),
  error: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Error, if operation failed.',
      readOnly: true,
    }),
  ),
  operationId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The id of the cluster operation.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'The cluster operation triggered by a workflow.' })

export type ClusterOperation = Schema.Schema.Type<typeof ClusterOperationSchema>

export const ClusterOperationStatusSchema = Schema.Struct({
  details: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. A message containing any operation metadata details.',
      readOnly: true,
    }),
  ),
  innerState: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. A message containing the detailed operation state.',
      readOnly: true,
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['UNKNOWN', 'PENDING', 'RUNNING', 'DONE']).annotate({
      description: 'Output only. A message containing the operation state.',
      readOnly: true,
    }),
  ),
  stateStartTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time this state was entered.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'The status of the operation.' })

export type ClusterOperationStatus = Schema.Schema.Type<typeof ClusterOperationStatusSchema>

export const ClusterOperationMetadataSchema = Schema.Struct({
  childOperationIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Output only. Child operation ids',
      readOnly: true,
    }),
  ),
  clusterName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Name of the cluster for the operation.',
      readOnly: true,
    }),
  ),
  clusterUuid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Cluster UUID for the operation.',
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Short description of operation.',
      readOnly: true,
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Output only. Labels associated with the operation',
      readOnly: true,
    }),
  ),
  operationType: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. The operation type.', readOnly: true }),
  ),
  status: Schema.optionalKey(
    ClusterOperationStatusSchema.annotate({
      description: 'Output only. Current operation status.',
      readOnly: true,
    }),
  ),
  statusHistory: Schema.optionalKey(
    Schema.Array(ClusterOperationStatusSchema).annotate({
      description: 'Output only. The previous operation status.',
      readOnly: true,
    }),
  ),
  warnings: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Output only. Errors encountered during operation execution.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Metadata describing the operation.' })

export type ClusterOperationMetadata = Schema.Schema.Type<typeof ClusterOperationMetadataSchema>

export const ClusterSelectorSchema = Schema.Struct({
  clusterLabels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Required. The cluster labels. Cluster must have all labels to match.',
    }),
  ),
  zone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The zone where workflow process executes. This parameter does not affect the selection of the cluster.If unspecified, the zone of the first cluster matching the selector is used.',
    }),
  ),
}).annotate({ description: 'A selector that chooses target cluster for jobs based on metadata.' })

export type ClusterSelector = Schema.Schema.Type<typeof ClusterSelectorSchema>

export const IntervalSchema = Schema.Struct({
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Exclusive end of the interval.If specified, a Timestamp matching this interval will have to be before the end.',
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Inclusive start of the interval.If specified, a Timestamp matching this interval will have to be the same or after the start.',
    }),
  ),
}).annotate({
  description:
    'Represents a time interval, encoded as a Timestamp start (inclusive) and a Timestamp end (exclusive).The start must be less than or equal to the end. When the start equals the end, the interval is empty (matches no time). When both start and end are unspecified, the interval matches any time.',
})

export type Interval = Schema.Schema.Type<typeof IntervalSchema>

export const DiagnoseClusterRequestSchema = Schema.Struct({
  diagnosisInterval: Schema.optionalKey(
    IntervalSchema.annotate({
      description:
        'Optional. Time interval in which diagnosis should be carried out on the cluster.',
    }),
  ),
  job: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. DEPRECATED Specifies the job on which diagnosis is to be performed. Format: projects/{project}/regions/{region}/jobs/{job}',
    }),
  ),
  jobs: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. Specifies a list of jobs on which diagnosis is to be performed. Format: projects/{project}/regions/{region}/jobs/{job}',
    }),
  ),
  yarnApplicationId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. DEPRECATED Specifies the yarn application on which diagnosis is to be performed.',
    }),
  ),
  yarnApplicationIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. Specifies a list of yarn applications on which diagnosis is to be performed.',
    }),
  ),
}).annotate({ description: 'A request to collect cluster diagnostic information.' })

export type DiagnoseClusterRequest = Schema.Schema.Type<typeof DiagnoseClusterRequestSchema>

export const DiagnoseClusterResultsSchema = Schema.Struct({
  outputUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The Cloud Storage URI of the diagnostic output. The output report is a plain text file with a summary of collected diagnostics.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'The location of diagnostic output.' })

export type DiagnoseClusterResults = Schema.Schema.Type<typeof DiagnoseClusterResultsSchema>

export const DriverSchedulingConfigSchema = Schema.Struct({
  memoryMb: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Required. The amount of memory in MB the driver is requesting.',
    }),
  ),
  vcores: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Required. The number of vCPUs the driver is requesting.',
    }),
  ),
}).annotate({ description: 'Driver scheduling configuration.' })

export type DriverSchedulingConfig = Schema.Schema.Type<typeof DriverSchedulingConfigSchema>

export const EmptySchema = Schema.Struct({}).annotate({
  description:
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); } ',
})

export type Empty = Schema.Schema.Type<typeof EmptySchema>

export const GetPolicyOptionsSchema = Schema.Struct({
  requestedPolicyVersion: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optional. The maximum policy version that will be used to format the policy.Valid values are 0, 1, and 3. Requests specifying an invalid value will be rejected.Requests for policies with any conditional role bindings must specify version 3. Policies with no conditional role bindings may specify any valid value or leave the field unset.The policy in the response might use the policy version that you specified, or it might use a lower policy version. For example, if you specify version 3, but the policy has no conditional role bindings, the response uses version 1.To learn which resources support conditions in their IAM policies, see the IAM documentation (https://cloud.google.com/iam/help/conditions/resource-policies).',
    }),
  ),
}).annotate({ description: 'Encapsulates settings provided to GetIamPolicy.' })

export type GetPolicyOptions = Schema.Schema.Type<typeof GetPolicyOptionsSchema>

export const GetIamPolicyRequestSchema = Schema.Struct({
  options: Schema.optionalKey(
    GetPolicyOptionsSchema.annotate({
      description: 'OPTIONAL: A GetPolicyOptions object for specifying options to GetIamPolicy.',
    }),
  ),
}).annotate({ description: 'Request message for GetIamPolicy method.' })

export type GetIamPolicyRequest = Schema.Schema.Type<typeof GetIamPolicyRequestSchema>

export const LoggingConfigSchema = Schema.Struct({
  driverLogLevels: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Literals([
        'LEVEL_UNSPECIFIED',
        'ALL',
        'TRACE',
        'DEBUG',
        'INFO',
        'WARN',
        'ERROR',
        'FATAL',
        'OFF',
      ]),
    ).annotate({
      description:
        "The per-package log levels for the driver. This may include \"root\" package name to configure rootLogger. Examples: 'com.google = FATAL', 'root = INFO', 'org.apache = DEBUG'",
    }),
  ),
}).annotate({ description: 'The runtime logging config of the job.' })

export type LoggingConfig = Schema.Schema.Type<typeof LoggingConfigSchema>

export const HadoopJobSchema = Schema.Struct({
  archiveUris: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. HCFS URIs of archives to be extracted in the working directory of Hadoop drivers and tasks. Supported file types: .jar, .tar, .tar.gz, .tgz, or .zip.',
    }),
  ),
  args: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. The arguments to pass to the driver. Do not include arguments, such as -libjars or -Dfoo=bar, that can be set as job properties, since a collision may occur that causes an incorrect job submission.',
    }),
  ),
  fileUris: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. HCFS (Hadoop Compatible Filesystem) URIs of files to be copied to the working directory of Hadoop drivers and distributed tasks. Useful for naively parallel tasks.',
    }),
  ),
  jarFileUris: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. Jar file URIs to add to the CLASSPATHs of the Hadoop driver and tasks.',
    }),
  ),
  loggingConfig: Schema.optionalKey(
    LoggingConfigSchema.annotate({
      description: 'Optional. The runtime log config for job execution.',
    }),
  ),
  mainClass: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the driver's main class. The jar file containing the class must be in the default CLASSPATH or specified in jar_file_uris.",
    }),
  ),
  mainJarFileUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The HCFS URI of the jar file containing the main class. Examples: 'gs://foo-bucket/analytics-binaries/extract-useful-metrics-mr.jar' 'hdfs:/tmp/test-samples/custom-wordcount.jar' 'file:///home/usr/lib/hadoop-mapreduce/hadoop-mapreduce-examples.jar'",
    }),
  ),
  properties: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Optional. A mapping of property names to values, used to configure Hadoop. Properties that conflict with values set by the Dataproc API may be overwritten. Can include properties set in /etc/hadoop/conf/*-site and classes in user code.',
    }),
  ),
}).annotate({
  description:
    'A Dataproc job for running Apache Hadoop MapReduce (https://hadoop.apache.org/docs/current/hadoop-mapreduce-client/hadoop-mapreduce-client-core/MapReduceTutorial.html) jobs on Apache Hadoop YARN (https://hadoop.apache.org/docs/r2.7.1/hadoop-yarn/hadoop-yarn-site/YARN.html).',
})

export type HadoopJob = Schema.Schema.Type<typeof HadoopJobSchema>

export const QueryListSchema = Schema.Struct({
  queries: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Required. The queries to execute. You do not need to end a query expression with a semicolon. Multiple queries can be specified in one string by separating each with a semicolon. Here is an example of a Dataproc API snippet that uses a QueryList to specify a HiveJob: "hiveJob": { "queryList": { "queries": [ "query1", "query2", "query3;query4", ] } } ',
    }),
  ),
}).annotate({ description: 'A list of queries to run on a cluster.' })

export type QueryList = Schema.Schema.Type<typeof QueryListSchema>

export const HiveJobSchema = Schema.Struct({
  continueOnFailure: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. Whether to continue executing queries if a query fails. The default value is false. Setting to true can be useful when executing independent parallel queries.',
    }),
  ),
  jarFileUris: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. HCFS URIs of jar files to add to the CLASSPATH of the Hive server and Hadoop MapReduce (MR) tasks. Can contain Hive SerDes and UDFs.',
    }),
  ),
  properties: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Optional. A mapping of property names and values, used to configure Hive. Properties that conflict with values set by the Dataproc API may be overwritten. Can include properties set in /etc/hadoop/conf/*-site.xml, /etc/hive/conf/hive-site.xml, and classes in user code.',
    }),
  ),
  queryFileUri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The HCFS URI of the script that contains Hive queries.',
    }),
  ),
  queryList: Schema.optionalKey(QueryListSchema.annotate({ description: 'A list of queries.' })),
  scriptVariables: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Optional. Mapping of query variable names to values (equivalent to the Hive command: SET name="value";).',
    }),
  ),
}).annotate({
  description: 'A Dataproc job for running Apache Hive (https://hive.apache.org/) queries on YARN.',
})

export type HiveJob = Schema.Schema.Type<typeof HiveJobSchema>

export const InjectCredentialsRequestSchema = Schema.Struct({
  clusterUuid: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The cluster UUID.' }),
  ),
  credentialsCiphertext: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The encrypted credentials being injected in to the cluster.The client is responsible for encrypting the credentials in a way that is supported by the cluster.A wrapped value is used here so that the actual contents of the encrypted credentials are not written to audit logs.',
    }),
  ),
}).annotate({ description: 'A request to inject credentials into a cluster.' })

export type InjectCredentialsRequest = Schema.Schema.Type<typeof InjectCredentialsRequestSchema>

export const InstantiateWorkflowTemplateRequestSchema = Schema.Struct({
  parameters: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Optional. Map from parameter names to values that should be used for those parameters. Values may not exceed 1000 characters.',
    }),
  ),
  requestId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. A tag that prevents multiple concurrent workflow instances with the same tag from running. This mitigates risk of concurrent instances started due to retries.It is recommended to always set this value to a UUID (https://en.wikipedia.org/wiki/Universally_unique_identifier).The tag must contain only letters (a-z, A-Z), numbers (0-9), underscores (_), and hyphens (-). The maximum length is 40 characters.',
    }),
  ),
  version: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optional. The version of workflow template to instantiate. If specified, the workflow will be instantiated only if the current version of the workflow template has the supplied version.This option cannot be used to instantiate a previous version of workflow template.',
    }),
  ),
}).annotate({ description: 'A request to instantiate a workflow template.' })

export type InstantiateWorkflowTemplateRequest = Schema.Schema.Type<
  typeof InstantiateWorkflowTemplateRequestSchema
>

export const PigJobSchema = Schema.Struct({
  continueOnFailure: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. Whether to continue executing queries if a query fails. The default value is false. Setting to true can be useful when executing independent parallel queries.',
    }),
  ),
  jarFileUris: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. HCFS URIs of jar files to add to the CLASSPATH of the Pig Client and Hadoop MapReduce (MR) tasks. Can contain Pig UDFs.',
    }),
  ),
  loggingConfig: Schema.optionalKey(
    LoggingConfigSchema.annotate({
      description: 'Optional. The runtime log config for job execution.',
    }),
  ),
  properties: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Optional. A mapping of property names to values, used to configure Pig. Properties that conflict with values set by the Dataproc API may be overwritten. Can include properties set in /etc/hadoop/conf/*-site.xml, /etc/pig/conf/pig.properties, and classes in user code.',
    }),
  ),
  queryFileUri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The HCFS URI of the script that contains the Pig queries.',
    }),
  ),
  queryList: Schema.optionalKey(QueryListSchema.annotate({ description: 'A list of queries.' })),
  scriptVariables: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Optional. Mapping of query variable names to values (equivalent to the Pig command: name=[value]).',
    }),
  ),
}).annotate({
  description: 'A Dataproc job for running Apache Pig (https://pig.apache.org/) queries on YARN.',
})

export type PigJob = Schema.Schema.Type<typeof PigJobSchema>

export const JobPlacementSchema = Schema.Struct({
  clusterLabels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Optional. Cluster labels to identify a cluster where the job will be submitted.',
    }),
  ),
  clusterName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The name of the cluster where the job will be submitted.',
    }),
  ),
  clusterUuid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. A cluster UUID generated by the Dataproc service when the job is submitted.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Dataproc job config.' })

export type JobPlacement = Schema.Schema.Type<typeof JobPlacementSchema>

export const PrestoJobSchema = Schema.Struct({
  clientTags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Optional. Presto client tags to attach to this query',
    }),
  ),
  continueOnFailure: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. Whether to continue executing queries if a query fails. The default value is false. Setting to true can be useful when executing independent parallel queries.',
    }),
  ),
  loggingConfig: Schema.optionalKey(
    LoggingConfigSchema.annotate({
      description: 'Optional. The runtime log config for job execution.',
    }),
  ),
  outputFormat: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The format in which query output will be displayed. See the Presto documentation for supported output formats',
    }),
  ),
  properties: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Optional. A mapping of property names to values. Used to set Presto session properties (https://prestodb.io/docs/current/sql/set-session.html) Equivalent to using the --session flag in the Presto CLI',
    }),
  ),
  queryFileUri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The HCFS URI of the script that contains SQL queries.',
    }),
  ),
  queryList: Schema.optionalKey(QueryListSchema.annotate({ description: 'A list of queries.' })),
}).annotate({
  description:
    'A Dataproc job for running Presto (https://prestosql.io/) queries. IMPORTANT: The Dataproc Presto Optional Component (https://cloud.google.com/dataproc/docs/concepts/components/presto) must be enabled when the cluster is created to submit a Presto job to the cluster.',
})

export type PrestoJob = Schema.Schema.Type<typeof PrestoJobSchema>

export const PySparkJobSchema = Schema.Struct({
  archiveUris: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. HCFS URIs of archives to be extracted into the working directory of each executor. Supported file types: .jar, .tar, .tar.gz, .tgz, and .zip.',
    }),
  ),
  args: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. The arguments to pass to the driver. Do not include arguments, such as --conf, that can be set as job properties, since a collision may occur that causes an incorrect job submission.',
    }),
  ),
  fileUris: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. HCFS URIs of files to be placed in the working directory of each executor. Useful for naively parallel tasks.',
    }),
  ),
  jarFileUris: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. HCFS URIs of jar files to add to the CLASSPATHs of the Python driver and tasks.',
    }),
  ),
  loggingConfig: Schema.optionalKey(
    LoggingConfigSchema.annotate({
      description: 'Optional. The runtime log config for job execution.',
    }),
  ),
  mainPythonFileUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The HCFS URI of the main Python file to use as the driver. Must be a .py file.',
    }),
  ),
  properties: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Optional. A mapping of property names to values, used to configure PySpark. Properties that conflict with values set by the Dataproc API may be overwritten. Can include properties set in /etc/spark/conf/spark-defaults.conf and classes in user code.',
    }),
  ),
  pythonFileUris: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. HCFS file URIs of Python files to pass to the PySpark framework. Supported file types: .py, .egg, and .zip.',
    }),
  ),
}).annotate({
  description:
    'A Dataproc job for running Apache PySpark (https://spark.apache.org/docs/0.9.0/python-programming-guide.html) applications on YARN.',
})

export type PySparkJob = Schema.Schema.Type<typeof PySparkJobSchema>

export const JobReferenceSchema = Schema.Struct({
  jobId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The job ID, which must be unique within the project.The ID must contain only letters (a-z, A-Z), numbers (0-9), underscores (_), or hyphens (-). The maximum length is 100 characters.If not specified by the caller, the job ID will be provided by the server.',
    }),
  ),
  projectId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The ID of the Google Cloud Platform project that the job belongs to. If specified, must match the request project ID.',
    }),
  ),
}).annotate({ description: 'Encapsulates the full scoping used to reference a job.' })

export type JobReference = Schema.Schema.Type<typeof JobReferenceSchema>

export const JobSchedulingSchema = Schema.Struct({
  maxFailuresPerHour: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optional. Maximum number of times per hour a driver may be restarted as a result of driver exiting with non-zero code before job is reported failed.A job may be reported as thrashing if the driver exits with a non-zero code four times within a 10-minute window.Maximum value is 10.Note: This restartable job option is not supported in Dataproc workflow templates (https://cloud.google.com/dataproc/docs/concepts/workflows/using-workflows#adding_jobs_to_a_template).',
    }),
  ),
  maxFailuresTotal: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optional. Maximum total number of times a driver may be restarted as a result of the driver exiting with a non-zero code. After the maximum number is reached, the job will be reported as failed.Maximum value is 240.Note: Currently, this restartable job option is not supported in Dataproc workflow templates (https://cloud.google.com/dataproc/docs/concepts/workflows/using-workflows#adding_jobs_to_a_template).',
    }),
  ),
}).annotate({ description: 'Job scheduling options.' })

export type JobScheduling = Schema.Schema.Type<typeof JobSchedulingSchema>

export const SparkJobSchema = Schema.Struct({
  archiveUris: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. HCFS URIs of archives to be extracted into the working directory of each executor. Supported file types: .jar, .tar, .tar.gz, .tgz, and .zip.',
    }),
  ),
  args: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. The arguments to pass to the driver. Do not include arguments, such as --conf, that can be set as job properties, since a collision may occur that causes an incorrect job submission.',
    }),
  ),
  fileUris: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. HCFS URIs of files to be placed in the working directory of each executor. Useful for naively parallel tasks.',
    }),
  ),
  jarFileUris: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. HCFS URIs of jar files to add to the CLASSPATHs of the Spark driver and tasks.',
    }),
  ),
  loggingConfig: Schema.optionalKey(
    LoggingConfigSchema.annotate({
      description: 'Optional. The runtime log config for job execution.',
    }),
  ),
  mainClass: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the driver's main class. The jar file that contains the class must be in the default CLASSPATH or specified in jar_file_uris.",
    }),
  ),
  mainJarFileUri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The HCFS URI of the jar file that contains the main class.',
    }),
  ),
  properties: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Optional. A mapping of property names to values, used to configure Spark. Properties that conflict with values set by the Dataproc API may be overwritten. Can include properties set in /etc/spark/conf/spark-defaults.conf and classes in user code.',
    }),
  ),
}).annotate({
  description:
    'A Dataproc job for running Apache Spark (https://spark.apache.org/) applications on YARN.',
})

export type SparkJob = Schema.Schema.Type<typeof SparkJobSchema>

export const SparkRJobSchema = Schema.Struct({
  archiveUris: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. HCFS URIs of archives to be extracted into the working directory of each executor. Supported file types: .jar, .tar, .tar.gz, .tgz, and .zip.',
    }),
  ),
  args: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. The arguments to pass to the driver. Do not include arguments, such as --conf, that can be set as job properties, since a collision may occur that causes an incorrect job submission.',
    }),
  ),
  fileUris: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. HCFS URIs of files to be placed in the working directory of each executor. Useful for naively parallel tasks.',
    }),
  ),
  loggingConfig: Schema.optionalKey(
    LoggingConfigSchema.annotate({
      description: 'Optional. The runtime log config for job execution.',
    }),
  ),
  mainRFileUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The HCFS URI of the main R file to use as the driver. Must be a .R file.',
    }),
  ),
  properties: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Optional. A mapping of property names to values, used to configure SparkR. Properties that conflict with values set by the Dataproc API may be overwritten. Can include properties set in /etc/spark/conf/spark-defaults.conf and classes in user code.',
    }),
  ),
}).annotate({
  description:
    'A Dataproc job for running Apache SparkR (https://spark.apache.org/docs/latest/sparkr.html) applications on YARN.',
})

export type SparkRJob = Schema.Schema.Type<typeof SparkRJobSchema>

export const SparkSqlJobSchema = Schema.Struct({
  jarFileUris: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Optional. HCFS URIs of jar files to be added to the Spark CLASSPATH.',
    }),
  ),
  loggingConfig: Schema.optionalKey(
    LoggingConfigSchema.annotate({
      description: 'Optional. The runtime log config for job execution.',
    }),
  ),
  properties: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        "Optional. A mapping of property names to values, used to configure Spark SQL's SparkConf. Properties that conflict with values set by the Dataproc API may be overwritten.",
    }),
  ),
  queryFileUri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The HCFS URI of the script that contains SQL queries.',
    }),
  ),
  queryList: Schema.optionalKey(QueryListSchema.annotate({ description: 'A list of queries.' })),
  scriptVariables: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Optional. Mapping of query variable names to values (equivalent to the Spark SQL command: SET name="value";).',
    }),
  ),
}).annotate({
  description:
    'A Dataproc job for running Apache Spark SQL (https://spark.apache.org/sql/) queries.',
})

export type SparkSqlJob = Schema.Schema.Type<typeof SparkSqlJobSchema>

export const JobStatusSchema = Schema.Struct({
  details: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Output only. Job state details, such as an error description if the state is ERROR.',
      readOnly: true,
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'PENDING',
      'SETUP_DONE',
      'RUNNING',
      'CANCEL_PENDING',
      'CANCEL_STARTED',
      'CANCELLED',
      'DONE',
      'ERROR',
      'ATTEMPT_FAILURE',
    ]).annotate({
      description: 'Output only. A state message specifying the overall job state.',
      readOnly: true,
    }),
  ),
  stateStartTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time when this state was entered.',
      readOnly: true,
    }),
  ),
  substate: Schema.optionalKey(
    Schema.Literals(['UNSPECIFIED', 'SUBMITTED', 'QUEUED', 'STALE_STATUS']).annotate({
      description:
        'Output only. Additional state information, which includes status reported by the agent.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Dataproc job status.' })

export type JobStatus = Schema.Schema.Type<typeof JobStatusSchema>

export const TrinoJobSchema = Schema.Struct({
  clientTags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Optional. Trino client tags to attach to this query',
    }),
  ),
  continueOnFailure: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. Whether to continue executing queries if a query fails. The default value is false. Setting to true can be useful when executing independent parallel queries.',
    }),
  ),
  loggingConfig: Schema.optionalKey(
    LoggingConfigSchema.annotate({
      description: 'Optional. The runtime log config for job execution.',
    }),
  ),
  outputFormat: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The format in which query output will be displayed. See the Trino documentation for supported output formats',
    }),
  ),
  properties: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Optional. A mapping of property names to values. Used to set Trino session properties (https://trino.io/docs/current/sql/set-session.html) Equivalent to using the --session flag in the Trino CLI',
    }),
  ),
  queryFileUri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The HCFS URI of the script that contains SQL queries.',
    }),
  ),
  queryList: Schema.optionalKey(QueryListSchema.annotate({ description: 'A list of queries.' })),
}).annotate({
  description:
    'A Dataproc job for running Trino (https://trino.io/) queries. IMPORTANT: The Dataproc Trino Optional Component (https://cloud.google.com/dataproc/docs/concepts/components/trino) must be enabled when the cluster is created to submit a Trino job to the cluster.',
})

export type TrinoJob = Schema.Schema.Type<typeof TrinoJobSchema>

export const YarnApplicationSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The application name.' }),
  ),
  progress: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'Required. The numerical progress of the application, from 1 to 100.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'NEW',
      'NEW_SAVING',
      'SUBMITTED',
      'ACCEPTED',
      'RUNNING',
      'FINISHED',
      'FAILED',
      'KILLED',
    ]).annotate({ description: 'Required. The application state.' }),
  ),
  trackingUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The HTTP URL of the ApplicationMaster, HistoryServer, or TimelineServer that provides application-specific information. The URL uses the internal hostname, and requires a proxy server for resolution and, possibly, access.',
    }),
  ),
}).annotate({
  description:
    'A YARN application created by a job. Application information is a subset of org.apache.hadoop.yarn.proto.YarnProtos.ApplicationReportProto.Beta Feature: This report is available for testing purposes only. It may be changed before final release.',
})

export type YarnApplication = Schema.Schema.Type<typeof YarnApplicationSchema>

export const JobSchema = Schema.Struct({
  done: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. Indicates whether the job is completed. If the value is false, the job is still in progress. If true, the job is completed, and status.state field will indicate if it was successful, failed, or cancelled.',
      readOnly: true,
    }),
  ),
  driverControlFilesUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. If present, the location of miscellaneous control files which may be used as part of job setup and handling. If not present, control files may be placed in the same location as driver_output_uri.',
      readOnly: true,
    }),
  ),
  driverOutputResourceUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Output only. A URI pointing to the location of the stdout of the job's driver program.",
      readOnly: true,
    }),
  ),
  driverSchedulingConfig: Schema.optionalKey(
    DriverSchedulingConfigSchema.annotate({
      description: 'Optional. Driver scheduling configuration.',
    }),
  ),
  hadoopJob: Schema.optionalKey(
    HadoopJobSchema.annotate({ description: 'Optional. Job is a Hadoop job.' }),
  ),
  hiveJob: Schema.optionalKey(
    HiveJobSchema.annotate({ description: 'Optional. Job is a Hive job.' }),
  ),
  jobUuid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. A UUID that uniquely identifies a job within the project over time. This is in contrast to a user-settable reference.job_id that may be reused over time.',
      readOnly: true,
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Optional. The labels to associate with this job. Label keys must contain 1 to 63 characters, and must conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt). Label values may be empty, but, if present, must contain 1 to 63 characters, and must conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt). No more than 32 labels can be associated with a job.',
    }),
  ),
  pigJob: Schema.optionalKey(PigJobSchema.annotate({ description: 'Optional. Job is a Pig job.' })),
  placement: Schema.optionalKey(
    JobPlacementSchema.annotate({
      description: 'Required. Job information, including how, when, and where to run the job.',
    }),
  ),
  prestoJob: Schema.optionalKey(
    PrestoJobSchema.annotate({ description: 'Optional. Job is a Presto job.' }),
  ),
  pysparkJob: Schema.optionalKey(
    PySparkJobSchema.annotate({ description: 'Optional. Job is a PySpark job.' }),
  ),
  reference: Schema.optionalKey(
    JobReferenceSchema.annotate({
      description:
        'Optional. The fully qualified reference to the job, which can be used to obtain the equivalent REST path of the job resource. If this property is not specified when a job is created, the server generates a job_id.',
    }),
  ),
  scheduling: Schema.optionalKey(
    JobSchedulingSchema.annotate({ description: 'Optional. Job scheduling configuration.' }),
  ),
  sparkJob: Schema.optionalKey(
    SparkJobSchema.annotate({ description: 'Optional. Job is a Spark job.' }),
  ),
  sparkRJob: Schema.optionalKey(
    SparkRJobSchema.annotate({ description: 'Optional. Job is a SparkR job.' }),
  ),
  sparkSqlJob: Schema.optionalKey(
    SparkSqlJobSchema.annotate({ description: 'Optional. Job is a SparkSql job.' }),
  ),
  status: Schema.optionalKey(
    JobStatusSchema.annotate({
      description:
        'Output only. The job status. Additional application-specific status information may be contained in the type_job and yarn_applications fields.',
      readOnly: true,
    }),
  ),
  statusHistory: Schema.optionalKey(
    Schema.Array(JobStatusSchema).annotate({
      description: 'Output only. The previous job status.',
      readOnly: true,
    }),
  ),
  trinoJob: Schema.optionalKey(
    TrinoJobSchema.annotate({ description: 'Optional. Job is a Trino job.' }),
  ),
  yarnApplications: Schema.optionalKey(
    Schema.Array(YarnApplicationSchema).annotate({
      description:
        'Output only. The collection of YARN applications spun up by this job.Beta Feature: This report is available for testing purposes only. It may be changed before final release.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'A Dataproc job resource.' })

export type Job = Schema.Schema.Type<typeof JobSchema>

export const JobMetadataSchema = Schema.Struct({
  jobId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. The job id.', readOnly: true }),
  ),
  operationType: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. Operation type.', readOnly: true }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. Job submission time.', readOnly: true }),
  ),
  status: Schema.optionalKey(
    JobStatusSchema.annotate({
      description: 'Output only. Most recent job status.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Job Operation metadata.' })

export type JobMetadata = Schema.Schema.Type<typeof JobMetadataSchema>

export const ListAutoscalingPoliciesResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. This token is included in the response if there are more results to fetch.',
      readOnly: true,
    }),
  ),
  policies: Schema.optionalKey(
    Schema.Array(AutoscalingPolicySchema).annotate({
      description: 'Output only. Autoscaling policies list.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'A response to a request to list autoscaling policies in a project.' })

export type ListAutoscalingPoliciesResponse = Schema.Schema.Type<
  typeof ListAutoscalingPoliciesResponseSchema
>

export const ListBatchesResponseSchema = Schema.Struct({
  batches: Schema.optionalKey(
    Schema.Array(BatchSchema).annotate({
      description: 'The batches from the specified collection.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token, which can be sent as page_token to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    }),
  ),
}).annotate({ description: 'A list of batch workloads.' })

export type ListBatchesResponse = Schema.Schema.Type<typeof ListBatchesResponseSchema>

export const ListClustersResponseSchema = Schema.Struct({
  clusters: Schema.optionalKey(
    Schema.Array(ClusterSchema).annotate({
      description: 'Output only. The clusters in the project.',
      readOnly: true,
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. This token is included in the response if there are more results to fetch. To fetch additional results, provide this value as the page_token in a subsequent ListClustersRequest.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'The list of all clusters in a project.' })

export type ListClustersResponse = Schema.Schema.Type<typeof ListClustersResponseSchema>

export const ListJobsResponseSchema = Schema.Struct({
  jobs: Schema.optionalKey(
    Schema.Array(JobSchema).annotate({ description: 'Output only. Jobs list.', readOnly: true }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. This token is included in the response if there are more results to fetch. To fetch additional results, provide this value as the page_token in a subsequent ListJobsRequest.',
    }),
  ),
}).annotate({ description: 'A list of jobs in a project.' })

export type ListJobsResponse = Schema.Schema.Type<typeof ListJobsResponseSchema>

export const StatusSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The status code, which should be an enum value of google.rpc.Code.',
    }),
  ),
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Record(
        Schema.String,
        Schema.Unknown.annotate({
          description: 'Properties of the object. Contains field @type with type URL.',
        }),
      ),
    ).annotate({
      description:
        'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
    }),
  ),
}).annotate({
  description:
    'The Status type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by gRPC (https://github.com/grpc). Each Status message contains three pieces of data: error code, error message, and error details.You can find out more about this error model and how to work with it in the API Design Guide (https://cloud.google.com/apis/design/errors).',
})

export type Status = Schema.Schema.Type<typeof StatusSchema>

export const OperationSchema = Schema.Struct({
  done: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If the value is false, it means the operation is still in progress. If true, the operation is completed, and either error or response is available.',
    }),
  ),
  error: Schema.optionalKey(
    StatusSchema.annotate({
      description: 'The error result of the operation in case of failure or cancellation.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the name should be a resource name ending with operations/{unique_id}.',
    }),
  ),
  response: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'The normal response of the operation in case of success. If the original method returns no data on success, such as Delete, the response is google.protobuf.Empty. If the original method is standard Get/Create/Update, the response should be the resource. For other methods, the response should have the type XxxResponse, where Xxx is the original method name. For example, if the original method name is TakeSnapshot(), the inferred response type is TakeSnapshotResponse.',
    }),
  ),
}).annotate({
  description:
    'This resource represents a long-running operation that is the result of a network API call.',
})

export type Operation = Schema.Schema.Type<typeof OperationSchema>

export const ListOperationsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'The standard List next-page token.' }),
  ),
  operations: Schema.optionalKey(
    Schema.Array(OperationSchema).annotate({
      description: 'A list of operations that matches the specified filter in the request.',
    }),
  ),
}).annotate({ description: 'The response message for Operations.ListOperations.' })

export type ListOperationsResponse = Schema.Schema.Type<typeof ListOperationsResponseSchema>

export const OrderedJobSchema = Schema.Struct({
  hadoopJob: Schema.optionalKey(
    HadoopJobSchema.annotate({ description: 'Optional. Job is a Hadoop job.' }),
  ),
  hiveJob: Schema.optionalKey(
    HiveJobSchema.annotate({ description: 'Optional. Job is a Hive job.' }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Optional. The labels to associate with this job.Label keys must be between 1 and 63 characters long, and must conform to the following regular expression: \\p{Ll}\\p{Lo}{0,62}Label values must be between 1 and 63 characters long, and must conform to the following regular expression: \\p{Ll}\\p{Lo}\\p{N}_-{0,63}No more than 32 labels can be associated with a given job.',
    }),
  ),
  pigJob: Schema.optionalKey(PigJobSchema.annotate({ description: 'Optional. Job is a Pig job.' })),
  prerequisiteStepIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. The optional list of prerequisite job step_ids. If not specified, the job will start at the beginning of workflow.',
    }),
  ),
  prestoJob: Schema.optionalKey(
    PrestoJobSchema.annotate({ description: 'Optional. Job is a Presto job.' }),
  ),
  pysparkJob: Schema.optionalKey(
    PySparkJobSchema.annotate({ description: 'Optional. Job is a PySpark job.' }),
  ),
  scheduling: Schema.optionalKey(
    JobSchedulingSchema.annotate({ description: 'Optional. Job scheduling configuration.' }),
  ),
  sparkJob: Schema.optionalKey(
    SparkJobSchema.annotate({ description: 'Optional. Job is a Spark job.' }),
  ),
  sparkRJob: Schema.optionalKey(
    SparkRJobSchema.annotate({ description: 'Optional. Job is a SparkR job.' }),
  ),
  sparkSqlJob: Schema.optionalKey(
    SparkSqlJobSchema.annotate({ description: 'Optional. Job is a SparkSql job.' }),
  ),
  stepId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The step id. The id must be unique among all jobs within the template.The step id is used as prefix for job id, as job goog-dataproc-workflow-step-id label, and in prerequisiteStepIds field from other steps.The id must contain only letters (a-z, A-Z), numbers (0-9), underscores (_), and hyphens (-). Cannot begin or end with underscore or hyphen. Must consist of between 3 and 50 characters.',
    }),
  ),
  trinoJob: Schema.optionalKey(
    TrinoJobSchema.annotate({ description: 'Optional. Job is a Trino job.' }),
  ),
}).annotate({ description: 'A job executed by the workflow.' })

export type OrderedJob = Schema.Schema.Type<typeof OrderedJobSchema>

export const RegexValidationSchema = Schema.Struct({
  regexes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "Required. RE2 regular expressions used to validate the parameter's value. The value must match the regex in its entirety (substring matches are not sufficient).",
    }),
  ),
}).annotate({ description: 'Validation based on regular expressions.' })

export type RegexValidation = Schema.Schema.Type<typeof RegexValidationSchema>

export const ValueValidationSchema = Schema.Struct({
  values: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Required. List of allowed values for the parameter.',
    }),
  ),
}).annotate({ description: 'Validation based on a list of allowed values.' })

export type ValueValidation = Schema.Schema.Type<typeof ValueValidationSchema>

export const ParameterValidationSchema = Schema.Struct({
  regex: Schema.optionalKey(
    RegexValidationSchema.annotate({ description: 'Validation based on regular expressions.' }),
  ),
  values: Schema.optionalKey(
    ValueValidationSchema.annotate({
      description: 'Validation based on a list of allowed values.',
    }),
  ),
}).annotate({ description: 'Configuration for parameter validation.' })

export type ParameterValidation = Schema.Schema.Type<typeof ParameterValidationSchema>

export const TemplateParameterSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. Brief description of the parameter. Must not exceed 1024 characters.',
    }),
  ),
  fields: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "Required. Paths to all fields that the parameter replaces. A field is allowed to appear in at most one parameter's list of field paths.A field path is similar in syntax to a google.protobuf.FieldMask. For example, a field path that references the zone field of a workflow template's cluster selector would be specified as placement.clusterSelector.zone.Also, field paths can reference fields using the following syntax: Values in maps can be referenced by key: labels'key' placement.clusterSelector.clusterLabels'key' placement.managedCluster.labels'key' placement.clusterSelector.clusterLabels'key' jobs'step-id'.labels'key' Jobs in the jobs list can be referenced by step-id: jobs'step-id'.hadoopJob.mainJarFileUri jobs'step-id'.hiveJob.queryFileUri jobs'step-id'.pySparkJob.mainPythonFileUri jobs'step-id'.hadoopJob.jarFileUris0 jobs'step-id'.hadoopJob.archiveUris0 jobs'step-id'.hadoopJob.fileUris0 jobs'step-id'.pySparkJob.pythonFileUris0 Items in repeated fields can be referenced by a zero-based index: jobs'step-id'.sparkJob.args0 Other examples: jobs'step-id'.hadoopJob.properties'key' jobs'step-id'.hadoopJob.args0 jobs'step-id'.hiveJob.scriptVariables'key' jobs'step-id'.hadoopJob.mainJarFileUri placement.clusterSelector.zoneIt may not be possible to parameterize maps and repeated fields in their entirety since only individual map values and individual items in repeated fields can be referenced. For example, the following field paths are invalid: placement.clusterSelector.clusterLabels jobs'step-id'.sparkJob.args",
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Parameter name. The parameter name is used as the key, and paired with the parameter value, which are passed to the template when the template is instantiated. The name must contain only capital letters (A-Z), numbers (0-9), and underscores (_), and must not start with a number. The maximum length is 40 characters.',
    }),
  ),
  validation: Schema.optionalKey(
    ParameterValidationSchema.annotate({
      description: "Optional. Validation rules to be applied to this parameter's value.",
    }),
  ),
}).annotate({
  description:
    'A configurable parameter that replaces one or more fields in the template. Parameterizable fields: - Labels - File uris - Job properties - Job arguments - Script variables - Main class (in HadoopJob and SparkJob) - Zone (in ClusterSelector)',
})

export type TemplateParameter = Schema.Schema.Type<typeof TemplateParameterSchema>

export const ManagedClusterSchema = Schema.Struct({
  clusterName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The cluster name prefix. A unique cluster name will be formed by appending a random suffix.The name must contain only lower-case letters (a-z), numbers (0-9), and hyphens (-). Must begin with a letter. Cannot begin or end with hyphen. Must consist of between 2 and 35 characters.',
    }),
  ),
  config: Schema.optionalKey(
    ClusterConfigSchema.annotate({ description: 'Required. The cluster configuration.' }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Optional. The labels to associate with this cluster.Label keys must be between 1 and 63 characters long, and must conform to the following PCRE regular expression: \\p{Ll}\\p{Lo}{0,62}Label values must be between 1 and 63 characters long, and must conform to the following PCRE regular expression: \\p{Ll}\\p{Lo}\\p{N}_-{0,63}No more than 32 labels can be associated with a given cluster.',
    }),
  ),
}).annotate({ description: 'Cluster that is managed by the workflow.' })

export type ManagedCluster = Schema.Schema.Type<typeof ManagedClusterSchema>

export const WorkflowTemplatePlacementSchema = Schema.Struct({
  clusterSelector: Schema.optionalKey(
    ClusterSelectorSchema.annotate({
      description:
        'Optional. A selector that chooses target cluster for jobs based on metadata.The selector is evaluated at the time each job is submitted.',
    }),
  ),
  managedCluster: Schema.optionalKey(
    ManagedClusterSchema.annotate({ description: 'A cluster that is managed by the workflow.' }),
  ),
}).annotate({
  description:
    'Specifies workflow execution target.Either managed_cluster or cluster_selector is required.',
})

export type WorkflowTemplatePlacement = Schema.Schema.Type<typeof WorkflowTemplatePlacementSchema>

export const WorkflowTemplateSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time template was created.',
      readOnly: true,
    }),
  ),
  dagTimeout: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Timeout duration for the DAG of jobs, expressed in seconds (see JSON representation of duration (https://developers.google.com/protocol-buffers/docs/proto3#json)). The timeout duration must be from 10 minutes ("600s") to 24 hours ("86400s"). The timer begins when the first job is submitted. If the workflow is running at the end of the timeout period, any remaining jobs are cancelled, the workflow is ended, and if the workflow was running on a managed cluster, the cluster is deleted.',
    }),
  ),
  id: Schema.optionalKey(Schema.String),
  jobs: Schema.optionalKey(
    Schema.Array(OrderedJobSchema).annotate({
      description: 'Required. The Directed Acyclic Graph of Jobs to submit.',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Optional. The labels to associate with this template. These labels will be propagated to all jobs and clusters created by the workflow instance.Label keys must contain 1 to 63 characters, and must conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt).Label values may be empty, but, if present, must contain 1 to 63 characters, and must conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt).No more than 32 labels can be associated with a template.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The resource name of the workflow template, as described in https://cloud.google.com/apis/design/resource_names. For projects.regions.workflowTemplates, the resource name of the template has the following format: projects/{project_id}/regions/{region}/workflowTemplates/{template_id} For projects.locations.workflowTemplates, the resource name of the template has the following format: projects/{project_id}/locations/{location}/workflowTemplates/{template_id}',
      readOnly: true,
    }),
  ),
  parameters: Schema.optionalKey(
    Schema.Array(TemplateParameterSchema).annotate({
      description:
        'Optional. Template parameters whose values are substituted into the template. Values for parameters must be provided when the template is instantiated.',
    }),
  ),
  placement: Schema.optionalKey(
    WorkflowTemplatePlacementSchema.annotate({
      description: 'Required. WorkflowTemplate scheduling information.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time template was last updated.',
      readOnly: true,
    }),
  ),
  version: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optional. Used to perform a consistent read-modify-write.This field should be left blank for a CreateWorkflowTemplate request. It is required for an UpdateWorkflowTemplate request, and must match the current server version. A typical update template flow would fetch the current template with a GetWorkflowTemplate request, which will return the current template with the version field filled in with the current server version. The user updates other fields in the template, then returns it as part of the UpdateWorkflowTemplate request.',
    }),
  ),
}).annotate({ description: 'A Dataproc workflow template resource.' })

export type WorkflowTemplate = Schema.Schema.Type<typeof WorkflowTemplateSchema>

export const ListWorkflowTemplatesResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. This token is included in the response if there are more results to fetch. To fetch additional results, provide this value as the page_token in a subsequent ListWorkflowTemplatesRequest.',
      readOnly: true,
    }),
  ),
  templates: Schema.optionalKey(
    Schema.Array(WorkflowTemplateSchema).annotate({
      description: 'Output only. WorkflowTemplates list.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'A response to a request to list workflow templates in a project.' })

export type ListWorkflowTemplatesResponse = Schema.Schema.Type<
  typeof ListWorkflowTemplatesResponseSchema
>

export const NodeGroupOperationMetadataSchema = Schema.Struct({
  clusterUuid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Cluster UUID associated with the node group operation.',
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Short description of operation.',
      readOnly: true,
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Output only. Labels associated with the operation.',
      readOnly: true,
    }),
  ),
  nodeGroupId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Node group ID for the operation.',
      readOnly: true,
    }),
  ),
  operationType: Schema.optionalKey(
    Schema.Literals([
      'NODE_GROUP_OPERATION_TYPE_UNSPECIFIED',
      'CREATE',
      'UPDATE',
      'DELETE',
      'RESIZE',
    ]).annotate({ description: 'The operation type.' }),
  ),
  status: Schema.optionalKey(
    ClusterOperationStatusSchema.annotate({
      description: 'Output only. Current operation status.',
      readOnly: true,
    }),
  ),
  statusHistory: Schema.optionalKey(
    Schema.Array(ClusterOperationStatusSchema).annotate({
      description: 'Output only. The previous operation status.',
      readOnly: true,
    }),
  ),
  warnings: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Output only. Errors encountered during operation execution.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Metadata describing the node group operation.' })

export type NodeGroupOperationMetadata = Schema.Schema.Type<typeof NodeGroupOperationMetadataSchema>

export const NodePoolSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. A unique id of the node pool. Primary and Secondary workers can be specified using special reserved ids PRIMARY_WORKER_POOL and SECONDARY_WORKER_POOL respectively. Aux node pools can be referenced using corresponding pool id.',
    }),
  ),
  instanceNames: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Name of instances to be repaired. These instances must belong to specified node pool.',
    }),
  ),
  repairAction: Schema.optionalKey(
    Schema.Literals(['REPAIR_ACTION_UNSPECIFIED', 'DELETE']).annotate({
      description: 'Required. Repair action to take on specified resources of the node pool.',
    }),
  ),
}).annotate({ description: 'indicating a list of workers of same type' })

export type NodePool = Schema.Schema.Type<typeof NodePoolSchema>

export const PolicySchema = Schema.Struct({
  bindings: Schema.optionalKey(
    Schema.Array(BindingSchema).annotate({
      description:
        'Associates a list of members, or principals, with a role. Optionally, may specify a condition that determines how and when the bindings are applied. Each of the bindings must contain at least one principal.The bindings in a Policy can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the bindings grant 50 different roles to user:alice@example.com, and not to any other principal, then you can add another 1,450 principals to the bindings in the Policy.',
    }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'etag is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the etag in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An etag is returned in the response to getIamPolicy, and systems are expected to put that etag in the request to setIamPolicy to ensure that their change will be applied to the same version of the policy.Important: If you use IAM Conditions, you must include the etag field whenever you call setIamPolicy. If you omit this field, then IAM allows you to overwrite a version 3 policy with a version 1 policy, and all of the conditions in the version 3 policy are lost.',
    }),
  ),
  version: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Specifies the format of the policy.Valid values are 0, 1, and 3. Requests that specify an invalid value are rejected.Any operation that affects conditional role bindings must specify version 3. This requirement applies to the following operations: Getting a policy that includes a conditional role binding Adding a conditional role binding to a policy Changing a conditional role binding in a policy Removing any role binding, with or without a condition, from a policy that includes conditionsImportant: If you use IAM Conditions, you must include the etag field whenever you call setIamPolicy. If you omit this field, then IAM allows you to overwrite a version 3 policy with a version 1 policy, and all of the conditions in the version 3 policy are lost.If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset.To learn which resources support conditions in their IAM policies, see the IAM documentation (https://cloud.google.com/iam/help/conditions/resource-policies).',
    }),
  ),
}).annotate({
  description:
    'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources.A Policy is a collection of bindings. A binding binds one or more members, or principals, to a single role. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A role is a named list of permissions; each role can be an IAM predefined role or a user-created custom role.For some types of Google Cloud resources, a binding can also specify a condition, which is a logical expression that allows access to a resource only if the expression evaluates to true. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the IAM documentation (https://cloud.google.com/iam/help/conditions/resource-policies).JSON example: { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } YAML example: bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the IAM documentation (https://cloud.google.com/iam/docs/).',
})

export type Policy = Schema.Schema.Type<typeof PolicySchema>

export const RepairClusterRequestSchema = Schema.Struct({
  clusterUuid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Specifying the cluster_uuid means the RPC will fail (with error NOT_FOUND) if a cluster with the specified UUID does not exist.',
    }),
  ),
  gracefulDecommissionTimeout: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Timeout for graceful YARN decommissioning. Graceful decommissioning facilitates the removal of cluster nodes without interrupting jobs in progress. The timeout specifies the amount of time to wait for jobs finish before forcefully removing nodes. The default timeout is 0 for forceful decommissioning, and the maximum timeout period is 1 day. (see JSON Mapping—Duration (https://developers.google.com/protocol-buffers/docs/proto3#json)).graceful_decommission_timeout is supported in Dataproc image versions 1.2+.',
    }),
  ),
  nodePools: Schema.optionalKey(
    Schema.Array(NodePoolSchema).annotate({
      description:
        'Optional. Node pools and corresponding repair action to be taken. All node pools should be unique in this request. i.e. Multiple entries for the same node pool id are not allowed.',
    }),
  ),
  parentOperationId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. operation id of the parent operation sending the repair request',
    }),
  ),
  requestId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. A unique ID used to identify the request. If the server receives two RepairClusterRequests with the same ID, the second request is ignored, and the first google.longrunning.Operation created and stored in the backend is returned.Recommendation: Set this value to a UUID (https://en.wikipedia.org/wiki/Universally_unique_identifier).The ID must contain only letters (a-z, A-Z), numbers (0-9), underscores (_), and hyphens (-). The maximum length is 40 characters.',
    }),
  ),
}).annotate({ description: 'A request to repair a cluster.' })

export type RepairClusterRequest = Schema.Schema.Type<typeof RepairClusterRequestSchema>

export const ResizeNodeGroupRequestSchema = Schema.Struct({
  gracefulDecommissionTimeout: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Timeout for graceful YARN decommissioning. Graceful decommissioning (https://cloud.google.com/dataproc/docs/concepts/configuring-clusters/scaling-clusters#graceful_decommissioning) allows the removal of nodes from the Compute Engine node group without interrupting jobs in progress. This timeout specifies how long to wait for jobs in progress to finish before forcefully removing nodes (and potentially interrupting jobs). Default timeout is 0 (for forceful decommission), and the maximum allowed timeout is 1 day. (see JSON representation of Duration (https://developers.google.com/protocol-buffers/docs/proto3#json)).Only supported on Dataproc image versions 1.2 and higher.',
    }),
  ),
  requestId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. A unique ID used to identify the request. If the server receives two ResizeNodeGroupRequest (https://cloud.google.com/dataproc/docs/reference/rpc/google.cloud.dataproc.v1#google.cloud.dataproc.v1.ResizeNodeGroupRequests) with the same ID, the second request is ignored and the first google.longrunning.Operation created and stored in the backend is returned.Recommendation: Set this value to a UUID (https://en.wikipedia.org/wiki/Universally_unique_identifier).The ID must contain only letters (a-z, A-Z), numbers (0-9), underscores (_), and hyphens (-). The maximum length is 40 characters.',
    }),
  ),
  size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Required. The number of running instances for the node group to maintain. The group adds or removes instances to maintain the number of instances specified by this parameter.',
    }),
  ),
}).annotate({ description: 'A request to resize a node group.' })

export type ResizeNodeGroupRequest = Schema.Schema.Type<typeof ResizeNodeGroupRequestSchema>

export const SessionOperationMetadataSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time when the operation was created.' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Short description of the operation.' }),
  ),
  doneTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time when the operation was finished.' }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Labels associated with the operation.',
    }),
  ),
  operationType: Schema.optionalKey(
    Schema.Literals([
      'SESSION_OPERATION_TYPE_UNSPECIFIED',
      'CREATE',
      'TERMINATE',
      'DELETE',
    ]).annotate({ description: 'The operation type.' }),
  ),
  session: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the session for the operation.' }),
  ),
  sessionUuid: Schema.optionalKey(
    Schema.String.annotate({ description: 'Session UUID for the operation.' }),
  ),
  warnings: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Warnings encountered during operation execution.',
    }),
  ),
}).annotate({ description: 'Metadata describing the Session operation.' })

export type SessionOperationMetadata = Schema.Schema.Type<typeof SessionOperationMetadataSchema>

export const SetIamPolicyRequestSchema = Schema.Struct({
  policy: Schema.optionalKey(
    PolicySchema.annotate({
      description:
        'REQUIRED: The complete policy to be applied to the resource. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
    }),
  ),
}).annotate({ description: 'Request message for SetIamPolicy method.' })

export type SetIamPolicyRequest = Schema.Schema.Type<typeof SetIamPolicyRequestSchema>

export const StartClusterRequestSchema = Schema.Struct({
  clusterUuid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Specifying the cluster_uuid means the RPC will fail (with error NOT_FOUND) if a cluster with the specified UUID does not exist.',
    }),
  ),
  requestId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. A unique ID used to identify the request. If the server receives two StartClusterRequest (https://cloud.google.com/dataproc/docs/reference/rpc/google.cloud.dataproc.v1#google.cloud.dataproc.v1.StartClusterRequest)s with the same id, then the second request will be ignored and the first google.longrunning.Operation created and stored in the backend is returned.Recommendation: Set this value to a UUID (https://en.wikipedia.org/wiki/Universally_unique_identifier).The ID must contain only letters (a-z, A-Z), numbers (0-9), underscores (_), and hyphens (-). The maximum length is 40 characters.',
    }),
  ),
}).annotate({ description: 'A request to start a cluster.' })

export type StartClusterRequest = Schema.Schema.Type<typeof StartClusterRequestSchema>

export const StopClusterRequestSchema = Schema.Struct({
  clusterUuid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Specifying the cluster_uuid means the RPC will fail (with error NOT_FOUND) if a cluster with the specified UUID does not exist.',
    }),
  ),
  requestId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. A unique ID used to identify the request. If the server receives two StopClusterRequest (https://cloud.google.com/dataproc/docs/reference/rpc/google.cloud.dataproc.v1#google.cloud.dataproc.v1.StopClusterRequest)s with the same id, then the second request will be ignored and the first google.longrunning.Operation created and stored in the backend is returned.Recommendation: Set this value to a UUID (https://en.wikipedia.org/wiki/Universally_unique_identifier).The ID must contain only letters (a-z, A-Z), numbers (0-9), underscores (_), and hyphens (-). The maximum length is 40 characters.',
    }),
  ),
}).annotate({ description: 'A request to stop a cluster.' })

export type StopClusterRequest = Schema.Schema.Type<typeof StopClusterRequestSchema>

export const SubmitJobRequestSchema = Schema.Struct({
  job: Schema.optionalKey(JobSchema.annotate({ description: 'Required. The job resource.' })),
  requestId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. A unique id used to identify the request. If the server receives two SubmitJobRequest (https://cloud.google.com/dataproc/docs/reference/rpc/google.cloud.dataproc.v1#google.cloud.dataproc.v1.SubmitJobRequest)s with the same id, then the second request will be ignored and the first Job created and stored in the backend is returned.It is recommended to always set this value to a UUID (https://en.wikipedia.org/wiki/Universally_unique_identifier).The id must contain only letters (a-z, A-Z), numbers (0-9), underscores (_), and hyphens (-). The maximum length is 40 characters.',
    }),
  ),
}).annotate({ description: 'A request to submit a job.' })

export type SubmitJobRequest = Schema.Schema.Type<typeof SubmitJobRequestSchema>

export const TestIamPermissionsRequestSchema = Schema.Struct({
  permissions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The set of permissions to check for the resource. Permissions with wildcards (such as * or storage.*) are not allowed. For more information see IAM Overview (https://cloud.google.com/iam/docs/overview#permissions).',
    }),
  ),
}).annotate({ description: 'Request message for TestIamPermissions method.' })

export type TestIamPermissionsRequest = Schema.Schema.Type<typeof TestIamPermissionsRequestSchema>

export const TestIamPermissionsResponseSchema = Schema.Struct({
  permissions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A subset of TestPermissionsRequest.permissions that the caller is allowed.',
    }),
  ),
}).annotate({ description: 'Response message for TestIamPermissions method.' })

export type TestIamPermissionsResponse = Schema.Schema.Type<typeof TestIamPermissionsResponseSchema>

export const WorkflowNodeSchema = Schema.Struct({
  error: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. The error detail.', readOnly: true }),
  ),
  jobId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The job id; populated after the node enters RUNNING state.',
      readOnly: true,
    }),
  ),
  prerequisiteStepIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: "Output only. Node's prerequisite nodes.",
      readOnly: true,
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'NODE_STATE_UNSPECIFIED',
      'BLOCKED',
      'RUNNABLE',
      'RUNNING',
      'COMPLETED',
      'FAILED',
    ]).annotate({ description: 'Output only. The node state.', readOnly: true }),
  ),
  stepId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. The name of the node.', readOnly: true }),
  ),
}).annotate({ description: 'The workflow node.' })

export type WorkflowNode = Schema.Schema.Type<typeof WorkflowNodeSchema>

export const WorkflowGraphSchema = Schema.Struct({
  nodes: Schema.optionalKey(
    Schema.Array(WorkflowNodeSchema).annotate({
      description: 'Output only. The workflow nodes.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'The workflow graph.' })

export type WorkflowGraph = Schema.Schema.Type<typeof WorkflowGraphSchema>

export const WorkflowMetadataSchema = Schema.Struct({
  clusterName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The name of the target cluster.',
      readOnly: true,
    }),
  ),
  clusterUuid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The UUID of target cluster.',
      readOnly: true,
    }),
  ),
  createCluster: Schema.optionalKey(
    ClusterOperationSchema.annotate({
      description: 'Output only. The create cluster operation metadata.',
      readOnly: true,
    }),
  ),
  dagEndTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. DAG end time, only set for workflows with dag_timeout when DAG ends.',
      readOnly: true,
    }),
  ),
  dagStartTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. DAG start time, only set for workflows with dag_timeout when DAG begins.',
      readOnly: true,
    }),
  ),
  dagTimeout: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The timeout duration for the DAG of jobs, expressed in seconds (see JSON representation of duration (https://developers.google.com/protocol-buffers/docs/proto3#json)).',
      readOnly: true,
    }),
  ),
  deleteCluster: Schema.optionalKey(
    ClusterOperationSchema.annotate({
      description: 'Output only. The delete cluster operation metadata.',
      readOnly: true,
    }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. Workflow end time.', readOnly: true }),
  ),
  graph: Schema.optionalKey(
    WorkflowGraphSchema.annotate({
      description: 'Output only. The workflow graph.',
      readOnly: true,
    }),
  ),
  parameters: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Map from parameter names to values that were used for those parameters.',
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. Workflow start time.', readOnly: true }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['UNKNOWN', 'PENDING', 'RUNNING', 'DONE']).annotate({
      description: 'Output only. The workflow state.',
      readOnly: true,
    }),
  ),
  template: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The resource name of the workflow template as described in https://cloud.google.com/apis/design/resource_names. For projects.regions.workflowTemplates, the resource name of the template has the following format: projects/{project_id}/regions/{region}/workflowTemplates/{template_id} For projects.locations.workflowTemplates, the resource name of the template has the following format: projects/{project_id}/locations/{location}/workflowTemplates/{template_id}',
      readOnly: true,
    }),
  ),
  version: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. The version of template at the time of workflow instantiation.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'A Dataproc workflow template resource.' })

export type WorkflowMetadata = Schema.Schema.Type<typeof WorkflowMetadataSchema>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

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
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, region: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListClustersResponseSchema),
})

export const postV1ProjectsProjectIdRegionsRegionClustersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, region: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      actionOnFailedPrimaryWorkers: Schema.optionalKey(
        Schema.Literals(['FAILURE_ACTION_UNSPECIFIED', 'NO_ACTION', 'DELETE']),
      ),
      requestId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ClusterSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1ProjectsProjectIdRegionsRegionClustersClusterNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, region: Schema.String, clusterName: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ClusterSchema),
})

export const deleteV1ProjectsProjectIdRegionsRegionClustersClusterNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, region: Schema.String, clusterName: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      clusterUuid: Schema.optionalKey(Schema.String),
      requestId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const patchV1ProjectsProjectIdRegionsRegionClustersClusterNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, region: Schema.String, clusterName: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      gracefulDecommissionTimeout: Schema.optionalKey(Schema.String),
      requestId: Schema.optionalKey(Schema.String),
      updateMask: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ClusterSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV1ProjectsProjectIdRegionsRegionClustersClusterNameDiagnoseHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        projectId: Schema.String,
        region: Schema.String,
        clusterName: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
        access_token: Schema.optionalKey(Schema.String),
        alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
        callback: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        quotaUser: Schema.optionalKey(Schema.String),
        upload_protocol: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
      }),
    ),
    json: Schema.toStandardSchemaV1(DiagnoseClusterRequestSchema),
    response: Schema.toStandardSchemaV1(OperationSchema),
  },
)

export const postV1ProjectsProjectIdRegionsRegionClustersClusterNameRepairHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, region: Schema.String, clusterName: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(RepairClusterRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV1ProjectsProjectIdRegionsRegionClustersClusterNameStartHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, region: Schema.String, clusterName: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(StartClusterRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV1ProjectsProjectIdRegionsRegionClustersClusterNameStopHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, region: Schema.String, clusterName: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(StopClusterRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1ProjectsProjectIdRegionsRegionJobsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, region: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      clusterName: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      jobStateMatcher: Schema.optionalKey(Schema.Literals(['ALL', 'ACTIVE', 'NON_ACTIVE'])),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListJobsResponseSchema),
})

export const getV1ProjectsProjectIdRegionsRegionJobsJobIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, region: Schema.String, jobId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(JobSchema),
})

export const deleteV1ProjectsProjectIdRegionsRegionJobsJobIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, region: Schema.String, jobId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const patchV1ProjectsProjectIdRegionsRegionJobsJobIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, region: Schema.String, jobId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      updateMask: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(JobSchema),
  response: Schema.toStandardSchemaV1(JobSchema),
})

export const postV1ProjectsProjectIdRegionsRegionJobsJobIdCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, region: Schema.String, jobId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(CancelJobRequestSchema),
  response: Schema.toStandardSchemaV1(JobSchema),
})

export const postV1ProjectsProjectIdRegionsRegionJobsSubmitHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, region: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(SubmitJobRequestSchema),
  response: Schema.toStandardSchemaV1(JobSchema),
})

export const postV1ProjectsProjectIdRegionsRegionJobsSubmitAsOperationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, region: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(SubmitJobRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      version: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(WorkflowTemplateSchema),
})

export const putV1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(WorkflowTemplateSchema),
  response: Schema.toStandardSchemaV1(WorkflowTemplateSchema),
})

export const deleteV1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      version: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const postV1NameCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const postV1NameInstantiateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(InstantiateWorkflowTemplateRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV1NameResizeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ResizeNodeGroupRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1ParentAutoscalingPoliciesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListAutoscalingPoliciesResponseSchema),
})

export const postV1ParentAutoscalingPoliciesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(AutoscalingPolicySchema),
  response: Schema.toStandardSchemaV1(AutoscalingPolicySchema),
})

export const getV1ParentBatchesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListBatchesResponseSchema),
})

export const postV1ParentBatchesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      batchId: Schema.optionalKey(Schema.String),
      requestId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(BatchSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV1ParentNodeGroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      nodeGroupId: Schema.optionalKey(Schema.String),
      requestId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(NodeGroupSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1ParentWorkflowTemplatesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListWorkflowTemplatesResponseSchema),
})

export const postV1ParentWorkflowTemplatesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(WorkflowTemplateSchema),
  response: Schema.toStandardSchemaV1(WorkflowTemplateSchema),
})

export const postV1ParentWorkflowTemplatesInstantiateInlineHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      requestId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(WorkflowTemplateSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV1ProjectRegionClusterInjectCredentialsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project: Schema.String, region: Schema.String, cluster: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(InjectCredentialsRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV1ResourceGetIamPolicyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resource: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GetIamPolicyRequestSchema),
  response: Schema.toStandardSchemaV1(PolicySchema),
})

export const postV1ResourceSetIamPolicyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resource: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(SetIamPolicyRequestSchema),
  response: Schema.toStandardSchemaV1(PolicySchema),
})

export const postV1ResourceTestIamPermissionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resource: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(TestIamPermissionsRequestSchema),
  response: Schema.toStandardSchemaV1(TestIamPermissionsResponseSchema),
})
