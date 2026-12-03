import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AcceleratorConfigSchema = z
  .object({
    acceleratorCount: z
      .int32()
      .meta({
        description: 'The number of the accelerator cards of this type exposed to this instance.',
      })
      .exactOptional(),
    acceleratorTypeUri: z
      .string()
      .meta({
        description:
          'Full URL, partial URI, or short name of the accelerator type resource to expose to this instance. See Compute Engine AcceleratorTypes (https://cloud.google.com/compute/docs/reference/v1/acceleratorTypes).Examples: https://www.googleapis.com/compute/v1/projects/[project_id]/zones/[zone]/acceleratorTypes/nvidia-tesla-k80 projects/[project_id]/zones/[zone]/acceleratorTypes/nvidia-tesla-k80 nvidia-tesla-k80Auto Zone Exception: If you are using the Dataproc Auto Zone Placement (https://cloud.google.com/dataproc/docs/concepts/configuring-clusters/auto-zone#using_auto_zone_placement) feature, you must use the short name of the accelerator type resource, for example, nvidia-tesla-k80.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the type and number of accelerator cards attached to the instances of an instance. See GPUs on Compute Engine (https://cloud.google.com/compute/docs/gpus/).',
  })

export type AcceleratorConfig = z.infer<typeof AcceleratorConfigSchema>

export const AutoscalingConfigSchema = z
  .object({
    policyUri: z
      .string()
      .meta({
        description:
          'Optional. The autoscaling policy used by the cluster.Only resource names including projectid and location (region) are valid. Examples: https://www.googleapis.com/compute/v1/projects/[project_id]/locations/[dataproc_region]/autoscalingPolicies/[policy_id] projects/[project_id]/locations/[dataproc_region]/autoscalingPolicies/[policy_id]Note that the policy must be in the same project and Dataproc region.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Autoscaling Policy config associated with the cluster.' })

export type AutoscalingConfig = z.infer<typeof AutoscalingConfigSchema>

export const SparkStandaloneAutoscalingConfigSchema = z
  .object({
    gracefulDecommissionTimeout: z
      .string()
      .meta({
        description:
          'Required. Timeout for Spark graceful decommissioning of spark workers. Specifies the duration to wait for spark worker to complete spark decommissioning tasks before forcefully removing workers. Only applicable to downscaling operations.Bounds: 0s, 1d.',
      })
      .exactOptional(),
    scaleDownFactor: z
      .number()
      .meta({
        description:
          'Required. Fraction of required executors to remove from Spark Serverless clusters. A scale-down factor of 1.0 will result in scaling down so that there are no more executors for the Spark Job.(more aggressive scaling). A scale-down factor closer to 0 will result in a smaller magnitude of scaling donw (less aggressive scaling).Bounds: 0.0, 1.0.',
      })
      .exactOptional(),
    scaleDownMinWorkerFraction: z
      .number()
      .meta({
        description:
          'Optional. Minimum scale-down threshold as a fraction of total cluster size before scaling occurs. For example, in a 20-worker cluster, a threshold of 0.1 means the autoscaler must recommend at least a 2 worker scale-down for the cluster to scale. A threshold of 0 means the autoscaler will scale down on any recommended change.Bounds: 0.0, 1.0. Default: 0.0.',
      })
      .exactOptional(),
    scaleUpFactor: z
      .number()
      .meta({
        description:
          'Required. Fraction of required workers to add to Spark Standalone clusters. A scale-up factor of 1.0 will result in scaling up so that there are no more required workers for the Spark Job (more aggressive scaling). A scale-up factor closer to 0 will result in a smaller magnitude of scaling up (less aggressive scaling).Bounds: 0.0, 1.0.',
      })
      .exactOptional(),
    scaleUpMinWorkerFraction: z
      .number()
      .meta({
        description:
          'Optional. Minimum scale-up threshold as a fraction of total cluster size before scaling occurs. For example, in a 20-worker cluster, a threshold of 0.1 means the autoscaler must recommend at least a 2-worker scale-up for the cluster to scale. A threshold of 0 means the autoscaler will scale up on any recommended change.Bounds: 0.0, 1.0. Default: 0.0.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Basic autoscaling configurations for Spark Standalone.' })

export type SparkStandaloneAutoscalingConfig = z.infer<
  typeof SparkStandaloneAutoscalingConfigSchema
>

export const BasicYarnAutoscalingConfigSchema = z
  .object({
    gracefulDecommissionTimeout: z
      .string()
      .meta({
        description:
          'Required. Timeout for YARN graceful decommissioning of Node Managers. Specifies the duration to wait for jobs to complete before forcefully removing workers (and potentially interrupting jobs). Only applicable to downscaling operations.Bounds: 0s, 1d.',
      })
      .exactOptional(),
    scaleDownFactor: z
      .number()
      .meta({
        description:
          'Required. Fraction of average YARN pending memory in the last cooldown period for which to remove workers. A scale-down factor of 1 will result in scaling down so that there is no available memory remaining after the update (more aggressive scaling). A scale-down factor of 0 disables removing workers, which can be beneficial for autoscaling a single job. See How autoscaling works (https://cloud.google.com/dataproc/docs/concepts/configuring-clusters/autoscaling#how_autoscaling_works) for more information.Bounds: 0.0, 1.0.',
      })
      .exactOptional(),
    scaleDownMinWorkerFraction: z
      .number()
      .meta({
        description:
          'Optional. Minimum scale-down threshold as a fraction of total cluster size before scaling occurs. For example, in a 20-worker cluster, a threshold of 0.1 means the autoscaler must recommend at least a 2 worker scale-down for the cluster to scale. A threshold of 0 means the autoscaler will scale down on any recommended change.Bounds: 0.0, 1.0. Default: 0.0.',
      })
      .exactOptional(),
    scaleUpFactor: z
      .number()
      .meta({
        description:
          'Required. Fraction of average YARN pending memory in the last cooldown period for which to add workers. A scale-up factor of 1.0 will result in scaling up so that there is no pending memory remaining after the update (more aggressive scaling). A scale-up factor closer to 0 will result in a smaller magnitude of scaling up (less aggressive scaling). See How autoscaling works (https://cloud.google.com/dataproc/docs/concepts/configuring-clusters/autoscaling#how_autoscaling_works) for more information.Bounds: 0.0, 1.0.',
      })
      .exactOptional(),
    scaleUpMinWorkerFraction: z
      .number()
      .meta({
        description:
          'Optional. Minimum scale-up threshold as a fraction of total cluster size before scaling occurs. For example, in a 20-worker cluster, a threshold of 0.1 means the autoscaler must recommend at least a 2-worker scale-up for the cluster to scale. A threshold of 0 means the autoscaler will scale up on any recommended change.Bounds: 0.0, 1.0. Default: 0.0.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Basic autoscaling configurations for YARN.' })

export type BasicYarnAutoscalingConfig = z.infer<typeof BasicYarnAutoscalingConfigSchema>

export const BasicAutoscalingAlgorithmSchema = z
  .object({
    cooldownPeriod: z
      .string()
      .meta({
        description:
          'Optional. Duration between scaling events. A scaling period starts after the update operation from the previous event has completed.Bounds: 2m, 1d. Default: 2m.',
      })
      .exactOptional(),
    sparkStandaloneConfig: SparkStandaloneAutoscalingConfigSchema.meta({
      description: 'Optional. Spark Standalone autoscaling configuration',
    }).exactOptional(),
    yarnConfig: BasicYarnAutoscalingConfigSchema.meta({
      description: 'Optional. YARN autoscaling configuration.',
    }).exactOptional(),
  })
  .meta({ description: 'Basic algorithm for autoscaling.' })

export type BasicAutoscalingAlgorithm = z.infer<typeof BasicAutoscalingAlgorithmSchema>

export const InstanceGroupAutoscalingPolicyConfigSchema = z
  .object({
    maxInstances: z
      .int32()
      .meta({
        description:
          'Required. Maximum number of instances for this group. Required for primary workers. Note that by default, clusters will not use secondary workers. Required for secondary workers if the minimum secondary instances is set.Primary workers - Bounds: [min_instances, ). Secondary workers - Bounds: [min_instances, ). Default: 0.',
      })
      .exactOptional(),
    minInstances: z
      .int32()
      .meta({
        description:
          'Optional. Minimum number of instances for this group.Primary workers - Bounds: 2, max_instances. Default: 2. Secondary workers - Bounds: 0, max_instances. Default: 0.',
      })
      .exactOptional(),
    weight: z
      .int32()
      .meta({
        description:
          'Optional. Weight for the instance group, which is used to determine the fraction of total workers in the cluster from this instance group. For example, if primary workers have weight 2, and secondary workers have weight 1, the cluster will have approximately 2 primary workers for each secondary worker.The cluster may not reach the specified balance if constrained by min/max bounds or other autoscaling settings. For example, if max_instances for secondary workers is 0, then only primary workers will be added. The cluster can also be out of balance when created.If weight is not set on any instance group, the cluster will default to equal weight for all groups: the cluster will attempt to maintain an equal number of workers in each group within the configured size bounds for each group. If weight is set for one group only, the cluster will default to zero weight on the unset group. For example if weight is set only on primary workers, the cluster will use primary workers only and no secondary workers.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Configuration for the size bounds of an instance group, including its proportional size to other groups.',
  })

export type InstanceGroupAutoscalingPolicyConfig = z.infer<
  typeof InstanceGroupAutoscalingPolicyConfigSchema
>

export const AutoscalingPolicySchema = z
  .object({
    basicAlgorithm: BasicAutoscalingAlgorithmSchema.exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'Required. The policy id.The id must contain only letters (a-z, A-Z), numbers (0-9), underscores (_), and hyphens (-). Cannot begin or end with underscore or hyphen. Must consist of between 3 and 50 characters.',
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Optional. The labels to associate with this autoscaling policy. Label keys must contain 1 to 63 characters, and must conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt). Label values may be empty, but, if present, must contain 1 to 63 characters, and must conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt). No more than 32 labels can be associated with an autoscaling policy.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. The "resource name" of the autoscaling policy, as described in https://cloud.google.com/apis/design/resource_names. For projects.regions.autoscalingPolicies, the resource name of the policy has the following format: projects/{project_id}/regions/{region}/autoscalingPolicies/{policy_id} For projects.locations.autoscalingPolicies, the resource name of the policy has the following format: projects/{project_id}/locations/{location}/autoscalingPolicies/{policy_id}',
        readOnly: true,
      })
      .exactOptional(),
    secondaryWorkerConfig: InstanceGroupAutoscalingPolicyConfigSchema.meta({
      description: 'Optional. Describes how the autoscaler will operate for secondary workers.',
    }).exactOptional(),
    workerConfig: InstanceGroupAutoscalingPolicyConfigSchema.meta({
      description: 'Required. Describes how the autoscaler will operate for primary workers.',
    }).exactOptional(),
  })
  .meta({ description: 'Describes an autoscaling policy for Dataproc cluster autoscaler.' })

export type AutoscalingPolicy = z.infer<typeof AutoscalingPolicySchema>

export const DiskConfigSchema = z
  .object({
    bootDiskSizeGb: z
      .int32()
      .meta({ description: 'Optional. Size in GB of the boot disk (default is 500GB).' })
      .exactOptional(),
    bootDiskType: z
      .string()
      .meta({
        description:
          'Optional. Type of the boot disk (default is "pd-standard"). Valid values: "pd-balanced" (Persistent Disk Balanced Solid State Drive), "pd-ssd" (Persistent Disk Solid State Drive), or "pd-standard" (Persistent Disk Hard Disk Drive). See Disk types (https://cloud.google.com/compute/docs/disks#disk-types).',
      })
      .exactOptional(),
    localSsdInterface: z
      .string()
      .meta({
        description:
          'Optional. Interface type of local SSDs (default is "scsi"). Valid values: "scsi" (Small Computer System Interface), "nvme" (Non-Volatile Memory Express). See local SSD performance (https://cloud.google.com/compute/docs/disks/local-ssd#performance).',
      })
      .exactOptional(),
    numLocalSsds: z
      .int32()
      .meta({
        description:
          'Optional. Number of attached SSDs, from 0 to 8 (default is 0). If SSDs are not attached, the boot disk is used to store runtime logs and HDFS (https://hadoop.apache.org/docs/r1.2.1/hdfs_user_guide.html) data. If one or more SSDs are attached, this runtime bulk data is spread across them, and the boot disk contains only basic config and installed binaries.Note: Local SSD options may vary by machine type and number of vCPUs selected.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Specifies the config of disk options for a group of VM instances.' })

export type DiskConfig = z.infer<typeof DiskConfigSchema>

export const InstanceReferenceSchema = z
  .object({
    instanceId: z
      .string()
      .meta({ description: 'The unique identifier of the Compute Engine instance.' })
      .exactOptional(),
    instanceName: z
      .string()
      .meta({ description: 'The user-friendly name of the Compute Engine instance.' })
      .exactOptional(),
    publicEciesKey: z
      .string()
      .meta({ description: 'The public ECIES key used for sharing data with this instance.' })
      .exactOptional(),
    publicKey: z
      .string()
      .meta({ description: 'The public RSA key used for sharing data with this instance.' })
      .exactOptional(),
  })
  .meta({ description: 'A reference to a Compute Engine instance.' })

export type InstanceReference = z.infer<typeof InstanceReferenceSchema>

export const ManagedGroupConfigSchema = z
  .object({
    instanceGroupManagerName: z
      .string()
      .meta({
        description: 'Output only. The name of the Instance Group Manager for this group.',
        readOnly: true,
      })
      .exactOptional(),
    instanceTemplateName: z
      .string()
      .meta({
        description:
          'Output only. The name of the Instance Template used for the Managed Instance Group.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Specifies the resources used to actively manage an instance group.' })

export type ManagedGroupConfig = z.infer<typeof ManagedGroupConfigSchema>

export const InstanceGroupConfigSchema = z
  .object({
    accelerators: z
      .array(AcceleratorConfigSchema)
      .meta({
        description: 'Optional. The Compute Engine accelerator configuration for these instances.',
      })
      .exactOptional(),
    diskConfig: DiskConfigSchema.meta({
      description: 'Optional. Disk option config settings.',
    }).exactOptional(),
    imageUri: z
      .string()
      .meta({
        description:
          'Optional. The Compute Engine image resource used for cluster instances.The URI can represent an image or image family.Image examples: https://www.googleapis.com/compute/v1/projects/[project_id]/global/images/[image-id] projects/[project_id]/global/images/[image-id] image-idImage family examples. Dataproc will use the most recent image from the family: https://www.googleapis.com/compute/v1/projects/[project_id]/global/images/family/[custom-image-family-name] projects/[project_id]/global/images/family/[custom-image-family-name]If the URI is unspecified, it will be inferred from SoftwareConfig.image_version or the system default.',
      })
      .exactOptional(),
    instanceNames: z
      .array(z.string())
      .meta({
        description:
          'Output only. The list of instance names. Dataproc derives the names from cluster_name, num_instances, and the instance group.',
        readOnly: true,
      })
      .exactOptional(),
    instanceReferences: z
      .array(InstanceReferenceSchema)
      .meta({
        description: 'Output only. List of references to Compute Engine instances.',
        readOnly: true,
      })
      .exactOptional(),
    isPreemptible: z
      .boolean()
      .meta({
        description:
          'Output only. Specifies that this instance group contains preemptible instances.',
        readOnly: true,
      })
      .exactOptional(),
    machineTypeUri: z
      .string()
      .meta({
        description:
          'Optional. The Compute Engine machine type used for cluster instances.A full URL, partial URI, or short name are valid. Examples: https://www.googleapis.com/compute/v1/projects/[project_id]/zones/[zone]/machineTypes/n1-standard-2 projects/[project_id]/zones/[zone]/machineTypes/n1-standard-2 n1-standard-2Auto Zone Exception: If you are using the Dataproc Auto Zone Placement (https://cloud.google.com/dataproc/docs/concepts/configuring-clusters/auto-zone#using_auto_zone_placement) feature, you must use the short name of the machine type resource, for example, n1-standard-2.',
      })
      .exactOptional(),
    managedGroupConfig: ManagedGroupConfigSchema.meta({
      description:
        'Output only. The config for Compute Engine Instance Group Manager that manages this group. This is only used for preemptible instance groups.',
      readOnly: true,
    }).exactOptional(),
    minCpuPlatform: z
      .string()
      .meta({
        description:
          'Optional. Specifies the minimum cpu platform for the Instance Group. See Dataproc -> Minimum CPU Platform (https://cloud.google.com/dataproc/docs/concepts/compute/dataproc-min-cpu).',
      })
      .exactOptional(),
    numInstances: z
      .int32()
      .meta({
        description:
          'Optional. The number of VM instances in the instance group. For HA cluster master_config groups, must be set to 3. For standard cluster master_config groups, must be set to 1.',
      })
      .exactOptional(),
    preemptibility: z
      .enum(['PREEMPTIBILITY_UNSPECIFIED', 'NON_PREEMPTIBLE', 'PREEMPTIBLE', 'SPOT'])
      .meta({
        description:
          'Optional. Specifies the preemptibility of the instance group.The default value for master and worker groups is NON_PREEMPTIBLE. This default cannot be changed.The default value for secondary instances is PREEMPTIBLE.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The config settings for Compute Engine resources in an instance group, such as a master or worker group.',
  })

export type InstanceGroupConfig = z.infer<typeof InstanceGroupConfigSchema>

export const NodeGroupSchema = z
  .object({
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Optional. Node group labels. Label keys must consist of from 1 to 63 characters and conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt). Label values can be empty. If specified, they must consist of from 1 to 63 characters and conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt). The node group must have no more than 32 labelsn.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The Node group resource name (https://aip.dev/122).' })
      .exactOptional(),
    nodeGroupConfig: InstanceGroupConfigSchema.meta({
      description: 'Optional. The node group instance group configuration.',
    }).exactOptional(),
    roles: z
      .array(z.enum(['ROLE_UNSPECIFIED', 'DRIVER']))
      .meta({ description: 'Required. Node group roles.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Dataproc Node Group. The Dataproc NodeGroup resource is not related to the Dataproc NodeGroupAffinity resource.',
  })

export type NodeGroup = z.infer<typeof NodeGroupSchema>

export const AuxiliaryNodeGroupSchema = z
  .object({
    nodeGroup: NodeGroupSchema.meta({
      description: 'Required. Node group configuration.',
    }).exactOptional(),
    nodeGroupId: z
      .string()
      .meta({
        description:
          'Optional. A node group ID. Generated if not specified.The ID must contain only letters (a-z, A-Z), numbers (0-9), underscores (_), and hyphens (-). Cannot begin or end with underscore or hyphen. Must consist of from 3 to 33 characters.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Node group identification and configuration information.' })

export type AuxiliaryNodeGroup = z.infer<typeof AuxiliaryNodeGroupSchema>

export const MetastoreConfigSchema = z
  .object({
    dataprocMetastoreService: z
      .string()
      .meta({
        description:
          'Required. Resource name of an existing Dataproc Metastore service.Example: projects/[project_id]/locations/[dataproc_region]/services/[service-name]',
      })
      .exactOptional(),
  })
  .meta({ description: 'Specifies a Metastore configuration.' })

export type MetastoreConfig = z.infer<typeof MetastoreConfigSchema>

export const SparkHistoryServerConfigSchema = z
  .object({
    dataprocCluster: z
      .string()
      .meta({
        description:
          'Optional. Resource name of an existing Dataproc Cluster to act as a Spark History Server for the workload.Example: projects/[project_id]/regions/[region]/clusters/[cluster_name]',
      })
      .exactOptional(),
  })
  .meta({ description: 'Spark History Server configuration for the workload.' })

export type SparkHistoryServerConfig = z.infer<typeof SparkHistoryServerConfigSchema>

export const AuxiliaryServicesConfigSchema = z
  .object({
    metastoreConfig: MetastoreConfigSchema.meta({
      description: 'Optional. The Hive Metastore configuration for this workload.',
    }).exactOptional(),
    sparkHistoryServerConfig: SparkHistoryServerConfigSchema.meta({
      description: 'Optional. The Spark History Server configuration for the workload.',
    }).exactOptional(),
  })
  .meta({ description: 'Auxiliary services configuration for a Cluster.' })

export type AuxiliaryServicesConfig = z.infer<typeof AuxiliaryServicesConfigSchema>

export const ExecutionConfigSchema = z
  .object({
    idleTtl: z
      .string()
      .meta({
        description:
          "Optional. The duration to keep the session alive while it's idling. Exceeding this threshold causes the session to terminate. This field cannot be set on a batch workload. Minimum value is 10 minutes; maximum value is 14 days (see JSON representation of Duration (https://developers.google.com/protocol-buffers/docs/proto3#json)). Defaults to 4 hours if not set. If both ttl and idle_ttl are specified, the conditions are treated as OR conditions: the workload will be terminated when it has been idle for idle_ttl or when ttl has been exceed, whichever occurs first.",
      })
      .exactOptional(),
    kmsKey: z
      .string()
      .meta({ description: 'Optional. The Cloud KMS key to use for encryption.' })
      .exactOptional(),
    networkTags: z
      .array(z.string())
      .meta({ description: 'Optional. Tags used for network traffic control.' })
      .exactOptional(),
    networkUri: z
      .string()
      .meta({ description: 'Optional. Network URI to connect workload to.' })
      .exactOptional(),
    serviceAccount: z
      .string()
      .meta({ description: 'Optional. Service account that used to execute workload.' })
      .exactOptional(),
    stagingBucket: z
      .string()
      .meta({
        description:
          'Optional. A Cloud Storage bucket used to stage workload dependencies, config files, and store workload output and other ephemeral data, such as Spark history files. If you do not specify a staging bucket, Cloud Dataproc will determine a Cloud Storage location according to the region where your workload is running, and then create and manage project-level, per-location staging and temporary buckets. This field requires a Cloud Storage bucket name, not a gs://... URI to a Cloud Storage bucket.',
      })
      .exactOptional(),
    subnetworkUri: z
      .string()
      .meta({ description: 'Optional. Subnetwork URI to connect workload to.' })
      .exactOptional(),
    ttl: z
      .string()
      .meta({
        description:
          'Optional. The duration after which the workload will be terminated. When the workload exceeds this duration, it will be unconditionally terminated without waiting for ongoing work to finish. If ttl is not specified for a batch workload, the workload will be allowed to run until it exits naturally (or runs forever without exiting). If ttl is not specified for an interactive session, it defaults to 24h. Minimum value is 10 minutes; maximum value is 14 days (see JSON representation of Duration (https://developers.google.com/protocol-buffers/docs/proto3#json)). If both ttl and idle_ttl are specified (for an interactive session), the conditions are treated as OR conditions: the workload will be terminated when it has been idle for idle_ttl or when ttl has been exceeded, whichever occurs first.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Execution configuration for a workload.' })

export type ExecutionConfig = z.infer<typeof ExecutionConfigSchema>

export const PeripheralsConfigSchema = z
  .object({
    metastoreService: z
      .string()
      .meta({
        description:
          'Optional. Resource name of an existing Dataproc Metastore service.Example: projects/[project_id]/locations/[region]/services/[service_id]',
      })
      .exactOptional(),
    sparkHistoryServerConfig: SparkHistoryServerConfigSchema.meta({
      description: 'Optional. The Spark History Server configuration for the workload.',
    }).exactOptional(),
  })
  .meta({ description: 'Auxiliary services configuration for a workload.' })

export type PeripheralsConfig = z.infer<typeof PeripheralsConfigSchema>

export const EnvironmentConfigSchema = z
  .object({
    executionConfig: ExecutionConfigSchema.meta({
      description: 'Optional. Execution configuration for a workload.',
    }).exactOptional(),
    peripheralsConfig: PeripheralsConfigSchema.meta({
      description: 'Optional. Peripherals configuration that workload has access to.',
    }).exactOptional(),
  })
  .meta({ description: 'Environment configuration for a workload.' })

export type EnvironmentConfig = z.infer<typeof EnvironmentConfigSchema>

export const PySparkBatchSchema = z
  .object({
    archiveUris: z
      .array(z.string())
      .meta({
        description:
          'Optional. HCFS URIs of archives to be extracted into the working directory of each executor. Supported file types: .jar, .tar, .tar.gz, .tgz, and .zip.',
      })
      .exactOptional(),
    args: z
      .array(z.string())
      .meta({
        description:
          'Optional. The arguments to pass to the driver. Do not include arguments that can be set as batch properties, such as --conf, since a collision can occur that causes an incorrect batch submission.',
      })
      .exactOptional(),
    fileUris: z
      .array(z.string())
      .meta({
        description:
          'Optional. HCFS URIs of files to be placed in the working directory of each executor.',
      })
      .exactOptional(),
    jarFileUris: z
      .array(z.string())
      .meta({
        description:
          'Optional. HCFS URIs of jar files to add to the classpath of the Spark driver and tasks.',
      })
      .exactOptional(),
    mainPythonFileUri: z
      .string()
      .meta({
        description:
          'Required. The HCFS URI of the main Python file to use as the Spark driver. Must be a .py file.',
      })
      .exactOptional(),
    pythonFileUris: z
      .array(z.string())
      .meta({
        description:
          'Optional. HCFS file URIs of Python files to pass to the PySpark framework. Supported file types: .py, .egg, and .zip.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A configuration for running an Apache PySpark (https://spark.apache.org/docs/latest/api/python/getting_started/quickstart.html) batch workload.',
  })

export type PySparkBatch = z.infer<typeof PySparkBatchSchema>

export const RuntimeConfigSchema = z
  .object({
    containerImage: z
      .string()
      .meta({
        description:
          'Optional. Optional custom container image for the job runtime environment. If not specified, a default container image will be used.',
      })
      .exactOptional(),
    properties: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Optional. A mapping of property names to values, which are used to configure workload execution.',
      })
      .exactOptional(),
    version: z
      .string()
      .meta({ description: 'Optional. Version of the batch runtime.' })
      .exactOptional(),
  })
  .meta({ description: 'Runtime configuration for a workload.' })

export type RuntimeConfig = z.infer<typeof RuntimeConfigSchema>

export const UsageMetricsSchema = z
  .object({
    milliDcuSeconds: z
      .string()
      .meta({
        description:
          'Optional. DCU (Dataproc Compute Units) usage in (milliDCU x seconds) (see Dataproc Serverless pricing (https://cloud.google.com/dataproc-serverless/pricing)).',
      })
      .exactOptional(),
    shuffleStorageGbSeconds: z
      .string()
      .meta({
        description:
          'Optional. Shuffle storage usage in (GB x seconds) (see Dataproc Serverless pricing (https://cloud.google.com/dataproc-serverless/pricing)).',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Usage metrics represent approximate total resources consumed by a workload.',
  })

export type UsageMetrics = z.infer<typeof UsageMetricsSchema>

export const UsageSnapshotSchema = z
  .object({
    milliDcu: z
      .string()
      .meta({
        description:
          'Optional. Milli (one-thousandth) Dataproc Compute Units (DCUs) (see Dataproc Serverless pricing (https://cloud.google.com/dataproc-serverless/pricing)).',
      })
      .exactOptional(),
    shuffleStorageGb: z
      .string()
      .meta({
        description:
          'Optional. Shuffle Storage in gigabytes (GB). (see Dataproc Serverless pricing (https://cloud.google.com/dataproc-serverless/pricing))',
      })
      .exactOptional(),
    snapshotTime: z
      .string()
      .meta({ description: 'Optional. The timestamp of the usage snapshot.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The usage snaphot represents the resources consumed by a workload at a specified time.',
  })

export type UsageSnapshot = z.infer<typeof UsageSnapshotSchema>

export const RuntimeInfoSchema = z
  .object({
    approximateUsage: UsageMetricsSchema.meta({
      description:
        'Output only. Approximate workload resource usage calculated after workload finishes (see Dataproc Serverless pricing (https://cloud.google.com/dataproc-serverless/pricing)).',
      readOnly: true,
    }).exactOptional(),
    currentUsage: UsageSnapshotSchema.meta({
      description: 'Output only. Snapshot of current workload resource usage.',
      readOnly: true,
    }).exactOptional(),
    diagnosticOutputUri: z
      .string()
      .meta({
        description: 'Output only. A URI pointing to the location of the diagnostics tarball.',
        readOnly: true,
      })
      .exactOptional(),
    endpoints: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Output only. Map of remote access endpoints (such as web interfaces and APIs) to their URIs.',
        readOnly: true,
      })
      .exactOptional(),
    outputUri: z
      .string()
      .meta({
        description:
          'Output only. A URI pointing to the location of the stdout and stderr of the workload.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Runtime information about workload execution.' })

export type RuntimeInfo = z.infer<typeof RuntimeInfoSchema>

export const SparkBatchSchema = z
  .object({
    archiveUris: z
      .array(z.string())
      .meta({
        description:
          'Optional. HCFS URIs of archives to be extracted into the working directory of each executor. Supported file types: .jar, .tar, .tar.gz, .tgz, and .zip.',
      })
      .exactOptional(),
    args: z
      .array(z.string())
      .meta({
        description:
          'Optional. The arguments to pass to the driver. Do not include arguments that can be set as batch properties, such as --conf, since a collision can occur that causes an incorrect batch submission.',
      })
      .exactOptional(),
    fileUris: z
      .array(z.string())
      .meta({
        description:
          'Optional. HCFS URIs of files to be placed in the working directory of each executor.',
      })
      .exactOptional(),
    jarFileUris: z
      .array(z.string())
      .meta({
        description:
          'Optional. HCFS URIs of jar files to add to the classpath of the Spark driver and tasks.',
      })
      .exactOptional(),
    mainClass: z
      .string()
      .meta({
        description:
          'Optional. The name of the driver main class. The jar file that contains the class must be in the classpath or specified in jar_file_uris.',
      })
      .exactOptional(),
    mainJarFileUri: z
      .string()
      .meta({ description: 'Optional. The HCFS URI of the jar file that contains the main class.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A configuration for running an Apache Spark (https://spark.apache.org/) batch workload.',
  })

export type SparkBatch = z.infer<typeof SparkBatchSchema>

export const SparkRBatchSchema = z
  .object({
    archiveUris: z
      .array(z.string())
      .meta({
        description:
          'Optional. HCFS URIs of archives to be extracted into the working directory of each executor. Supported file types: .jar, .tar, .tar.gz, .tgz, and .zip.',
      })
      .exactOptional(),
    args: z
      .array(z.string())
      .meta({
        description:
          'Optional. The arguments to pass to the Spark driver. Do not include arguments that can be set as batch properties, such as --conf, since a collision can occur that causes an incorrect batch submission.',
      })
      .exactOptional(),
    fileUris: z
      .array(z.string())
      .meta({
        description:
          'Optional. HCFS URIs of files to be placed in the working directory of each executor.',
      })
      .exactOptional(),
    mainRFileUri: z
      .string()
      .meta({
        description:
          'Required. The HCFS URI of the main R file to use as the driver. Must be a .R or .r file.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A configuration for running an Apache SparkR (https://spark.apache.org/docs/latest/sparkr.html) batch workload.',
  })

export type SparkRBatch = z.infer<typeof SparkRBatchSchema>

export const SparkSqlBatchSchema = z
  .object({
    jarFileUris: z
      .array(z.string())
      .meta({ description: 'Optional. HCFS URIs of jar files to be added to the Spark CLASSPATH.' })
      .exactOptional(),
    queryFileUri: z
      .string()
      .meta({
        description:
          'Required. The HCFS URI of the script that contains Spark SQL queries to execute.',
      })
      .exactOptional(),
    queryVariables: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Optional. Mapping of query variable names to values (equivalent to the Spark SQL command: SET name="value";).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A configuration for running Apache Spark SQL (https://spark.apache.org/sql/) queries as a batch workload.',
  })

export type SparkSqlBatch = z.infer<typeof SparkSqlBatchSchema>

export const StateHistorySchema = z
  .object({
    state: z
      .enum([
        'STATE_UNSPECIFIED',
        'PENDING',
        'RUNNING',
        'CANCELLING',
        'CANCELLED',
        'SUCCEEDED',
        'FAILED',
      ])
      .meta({
        description: 'Output only. The state of the batch at this point in history.',
        readOnly: true,
      })
      .exactOptional(),
    stateMessage: z
      .string()
      .meta({
        description: 'Output only. Details about the state at this point in history.',
        readOnly: true,
      })
      .exactOptional(),
    stateStartTime: z
      .string()
      .meta({
        description: 'Output only. The time when the batch entered the historical state.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Historical state information.' })

export type StateHistory = z.infer<typeof StateHistorySchema>

export const BatchSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'Output only. The time when the batch was created.', readOnly: true })
      .exactOptional(),
    creator: z
      .string()
      .meta({
        description: 'Output only. The email address of the user who created the batch.',
        readOnly: true,
      })
      .exactOptional(),
    environmentConfig: EnvironmentConfigSchema.meta({
      description: 'Optional. Environment configuration for the batch execution.',
    }).exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Optional. The labels to associate with this batch. Label keys must contain 1 to 63 characters, and must conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt). Label values may be empty, but, if present, must contain 1 to 63 characters, and must conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt). No more than 32 labels can be associated with a batch.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Output only. The resource name of the batch.', readOnly: true })
      .exactOptional(),
    operation: z
      .string()
      .meta({
        description: 'Output only. The resource name of the operation associated with this batch.',
        readOnly: true,
      })
      .exactOptional(),
    pysparkBatch: PySparkBatchSchema.meta({
      description: 'Optional. PySpark batch config.',
    }).exactOptional(),
    runtimeConfig: RuntimeConfigSchema.meta({
      description: 'Optional. Runtime configuration for the batch execution.',
    }).exactOptional(),
    runtimeInfo: RuntimeInfoSchema.meta({
      description: 'Output only. Runtime information about batch execution.',
      readOnly: true,
    }).exactOptional(),
    sparkBatch: SparkBatchSchema.meta({
      description: 'Optional. Spark batch config.',
    }).exactOptional(),
    sparkRBatch: SparkRBatchSchema.meta({
      description: 'Optional. SparkR batch config.',
    }).exactOptional(),
    sparkSqlBatch: SparkSqlBatchSchema.meta({
      description: 'Optional. SparkSql batch config.',
    }).exactOptional(),
    state: z
      .enum([
        'STATE_UNSPECIFIED',
        'PENDING',
        'RUNNING',
        'CANCELLING',
        'CANCELLED',
        'SUCCEEDED',
        'FAILED',
      ])
      .meta({ description: 'Output only. The state of the batch.', readOnly: true })
      .exactOptional(),
    stateHistory: z
      .array(StateHistorySchema)
      .meta({
        description: 'Output only. Historical state information for the batch.',
        readOnly: true,
      })
      .exactOptional(),
    stateMessage: z
      .string()
      .meta({
        description:
          'Output only. Batch state details, such as a failure description if the state is FAILED.',
        readOnly: true,
      })
      .exactOptional(),
    stateTime: z
      .string()
      .meta({
        description: 'Output only. The time when the batch entered a current state.',
        readOnly: true,
      })
      .exactOptional(),
    uuid: z
      .string()
      .meta({
        description:
          'Output only. A batch UUID (Unique Universal Identifier). The service generates this value when it creates the batch.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'A representation of a batch workload in the service.' })

export type Batch = z.infer<typeof BatchSchema>

export const BatchOperationMetadataSchema = z
  .object({
    batch: z.string().meta({ description: 'Name of the batch for the operation.' }).exactOptional(),
    batchUuid: z.string().meta({ description: 'Batch UUID for the operation.' }).exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'The time when the operation was created.' })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'Short description of the operation.' })
      .exactOptional(),
    doneTime: z
      .string()
      .meta({ description: 'The time when the operation finished.' })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({ description: 'Labels associated with the operation.' })
      .exactOptional(),
    operationType: z
      .enum(['BATCH_OPERATION_TYPE_UNSPECIFIED', 'BATCH'])
      .meta({ description: 'The operation type.' })
      .exactOptional(),
    warnings: z
      .array(z.string())
      .meta({ description: 'Warnings encountered during operation execution.' })
      .exactOptional(),
  })
  .meta({ description: 'Metadata describing the Batch operation.' })

export type BatchOperationMetadata = z.infer<typeof BatchOperationMetadataSchema>

export const ExprSchema = z
  .object({
    description: z
      .string()
      .meta({
        description:
          'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
      })
      .exactOptional(),
    expression: z
      .string()
      .meta({
        description:
          'Textual representation of an expression in Common Expression Language syntax.',
      })
      .exactOptional(),
    location: z
      .string()
      .meta({
        description:
          'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
      })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description:
          'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec.Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
  })

export type Expr = z.infer<typeof ExprSchema>

export const BindingSchema = z
  .object({
    condition: ExprSchema.meta({
      description:
        'The condition that is associated with this binding.If the condition evaluates to true, then this binding applies to the current request.If the condition evaluates to false, then this binding does not apply to the current request. However, a different role binding might grant the same role to one or more of the principals in this binding.To learn which resources support conditions in their IAM policies, see the IAM documentation (https://cloud.google.com/iam/help/conditions/resource-policies).',
    }).exactOptional(),
    members: z
      .array(z.string())
      .meta({
        description:
          'Specifies the principals requesting access for a Google Cloud resource. members can have the following values: allUsers: A special identifier that represents anyone who is on the internet; with or without a Google account. allAuthenticatedUsers: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. user:{emailid}: An email address that represents a specific Google account. For example, alice@example.com . serviceAccount:{emailid}: An email address that represents a Google service account. For example, my-other-app@appspot.gserviceaccount.com. serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]: An identifier for a Kubernetes service account (https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, my-project.svc.id.goog[my-namespace/my-kubernetes-sa]. group:{emailid}: An email address that represents a Google group. For example, admins@example.com. domain:{domain}: The G Suite domain (primary) that represents all the users of that domain. For example, google.com or example.com. deleted:user:{emailid}?uid={uniqueid}: An email address (plus unique identifier) representing a user that has been recently deleted. For example, alice@example.com?uid=123456789012345678901. If the user is recovered, this value reverts to user:{emailid} and the recovered user retains the role in the binding. deleted:serviceAccount:{emailid}?uid={uniqueid}: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901. If the service account is undeleted, this value reverts to serviceAccount:{emailid} and the undeleted service account retains the role in the binding. deleted:group:{emailid}?uid={uniqueid}: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, admins@example.com?uid=123456789012345678901. If the group is recovered, this value reverts to group:{emailid} and the recovered group retains the role in the binding.',
      })
      .exactOptional(),
    role: z
      .string()
      .meta({
        description:
          'Role that is assigned to the list of members, or principals. For example, roles/viewer, roles/editor, or roles/owner.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Associates members, or principals, with a role.' })

export type Binding = z.infer<typeof BindingSchema>

export const CancelJobRequestSchema = z
  .object({})
  .meta({ description: 'A request to cancel a job.' })

export type CancelJobRequest = z.infer<typeof CancelJobRequestSchema>

export const MetricSchema = z
  .object({
    metricOverrides: z
      .array(z.string())
      .meta({
        description:
          'Optional. Specify one or more available OSS metrics (https://cloud.google.com/dataproc/docs/guides/monitoring#available_oss_metrics) to collect for the metric course (for the SPARK metric source, any Spark metric (https://spark.apache.org/docs/latest/monitoring.html#metrics) can be specified).Provide metrics in the following format: METRIC_SOURCE: INSTANCE:GROUP:METRIC Use camelcase as appropriate.Examples: yarn:ResourceManager:QueueMetrics:AppsCompleted spark:driver:DAGScheduler:job.allJobs sparkHistoryServer:JVM:Memory:NonHeapMemoryUsage.committed hiveserver2:JVM:Memory:NonHeapMemoryUsage.used Notes: Only the specified overridden metrics will be collected for the metric source. For example, if one or more spark:executive metrics are listed as metric overrides, other SPARK metrics will not be collected. The collection of the default metrics for other OSS metric sources is unaffected. For example, if both SPARK andd YARN metric sources are enabled, and overrides are provided for Spark metrics only, all default YARN metrics will be collected.',
      })
      .exactOptional(),
    metricSource: z
      .enum([
        'METRIC_SOURCE_UNSPECIFIED',
        'MONITORING_AGENT_DEFAULTS',
        'HDFS',
        'SPARK',
        'YARN',
        'SPARK_HISTORY_SERVER',
        'HIVESERVER2',
        'HIVEMETASTORE',
      ])
      .meta({
        description:
          'Required. Default metrics are collected unless metricOverrides are specified for the metric source (see Available OSS metrics (https://cloud.google.com/dataproc/docs/guides/monitoring#available_oss_metrics) for more information).',
      })
      .exactOptional(),
  })
  .meta({ description: 'A Dataproc OSS metric.' })

export type Metric = z.infer<typeof MetricSchema>

export const DataprocMetricConfigSchema = z
  .object({
    metrics: z
      .array(MetricSchema)
      .meta({ description: 'Required. Metrics sources to enable.' })
      .exactOptional(),
  })
  .meta({ description: 'Dataproc metric config.' })

export type DataprocMetricConfig = z.infer<typeof DataprocMetricConfigSchema>

export const EncryptionConfigSchema = z
  .object({
    gcePdKmsKeyName: z
      .string()
      .meta({
        description:
          'Optional. The Cloud KMS key name to use for PD disk encryption for all instances in the cluster.',
      })
      .exactOptional(),
    kmsKey: z
      .string()
      .meta({
        description:
          'Optional. The Cloud KMS key name to use for encrypting customer core content and cluster PD disk for all instances in the cluster.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Encryption settings for the cluster.' })

export type EncryptionConfig = z.infer<typeof EncryptionConfigSchema>

export const EndpointConfigSchema = z
  .object({
    enableHttpPortAccess: z
      .boolean()
      .meta({
        description:
          'Optional. If true, enable http access to specific ports on the cluster from external sources. Defaults to false.',
      })
      .exactOptional(),
    httpPorts: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Output only. The map of port descriptions to URLs. Will only be populated if enable_http_port_access is true.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Endpoint config for this cluster' })

export type EndpointConfig = z.infer<typeof EndpointConfigSchema>

export const ConfidentialInstanceConfigSchema = z
  .object({
    enableConfidentialCompute: z
      .boolean()
      .meta({
        description:
          'Optional. Defines whether the instance should have confidential compute enabled.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Confidential Instance Config for clusters using Confidential VMs (https://cloud.google.com/compute/confidential-vm/docs)',
  })

export type ConfidentialInstanceConfig = z.infer<typeof ConfidentialInstanceConfigSchema>

export const NodeGroupAffinitySchema = z
  .object({
    nodeGroupUri: z
      .string()
      .meta({
        description:
          'Required. The URI of a sole-tenant node group resource (https://cloud.google.com/compute/docs/reference/rest/v1/nodeGroups) that the cluster will be created on.A full URL, partial URI, or node group name are valid. Examples: https://www.googleapis.com/compute/v1/projects/[project_id]/zones/[zone]/nodeGroups/node-group-1 projects/[project_id]/zones/[zone]/nodeGroups/node-group-1 node-group-1',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Node Group Affinity for clusters using sole-tenant node groups. The Dataproc NodeGroupAffinity resource is not related to the Dataproc NodeGroup resource.',
  })

export type NodeGroupAffinity = z.infer<typeof NodeGroupAffinitySchema>

export const ReservationAffinitySchema = z
  .object({
    consumeReservationType: z
      .enum(['TYPE_UNSPECIFIED', 'NO_RESERVATION', 'ANY_RESERVATION', 'SPECIFIC_RESERVATION'])
      .meta({ description: 'Optional. Type of reservation to consume' })
      .exactOptional(),
    key: z
      .string()
      .meta({ description: 'Optional. Corresponds to the label key of reservation resource.' })
      .exactOptional(),
    values: z
      .array(z.string())
      .meta({ description: 'Optional. Corresponds to the label values of reservation resource.' })
      .exactOptional(),
  })
  .meta({ description: 'Reservation Affinity for consuming Zonal reservation.' })

export type ReservationAffinity = z.infer<typeof ReservationAffinitySchema>

export const ShieldedInstanceConfigSchema = z
  .object({
    enableIntegrityMonitoring: z
      .boolean()
      .meta({
        description: 'Optional. Defines whether instances have integrity monitoring enabled.',
      })
      .exactOptional(),
    enableSecureBoot: z
      .boolean()
      .meta({ description: 'Optional. Defines whether instances have Secure Boot enabled.' })
      .exactOptional(),
    enableVtpm: z
      .boolean()
      .meta({ description: 'Optional. Defines whether instances have the vTPM enabled.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Shielded Instance Config for clusters using Compute Engine Shielded VMs (https://cloud.google.com/security/shielded-cloud/shielded-vm).',
  })

export type ShieldedInstanceConfig = z.infer<typeof ShieldedInstanceConfigSchema>

export const GceClusterConfigSchema = z
  .object({
    confidentialInstanceConfig: ConfidentialInstanceConfigSchema.meta({
      description:
        'Optional. Confidential Instance Config for clusters using Confidential VMs (https://cloud.google.com/compute/confidential-vm/docs).',
    }).exactOptional(),
    internalIpOnly: z
      .boolean()
      .meta({
        description:
          'Optional. If true, all instances in the cluster will only have internal IP addresses. By default, clusters are not restricted to internal IP addresses, and will have ephemeral external IP addresses assigned to each instance. This internal_ip_only restriction can only be enabled for subnetwork enabled networks, and all off-cluster dependencies must be configured to be accessible without external IP addresses.',
      })
      .exactOptional(),
    metadata: z
      .record(z.string(), z.string())
      .meta({
        description:
          'The Compute Engine metadata entries to add to all instances (see Project and instance metadata (https://cloud.google.com/compute/docs/storing-retrieving-metadata#project_and_instance_metadata)).',
      })
      .exactOptional(),
    networkUri: z
      .string()
      .meta({
        description:
          'Optional. The Compute Engine network to be used for machine communications. Cannot be specified with subnetwork_uri. If neither network_uri nor subnetwork_uri is specified, the "default" network of the project is used, if it exists. Cannot be a "Custom Subnet Network" (see Using Subnetworks (https://cloud.google.com/compute/docs/subnetworks) for more information).A full URL, partial URI, or short name are valid. Examples: https://www.googleapis.com/compute/v1/projects/[project_id]/global/networks/default projects/[project_id]/global/networks/default default',
      })
      .exactOptional(),
    nodeGroupAffinity: NodeGroupAffinitySchema.meta({
      description: 'Optional. Node Group Affinity for sole-tenant clusters.',
    }).exactOptional(),
    privateIpv6GoogleAccess: z
      .enum([
        'PRIVATE_IPV6_GOOGLE_ACCESS_UNSPECIFIED',
        'INHERIT_FROM_SUBNETWORK',
        'OUTBOUND',
        'BIDIRECTIONAL',
      ])
      .meta({ description: 'Optional. The type of IPv6 access for a cluster.' })
      .exactOptional(),
    reservationAffinity: ReservationAffinitySchema.meta({
      description: 'Optional. Reservation Affinity for consuming Zonal reservation.',
    }).exactOptional(),
    serviceAccount: z
      .string()
      .meta({
        description:
          'Optional. The Dataproc service account (https://cloud.google.com/dataproc/docs/concepts/configuring-clusters/service-accounts#service_accounts_in_dataproc) (also see VM Data Plane identity (https://cloud.google.com/dataproc/docs/concepts/iam/dataproc-principals#vm_service_account_data_plane_identity)) used by Dataproc cluster VM instances to access Google Cloud Platform services.If not specified, the Compute Engine default service account (https://cloud.google.com/compute/docs/access/service-accounts#default_service_account) is used.',
      })
      .exactOptional(),
    serviceAccountScopes: z
      .array(z.string())
      .meta({
        description:
          'Optional. The URIs of service account scopes to be included in Compute Engine instances. The following base set of scopes is always included: https://www.googleapis.com/auth/cloud.useraccounts.readonly https://www.googleapis.com/auth/devstorage.read_write https://www.googleapis.com/auth/logging.writeIf no scopes are specified, the following defaults are also provided: https://www.googleapis.com/auth/bigquery https://www.googleapis.com/auth/bigtable.admin.table https://www.googleapis.com/auth/bigtable.data https://www.googleapis.com/auth/devstorage.full_control',
      })
      .exactOptional(),
    shieldedInstanceConfig: ShieldedInstanceConfigSchema.meta({
      description:
        'Optional. Shielded Instance Config for clusters using Compute Engine Shielded VMs (https://cloud.google.com/security/shielded-cloud/shielded-vm).',
    }).exactOptional(),
    subnetworkUri: z
      .string()
      .meta({
        description:
          'Optional. The Compute Engine subnetwork to be used for machine communications. Cannot be specified with network_uri.A full URL, partial URI, or short name are valid. Examples: https://www.googleapis.com/compute/v1/projects/[project_id]/regions/[region]/subnetworks/sub0 projects/[project_id]/regions/[region]/subnetworks/sub0 sub0',
      })
      .exactOptional(),
    tags: z
      .array(z.string())
      .meta({
        description:
          'The Compute Engine tags to add to all instances (see Tagging instances (https://cloud.google.com/compute/docs/label-or-tag-resources#tags)).',
      })
      .exactOptional(),
    zoneUri: z
      .string()
      .meta({
        description:
          "Optional. The Compute Engine zone where the Dataproc cluster will be located. If omitted, the service will pick a zone in the cluster's Compute Engine region. On a get request, zone will always be present.A full URL, partial URI, or short name are valid. Examples: https://www.googleapis.com/compute/v1/projects/[project_id]/zones/[zone] projects/[project_id]/zones/[zone] [zone]",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Common config settings for resources of Compute Engine cluster instances, applicable to all instances in the cluster.',
  })

export type GceClusterConfig = z.infer<typeof GceClusterConfigSchema>

export const NamespacedGkeDeploymentTargetSchema = z
  .object({
    clusterNamespace: z
      .string()
      .meta({ description: 'Optional. A namespace within the GKE cluster to deploy into.' })
      .exactOptional(),
    targetGkeCluster: z
      .string()
      .meta({
        description:
          "Optional. The target GKE cluster to deploy to. Format: 'projects/{project}/locations/{location}/clusters/{cluster_id}'",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Deprecated. Used only for the deprecated beta. A full, namespace-isolated deployment target for an existing GKE cluster.',
  })

export type NamespacedGkeDeploymentTarget = z.infer<typeof NamespacedGkeDeploymentTargetSchema>

export const GkeNodePoolAutoscalingConfigSchema = z
  .object({
    maxNodeCount: z
      .int32()
      .meta({
        description:
          'The maximum number of nodes in the node pool. Must be >= min_node_count, and must be > 0. Note: Quota must be sufficient to scale up the cluster.',
      })
      .exactOptional(),
    minNodeCount: z
      .int32()
      .meta({
        description:
          'The minimum number of nodes in the node pool. Must be >= 0 and <= max_node_count.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'GkeNodePoolAutoscaling contains information the cluster autoscaler needs to adjust the size of the node pool to the current cluster usage.',
  })

export type GkeNodePoolAutoscalingConfig = z.infer<typeof GkeNodePoolAutoscalingConfigSchema>

export const GkeNodePoolAcceleratorConfigSchema = z
  .object({
    acceleratorCount: z
      .string()
      .meta({ description: 'The number of accelerator cards exposed to an instance.' })
      .exactOptional(),
    acceleratorType: z
      .string()
      .meta({ description: 'The accelerator type resource namename (see GPUs on Compute Engine).' })
      .exactOptional(),
    gpuPartitionSize: z
      .string()
      .meta({
        description:
          'Size of partitions to create on the GPU. Valid values are described in the NVIDIA mig user guide (https://docs.nvidia.com/datacenter/tesla/mig-user-guide/#partitioning).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A GkeNodeConfigAcceleratorConfig represents a Hardware Accelerator request for a node pool.',
  })

export type GkeNodePoolAcceleratorConfig = z.infer<typeof GkeNodePoolAcceleratorConfigSchema>

export const GkeNodeConfigSchema = z
  .object({
    accelerators: z
      .array(GkeNodePoolAcceleratorConfigSchema)
      .meta({
        description:
          'Optional. A list of hardware accelerators (https://cloud.google.com/compute/docs/gpus) to attach to each node.',
      })
      .exactOptional(),
    bootDiskKmsKey: z
      .string()
      .meta({
        description:
          'Optional. The Customer Managed Encryption Key (CMEK) (https://cloud.google.com/kubernetes-engine/docs/how-to/using-cmek) used to encrypt the boot disk attached to each node in the node pool. Specify the key using the following format: projects/KEY_PROJECT_ID/locations/LOCATION /keyRings/RING_NAME/cryptoKeys/KEY_NAME.',
      })
      .exactOptional(),
    localSsdCount: z
      .int32()
      .meta({
        description:
          'Optional. The number of local SSD disks to attach to the node, which is limited by the maximum number of disks allowable per zone (see Adding Local SSDs (https://cloud.google.com/compute/docs/disks/local-ssd)).',
      })
      .exactOptional(),
    machineType: z
      .string()
      .meta({
        description:
          'Optional. The name of a Compute Engine machine type (https://cloud.google.com/compute/docs/machine-types).',
      })
      .exactOptional(),
    minCpuPlatform: z
      .string()
      .meta({
        description:
          'Optional. Minimum CPU platform (https://cloud.google.com/compute/docs/instances/specify-min-cpu-platform) to be used by this instance. The instance may be scheduled on the specified or a newer CPU platform. Specify the friendly names of CPU platforms, such as "Intel Haswell"` or Intel Sandy Bridge".',
      })
      .exactOptional(),
    preemptible: z
      .boolean()
      .meta({
        description:
          'Optional. Whether the nodes are created as legacy preemptible VM instances (https://cloud.google.com/compute/docs/instances/preemptible). Also see Spot VMs, preemptible VM instances without a maximum lifetime. Legacy and Spot preemptible nodes cannot be used in a node pool with the CONTROLLER role or in the DEFAULT node pool if the CONTROLLER role is not assigned (the DEFAULT node pool will assume the CONTROLLER role).',
      })
      .exactOptional(),
    spot: z
      .boolean()
      .meta({
        description:
          'Optional. Whether the nodes are created as Spot VM instances (https://cloud.google.com/compute/docs/instances/spot). Spot VMs are the latest update to legacy preemptible VMs. Spot VMs do not have a maximum lifetime. Legacy and Spot preemptible nodes cannot be used in a node pool with the CONTROLLER role or in the DEFAULT node pool if the CONTROLLER role is not assigned (the DEFAULT node pool will assume the CONTROLLER role).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Parameters that describe cluster nodes.' })

export type GkeNodeConfig = z.infer<typeof GkeNodeConfigSchema>

export const GkeNodePoolConfigSchema = z
  .object({
    autoscaling: GkeNodePoolAutoscalingConfigSchema.meta({
      description:
        'Optional. The autoscaler configuration for this node pool. The autoscaler is enabled only when a valid configuration is present.',
    }).exactOptional(),
    config: GkeNodeConfigSchema.meta({
      description: 'Optional. The node pool configuration.',
    }).exactOptional(),
    locations: z
      .array(z.string())
      .meta({
        description:
          'Optional. The list of Compute Engine zones (https://cloud.google.com/compute/docs/zones#available) where node pool nodes associated with a Dataproc on GKE virtual cluster will be located.Note: All node pools associated with a virtual cluster must be located in the same region as the virtual cluster, and they must be located in the same zone within that region.If a location is not specified during node pool creation, Dataproc on GKE will choose the zone.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The configuration of a GKE node pool used by a Dataproc-on-GKE cluster (https://cloud.google.com/dataproc/docs/concepts/jobs/dataproc-gke#create-a-dataproc-on-gke-cluster).',
  })

export type GkeNodePoolConfig = z.infer<typeof GkeNodePoolConfigSchema>

export const GkeNodePoolTargetSchema = z
  .object({
    nodePool: z
      .string()
      .meta({
        description:
          "Required. The target GKE node pool. Format: 'projects/{project}/locations/{location}/clusters/{cluster}/nodePools/{node_pool}'",
      })
      .exactOptional(),
    nodePoolConfig: GkeNodePoolConfigSchema.meta({
      description:
        'Input only. The configuration for the GKE node pool.If specified, Dataproc attempts to create a node pool with the specified shape. If one with the same name already exists, it is verified against all specified fields. If a field differs, the virtual cluster creation will fail.If omitted, any node pool with the specified name is used. If a node pool with the specified name does not exist, Dataproc create a node pool with default values.This is an input only field. It will not be returned by the API.',
    }).exactOptional(),
    roles: z
      .array(
        z.enum(['ROLE_UNSPECIFIED', 'DEFAULT', 'CONTROLLER', 'SPARK_DRIVER', 'SPARK_EXECUTOR']),
      )
      .meta({ description: 'Required. The roles associated with the GKE node pool.' })
      .exactOptional(),
  })
  .meta({ description: 'GKE node pools that Dataproc workloads run on.' })

export type GkeNodePoolTarget = z.infer<typeof GkeNodePoolTargetSchema>

export const GkeClusterConfigSchema = z
  .object({
    gkeClusterTarget: z
      .string()
      .meta({
        description:
          "Optional. A target GKE cluster to deploy to. It must be in the same project and region as the Dataproc cluster (the GKE cluster can be zonal or regional). Format: 'projects/{project}/locations/{location}/clusters/{cluster_id}'",
      })
      .exactOptional(),
    namespacedGkeDeploymentTarget: NamespacedGkeDeploymentTargetSchema.meta({
      description:
        'Optional. Deprecated. Use gkeClusterTarget. Used only for the deprecated beta. A target for the deployment.',
    }).exactOptional(),
    nodePoolTarget: z
      .array(GkeNodePoolTargetSchema)
      .meta({
        description:
          'Optional. GKE node pools where workloads will be scheduled. At least one node pool must be assigned the DEFAULT GkeNodePoolTarget.Role. If a GkeNodePoolTarget is not specified, Dataproc constructs a DEFAULT GkeNodePoolTarget. Each role can be given to only one GkeNodePoolTarget. All node pools must have the same location settings.',
      })
      .exactOptional(),
  })
  .meta({ description: "The cluster's GKE config." })

export type GkeClusterConfig = z.infer<typeof GkeClusterConfigSchema>

export const NodeInitializationActionSchema = z
  .object({
    executableFile: z
      .string()
      .meta({ description: 'Required. Cloud Storage URI of executable file.' })
      .exactOptional(),
    executionTimeout: z
      .string()
      .meta({
        description:
          'Optional. Amount of time executable has to complete. Default is 10 minutes (see JSON representation of Duration (https://developers.google.com/protocol-buffers/docs/proto3#json)).Cluster creation fails with an explanatory error message (the name of the executable that caused the error and the exceeded timeout period) if the executable is not completed at end of the timeout period.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies an executable to run on a fully configured node and a timeout period for executable completion.',
  })

export type NodeInitializationAction = z.infer<typeof NodeInitializationActionSchema>

export const LifecycleConfigSchema = z
  .object({
    autoDeleteTime: z
      .string()
      .meta({
        description:
          'Optional. The time when cluster will be auto-deleted (see JSON representation of Timestamp (https://developers.google.com/protocol-buffers/docs/proto3#json)).',
      })
      .exactOptional(),
    autoDeleteTtl: z
      .string()
      .meta({
        description:
          'Optional. The lifetime duration of cluster. The cluster will be auto-deleted at the end of this period. Minimum value is 10 minutes; maximum value is 14 days (see JSON representation of Duration (https://developers.google.com/protocol-buffers/docs/proto3#json)).',
      })
      .exactOptional(),
    idleDeleteTtl: z
      .string()
      .meta({
        description:
          'Optional. The duration to keep the cluster alive while idling (when no jobs are running). Passing this threshold will cause the cluster to be deleted. Minimum value is 5 minutes; maximum value is 14 days (see JSON representation of Duration (https://developers.google.com/protocol-buffers/docs/proto3#json)).',
      })
      .exactOptional(),
    idleStartTime: z
      .string()
      .meta({
        description:
          'Output only. The time when cluster became idle (most recent job finished) and became eligible for deletion due to idleness (see JSON representation of Timestamp (https://developers.google.com/protocol-buffers/docs/proto3#json)).',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Specifies the cluster auto-delete schedule configuration.' })

export type LifecycleConfig = z.infer<typeof LifecycleConfigSchema>

export const IdentityConfigSchema = z
  .object({
    userServiceAccountMapping: z
      .record(z.string(), z.string())
      .meta({ description: 'Required. Map of user to service account.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Identity related configuration, including service account based secure multi-tenancy user mappings.',
  })

export type IdentityConfig = z.infer<typeof IdentityConfigSchema>

export const KerberosConfigSchema = z
  .object({
    crossRealmTrustAdminServer: z
      .string()
      .meta({
        description:
          'Optional. The admin server (IP or hostname) for the remote trusted realm in a cross realm trust relationship.',
      })
      .exactOptional(),
    crossRealmTrustKdc: z
      .string()
      .meta({
        description:
          'Optional. The KDC (IP or hostname) for the remote trusted realm in a cross realm trust relationship.',
      })
      .exactOptional(),
    crossRealmTrustRealm: z
      .string()
      .meta({
        description:
          'Optional. The remote realm the Dataproc on-cluster KDC will trust, should the user enable cross realm trust.',
      })
      .exactOptional(),
    crossRealmTrustSharedPasswordUri: z
      .string()
      .meta({
        description:
          'Optional. The Cloud Storage URI of a KMS encrypted file containing the shared password between the on-cluster Kerberos realm and the remote trusted realm, in a cross realm trust relationship.',
      })
      .exactOptional(),
    enableKerberos: z
      .boolean()
      .meta({
        description:
          'Optional. Flag to indicate whether to Kerberize the cluster (default: false). Set this field to true to enable Kerberos on a cluster.',
      })
      .exactOptional(),
    kdcDbKeyUri: z
      .string()
      .meta({
        description:
          'Optional. The Cloud Storage URI of a KMS encrypted file containing the master key of the KDC database.',
      })
      .exactOptional(),
    keyPasswordUri: z
      .string()
      .meta({
        description:
          'Optional. The Cloud Storage URI of a KMS encrypted file containing the password to the user provided key. For the self-signed certificate, this password is generated by Dataproc.',
      })
      .exactOptional(),
    keystorePasswordUri: z
      .string()
      .meta({
        description:
          'Optional. The Cloud Storage URI of a KMS encrypted file containing the password to the user provided keystore. For the self-signed certificate, this password is generated by Dataproc.',
      })
      .exactOptional(),
    keystoreUri: z
      .string()
      .meta({
        description:
          'Optional. The Cloud Storage URI of the keystore file used for SSL encryption. If not provided, Dataproc will provide a self-signed certificate.',
      })
      .exactOptional(),
    kmsKeyUri: z
      .string()
      .meta({
        description: 'Optional. The uri of the KMS key used to encrypt various sensitive files.',
      })
      .exactOptional(),
    realm: z
      .string()
      .meta({
        description:
          'Optional. The name of the on-cluster Kerberos realm. If not specified, the uppercased domain of hostnames will be the realm.',
      })
      .exactOptional(),
    rootPrincipalPasswordUri: z
      .string()
      .meta({
        description:
          'Optional. The Cloud Storage URI of a KMS encrypted file containing the root principal password.',
      })
      .exactOptional(),
    tgtLifetimeHours: z
      .int32()
      .meta({
        description:
          'Optional. The lifetime of the ticket granting ticket, in hours. If not specified, or user specifies 0, then default value 10 will be used.',
      })
      .exactOptional(),
    truststorePasswordUri: z
      .string()
      .meta({
        description:
          'Optional. The Cloud Storage URI of a KMS encrypted file containing the password to the user provided truststore. For the self-signed certificate, this password is generated by Dataproc.',
      })
      .exactOptional(),
    truststoreUri: z
      .string()
      .meta({
        description:
          'Optional. The Cloud Storage URI of the truststore file used for SSL encryption. If not provided, Dataproc will provide a self-signed certificate.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Specifies Kerberos related configuration.' })

export type KerberosConfig = z.infer<typeof KerberosConfigSchema>

export const SecurityConfigSchema = z
  .object({
    identityConfig: IdentityConfigSchema.meta({
      description:
        'Optional. Identity related configuration, including service account based secure multi-tenancy user mappings.',
    }).exactOptional(),
    kerberosConfig: KerberosConfigSchema.meta({
      description: 'Optional. Kerberos related configuration.',
    }).exactOptional(),
  })
  .meta({ description: 'Security related configuration, including encryption, Kerberos, etc.' })

export type SecurityConfig = z.infer<typeof SecurityConfigSchema>

export const SoftwareConfigSchema = z
  .object({
    imageVersion: z
      .string()
      .meta({
        description:
          'Optional. The version of software inside the cluster. It must be one of the supported Dataproc Versions (https://cloud.google.com/dataproc/docs/concepts/versioning/dataproc-versions#supported_dataproc_versions), such as "1.2" (including a subminor version, such as "1.2.29"), or the "preview" version (https://cloud.google.com/dataproc/docs/concepts/versioning/dataproc-versions#other_versions). If unspecified, it defaults to the latest Debian version.',
      })
      .exactOptional(),
    optionalComponents: z
      .array(
        z.enum([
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
      )
      .meta({ description: 'Optional. The set of components to activate on the cluster.' })
      .exactOptional(),
    properties: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Optional. The properties to set on daemon config files.Property keys are specified in prefix:property format, for example core:hadoop.tmp.dir. The following are supported prefixes and their mappings: capacity-scheduler: capacity-scheduler.xml core: core-site.xml distcp: distcp-default.xml hdfs: hdfs-site.xml hive: hive-site.xml mapred: mapred-site.xml pig: pig.properties spark: spark-defaults.conf yarn: yarn-site.xmlFor more information, see Cluster properties (https://cloud.google.com/dataproc/docs/concepts/cluster-properties).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Specifies the selection and config of software inside the cluster.' })

export type SoftwareConfig = z.infer<typeof SoftwareConfigSchema>

export const ClusterConfigSchema = z
  .object({
    autoscalingConfig: AutoscalingConfigSchema.meta({
      description:
        'Optional. Autoscaling config for the policy associated with the cluster. Cluster does not autoscale if this field is unset.',
    }).exactOptional(),
    auxiliaryNodeGroups: z
      .array(AuxiliaryNodeGroupSchema)
      .meta({ description: 'Optional. The node group settings.' })
      .exactOptional(),
    configBucket: z
      .string()
      .meta({
        description:
          "Optional. A Cloud Storage bucket used to stage job dependencies, config files, and job driver console output. If you do not specify a staging bucket, Cloud Dataproc will determine a Cloud Storage location (US, ASIA, or EU) for your cluster's staging bucket according to the Compute Engine zone where your cluster is deployed, and then create and manage this project-level, per-location bucket (see Dataproc staging and temp buckets (https://cloud.google.com/dataproc/docs/concepts/configuring-clusters/staging-bucket)). This field requires a Cloud Storage bucket name, not a gs://... URI to a Cloud Storage bucket.",
      })
      .exactOptional(),
    dataprocMetricConfig: DataprocMetricConfigSchema.meta({
      description: 'Optional. The config for Dataproc metrics.',
    }).exactOptional(),
    encryptionConfig: EncryptionConfigSchema.meta({
      description: 'Optional. Encryption settings for the cluster.',
    }).exactOptional(),
    endpointConfig: EndpointConfigSchema.meta({
      description: 'Optional. Port/endpoint configuration for this cluster',
    }).exactOptional(),
    gceClusterConfig: GceClusterConfigSchema.meta({
      description:
        'Optional. The shared Compute Engine config settings for all instances in a cluster.',
    }).exactOptional(),
    gkeClusterConfig: GkeClusterConfigSchema.meta({
      description:
        'Optional. BETA. The Kubernetes Engine config for Dataproc clusters deployed to The Kubernetes Engine config for Dataproc clusters deployed to Kubernetes. These config settings are mutually exclusive with Compute Engine-based options, such as gce_cluster_config, master_config, worker_config, secondary_worker_config, and autoscaling_config.',
    }).exactOptional(),
    initializationActions: z
      .array(NodeInitializationActionSchema)
      .meta({
        description:
          "Optional. Commands to execute on each node after config is completed. By default, executables are run on master and all worker nodes. You can test a node's role metadata to run an executable on a master or worker node, as shown below using curl (you can also use wget): ROLE=$(curl -H Metadata-Flavor:Google http://metadata/computeMetadata/v1/instance/attributes/dataproc-role) if [[ \"${ROLE}\" == 'Master' ]]; then ... master specific actions ... else ... worker specific actions ... fi ",
      })
      .exactOptional(),
    lifecycleConfig: LifecycleConfigSchema.meta({
      description: 'Optional. Lifecycle setting for the cluster.',
    }).exactOptional(),
    masterConfig: InstanceGroupConfigSchema.meta({
      description:
        "Optional. The Compute Engine config settings for the cluster's master instance.",
    }).exactOptional(),
    metastoreConfig: MetastoreConfigSchema.meta({
      description: 'Optional. Metastore configuration.',
    }).exactOptional(),
    secondaryWorkerConfig: InstanceGroupConfigSchema.meta({
      description:
        "Optional. The Compute Engine config settings for a cluster's secondary worker instances",
    }).exactOptional(),
    securityConfig: SecurityConfigSchema.meta({
      description: 'Optional. Security settings for the cluster.',
    }).exactOptional(),
    softwareConfig: SoftwareConfigSchema.meta({
      description: 'Optional. The config settings for cluster software.',
    }).exactOptional(),
    tempBucket: z
      .string()
      .meta({
        description:
          "Optional. A Cloud Storage bucket used to store ephemeral cluster and jobs data, such as Spark and MapReduce history files. If you do not specify a temp bucket, Dataproc will determine a Cloud Storage location (US, ASIA, or EU) for your cluster's temp bucket according to the Compute Engine zone where your cluster is deployed, and then create and manage this project-level, per-location bucket. The default bucket has a TTL of 90 days, but you can use any TTL (or none) if you specify a bucket (see Dataproc staging and temp buckets (https://cloud.google.com/dataproc/docs/concepts/configuring-clusters/staging-bucket)). This field requires a Cloud Storage bucket name, not a gs://... URI to a Cloud Storage bucket.",
      })
      .exactOptional(),
    workerConfig: InstanceGroupConfigSchema.meta({
      description:
        "Optional. The Compute Engine config settings for the cluster's worker instances.",
    }).exactOptional(),
  })
  .meta({ description: 'The cluster config.' })

export type ClusterConfig = z.infer<typeof ClusterConfigSchema>

export const ClusterMetricsSchema = z
  .object({
    hdfsMetrics: z
      .record(z.string(), z.string())
      .meta({ description: 'The HDFS metrics.' })
      .exactOptional(),
    yarnMetrics: z
      .record(z.string(), z.string())
      .meta({ description: 'YARN metrics.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Contains cluster daemon metrics, such as HDFS and YARN stats.Beta Feature: This report is available for testing purposes only. It may be changed before final release.',
  })

export type ClusterMetrics = z.infer<typeof ClusterMetricsSchema>

export const ClusterStatusSchema = z
  .object({
    detail: z
      .string()
      .meta({ description: "Optional. Output only. Details of cluster's state.", readOnly: true })
      .exactOptional(),
    state: z
      .enum([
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
      ])
      .meta({ description: "Output only. The cluster's state.", readOnly: true })
      .exactOptional(),
    stateStartTime: z
      .string()
      .meta({
        description:
          'Output only. Time when this state was entered (see JSON representation of Timestamp (https://developers.google.com/protocol-buffers/docs/proto3#json)).',
        readOnly: true,
      })
      .exactOptional(),
    substate: z
      .enum(['UNSPECIFIED', 'UNHEALTHY', 'STALE_STATUS'])
      .meta({
        description:
          'Output only. Additional state information that includes status reported by the agent.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'The status of a cluster and its instances.' })

export type ClusterStatus = z.infer<typeof ClusterStatusSchema>

export const KubernetesSoftwareConfigSchema = z
  .object({
    componentVersion: z
      .record(z.string(), z.string())
      .meta({
        description:
          'The components that should be installed in this Dataproc cluster. The key must be a string from the KubernetesComponent enumeration. The value is the version of the software to be installed. At least one entry must be specified.',
      })
      .exactOptional(),
    properties: z
      .record(z.string(), z.string())
      .meta({
        description:
          'The properties to set on daemon config files.Property keys are specified in prefix:property format, for example spark:spark.kubernetes.container.image. The following are supported prefixes and their mappings: spark: spark-defaults.confFor more information, see Cluster properties (https://cloud.google.com/dataproc/docs/concepts/cluster-properties).',
      })
      .exactOptional(),
  })
  .meta({
    description: 'The software configuration for this Dataproc cluster running on Kubernetes.',
  })

export type KubernetesSoftwareConfig = z.infer<typeof KubernetesSoftwareConfigSchema>

export const KubernetesClusterConfigSchema = z
  .object({
    gkeClusterConfig: GkeClusterConfigSchema.meta({
      description: 'Required. The configuration for running the Dataproc cluster on GKE.',
    }).exactOptional(),
    kubernetesNamespace: z
      .string()
      .meta({
        description:
          'Optional. A namespace within the Kubernetes cluster to deploy into. If this namespace does not exist, it is created. If it exists, Dataproc verifies that another Dataproc VirtualCluster is not installed into it. If not specified, the name of the Dataproc Cluster is used.',
      })
      .exactOptional(),
    kubernetesSoftwareConfig: KubernetesSoftwareConfigSchema.meta({
      description:
        'Optional. The software configuration for this Dataproc cluster running on Kubernetes.',
    }).exactOptional(),
  })
  .meta({ description: 'The configuration for running the Dataproc cluster on Kubernetes.' })

export type KubernetesClusterConfig = z.infer<typeof KubernetesClusterConfigSchema>

export const VirtualClusterConfigSchema = z
  .object({
    auxiliaryServicesConfig: AuxiliaryServicesConfigSchema.meta({
      description: 'Optional. Configuration of auxiliary services used by this cluster.',
    }).exactOptional(),
    kubernetesClusterConfig: KubernetesClusterConfigSchema.meta({
      description: 'Required. The configuration for running the Dataproc cluster on Kubernetes.',
    }).exactOptional(),
    stagingBucket: z
      .string()
      .meta({
        description:
          "Optional. A Cloud Storage bucket used to stage job dependencies, config files, and job driver console output. If you do not specify a staging bucket, Cloud Dataproc will determine a Cloud Storage location (US, ASIA, or EU) for your cluster's staging bucket according to the Compute Engine zone where your cluster is deployed, and then create and manage this project-level, per-location bucket (see Dataproc staging and temp buckets (https://cloud.google.com/dataproc/docs/concepts/configuring-clusters/staging-bucket)). This field requires a Cloud Storage bucket name, not a gs://... URI to a Cloud Storage bucket.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The Dataproc cluster config for a cluster that does not directly control the underlying compute resources, such as a Dataproc-on-GKE cluster (https://cloud.google.com/dataproc/docs/guides/dpgke/dataproc-gke-overview).',
  })

export type VirtualClusterConfig = z.infer<typeof VirtualClusterConfigSchema>

export const ClusterSchema = z
  .object({
    clusterName: z
      .string()
      .meta({
        description:
          'Required. The cluster name, which must be unique within a project. The name must start with a lowercase letter, and can contain up to 51 lowercase letters, numbers, and hyphens. It cannot end with a hyphen. The name of a deleted cluster can be reused.',
      })
      .exactOptional(),
    clusterUuid: z
      .string()
      .meta({
        description:
          'Output only. A cluster UUID (Unique Universal Identifier). Dataproc generates this value when it creates the cluster.',
        readOnly: true,
      })
      .exactOptional(),
    config: ClusterConfigSchema.meta({
      description:
        'Optional. The cluster config for a cluster of Compute Engine Instances. Note that Dataproc may set default values, and values may change when clusters are updated.Exactly one of ClusterConfig or VirtualClusterConfig must be specified.',
    }).exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Optional. The labels to associate with this cluster. Label keys must contain 1 to 63 characters, and must conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt). Label values may be empty, but, if present, must contain 1 to 63 characters, and must conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt). No more than 32 labels can be associated with a cluster.',
      })
      .exactOptional(),
    metrics: ClusterMetricsSchema.meta({
      description:
        'Output only. Contains cluster daemon metrics such as HDFS and YARN stats.Beta Feature: This report is available for testing purposes only. It may be changed before final release.',
      readOnly: true,
    }).exactOptional(),
    projectId: z
      .string()
      .meta({
        description: 'Required. The Google Cloud Platform project ID that the cluster belongs to.',
      })
      .exactOptional(),
    status: ClusterStatusSchema.meta({
      description: 'Output only. Cluster status.',
      readOnly: true,
    }).exactOptional(),
    statusHistory: z
      .array(ClusterStatusSchema)
      .meta({ description: 'Output only. The previous cluster status.', readOnly: true })
      .exactOptional(),
    virtualClusterConfig: VirtualClusterConfigSchema.meta({
      description:
        'Optional. The virtual cluster config is used when creating a Dataproc cluster that does not directly control the underlying compute resources, for example, when creating a Dataproc-on-GKE cluster (https://cloud.google.com/dataproc/docs/guides/dpgke/dataproc-gke-overview). Dataproc may set default values, and values may change when clusters are updated. Exactly one of config or virtual_cluster_config must be specified.',
    }).exactOptional(),
  })
  .meta({
    description: 'Describes the identifying information, config, and status of a Dataproc cluster',
  })

export type Cluster = z.infer<typeof ClusterSchema>

export const ClusterOperationSchema = z
  .object({
    done: z
      .boolean()
      .meta({ description: 'Output only. Indicates the operation is done.', readOnly: true })
      .exactOptional(),
    error: z
      .string()
      .meta({ description: 'Output only. Error, if operation failed.', readOnly: true })
      .exactOptional(),
    operationId: z
      .string()
      .meta({ description: 'Output only. The id of the cluster operation.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'The cluster operation triggered by a workflow.' })

export type ClusterOperation = z.infer<typeof ClusterOperationSchema>

export const ClusterOperationStatusSchema = z
  .object({
    details: z
      .string()
      .meta({
        description: 'Output only. A message containing any operation metadata details.',
        readOnly: true,
      })
      .exactOptional(),
    innerState: z
      .string()
      .meta({
        description: 'Output only. A message containing the detailed operation state.',
        readOnly: true,
      })
      .exactOptional(),
    state: z
      .enum(['UNKNOWN', 'PENDING', 'RUNNING', 'DONE'])
      .meta({
        description: 'Output only. A message containing the operation state.',
        readOnly: true,
      })
      .exactOptional(),
    stateStartTime: z
      .string()
      .meta({ description: 'Output only. The time this state was entered.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'The status of the operation.' })

export type ClusterOperationStatus = z.infer<typeof ClusterOperationStatusSchema>

export const ClusterOperationMetadataSchema = z
  .object({
    childOperationIds: z
      .array(z.string())
      .meta({ description: 'Output only. Child operation ids', readOnly: true })
      .exactOptional(),
    clusterName: z
      .string()
      .meta({ description: 'Output only. Name of the cluster for the operation.', readOnly: true })
      .exactOptional(),
    clusterUuid: z
      .string()
      .meta({ description: 'Output only. Cluster UUID for the operation.', readOnly: true })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'Output only. Short description of operation.', readOnly: true })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({ description: 'Output only. Labels associated with the operation', readOnly: true })
      .exactOptional(),
    operationType: z
      .string()
      .meta({ description: 'Output only. The operation type.', readOnly: true })
      .exactOptional(),
    status: ClusterOperationStatusSchema.meta({
      description: 'Output only. Current operation status.',
      readOnly: true,
    }).exactOptional(),
    statusHistory: z
      .array(ClusterOperationStatusSchema)
      .meta({ description: 'Output only. The previous operation status.', readOnly: true })
      .exactOptional(),
    warnings: z
      .array(z.string())
      .meta({
        description: 'Output only. Errors encountered during operation execution.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Metadata describing the operation.' })

export type ClusterOperationMetadata = z.infer<typeof ClusterOperationMetadataSchema>

export const ClusterSelectorSchema = z
  .object({
    clusterLabels: z
      .record(z.string(), z.string())
      .meta({ description: 'Required. The cluster labels. Cluster must have all labels to match.' })
      .exactOptional(),
    zone: z
      .string()
      .meta({
        description:
          'Optional. The zone where workflow process executes. This parameter does not affect the selection of the cluster.If unspecified, the zone of the first cluster matching the selector is used.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A selector that chooses target cluster for jobs based on metadata.' })

export type ClusterSelector = z.infer<typeof ClusterSelectorSchema>

export const IntervalSchema = z
  .object({
    endTime: z
      .string()
      .meta({
        description:
          'Optional. Exclusive end of the interval.If specified, a Timestamp matching this interval will have to be before the end.',
      })
      .exactOptional(),
    startTime: z
      .string()
      .meta({
        description:
          'Optional. Inclusive start of the interval.If specified, a Timestamp matching this interval will have to be the same or after the start.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a time interval, encoded as a Timestamp start (inclusive) and a Timestamp end (exclusive).The start must be less than or equal to the end. When the start equals the end, the interval is empty (matches no time). When both start and end are unspecified, the interval matches any time.',
  })

export type Interval = z.infer<typeof IntervalSchema>

export const DiagnoseClusterRequestSchema = z
  .object({
    diagnosisInterval: IntervalSchema.meta({
      description:
        'Optional. Time interval in which diagnosis should be carried out on the cluster.',
    }).exactOptional(),
    job: z
      .string()
      .meta({
        description:
          'Optional. DEPRECATED Specifies the job on which diagnosis is to be performed. Format: projects/{project}/regions/{region}/jobs/{job}',
      })
      .exactOptional(),
    jobs: z
      .array(z.string())
      .meta({
        description:
          'Optional. Specifies a list of jobs on which diagnosis is to be performed. Format: projects/{project}/regions/{region}/jobs/{job}',
      })
      .exactOptional(),
    yarnApplicationId: z
      .string()
      .meta({
        description:
          'Optional. DEPRECATED Specifies the yarn application on which diagnosis is to be performed.',
      })
      .exactOptional(),
    yarnApplicationIds: z
      .array(z.string())
      .meta({
        description:
          'Optional. Specifies a list of yarn applications on which diagnosis is to be performed.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A request to collect cluster diagnostic information.' })

export type DiagnoseClusterRequest = z.infer<typeof DiagnoseClusterRequestSchema>

export const DiagnoseClusterResultsSchema = z
  .object({
    outputUri: z
      .string()
      .meta({
        description:
          'Output only. The Cloud Storage URI of the diagnostic output. The output report is a plain text file with a summary of collected diagnostics.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'The location of diagnostic output.' })

export type DiagnoseClusterResults = z.infer<typeof DiagnoseClusterResultsSchema>

export const DriverSchedulingConfigSchema = z
  .object({
    memoryMb: z
      .int32()
      .meta({ description: 'Required. The amount of memory in MB the driver is requesting.' })
      .exactOptional(),
    vcores: z
      .int32()
      .meta({ description: 'Required. The number of vCPUs the driver is requesting.' })
      .exactOptional(),
  })
  .meta({ description: 'Driver scheduling configuration.' })

export type DriverSchedulingConfig = z.infer<typeof DriverSchedulingConfigSchema>

export const EmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); } ',
  })

export type Empty = z.infer<typeof EmptySchema>

export const GetPolicyOptionsSchema = z
  .object({
    requestedPolicyVersion: z
      .int32()
      .meta({
        description:
          'Optional. The maximum policy version that will be used to format the policy.Valid values are 0, 1, and 3. Requests specifying an invalid value will be rejected.Requests for policies with any conditional role bindings must specify version 3. Policies with no conditional role bindings may specify any valid value or leave the field unset.The policy in the response might use the policy version that you specified, or it might use a lower policy version. For example, if you specify version 3, but the policy has no conditional role bindings, the response uses version 1.To learn which resources support conditions in their IAM policies, see the IAM documentation (https://cloud.google.com/iam/help/conditions/resource-policies).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Encapsulates settings provided to GetIamPolicy.' })

export type GetPolicyOptions = z.infer<typeof GetPolicyOptionsSchema>

export const GetIamPolicyRequestSchema = z
  .object({
    options: GetPolicyOptionsSchema.meta({
      description: 'OPTIONAL: A GetPolicyOptions object for specifying options to GetIamPolicy.',
    }).exactOptional(),
  })
  .meta({ description: 'Request message for GetIamPolicy method.' })

export type GetIamPolicyRequest = z.infer<typeof GetIamPolicyRequestSchema>

export const LoggingConfigSchema = z
  .object({
    driverLogLevels: z
      .record(
        z.string(),
        z.enum([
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
      )
      .meta({
        description:
          "The per-package log levels for the driver. This may include \"root\" package name to configure rootLogger. Examples: 'com.google = FATAL', 'root = INFO', 'org.apache = DEBUG'",
      })
      .exactOptional(),
  })
  .meta({ description: 'The runtime logging config of the job.' })

export type LoggingConfig = z.infer<typeof LoggingConfigSchema>

export const HadoopJobSchema = z
  .object({
    archiveUris: z
      .array(z.string())
      .meta({
        description:
          'Optional. HCFS URIs of archives to be extracted in the working directory of Hadoop drivers and tasks. Supported file types: .jar, .tar, .tar.gz, .tgz, or .zip.',
      })
      .exactOptional(),
    args: z
      .array(z.string())
      .meta({
        description:
          'Optional. The arguments to pass to the driver. Do not include arguments, such as -libjars or -Dfoo=bar, that can be set as job properties, since a collision may occur that causes an incorrect job submission.',
      })
      .exactOptional(),
    fileUris: z
      .array(z.string())
      .meta({
        description:
          'Optional. HCFS (Hadoop Compatible Filesystem) URIs of files to be copied to the working directory of Hadoop drivers and distributed tasks. Useful for naively parallel tasks.',
      })
      .exactOptional(),
    jarFileUris: z
      .array(z.string())
      .meta({
        description:
          'Optional. Jar file URIs to add to the CLASSPATHs of the Hadoop driver and tasks.',
      })
      .exactOptional(),
    loggingConfig: LoggingConfigSchema.meta({
      description: 'Optional. The runtime log config for job execution.',
    }).exactOptional(),
    mainClass: z
      .string()
      .meta({
        description:
          "The name of the driver's main class. The jar file containing the class must be in the default CLASSPATH or specified in jar_file_uris.",
      })
      .exactOptional(),
    mainJarFileUri: z
      .string()
      .meta({
        description:
          "The HCFS URI of the jar file containing the main class. Examples: 'gs://foo-bucket/analytics-binaries/extract-useful-metrics-mr.jar' 'hdfs:/tmp/test-samples/custom-wordcount.jar' 'file:///home/usr/lib/hadoop-mapreduce/hadoop-mapreduce-examples.jar'",
      })
      .exactOptional(),
    properties: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Optional. A mapping of property names to values, used to configure Hadoop. Properties that conflict with values set by the Dataproc API may be overwritten. Can include properties set in /etc/hadoop/conf/*-site and classes in user code.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A Dataproc job for running Apache Hadoop MapReduce (https://hadoop.apache.org/docs/current/hadoop-mapreduce-client/hadoop-mapreduce-client-core/MapReduceTutorial.html) jobs on Apache Hadoop YARN (https://hadoop.apache.org/docs/r2.7.1/hadoop-yarn/hadoop-yarn-site/YARN.html).',
  })

export type HadoopJob = z.infer<typeof HadoopJobSchema>

export const QueryListSchema = z
  .object({
    queries: z
      .array(z.string())
      .meta({
        description:
          'Required. The queries to execute. You do not need to end a query expression with a semicolon. Multiple queries can be specified in one string by separating each with a semicolon. Here is an example of a Dataproc API snippet that uses a QueryList to specify a HiveJob: "hiveJob": { "queryList": { "queries": [ "query1", "query2", "query3;query4", ] } } ',
      })
      .exactOptional(),
  })
  .meta({ description: 'A list of queries to run on a cluster.' })

export type QueryList = z.infer<typeof QueryListSchema>

export const HiveJobSchema = z
  .object({
    continueOnFailure: z
      .boolean()
      .meta({
        description:
          'Optional. Whether to continue executing queries if a query fails. The default value is false. Setting to true can be useful when executing independent parallel queries.',
      })
      .exactOptional(),
    jarFileUris: z
      .array(z.string())
      .meta({
        description:
          'Optional. HCFS URIs of jar files to add to the CLASSPATH of the Hive server and Hadoop MapReduce (MR) tasks. Can contain Hive SerDes and UDFs.',
      })
      .exactOptional(),
    properties: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Optional. A mapping of property names and values, used to configure Hive. Properties that conflict with values set by the Dataproc API may be overwritten. Can include properties set in /etc/hadoop/conf/*-site.xml, /etc/hive/conf/hive-site.xml, and classes in user code.',
      })
      .exactOptional(),
    queryFileUri: z
      .string()
      .meta({ description: 'The HCFS URI of the script that contains Hive queries.' })
      .exactOptional(),
    queryList: QueryListSchema.meta({ description: 'A list of queries.' }).exactOptional(),
    scriptVariables: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Optional. Mapping of query variable names to values (equivalent to the Hive command: SET name="value";).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A Dataproc job for running Apache Hive (https://hive.apache.org/) queries on YARN.',
  })

export type HiveJob = z.infer<typeof HiveJobSchema>

export const InjectCredentialsRequestSchema = z
  .object({
    clusterUuid: z.string().meta({ description: 'Required. The cluster UUID.' }).exactOptional(),
    credentialsCiphertext: z
      .string()
      .meta({
        description:
          'Required. The encrypted credentials being injected in to the cluster.The client is responsible for encrypting the credentials in a way that is supported by the cluster.A wrapped value is used here so that the actual contents of the encrypted credentials are not written to audit logs.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A request to inject credentials into a cluster.' })

export type InjectCredentialsRequest = z.infer<typeof InjectCredentialsRequestSchema>

export const InstantiateWorkflowTemplateRequestSchema = z
  .object({
    parameters: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Optional. Map from parameter names to values that should be used for those parameters. Values may not exceed 1000 characters.',
      })
      .exactOptional(),
    requestId: z
      .string()
      .meta({
        description:
          'Optional. A tag that prevents multiple concurrent workflow instances with the same tag from running. This mitigates risk of concurrent instances started due to retries.It is recommended to always set this value to a UUID (https://en.wikipedia.org/wiki/Universally_unique_identifier).The tag must contain only letters (a-z, A-Z), numbers (0-9), underscores (_), and hyphens (-). The maximum length is 40 characters.',
      })
      .exactOptional(),
    version: z
      .int32()
      .meta({
        description:
          'Optional. The version of workflow template to instantiate. If specified, the workflow will be instantiated only if the current version of the workflow template has the supplied version.This option cannot be used to instantiate a previous version of workflow template.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A request to instantiate a workflow template.' })

export type InstantiateWorkflowTemplateRequest = z.infer<
  typeof InstantiateWorkflowTemplateRequestSchema
>

export const PigJobSchema = z
  .object({
    continueOnFailure: z
      .boolean()
      .meta({
        description:
          'Optional. Whether to continue executing queries if a query fails. The default value is false. Setting to true can be useful when executing independent parallel queries.',
      })
      .exactOptional(),
    jarFileUris: z
      .array(z.string())
      .meta({
        description:
          'Optional. HCFS URIs of jar files to add to the CLASSPATH of the Pig Client and Hadoop MapReduce (MR) tasks. Can contain Pig UDFs.',
      })
      .exactOptional(),
    loggingConfig: LoggingConfigSchema.meta({
      description: 'Optional. The runtime log config for job execution.',
    }).exactOptional(),
    properties: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Optional. A mapping of property names to values, used to configure Pig. Properties that conflict with values set by the Dataproc API may be overwritten. Can include properties set in /etc/hadoop/conf/*-site.xml, /etc/pig/conf/pig.properties, and classes in user code.',
      })
      .exactOptional(),
    queryFileUri: z
      .string()
      .meta({ description: 'The HCFS URI of the script that contains the Pig queries.' })
      .exactOptional(),
    queryList: QueryListSchema.meta({ description: 'A list of queries.' }).exactOptional(),
    scriptVariables: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Optional. Mapping of query variable names to values (equivalent to the Pig command: name=[value]).',
      })
      .exactOptional(),
  })
  .meta({
    description: 'A Dataproc job for running Apache Pig (https://pig.apache.org/) queries on YARN.',
  })

export type PigJob = z.infer<typeof PigJobSchema>

export const JobPlacementSchema = z
  .object({
    clusterLabels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Optional. Cluster labels to identify a cluster where the job will be submitted.',
      })
      .exactOptional(),
    clusterName: z
      .string()
      .meta({ description: 'Required. The name of the cluster where the job will be submitted.' })
      .exactOptional(),
    clusterUuid: z
      .string()
      .meta({
        description:
          'Output only. A cluster UUID generated by the Dataproc service when the job is submitted.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Dataproc job config.' })

export type JobPlacement = z.infer<typeof JobPlacementSchema>

export const PrestoJobSchema = z
  .object({
    clientTags: z
      .array(z.string())
      .meta({ description: 'Optional. Presto client tags to attach to this query' })
      .exactOptional(),
    continueOnFailure: z
      .boolean()
      .meta({
        description:
          'Optional. Whether to continue executing queries if a query fails. The default value is false. Setting to true can be useful when executing independent parallel queries.',
      })
      .exactOptional(),
    loggingConfig: LoggingConfigSchema.meta({
      description: 'Optional. The runtime log config for job execution.',
    }).exactOptional(),
    outputFormat: z
      .string()
      .meta({
        description:
          'Optional. The format in which query output will be displayed. See the Presto documentation for supported output formats',
      })
      .exactOptional(),
    properties: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Optional. A mapping of property names to values. Used to set Presto session properties (https://prestodb.io/docs/current/sql/set-session.html) Equivalent to using the --session flag in the Presto CLI',
      })
      .exactOptional(),
    queryFileUri: z
      .string()
      .meta({ description: 'The HCFS URI of the script that contains SQL queries.' })
      .exactOptional(),
    queryList: QueryListSchema.meta({ description: 'A list of queries.' }).exactOptional(),
  })
  .meta({
    description:
      'A Dataproc job for running Presto (https://prestosql.io/) queries. IMPORTANT: The Dataproc Presto Optional Component (https://cloud.google.com/dataproc/docs/concepts/components/presto) must be enabled when the cluster is created to submit a Presto job to the cluster.',
  })

export type PrestoJob = z.infer<typeof PrestoJobSchema>

export const PySparkJobSchema = z
  .object({
    archiveUris: z
      .array(z.string())
      .meta({
        description:
          'Optional. HCFS URIs of archives to be extracted into the working directory of each executor. Supported file types: .jar, .tar, .tar.gz, .tgz, and .zip.',
      })
      .exactOptional(),
    args: z
      .array(z.string())
      .meta({
        description:
          'Optional. The arguments to pass to the driver. Do not include arguments, such as --conf, that can be set as job properties, since a collision may occur that causes an incorrect job submission.',
      })
      .exactOptional(),
    fileUris: z
      .array(z.string())
      .meta({
        description:
          'Optional. HCFS URIs of files to be placed in the working directory of each executor. Useful for naively parallel tasks.',
      })
      .exactOptional(),
    jarFileUris: z
      .array(z.string())
      .meta({
        description:
          'Optional. HCFS URIs of jar files to add to the CLASSPATHs of the Python driver and tasks.',
      })
      .exactOptional(),
    loggingConfig: LoggingConfigSchema.meta({
      description: 'Optional. The runtime log config for job execution.',
    }).exactOptional(),
    mainPythonFileUri: z
      .string()
      .meta({
        description:
          'Required. The HCFS URI of the main Python file to use as the driver. Must be a .py file.',
      })
      .exactOptional(),
    properties: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Optional. A mapping of property names to values, used to configure PySpark. Properties that conflict with values set by the Dataproc API may be overwritten. Can include properties set in /etc/spark/conf/spark-defaults.conf and classes in user code.',
      })
      .exactOptional(),
    pythonFileUris: z
      .array(z.string())
      .meta({
        description:
          'Optional. HCFS file URIs of Python files to pass to the PySpark framework. Supported file types: .py, .egg, and .zip.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A Dataproc job for running Apache PySpark (https://spark.apache.org/docs/0.9.0/python-programming-guide.html) applications on YARN.',
  })

export type PySparkJob = z.infer<typeof PySparkJobSchema>

export const JobReferenceSchema = z
  .object({
    jobId: z
      .string()
      .meta({
        description:
          'Optional. The job ID, which must be unique within the project.The ID must contain only letters (a-z, A-Z), numbers (0-9), underscores (_), or hyphens (-). The maximum length is 100 characters.If not specified by the caller, the job ID will be provided by the server.',
      })
      .exactOptional(),
    projectId: z
      .string()
      .meta({
        description:
          'Optional. The ID of the Google Cloud Platform project that the job belongs to. If specified, must match the request project ID.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Encapsulates the full scoping used to reference a job.' })

export type JobReference = z.infer<typeof JobReferenceSchema>

export const JobSchedulingSchema = z
  .object({
    maxFailuresPerHour: z
      .int32()
      .meta({
        description:
          'Optional. Maximum number of times per hour a driver may be restarted as a result of driver exiting with non-zero code before job is reported failed.A job may be reported as thrashing if the driver exits with a non-zero code four times within a 10-minute window.Maximum value is 10.Note: This restartable job option is not supported in Dataproc workflow templates (https://cloud.google.com/dataproc/docs/concepts/workflows/using-workflows#adding_jobs_to_a_template).',
      })
      .exactOptional(),
    maxFailuresTotal: z
      .int32()
      .meta({
        description:
          'Optional. Maximum total number of times a driver may be restarted as a result of the driver exiting with a non-zero code. After the maximum number is reached, the job will be reported as failed.Maximum value is 240.Note: Currently, this restartable job option is not supported in Dataproc workflow templates (https://cloud.google.com/dataproc/docs/concepts/workflows/using-workflows#adding_jobs_to_a_template).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Job scheduling options.' })

export type JobScheduling = z.infer<typeof JobSchedulingSchema>

export const SparkJobSchema = z
  .object({
    archiveUris: z
      .array(z.string())
      .meta({
        description:
          'Optional. HCFS URIs of archives to be extracted into the working directory of each executor. Supported file types: .jar, .tar, .tar.gz, .tgz, and .zip.',
      })
      .exactOptional(),
    args: z
      .array(z.string())
      .meta({
        description:
          'Optional. The arguments to pass to the driver. Do not include arguments, such as --conf, that can be set as job properties, since a collision may occur that causes an incorrect job submission.',
      })
      .exactOptional(),
    fileUris: z
      .array(z.string())
      .meta({
        description:
          'Optional. HCFS URIs of files to be placed in the working directory of each executor. Useful for naively parallel tasks.',
      })
      .exactOptional(),
    jarFileUris: z
      .array(z.string())
      .meta({
        description:
          'Optional. HCFS URIs of jar files to add to the CLASSPATHs of the Spark driver and tasks.',
      })
      .exactOptional(),
    loggingConfig: LoggingConfigSchema.meta({
      description: 'Optional. The runtime log config for job execution.',
    }).exactOptional(),
    mainClass: z
      .string()
      .meta({
        description:
          "The name of the driver's main class. The jar file that contains the class must be in the default CLASSPATH or specified in jar_file_uris.",
      })
      .exactOptional(),
    mainJarFileUri: z
      .string()
      .meta({ description: 'The HCFS URI of the jar file that contains the main class.' })
      .exactOptional(),
    properties: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Optional. A mapping of property names to values, used to configure Spark. Properties that conflict with values set by the Dataproc API may be overwritten. Can include properties set in /etc/spark/conf/spark-defaults.conf and classes in user code.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A Dataproc job for running Apache Spark (https://spark.apache.org/) applications on YARN.',
  })

export type SparkJob = z.infer<typeof SparkJobSchema>

export const SparkRJobSchema = z
  .object({
    archiveUris: z
      .array(z.string())
      .meta({
        description:
          'Optional. HCFS URIs of archives to be extracted into the working directory of each executor. Supported file types: .jar, .tar, .tar.gz, .tgz, and .zip.',
      })
      .exactOptional(),
    args: z
      .array(z.string())
      .meta({
        description:
          'Optional. The arguments to pass to the driver. Do not include arguments, such as --conf, that can be set as job properties, since a collision may occur that causes an incorrect job submission.',
      })
      .exactOptional(),
    fileUris: z
      .array(z.string())
      .meta({
        description:
          'Optional. HCFS URIs of files to be placed in the working directory of each executor. Useful for naively parallel tasks.',
      })
      .exactOptional(),
    loggingConfig: LoggingConfigSchema.meta({
      description: 'Optional. The runtime log config for job execution.',
    }).exactOptional(),
    mainRFileUri: z
      .string()
      .meta({
        description:
          'Required. The HCFS URI of the main R file to use as the driver. Must be a .R file.',
      })
      .exactOptional(),
    properties: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Optional. A mapping of property names to values, used to configure SparkR. Properties that conflict with values set by the Dataproc API may be overwritten. Can include properties set in /etc/spark/conf/spark-defaults.conf and classes in user code.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A Dataproc job for running Apache SparkR (https://spark.apache.org/docs/latest/sparkr.html) applications on YARN.',
  })

export type SparkRJob = z.infer<typeof SparkRJobSchema>

export const SparkSqlJobSchema = z
  .object({
    jarFileUris: z
      .array(z.string())
      .meta({ description: 'Optional. HCFS URIs of jar files to be added to the Spark CLASSPATH.' })
      .exactOptional(),
    loggingConfig: LoggingConfigSchema.meta({
      description: 'Optional. The runtime log config for job execution.',
    }).exactOptional(),
    properties: z
      .record(z.string(), z.string())
      .meta({
        description:
          "Optional. A mapping of property names to values, used to configure Spark SQL's SparkConf. Properties that conflict with values set by the Dataproc API may be overwritten.",
      })
      .exactOptional(),
    queryFileUri: z
      .string()
      .meta({ description: 'The HCFS URI of the script that contains SQL queries.' })
      .exactOptional(),
    queryList: QueryListSchema.meta({ description: 'A list of queries.' }).exactOptional(),
    scriptVariables: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Optional. Mapping of query variable names to values (equivalent to the Spark SQL command: SET name="value";).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A Dataproc job for running Apache Spark SQL (https://spark.apache.org/sql/) queries.',
  })

export type SparkSqlJob = z.infer<typeof SparkSqlJobSchema>

export const JobStatusSchema = z
  .object({
    details: z
      .string()
      .meta({
        description:
          'Optional. Output only. Job state details, such as an error description if the state is ERROR.',
        readOnly: true,
      })
      .exactOptional(),
    state: z
      .enum([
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
      ])
      .meta({
        description: 'Output only. A state message specifying the overall job state.',
        readOnly: true,
      })
      .exactOptional(),
    stateStartTime: z
      .string()
      .meta({ description: 'Output only. The time when this state was entered.', readOnly: true })
      .exactOptional(),
    substate: z
      .enum(['UNSPECIFIED', 'SUBMITTED', 'QUEUED', 'STALE_STATUS'])
      .meta({
        description:
          'Output only. Additional state information, which includes status reported by the agent.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Dataproc job status.' })

export type JobStatus = z.infer<typeof JobStatusSchema>

export const TrinoJobSchema = z
  .object({
    clientTags: z
      .array(z.string())
      .meta({ description: 'Optional. Trino client tags to attach to this query' })
      .exactOptional(),
    continueOnFailure: z
      .boolean()
      .meta({
        description:
          'Optional. Whether to continue executing queries if a query fails. The default value is false. Setting to true can be useful when executing independent parallel queries.',
      })
      .exactOptional(),
    loggingConfig: LoggingConfigSchema.meta({
      description: 'Optional. The runtime log config for job execution.',
    }).exactOptional(),
    outputFormat: z
      .string()
      .meta({
        description:
          'Optional. The format in which query output will be displayed. See the Trino documentation for supported output formats',
      })
      .exactOptional(),
    properties: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Optional. A mapping of property names to values. Used to set Trino session properties (https://trino.io/docs/current/sql/set-session.html) Equivalent to using the --session flag in the Trino CLI',
      })
      .exactOptional(),
    queryFileUri: z
      .string()
      .meta({ description: 'The HCFS URI of the script that contains SQL queries.' })
      .exactOptional(),
    queryList: QueryListSchema.meta({ description: 'A list of queries.' }).exactOptional(),
  })
  .meta({
    description:
      'A Dataproc job for running Trino (https://trino.io/) queries. IMPORTANT: The Dataproc Trino Optional Component (https://cloud.google.com/dataproc/docs/concepts/components/trino) must be enabled when the cluster is created to submit a Trino job to the cluster.',
  })

export type TrinoJob = z.infer<typeof TrinoJobSchema>

export const YarnApplicationSchema = z
  .object({
    name: z.string().meta({ description: 'Required. The application name.' }).exactOptional(),
    progress: z
      .float32()
      .meta({ description: 'Required. The numerical progress of the application, from 1 to 100.' })
      .exactOptional(),
    state: z
      .enum([
        'STATE_UNSPECIFIED',
        'NEW',
        'NEW_SAVING',
        'SUBMITTED',
        'ACCEPTED',
        'RUNNING',
        'FINISHED',
        'FAILED',
        'KILLED',
      ])
      .meta({ description: 'Required. The application state.' })
      .exactOptional(),
    trackingUrl: z
      .string()
      .meta({
        description:
          'Optional. The HTTP URL of the ApplicationMaster, HistoryServer, or TimelineServer that provides application-specific information. The URL uses the internal hostname, and requires a proxy server for resolution and, possibly, access.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A YARN application created by a job. Application information is a subset of org.apache.hadoop.yarn.proto.YarnProtos.ApplicationReportProto.Beta Feature: This report is available for testing purposes only. It may be changed before final release.',
  })

export type YarnApplication = z.infer<typeof YarnApplicationSchema>

export const JobSchema = z
  .object({
    done: z
      .boolean()
      .meta({
        description:
          'Output only. Indicates whether the job is completed. If the value is false, the job is still in progress. If true, the job is completed, and status.state field will indicate if it was successful, failed, or cancelled.',
        readOnly: true,
      })
      .exactOptional(),
    driverControlFilesUri: z
      .string()
      .meta({
        description:
          'Output only. If present, the location of miscellaneous control files which may be used as part of job setup and handling. If not present, control files may be placed in the same location as driver_output_uri.',
        readOnly: true,
      })
      .exactOptional(),
    driverOutputResourceUri: z
      .string()
      .meta({
        description:
          "Output only. A URI pointing to the location of the stdout of the job's driver program.",
        readOnly: true,
      })
      .exactOptional(),
    driverSchedulingConfig: DriverSchedulingConfigSchema.meta({
      description: 'Optional. Driver scheduling configuration.',
    }).exactOptional(),
    hadoopJob: HadoopJobSchema.meta({
      description: 'Optional. Job is a Hadoop job.',
    }).exactOptional(),
    hiveJob: HiveJobSchema.meta({ description: 'Optional. Job is a Hive job.' }).exactOptional(),
    jobUuid: z
      .string()
      .meta({
        description:
          'Output only. A UUID that uniquely identifies a job within the project over time. This is in contrast to a user-settable reference.job_id that may be reused over time.',
        readOnly: true,
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Optional. The labels to associate with this job. Label keys must contain 1 to 63 characters, and must conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt). Label values may be empty, but, if present, must contain 1 to 63 characters, and must conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt). No more than 32 labels can be associated with a job.',
      })
      .exactOptional(),
    pigJob: PigJobSchema.meta({ description: 'Optional. Job is a Pig job.' }).exactOptional(),
    placement: JobPlacementSchema.meta({
      description: 'Required. Job information, including how, when, and where to run the job.',
    }).exactOptional(),
    prestoJob: PrestoJobSchema.meta({
      description: 'Optional. Job is a Presto job.',
    }).exactOptional(),
    pysparkJob: PySparkJobSchema.meta({
      description: 'Optional. Job is a PySpark job.',
    }).exactOptional(),
    reference: JobReferenceSchema.meta({
      description:
        'Optional. The fully qualified reference to the job, which can be used to obtain the equivalent REST path of the job resource. If this property is not specified when a job is created, the server generates a job_id.',
    }).exactOptional(),
    scheduling: JobSchedulingSchema.meta({
      description: 'Optional. Job scheduling configuration.',
    }).exactOptional(),
    sparkJob: SparkJobSchema.meta({ description: 'Optional. Job is a Spark job.' }).exactOptional(),
    sparkRJob: SparkRJobSchema.meta({
      description: 'Optional. Job is a SparkR job.',
    }).exactOptional(),
    sparkSqlJob: SparkSqlJobSchema.meta({
      description: 'Optional. Job is a SparkSql job.',
    }).exactOptional(),
    status: JobStatusSchema.meta({
      description:
        'Output only. The job status. Additional application-specific status information may be contained in the type_job and yarn_applications fields.',
      readOnly: true,
    }).exactOptional(),
    statusHistory: z
      .array(JobStatusSchema)
      .meta({ description: 'Output only. The previous job status.', readOnly: true })
      .exactOptional(),
    trinoJob: TrinoJobSchema.meta({ description: 'Optional. Job is a Trino job.' }).exactOptional(),
    yarnApplications: z
      .array(YarnApplicationSchema)
      .meta({
        description:
          'Output only. The collection of YARN applications spun up by this job.Beta Feature: This report is available for testing purposes only. It may be changed before final release.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'A Dataproc job resource.' })

export type Job = z.infer<typeof JobSchema>

export const JobMetadataSchema = z
  .object({
    jobId: z
      .string()
      .meta({ description: 'Output only. The job id.', readOnly: true })
      .exactOptional(),
    operationType: z
      .string()
      .meta({ description: 'Output only. Operation type.', readOnly: true })
      .exactOptional(),
    startTime: z
      .string()
      .meta({ description: 'Output only. Job submission time.', readOnly: true })
      .exactOptional(),
    status: JobStatusSchema.meta({
      description: 'Output only. Most recent job status.',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({ description: 'Job Operation metadata.' })

export type JobMetadata = z.infer<typeof JobMetadataSchema>

export const ListAutoscalingPoliciesResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'Output only. This token is included in the response if there are more results to fetch.',
        readOnly: true,
      })
      .exactOptional(),
    policies: z
      .array(AutoscalingPolicySchema)
      .meta({ description: 'Output only. Autoscaling policies list.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A response to a request to list autoscaling policies in a project.' })

export type ListAutoscalingPoliciesResponse = z.infer<typeof ListAutoscalingPoliciesResponseSchema>

export const ListBatchesResponseSchema = z
  .object({
    batches: z
      .array(BatchSchema)
      .meta({ description: 'The batches from the specified collection.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token, which can be sent as page_token to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A list of batch workloads.' })

export type ListBatchesResponse = z.infer<typeof ListBatchesResponseSchema>

export const ListClustersResponseSchema = z
  .object({
    clusters: z
      .array(ClusterSchema)
      .meta({ description: 'Output only. The clusters in the project.', readOnly: true })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Output only. This token is included in the response if there are more results to fetch. To fetch additional results, provide this value as the page_token in a subsequent ListClustersRequest.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'The list of all clusters in a project.' })

export type ListClustersResponse = z.infer<typeof ListClustersResponseSchema>

export const ListJobsResponseSchema = z
  .object({
    jobs: z
      .array(JobSchema)
      .meta({ description: 'Output only. Jobs list.', readOnly: true })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Optional. This token is included in the response if there are more results to fetch. To fetch additional results, provide this value as the page_token in a subsequent ListJobsRequest.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A list of jobs in a project.' })

export type ListJobsResponse = z.infer<typeof ListJobsResponseSchema>

export const StatusSchema = z
  .object({
    code: z
      .int32()
      .meta({ description: 'The status code, which should be an enum value of google.rpc.Code.' })
      .exactOptional(),
    details: z
      .array(
        z.record(
          z.string(),
          z
            .any()
            .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
        ),
      )
      .meta({
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The Status type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by gRPC (https://github.com/grpc). Each Status message contains three pieces of data: error code, error message, and error details.You can find out more about this error model and how to work with it in the API Design Guide (https://cloud.google.com/apis/design/errors).',
  })

export type Status = z.infer<typeof StatusSchema>

export const OperationSchema = z
  .object({
    done: z
      .boolean()
      .meta({
        description:
          'If the value is false, it means the operation is still in progress. If true, the operation is completed, and either error or response is available.',
      })
      .exactOptional(),
    error: StatusSchema.meta({
      description: 'The error result of the operation in case of failure or cancellation.',
    }).exactOptional(),
    metadata: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the name should be a resource name ending with operations/{unique_id}.',
      })
      .exactOptional(),
    response: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'The normal response of the operation in case of success. If the original method returns no data on success, such as Delete, the response is google.protobuf.Empty. If the original method is standard Get/Create/Update, the response should be the resource. For other methods, the response should have the type XxxResponse, where Xxx is the original method name. For example, if the original method name is TakeSnapshot(), the inferred response type is TakeSnapshotResponse.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  })

export type Operation = z.infer<typeof OperationSchema>

export const ListOperationsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'The standard List next-page token.' })
      .exactOptional(),
    operations: z
      .array(OperationSchema)
      .meta({
        description: 'A list of operations that matches the specified filter in the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for Operations.ListOperations.' })

export type ListOperationsResponse = z.infer<typeof ListOperationsResponseSchema>

export const OrderedJobSchema = z
  .object({
    hadoopJob: HadoopJobSchema.meta({
      description: 'Optional. Job is a Hadoop job.',
    }).exactOptional(),
    hiveJob: HiveJobSchema.meta({ description: 'Optional. Job is a Hive job.' }).exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Optional. The labels to associate with this job.Label keys must be between 1 and 63 characters long, and must conform to the following regular expression: \\p{Ll}\\p{Lo}{0,62}Label values must be between 1 and 63 characters long, and must conform to the following regular expression: \\p{Ll}\\p{Lo}\\p{N}_-{0,63}No more than 32 labels can be associated with a given job.',
      })
      .exactOptional(),
    pigJob: PigJobSchema.meta({ description: 'Optional. Job is a Pig job.' }).exactOptional(),
    prerequisiteStepIds: z
      .array(z.string())
      .meta({
        description:
          'Optional. The optional list of prerequisite job step_ids. If not specified, the job will start at the beginning of workflow.',
      })
      .exactOptional(),
    prestoJob: PrestoJobSchema.meta({
      description: 'Optional. Job is a Presto job.',
    }).exactOptional(),
    pysparkJob: PySparkJobSchema.meta({
      description: 'Optional. Job is a PySpark job.',
    }).exactOptional(),
    scheduling: JobSchedulingSchema.meta({
      description: 'Optional. Job scheduling configuration.',
    }).exactOptional(),
    sparkJob: SparkJobSchema.meta({ description: 'Optional. Job is a Spark job.' }).exactOptional(),
    sparkRJob: SparkRJobSchema.meta({
      description: 'Optional. Job is a SparkR job.',
    }).exactOptional(),
    sparkSqlJob: SparkSqlJobSchema.meta({
      description: 'Optional. Job is a SparkSql job.',
    }).exactOptional(),
    stepId: z
      .string()
      .meta({
        description:
          'Required. The step id. The id must be unique among all jobs within the template.The step id is used as prefix for job id, as job goog-dataproc-workflow-step-id label, and in prerequisiteStepIds field from other steps.The id must contain only letters (a-z, A-Z), numbers (0-9), underscores (_), and hyphens (-). Cannot begin or end with underscore or hyphen. Must consist of between 3 and 50 characters.',
      })
      .exactOptional(),
    trinoJob: TrinoJobSchema.meta({ description: 'Optional. Job is a Trino job.' }).exactOptional(),
  })
  .meta({ description: 'A job executed by the workflow.' })

export type OrderedJob = z.infer<typeof OrderedJobSchema>

export const RegexValidationSchema = z
  .object({
    regexes: z
      .array(z.string())
      .meta({
        description:
          "Required. RE2 regular expressions used to validate the parameter's value. The value must match the regex in its entirety (substring matches are not sufficient).",
      })
      .exactOptional(),
  })
  .meta({ description: 'Validation based on regular expressions.' })

export type RegexValidation = z.infer<typeof RegexValidationSchema>

export const ValueValidationSchema = z
  .object({
    values: z
      .array(z.string())
      .meta({ description: 'Required. List of allowed values for the parameter.' })
      .exactOptional(),
  })
  .meta({ description: 'Validation based on a list of allowed values.' })

export type ValueValidation = z.infer<typeof ValueValidationSchema>

export const ParameterValidationSchema = z
  .object({
    regex: RegexValidationSchema.meta({
      description: 'Validation based on regular expressions.',
    }).exactOptional(),
    values: ValueValidationSchema.meta({
      description: 'Validation based on a list of allowed values.',
    }).exactOptional(),
  })
  .meta({ description: 'Configuration for parameter validation.' })

export type ParameterValidation = z.infer<typeof ParameterValidationSchema>

export const TemplateParameterSchema = z
  .object({
    description: z
      .string()
      .meta({
        description:
          'Optional. Brief description of the parameter. Must not exceed 1024 characters.',
      })
      .exactOptional(),
    fields: z
      .array(z.string())
      .meta({
        description:
          "Required. Paths to all fields that the parameter replaces. A field is allowed to appear in at most one parameter's list of field paths.A field path is similar in syntax to a google.protobuf.FieldMask. For example, a field path that references the zone field of a workflow template's cluster selector would be specified as placement.clusterSelector.zone.Also, field paths can reference fields using the following syntax: Values in maps can be referenced by key: labels'key' placement.clusterSelector.clusterLabels'key' placement.managedCluster.labels'key' placement.clusterSelector.clusterLabels'key' jobs'step-id'.labels'key' Jobs in the jobs list can be referenced by step-id: jobs'step-id'.hadoopJob.mainJarFileUri jobs'step-id'.hiveJob.queryFileUri jobs'step-id'.pySparkJob.mainPythonFileUri jobs'step-id'.hadoopJob.jarFileUris0 jobs'step-id'.hadoopJob.archiveUris0 jobs'step-id'.hadoopJob.fileUris0 jobs'step-id'.pySparkJob.pythonFileUris0 Items in repeated fields can be referenced by a zero-based index: jobs'step-id'.sparkJob.args0 Other examples: jobs'step-id'.hadoopJob.properties'key' jobs'step-id'.hadoopJob.args0 jobs'step-id'.hiveJob.scriptVariables'key' jobs'step-id'.hadoopJob.mainJarFileUri placement.clusterSelector.zoneIt may not be possible to parameterize maps and repeated fields in their entirety since only individual map values and individual items in repeated fields can be referenced. For example, the following field paths are invalid: placement.clusterSelector.clusterLabels jobs'step-id'.sparkJob.args",
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Required. Parameter name. The parameter name is used as the key, and paired with the parameter value, which are passed to the template when the template is instantiated. The name must contain only capital letters (A-Z), numbers (0-9), and underscores (_), and must not start with a number. The maximum length is 40 characters.',
      })
      .exactOptional(),
    validation: ParameterValidationSchema.meta({
      description: "Optional. Validation rules to be applied to this parameter's value.",
    }).exactOptional(),
  })
  .meta({
    description:
      'A configurable parameter that replaces one or more fields in the template. Parameterizable fields: - Labels - File uris - Job properties - Job arguments - Script variables - Main class (in HadoopJob and SparkJob) - Zone (in ClusterSelector)',
  })

export type TemplateParameter = z.infer<typeof TemplateParameterSchema>

export const ManagedClusterSchema = z
  .object({
    clusterName: z
      .string()
      .meta({
        description:
          'Required. The cluster name prefix. A unique cluster name will be formed by appending a random suffix.The name must contain only lower-case letters (a-z), numbers (0-9), and hyphens (-). Must begin with a letter. Cannot begin or end with hyphen. Must consist of between 2 and 35 characters.',
      })
      .exactOptional(),
    config: ClusterConfigSchema.meta({
      description: 'Required. The cluster configuration.',
    }).exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Optional. The labels to associate with this cluster.Label keys must be between 1 and 63 characters long, and must conform to the following PCRE regular expression: \\p{Ll}\\p{Lo}{0,62}Label values must be between 1 and 63 characters long, and must conform to the following PCRE regular expression: \\p{Ll}\\p{Lo}\\p{N}_-{0,63}No more than 32 labels can be associated with a given cluster.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Cluster that is managed by the workflow.' })

export type ManagedCluster = z.infer<typeof ManagedClusterSchema>

export const WorkflowTemplatePlacementSchema = z
  .object({
    clusterSelector: ClusterSelectorSchema.meta({
      description:
        'Optional. A selector that chooses target cluster for jobs based on metadata.The selector is evaluated at the time each job is submitted.',
    }).exactOptional(),
    managedCluster: ManagedClusterSchema.meta({
      description: 'A cluster that is managed by the workflow.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Specifies workflow execution target.Either managed_cluster or cluster_selector is required.',
  })

export type WorkflowTemplatePlacement = z.infer<typeof WorkflowTemplatePlacementSchema>

export const WorkflowTemplateSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'Output only. The time template was created.', readOnly: true })
      .exactOptional(),
    dagTimeout: z
      .string()
      .meta({
        description:
          'Optional. Timeout duration for the DAG of jobs, expressed in seconds (see JSON representation of duration (https://developers.google.com/protocol-buffers/docs/proto3#json)). The timeout duration must be from 10 minutes ("600s") to 24 hours ("86400s"). The timer begins when the first job is submitted. If the workflow is running at the end of the timeout period, any remaining jobs are cancelled, the workflow is ended, and if the workflow was running on a managed cluster, the cluster is deleted.',
      })
      .exactOptional(),
    id: z.string().exactOptional(),
    jobs: z
      .array(OrderedJobSchema)
      .meta({ description: 'Required. The Directed Acyclic Graph of Jobs to submit.' })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Optional. The labels to associate with this template. These labels will be propagated to all jobs and clusters created by the workflow instance.Label keys must contain 1 to 63 characters, and must conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt).Label values may be empty, but, if present, must contain 1 to 63 characters, and must conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt).No more than 32 labels can be associated with a template.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. The resource name of the workflow template, as described in https://cloud.google.com/apis/design/resource_names. For projects.regions.workflowTemplates, the resource name of the template has the following format: projects/{project_id}/regions/{region}/workflowTemplates/{template_id} For projects.locations.workflowTemplates, the resource name of the template has the following format: projects/{project_id}/locations/{location}/workflowTemplates/{template_id}',
        readOnly: true,
      })
      .exactOptional(),
    parameters: z
      .array(TemplateParameterSchema)
      .meta({
        description:
          'Optional. Template parameters whose values are substituted into the template. Values for parameters must be provided when the template is instantiated.',
      })
      .exactOptional(),
    placement: WorkflowTemplatePlacementSchema.meta({
      description: 'Required. WorkflowTemplate scheduling information.',
    }).exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'Output only. The time template was last updated.', readOnly: true })
      .exactOptional(),
    version: z
      .int32()
      .meta({
        description:
          'Optional. Used to perform a consistent read-modify-write.This field should be left blank for a CreateWorkflowTemplate request. It is required for an UpdateWorkflowTemplate request, and must match the current server version. A typical update template flow would fetch the current template with a GetWorkflowTemplate request, which will return the current template with the version field filled in with the current server version. The user updates other fields in the template, then returns it as part of the UpdateWorkflowTemplate request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A Dataproc workflow template resource.' })

export type WorkflowTemplate = z.infer<typeof WorkflowTemplateSchema>

export const ListWorkflowTemplatesResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'Output only. This token is included in the response if there are more results to fetch. To fetch additional results, provide this value as the page_token in a subsequent ListWorkflowTemplatesRequest.',
        readOnly: true,
      })
      .exactOptional(),
    templates: z
      .array(WorkflowTemplateSchema)
      .meta({ description: 'Output only. WorkflowTemplates list.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A response to a request to list workflow templates in a project.' })

export type ListWorkflowTemplatesResponse = z.infer<typeof ListWorkflowTemplatesResponseSchema>

export const NodeGroupOperationMetadataSchema = z
  .object({
    clusterUuid: z
      .string()
      .meta({
        description: 'Output only. Cluster UUID associated with the node group operation.',
        readOnly: true,
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'Output only. Short description of operation.', readOnly: true })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({ description: 'Output only. Labels associated with the operation.', readOnly: true })
      .exactOptional(),
    nodeGroupId: z
      .string()
      .meta({ description: 'Output only. Node group ID for the operation.', readOnly: true })
      .exactOptional(),
    operationType: z
      .enum(['NODE_GROUP_OPERATION_TYPE_UNSPECIFIED', 'CREATE', 'UPDATE', 'DELETE', 'RESIZE'])
      .meta({ description: 'The operation type.' })
      .exactOptional(),
    status: ClusterOperationStatusSchema.meta({
      description: 'Output only. Current operation status.',
      readOnly: true,
    }).exactOptional(),
    statusHistory: z
      .array(ClusterOperationStatusSchema)
      .meta({ description: 'Output only. The previous operation status.', readOnly: true })
      .exactOptional(),
    warnings: z
      .array(z.string())
      .meta({
        description: 'Output only. Errors encountered during operation execution.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Metadata describing the node group operation.' })

export type NodeGroupOperationMetadata = z.infer<typeof NodeGroupOperationMetadataSchema>

export const NodePoolSchema = z
  .object({
    id: z
      .string()
      .meta({
        description:
          'Required. A unique id of the node pool. Primary and Secondary workers can be specified using special reserved ids PRIMARY_WORKER_POOL and SECONDARY_WORKER_POOL respectively. Aux node pools can be referenced using corresponding pool id.',
      })
      .exactOptional(),
    instanceNames: z
      .array(z.string())
      .meta({
        description:
          'Name of instances to be repaired. These instances must belong to specified node pool.',
      })
      .exactOptional(),
    repairAction: z
      .enum(['REPAIR_ACTION_UNSPECIFIED', 'DELETE'])
      .meta({
        description: 'Required. Repair action to take on specified resources of the node pool.',
      })
      .exactOptional(),
  })
  .meta({ description: 'indicating a list of workers of same type' })

export type NodePool = z.infer<typeof NodePoolSchema>

export const PolicySchema = z
  .object({
    bindings: z
      .array(BindingSchema)
      .meta({
        description:
          'Associates a list of members, or principals, with a role. Optionally, may specify a condition that determines how and when the bindings are applied. Each of the bindings must contain at least one principal.The bindings in a Policy can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the bindings grant 50 different roles to user:alice@example.com, and not to any other principal, then you can add another 1,450 principals to the bindings in the Policy.',
      })
      .exactOptional(),
    etag: z
      .string()
      .meta({
        description:
          'etag is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the etag in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An etag is returned in the response to getIamPolicy, and systems are expected to put that etag in the request to setIamPolicy to ensure that their change will be applied to the same version of the policy.Important: If you use IAM Conditions, you must include the etag field whenever you call setIamPolicy. If you omit this field, then IAM allows you to overwrite a version 3 policy with a version 1 policy, and all of the conditions in the version 3 policy are lost.',
      })
      .exactOptional(),
    version: z
      .int32()
      .meta({
        description:
          'Specifies the format of the policy.Valid values are 0, 1, and 3. Requests that specify an invalid value are rejected.Any operation that affects conditional role bindings must specify version 3. This requirement applies to the following operations: Getting a policy that includes a conditional role binding Adding a conditional role binding to a policy Changing a conditional role binding in a policy Removing any role binding, with or without a condition, from a policy that includes conditionsImportant: If you use IAM Conditions, you must include the etag field whenever you call setIamPolicy. If you omit this field, then IAM allows you to overwrite a version 3 policy with a version 1 policy, and all of the conditions in the version 3 policy are lost.If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset.To learn which resources support conditions in their IAM policies, see the IAM documentation (https://cloud.google.com/iam/help/conditions/resource-policies).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources.A Policy is a collection of bindings. A binding binds one or more members, or principals, to a single role. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A role is a named list of permissions; each role can be an IAM predefined role or a user-created custom role.For some types of Google Cloud resources, a binding can also specify a condition, which is a logical expression that allows access to a resource only if the expression evaluates to true. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the IAM documentation (https://cloud.google.com/iam/help/conditions/resource-policies).JSON example: { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } YAML example: bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the IAM documentation (https://cloud.google.com/iam/docs/).',
  })

export type Policy = z.infer<typeof PolicySchema>

export const RepairClusterRequestSchema = z
  .object({
    clusterUuid: z
      .string()
      .meta({
        description:
          'Optional. Specifying the cluster_uuid means the RPC will fail (with error NOT_FOUND) if a cluster with the specified UUID does not exist.',
      })
      .exactOptional(),
    gracefulDecommissionTimeout: z
      .string()
      .meta({
        description:
          'Optional. Timeout for graceful YARN decommissioning. Graceful decommissioning facilitates the removal of cluster nodes without interrupting jobs in progress. The timeout specifies the amount of time to wait for jobs finish before forcefully removing nodes. The default timeout is 0 for forceful decommissioning, and the maximum timeout period is 1 day. (see JSON Mapping—Duration (https://developers.google.com/protocol-buffers/docs/proto3#json)).graceful_decommission_timeout is supported in Dataproc image versions 1.2+.',
      })
      .exactOptional(),
    nodePools: z
      .array(NodePoolSchema)
      .meta({
        description:
          'Optional. Node pools and corresponding repair action to be taken. All node pools should be unique in this request. i.e. Multiple entries for the same node pool id are not allowed.',
      })
      .exactOptional(),
    parentOperationId: z
      .string()
      .meta({
        description: 'Optional. operation id of the parent operation sending the repair request',
      })
      .exactOptional(),
    requestId: z
      .string()
      .meta({
        description:
          'Optional. A unique ID used to identify the request. If the server receives two RepairClusterRequests with the same ID, the second request is ignored, and the first google.longrunning.Operation created and stored in the backend is returned.Recommendation: Set this value to a UUID (https://en.wikipedia.org/wiki/Universally_unique_identifier).The ID must contain only letters (a-z, A-Z), numbers (0-9), underscores (_), and hyphens (-). The maximum length is 40 characters.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A request to repair a cluster.' })

export type RepairClusterRequest = z.infer<typeof RepairClusterRequestSchema>

export const ResizeNodeGroupRequestSchema = z
  .object({
    gracefulDecommissionTimeout: z
      .string()
      .meta({
        description:
          'Optional. Timeout for graceful YARN decommissioning. Graceful decommissioning (https://cloud.google.com/dataproc/docs/concepts/configuring-clusters/scaling-clusters#graceful_decommissioning) allows the removal of nodes from the Compute Engine node group without interrupting jobs in progress. This timeout specifies how long to wait for jobs in progress to finish before forcefully removing nodes (and potentially interrupting jobs). Default timeout is 0 (for forceful decommission), and the maximum allowed timeout is 1 day. (see JSON representation of Duration (https://developers.google.com/protocol-buffers/docs/proto3#json)).Only supported on Dataproc image versions 1.2 and higher.',
      })
      .exactOptional(),
    requestId: z
      .string()
      .meta({
        description:
          'Optional. A unique ID used to identify the request. If the server receives two ResizeNodeGroupRequest (https://cloud.google.com/dataproc/docs/reference/rpc/google.cloud.dataproc.v1#google.cloud.dataproc.v1.ResizeNodeGroupRequests) with the same ID, the second request is ignored and the first google.longrunning.Operation created and stored in the backend is returned.Recommendation: Set this value to a UUID (https://en.wikipedia.org/wiki/Universally_unique_identifier).The ID must contain only letters (a-z, A-Z), numbers (0-9), underscores (_), and hyphens (-). The maximum length is 40 characters.',
      })
      .exactOptional(),
    size: z
      .int32()
      .meta({
        description:
          'Required. The number of running instances for the node group to maintain. The group adds or removes instances to maintain the number of instances specified by this parameter.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A request to resize a node group.' })

export type ResizeNodeGroupRequest = z.infer<typeof ResizeNodeGroupRequestSchema>

export const SessionOperationMetadataSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'The time when the operation was created.' })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'Short description of the operation.' })
      .exactOptional(),
    doneTime: z
      .string()
      .meta({ description: 'The time when the operation was finished.' })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({ description: 'Labels associated with the operation.' })
      .exactOptional(),
    operationType: z
      .enum(['SESSION_OPERATION_TYPE_UNSPECIFIED', 'CREATE', 'TERMINATE', 'DELETE'])
      .meta({ description: 'The operation type.' })
      .exactOptional(),
    session: z
      .string()
      .meta({ description: 'Name of the session for the operation.' })
      .exactOptional(),
    sessionUuid: z
      .string()
      .meta({ description: 'Session UUID for the operation.' })
      .exactOptional(),
    warnings: z
      .array(z.string())
      .meta({ description: 'Warnings encountered during operation execution.' })
      .exactOptional(),
  })
  .meta({ description: 'Metadata describing the Session operation.' })

export type SessionOperationMetadata = z.infer<typeof SessionOperationMetadataSchema>

export const SetIamPolicyRequestSchema = z
  .object({
    policy: PolicySchema.meta({
      description:
        'REQUIRED: The complete policy to be applied to the resource. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
    }).exactOptional(),
  })
  .meta({ description: 'Request message for SetIamPolicy method.' })

export type SetIamPolicyRequest = z.infer<typeof SetIamPolicyRequestSchema>

export const StartClusterRequestSchema = z
  .object({
    clusterUuid: z
      .string()
      .meta({
        description:
          'Optional. Specifying the cluster_uuid means the RPC will fail (with error NOT_FOUND) if a cluster with the specified UUID does not exist.',
      })
      .exactOptional(),
    requestId: z
      .string()
      .meta({
        description:
          'Optional. A unique ID used to identify the request. If the server receives two StartClusterRequest (https://cloud.google.com/dataproc/docs/reference/rpc/google.cloud.dataproc.v1#google.cloud.dataproc.v1.StartClusterRequest)s with the same id, then the second request will be ignored and the first google.longrunning.Operation created and stored in the backend is returned.Recommendation: Set this value to a UUID (https://en.wikipedia.org/wiki/Universally_unique_identifier).The ID must contain only letters (a-z, A-Z), numbers (0-9), underscores (_), and hyphens (-). The maximum length is 40 characters.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A request to start a cluster.' })

export type StartClusterRequest = z.infer<typeof StartClusterRequestSchema>

export const StopClusterRequestSchema = z
  .object({
    clusterUuid: z
      .string()
      .meta({
        description:
          'Optional. Specifying the cluster_uuid means the RPC will fail (with error NOT_FOUND) if a cluster with the specified UUID does not exist.',
      })
      .exactOptional(),
    requestId: z
      .string()
      .meta({
        description:
          'Optional. A unique ID used to identify the request. If the server receives two StopClusterRequest (https://cloud.google.com/dataproc/docs/reference/rpc/google.cloud.dataproc.v1#google.cloud.dataproc.v1.StopClusterRequest)s with the same id, then the second request will be ignored and the first google.longrunning.Operation created and stored in the backend is returned.Recommendation: Set this value to a UUID (https://en.wikipedia.org/wiki/Universally_unique_identifier).The ID must contain only letters (a-z, A-Z), numbers (0-9), underscores (_), and hyphens (-). The maximum length is 40 characters.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A request to stop a cluster.' })

export type StopClusterRequest = z.infer<typeof StopClusterRequestSchema>

export const SubmitJobRequestSchema = z
  .object({
    job: JobSchema.meta({ description: 'Required. The job resource.' }).exactOptional(),
    requestId: z
      .string()
      .meta({
        description:
          'Optional. A unique id used to identify the request. If the server receives two SubmitJobRequest (https://cloud.google.com/dataproc/docs/reference/rpc/google.cloud.dataproc.v1#google.cloud.dataproc.v1.SubmitJobRequest)s with the same id, then the second request will be ignored and the first Job created and stored in the backend is returned.It is recommended to always set this value to a UUID (https://en.wikipedia.org/wiki/Universally_unique_identifier).The id must contain only letters (a-z, A-Z), numbers (0-9), underscores (_), and hyphens (-). The maximum length is 40 characters.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A request to submit a job.' })

export type SubmitJobRequest = z.infer<typeof SubmitJobRequestSchema>

export const TestIamPermissionsRequestSchema = z
  .object({
    permissions: z
      .array(z.string())
      .meta({
        description:
          'The set of permissions to check for the resource. Permissions with wildcards (such as * or storage.*) are not allowed. For more information see IAM Overview (https://cloud.google.com/iam/docs/overview#permissions).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for TestIamPermissions method.' })

export type TestIamPermissionsRequest = z.infer<typeof TestIamPermissionsRequestSchema>

export const TestIamPermissionsResponseSchema = z
  .object({
    permissions: z
      .array(z.string())
      .meta({
        description: 'A subset of TestPermissionsRequest.permissions that the caller is allowed.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for TestIamPermissions method.' })

export type TestIamPermissionsResponse = z.infer<typeof TestIamPermissionsResponseSchema>

export const WorkflowNodeSchema = z
  .object({
    error: z
      .string()
      .meta({ description: 'Output only. The error detail.', readOnly: true })
      .exactOptional(),
    jobId: z
      .string()
      .meta({
        description: 'Output only. The job id; populated after the node enters RUNNING state.',
        readOnly: true,
      })
      .exactOptional(),
    prerequisiteStepIds: z
      .array(z.string())
      .meta({ description: "Output only. Node's prerequisite nodes.", readOnly: true })
      .exactOptional(),
    state: z
      .enum(['NODE_STATE_UNSPECIFIED', 'BLOCKED', 'RUNNABLE', 'RUNNING', 'COMPLETED', 'FAILED'])
      .meta({ description: 'Output only. The node state.', readOnly: true })
      .exactOptional(),
    stepId: z
      .string()
      .meta({ description: 'Output only. The name of the node.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'The workflow node.' })

export type WorkflowNode = z.infer<typeof WorkflowNodeSchema>

export const WorkflowGraphSchema = z
  .object({
    nodes: z
      .array(WorkflowNodeSchema)
      .meta({ description: 'Output only. The workflow nodes.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'The workflow graph.' })

export type WorkflowGraph = z.infer<typeof WorkflowGraphSchema>

export const WorkflowMetadataSchema = z
  .object({
    clusterName: z
      .string()
      .meta({ description: 'Output only. The name of the target cluster.', readOnly: true })
      .exactOptional(),
    clusterUuid: z
      .string()
      .meta({ description: 'Output only. The UUID of target cluster.', readOnly: true })
      .exactOptional(),
    createCluster: ClusterOperationSchema.meta({
      description: 'Output only. The create cluster operation metadata.',
      readOnly: true,
    }).exactOptional(),
    dagEndTime: z
      .string()
      .meta({
        description:
          'Output only. DAG end time, only set for workflows with dag_timeout when DAG ends.',
        readOnly: true,
      })
      .exactOptional(),
    dagStartTime: z
      .string()
      .meta({
        description:
          'Output only. DAG start time, only set for workflows with dag_timeout when DAG begins.',
        readOnly: true,
      })
      .exactOptional(),
    dagTimeout: z
      .string()
      .meta({
        description:
          'Output only. The timeout duration for the DAG of jobs, expressed in seconds (see JSON representation of duration (https://developers.google.com/protocol-buffers/docs/proto3#json)).',
        readOnly: true,
      })
      .exactOptional(),
    deleteCluster: ClusterOperationSchema.meta({
      description: 'Output only. The delete cluster operation metadata.',
      readOnly: true,
    }).exactOptional(),
    endTime: z
      .string()
      .meta({ description: 'Output only. Workflow end time.', readOnly: true })
      .exactOptional(),
    graph: WorkflowGraphSchema.meta({
      description: 'Output only. The workflow graph.',
      readOnly: true,
    }).exactOptional(),
    parameters: z
      .record(z.string(), z.string())
      .meta({
        description: 'Map from parameter names to values that were used for those parameters.',
      })
      .exactOptional(),
    startTime: z
      .string()
      .meta({ description: 'Output only. Workflow start time.', readOnly: true })
      .exactOptional(),
    state: z
      .enum(['UNKNOWN', 'PENDING', 'RUNNING', 'DONE'])
      .meta({ description: 'Output only. The workflow state.', readOnly: true })
      .exactOptional(),
    template: z
      .string()
      .meta({
        description:
          'Output only. The resource name of the workflow template as described in https://cloud.google.com/apis/design/resource_names. For projects.regions.workflowTemplates, the resource name of the template has the following format: projects/{project_id}/regions/{region}/workflowTemplates/{template_id} For projects.locations.workflowTemplates, the resource name of the template has the following format: projects/{project_id}/locations/{location}/workflowTemplates/{template_id}',
        readOnly: true,
      })
      .exactOptional(),
    version: z
      .int32()
      .meta({
        description: 'Output only. The version of template at the time of workflow instantiation.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'A Dataproc workflow template resource.' })

export type WorkflowMetadata = z.infer<typeof WorkflowMetadataSchema>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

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
  param: z.object({ projectId: z.string(), region: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListClustersResponseSchema,
})

export const postV1ProjectsProjectIdRegionsRegionClustersHandler = defineHandler({
  param: z.object({ projectId: z.string(), region: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    actionOnFailedPrimaryWorkers: z
      .enum(['FAILURE_ACTION_UNSPECIFIED', 'NO_ACTION', 'DELETE'])
      .exactOptional(),
    requestId: z.string().exactOptional(),
  }),
  json: ClusterSchema,
  response: OperationSchema,
})

export const getV1ProjectsProjectIdRegionsRegionClustersClusterNameHandler = defineHandler({
  param: z.object({ projectId: z.string(), region: z.string(), clusterName: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: ClusterSchema,
})

export const deleteV1ProjectsProjectIdRegionsRegionClustersClusterNameHandler = defineHandler({
  param: z.object({ projectId: z.string(), region: z.string(), clusterName: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    clusterUuid: z.string().exactOptional(),
    requestId: z.string().exactOptional(),
  }),
  response: OperationSchema,
})

export const patchV1ProjectsProjectIdRegionsRegionClustersClusterNameHandler = defineHandler({
  param: z.object({ projectId: z.string(), region: z.string(), clusterName: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    gracefulDecommissionTimeout: z.string().exactOptional(),
    requestId: z.string().exactOptional(),
    updateMask: z.string().exactOptional(),
  }),
  json: ClusterSchema,
  response: OperationSchema,
})

export const postV1ProjectsProjectIdRegionsRegionClustersClusterNameDiagnoseHandler = defineHandler(
  {
    param: z.object({ projectId: z.string(), region: z.string(), clusterName: z.string() }),
    query: z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
    json: DiagnoseClusterRequestSchema,
    response: OperationSchema,
  },
)

export const postV1ProjectsProjectIdRegionsRegionClustersClusterNameRepairHandler = defineHandler({
  param: z.object({ projectId: z.string(), region: z.string(), clusterName: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: RepairClusterRequestSchema,
  response: OperationSchema,
})

export const postV1ProjectsProjectIdRegionsRegionClustersClusterNameStartHandler = defineHandler({
  param: z.object({ projectId: z.string(), region: z.string(), clusterName: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: StartClusterRequestSchema,
  response: OperationSchema,
})

export const postV1ProjectsProjectIdRegionsRegionClustersClusterNameStopHandler = defineHandler({
  param: z.object({ projectId: z.string(), region: z.string(), clusterName: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: StopClusterRequestSchema,
  response: OperationSchema,
})

export const getV1ProjectsProjectIdRegionsRegionJobsHandler = defineHandler({
  param: z.object({ projectId: z.string(), region: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    clusterName: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    jobStateMatcher: z.enum(['ALL', 'ACTIVE', 'NON_ACTIVE']).exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListJobsResponseSchema,
})

export const getV1ProjectsProjectIdRegionsRegionJobsJobIdHandler = defineHandler({
  param: z.object({ projectId: z.string(), region: z.string(), jobId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: JobSchema,
})

export const deleteV1ProjectsProjectIdRegionsRegionJobsJobIdHandler = defineHandler({
  param: z.object({ projectId: z.string(), region: z.string(), jobId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: EmptySchema,
})

export const patchV1ProjectsProjectIdRegionsRegionJobsJobIdHandler = defineHandler({
  param: z.object({ projectId: z.string(), region: z.string(), jobId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    updateMask: z.string().exactOptional(),
  }),
  json: JobSchema,
  response: JobSchema,
})

export const postV1ProjectsProjectIdRegionsRegionJobsJobIdCancelHandler = defineHandler({
  param: z.object({ projectId: z.string(), region: z.string(), jobId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: CancelJobRequestSchema,
  response: JobSchema,
})

export const postV1ProjectsProjectIdRegionsRegionJobsSubmitHandler = defineHandler({
  param: z.object({ projectId: z.string(), region: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: SubmitJobRequestSchema,
  response: JobSchema,
})

export const postV1ProjectsProjectIdRegionsRegionJobsSubmitAsOperationHandler = defineHandler({
  param: z.object({ projectId: z.string(), region: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: SubmitJobRequestSchema,
  response: OperationSchema,
})

export const getV1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: WorkflowTemplateSchema,
})

export const putV1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: WorkflowTemplateSchema,
  response: WorkflowTemplateSchema,
})

export const deleteV1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: EmptySchema,
})

export const postV1NameCancelHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: EmptySchema,
})

export const postV1NameInstantiateHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: InstantiateWorkflowTemplateRequestSchema,
  response: OperationSchema,
})

export const postV1NameResizeHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ResizeNodeGroupRequestSchema,
  response: OperationSchema,
})

export const getV1ParentAutoscalingPoliciesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListAutoscalingPoliciesResponseSchema,
})

export const postV1ParentAutoscalingPoliciesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: AutoscalingPolicySchema,
  response: AutoscalingPolicySchema,
})

export const getV1ParentBatchesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListBatchesResponseSchema,
})

export const postV1ParentBatchesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    batchId: z.string().exactOptional(),
    requestId: z.string().exactOptional(),
  }),
  json: BatchSchema,
  response: OperationSchema,
})

export const postV1ParentNodeGroupsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    nodeGroupId: z.string().exactOptional(),
    requestId: z.string().exactOptional(),
  }),
  json: NodeGroupSchema,
  response: OperationSchema,
})

export const getV1ParentWorkflowTemplatesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListWorkflowTemplatesResponseSchema,
})

export const postV1ParentWorkflowTemplatesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: WorkflowTemplateSchema,
  response: WorkflowTemplateSchema,
})

export const postV1ParentWorkflowTemplatesInstantiateInlineHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    requestId: z.string().exactOptional(),
  }),
  json: WorkflowTemplateSchema,
  response: OperationSchema,
})

export const postV1ProjectRegionClusterInjectCredentialsHandler = defineHandler({
  param: z.object({ project: z.string(), region: z.string(), cluster: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: InjectCredentialsRequestSchema,
  response: OperationSchema,
})

export const postV1ResourceGetIamPolicyHandler = defineHandler({
  param: z.object({ resource: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GetIamPolicyRequestSchema,
  response: PolicySchema,
})

export const postV1ResourceSetIamPolicyHandler = defineHandler({
  param: z.object({ resource: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: SetIamPolicyRequestSchema,
  response: PolicySchema,
})

export const postV1ResourceTestIamPermissionsHandler = defineHandler({
  param: z.object({ resource: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: TestIamPermissionsRequestSchema,
  response: TestIamPermissionsResponseSchema,
})
