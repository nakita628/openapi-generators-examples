import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const GPUDriverInstallationConfigSchema = z
  .object({
    gpuDriverVersion: z
      .enum(['GPU_DRIVER_VERSION_UNSPECIFIED', 'INSTALLATION_DISABLED', 'DEFAULT', 'LATEST'])
      .meta({ description: 'Mode for how the GPU driver is installed.' })
      .exactOptional(),
  })
  .meta({
    description:
      'GPUDriverInstallationConfig specifies the version of GPU driver to be auto installed.',
  })

export type GPUDriverInstallationConfig = z.infer<typeof GPUDriverInstallationConfigSchema>

export const GPUSharingConfigSchema = z
  .object({
    gpuSharingStrategy: z
      .enum(['GPU_SHARING_STRATEGY_UNSPECIFIED', 'TIME_SHARING'])
      .meta({ description: 'The type of GPU sharing strategy to enable on the GPU node.' })
      .exactOptional(),
    maxSharedClientsPerGpu: z
      .string()
      .meta({ description: 'The max number of containers that can share a physical GPU.' })
      .exactOptional(),
  })
  .meta({
    description:
      'GPUSharingConfig represents the GPU sharing configuration for Hardware Accelerators.',
  })

export type GPUSharingConfig = z.infer<typeof GPUSharingConfigSchema>

export const AcceleratorConfigSchema = z
  .object({
    acceleratorCount: z
      .string()
      .meta({ description: 'The number of the accelerator cards exposed to an instance.' })
      .exactOptional(),
    acceleratorType: z
      .string()
      .meta({
        description:
          'The accelerator type resource name. List of supported accelerators [here](https://cloud.google.com/compute/docs/gpus)',
      })
      .exactOptional(),
    gpuDriverInstallationConfig: GPUDriverInstallationConfigSchema.meta({
      description: 'The configuration for auto installation of GPU driver.',
    }).exactOptional(),
    gpuPartitionSize: z
      .string()
      .meta({
        description:
          'Size of partitions to create on the GPU. Valid values are described in the NVIDIA [mig user guide](https://docs.nvidia.com/datacenter/tesla/mig-user-guide/#partitioning).',
      })
      .exactOptional(),
    gpuSharingConfig: GPUSharingConfigSchema.meta({
      description: 'The configuration for GPU sharing options.',
    }).exactOptional(),
    maxTimeSharedClientsPerGpu: z
      .string()
      .meta({
        description: 'The number of time-shared GPU resources to expose for each physical GPU.',
        deprecated: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'AcceleratorConfig represents a Hardware Accelerator request.' })

export type AcceleratorConfig = z.infer<typeof AcceleratorConfigSchema>

export const AdditionalNodeNetworkConfigSchema = z
  .object({
    network: z
      .string()
      .meta({ description: 'Name of the VPC where the additional interface belongs' })
      .exactOptional(),
    subnetwork: z
      .string()
      .meta({ description: 'Name of the subnetwork where the additional interface belongs' })
      .exactOptional(),
  })
  .meta({
    description:
      'AdditionalNodeNetworkConfig is the configuration for additional node networks within the NodeNetworkConfig message',
  })

export type AdditionalNodeNetworkConfig = z.infer<typeof AdditionalNodeNetworkConfigSchema>

export const MaxPodsConstraintSchema = z
  .object({
    maxPodsPerNode: z
      .string()
      .meta({ description: 'Constraint enforced on the max num of pods per node.' })
      .exactOptional(),
  })
  .meta({ description: 'Constraints applied to pods.' })

export type MaxPodsConstraint = z.infer<typeof MaxPodsConstraintSchema>

export const AdditionalPodNetworkConfigSchema = z
  .object({
    maxPodsPerNode: MaxPodsConstraintSchema.meta({
      description: 'The maximum number of pods per node which use this pod network',
    }).exactOptional(),
    secondaryPodRange: z
      .string()
      .meta({
        description:
          'The name of the secondary range on the subnet which provides IP address for this pod range',
      })
      .exactOptional(),
    subnetwork: z
      .string()
      .meta({ description: 'Name of the subnetwork where the additional pod network belongs' })
      .exactOptional(),
  })
  .meta({
    description:
      'AdditionalPodNetworkConfig is the configuration for additional pod networks within the NodeNetworkConfig message',
  })

export type AdditionalPodNetworkConfig = z.infer<typeof AdditionalPodNetworkConfigSchema>

export const RangeInfoSchema = z
  .object({
    rangeName: z
      .string()
      .meta({ description: 'Output only. [Output only] Name of a range.', readOnly: true })
      .exactOptional(),
    utilization: z
      .number()
      .meta({
        description: 'Output only. [Output only] The utilization of the range.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description: 'RangeInfo contains the range name and the range utilization by this cluster.',
  })

export type RangeInfo = z.infer<typeof RangeInfoSchema>

export const AdditionalPodRangesConfigSchema = z
  .object({
    podRangeInfo: z
      .array(RangeInfoSchema)
      .meta({
        description: 'Output only. [Output only] Information for additional pod range.',
        readOnly: true,
      })
      .exactOptional(),
    podRangeNames: z
      .array(z.string())
      .meta({
        description: 'Name for pod secondary ipv4 range which has the actual range defined ahead.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'AdditionalPodRangesConfig is the configuration for additional pod secondary ranges supporting the ClusterUpdate message.',
  })

export type AdditionalPodRangesConfig = z.infer<typeof AdditionalPodRangesConfigSchema>

export const CloudRunConfigSchema = z
  .object({
    disabled: z
      .boolean()
      .meta({ description: 'Whether Cloud Run addon is enabled for this cluster.' })
      .exactOptional(),
    loadBalancerType: z
      .enum([
        'LOAD_BALANCER_TYPE_UNSPECIFIED',
        'LOAD_BALANCER_TYPE_EXTERNAL',
        'LOAD_BALANCER_TYPE_INTERNAL',
      ])
      .meta({ description: 'Which load balancer type is installed for Cloud Run.' })
      .exactOptional(),
  })
  .meta({ description: 'Configuration options for the Cloud Run feature.' })

export type CloudRunConfig = z.infer<typeof CloudRunConfigSchema>

export const ConfigConnectorConfigSchema = z
  .object({
    enabled: z
      .boolean()
      .meta({ description: 'Whether Cloud Connector is enabled for this cluster.' })
      .exactOptional(),
  })
  .meta({ description: 'Configuration options for the Config Connector add-on.' })

export type ConfigConnectorConfig = z.infer<typeof ConfigConnectorConfigSchema>

export const DnsCacheConfigSchema = z
  .object({
    enabled: z
      .boolean()
      .meta({ description: 'Whether NodeLocal DNSCache is enabled for this cluster.' })
      .exactOptional(),
  })
  .meta({ description: 'Configuration for NodeLocal DNSCache' })

export type DnsCacheConfig = z.infer<typeof DnsCacheConfigSchema>

export const GcePersistentDiskCsiDriverConfigSchema = z
  .object({
    enabled: z
      .boolean()
      .meta({
        description: 'Whether the Compute Engine PD CSI driver is enabled for this cluster.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Configuration for the Compute Engine PD CSI driver.' })

export type GcePersistentDiskCsiDriverConfig = z.infer<
  typeof GcePersistentDiskCsiDriverConfigSchema
>

export const GcpFilestoreCsiDriverConfigSchema = z
  .object({
    enabled: z
      .boolean()
      .meta({ description: 'Whether the GCP Filestore CSI driver is enabled for this cluster.' })
      .exactOptional(),
  })
  .meta({ description: 'Configuration for the GCP Filestore CSI driver.' })

export type GcpFilestoreCsiDriverConfig = z.infer<typeof GcpFilestoreCsiDriverConfigSchema>

export const GcsFuseCsiDriverConfigSchema = z
  .object({
    enabled: z
      .boolean()
      .meta({
        description: 'Whether the Cloud Storage Fuse CSI driver is enabled for this cluster.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Configuration for the Cloud Storage Fuse CSI driver.' })

export type GcsFuseCsiDriverConfig = z.infer<typeof GcsFuseCsiDriverConfigSchema>

export const GkeBackupAgentConfigSchema = z
  .object({
    enabled: z
      .boolean()
      .meta({ description: 'Whether the Backup for GKE agent is enabled for this cluster.' })
      .exactOptional(),
  })
  .meta({ description: 'Configuration for the Backup for GKE Agent.' })

export type GkeBackupAgentConfig = z.infer<typeof GkeBackupAgentConfigSchema>

export const HorizontalPodAutoscalingSchema = z
  .object({
    disabled: z
      .boolean()
      .meta({
        description:
          'Whether the Horizontal Pod Autoscaling feature is enabled in the cluster. When enabled, it ensures that metrics are collected into Stackdriver Monitoring.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Configuration options for the horizontal pod autoscaling feature, which increases or decreases the number of replica pods a replication controller has based on the resource usage of the existing pods.',
  })

export type HorizontalPodAutoscaling = z.infer<typeof HorizontalPodAutoscalingSchema>

export const HttpLoadBalancingSchema = z
  .object({
    disabled: z
      .boolean()
      .meta({
        description:
          'Whether the HTTP Load Balancing controller is enabled in the cluster. When enabled, it runs a small pod in the cluster that manages the load balancers.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Configuration options for the HTTP (L7) load balancing controller addon, which makes it easy to set up HTTP load balancers for services in a cluster.',
  })

export type HttpLoadBalancing = z.infer<typeof HttpLoadBalancingSchema>

export const IstioConfigSchema = z
  .object({
    auth: z
      .enum(['AUTH_NONE', 'AUTH_MUTUAL_TLS'])
      .meta({
        description: 'The specified Istio auth mode, either none, or mutual TLS.',
        deprecated: true,
      })
      .exactOptional(),
    disabled: z
      .boolean()
      .meta({ description: 'Whether Istio is enabled for this cluster.', deprecated: true })
      .exactOptional(),
  })
  .meta({ description: 'Configuration options for Istio addon.' })

export type IstioConfig = z.infer<typeof IstioConfigSchema>

export const KalmConfigSchema = z
  .object({
    enabled: z
      .boolean()
      .meta({ description: 'Whether KALM is enabled for this cluster.', deprecated: true })
      .exactOptional(),
  })
  .meta({ description: 'Configuration options for the KALM addon.' })

export type KalmConfig = z.infer<typeof KalmConfigSchema>

export const KubernetesDashboardSchema = z
  .object({
    disabled: z
      .boolean()
      .meta({ description: 'Whether the Kubernetes Dashboard is enabled for this cluster.' })
      .exactOptional(),
  })
  .meta({ description: 'Configuration for the Kubernetes Dashboard.' })

export type KubernetesDashboard = z.infer<typeof KubernetesDashboardSchema>

export const NetworkPolicyConfigSchema = z
  .object({
    disabled: z
      .boolean()
      .meta({ description: 'Whether NetworkPolicy is enabled for this cluster.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Configuration for NetworkPolicy. This only tracks whether the addon is enabled or not on the Master, it does not track whether network policy is enabled for the nodes.',
  })

export type NetworkPolicyConfig = z.infer<typeof NetworkPolicyConfigSchema>

export const StatefulHAConfigSchema = z
  .object({
    enabled: z
      .boolean()
      .meta({ description: 'Whether the Stateful HA add-on is enabled for this cluster.' })
      .exactOptional(),
  })
  .meta({ description: 'Configuration for the Stateful HA add-on.' })

export type StatefulHAConfig = z.infer<typeof StatefulHAConfigSchema>

export const AddonsConfigSchema = z
  .object({
    cloudRunConfig: CloudRunConfigSchema.meta({
      description:
        'Configuration for the Cloud Run addon. The `IstioConfig` addon must be enabled in order to enable Cloud Run addon. This option can only be enabled at cluster creation time.',
    }).exactOptional(),
    configConnectorConfig: ConfigConnectorConfigSchema.meta({
      description:
        'Configuration for the ConfigConnector add-on, a Kubernetes extension to manage hosted GCP services through the Kubernetes API',
    }).exactOptional(),
    dnsCacheConfig: DnsCacheConfigSchema.meta({
      description: 'Configuration for NodeLocalDNS, a dns cache running on cluster nodes',
    }).exactOptional(),
    gcePersistentDiskCsiDriverConfig: GcePersistentDiskCsiDriverConfigSchema.meta({
      description: 'Configuration for the Compute Engine Persistent Disk CSI driver.',
    }).exactOptional(),
    gcpFilestoreCsiDriverConfig: GcpFilestoreCsiDriverConfigSchema.meta({
      description: 'Configuration for the GCP Filestore CSI driver.',
    }).exactOptional(),
    gcsFuseCsiDriverConfig: GcsFuseCsiDriverConfigSchema.meta({
      description: 'Configuration for the Cloud Storage Fuse CSI driver.',
    }).exactOptional(),
    gkeBackupAgentConfig: GkeBackupAgentConfigSchema.meta({
      description: 'Configuration for the Backup for GKE agent addon.',
    }).exactOptional(),
    horizontalPodAutoscaling: HorizontalPodAutoscalingSchema.meta({
      description:
        'Configuration for the horizontal pod autoscaling feature, which increases or decreases the number of replica pods a replication controller has based on the resource usage of the existing pods.',
    }).exactOptional(),
    httpLoadBalancing: HttpLoadBalancingSchema.meta({
      description:
        'Configuration for the HTTP (L7) load balancing controller addon, which makes it easy to set up HTTP load balancers for services in a cluster.',
    }).exactOptional(),
    istioConfig: IstioConfigSchema.meta({
      description:
        'Configuration for Istio, an open platform to connect, manage, and secure microservices.',
      deprecated: true,
    }).exactOptional(),
    kalmConfig: KalmConfigSchema.meta({
      description:
        'Configuration for the KALM addon, which manages the lifecycle of k8s applications.',
      deprecated: true,
    }).exactOptional(),
    kubernetesDashboard: KubernetesDashboardSchema.meta({
      description:
        'Configuration for the Kubernetes Dashboard. This addon is deprecated, and will be disabled in 1.15. It is recommended to use the Cloud Console to manage and monitor your Kubernetes clusters, workloads and applications. For more information, see: https://cloud.google.com/kubernetes-engine/docs/concepts/dashboards',
      deprecated: true,
    }).exactOptional(),
    networkPolicyConfig: NetworkPolicyConfigSchema.meta({
      description:
        'Configuration for NetworkPolicy. This only tracks whether the addon is enabled or not on the Master, it does not track whether network policy is enabled for the nodes.',
    }).exactOptional(),
    statefulHaConfig: StatefulHAConfigSchema.meta({
      description: 'Optional. Configuration for the StatefulHA add-on.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Configuration for the addons that can be automatically spun up in the cluster, enabling additional functionality.',
  })

export type AddonsConfig = z.infer<typeof AddonsConfigSchema>

export const AdvancedDatapathObservabilityConfigSchema = z
  .object({
    enableMetrics: z
      .boolean()
      .meta({ description: 'Expose flow metrics on nodes' })
      .exactOptional(),
    enableRelay: z.boolean().meta({ description: 'Enable Relay component' }).exactOptional(),
    relayMode: z
      .enum(['RELAY_MODE_UNSPECIFIED', 'DISABLED', 'INTERNAL_VPC_LB', 'EXTERNAL_LB'])
      .meta({ description: 'Method used to make Relay available' })
      .exactOptional(),
  })
  .meta({
    description:
      'AdvancedDatapathObservabilityConfig specifies configuration of observability features of advanced datapath.',
  })

export type AdvancedDatapathObservabilityConfig = z.infer<
  typeof AdvancedDatapathObservabilityConfigSchema
>

export const AdvancedMachineFeaturesSchema = z
  .object({
    threadsPerCore: z
      .string()
      .meta({
        description:
          'The number of threads per physical core. To disable simultaneous multithreading (SMT) set this to 1. If unset, the maximum number of threads supported per core by the underlying processor is assumed.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Specifies options for controlling advanced machine features.' })

export type AdvancedMachineFeatures = z.infer<typeof AdvancedMachineFeaturesSchema>

export const AuthenticatorGroupsConfigSchema = z
  .object({
    enabled: z
      .boolean()
      .meta({
        description:
          'Whether this cluster should return group membership lookups during authentication using a group of security groups.',
      })
      .exactOptional(),
    securityGroup: z
      .string()
      .meta({
        description:
          'The name of the security group-of-groups to be used. Only relevant if enabled = true.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Configuration for returning group information from authenticators.' })

export type AuthenticatorGroupsConfig = z.infer<typeof AuthenticatorGroupsConfigSchema>

export const AutoUpgradeOptionsSchema = z
  .object({
    autoUpgradeStartTime: z
      .string()
      .meta({
        description:
          '[Output only] This field is set when upgrades are about to commence with the approximate start time for the upgrades, in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          '[Output only] This field is set when upgrades are about to commence with the description of the upgrade.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'AutoUpgradeOptions defines the set of options for the user to control how the Auto Upgrades will proceed.',
  })

export type AutoUpgradeOptions = z.infer<typeof AutoUpgradeOptionsSchema>

export const AutopilotConversionStatusSchema = z
  .object({
    state: z
      .enum(['STATE_UNSPECIFIED', 'DONE'])
      .meta({ description: 'Output only. The current state of the conversion.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'AutopilotConversionStatus represents conversion status.' })

export type AutopilotConversionStatus = z.infer<typeof AutopilotConversionStatusSchema>

export const WorkloadPolicyConfigSchema = z
  .object({
    allowNetAdmin: z
      .boolean()
      .meta({ description: 'If true, workloads can use NET_ADMIN capability.' })
      .exactOptional(),
  })
  .meta({
    description:
      'WorkloadPolicyConfig is the configuration of workload policy for autopilot clusters.',
  })

export type WorkloadPolicyConfig = z.infer<typeof WorkloadPolicyConfigSchema>

export const AutopilotSchema = z
  .object({
    conversionStatus: AutopilotConversionStatusSchema.meta({
      description: 'Output only. ConversionStatus shows conversion status.',
      readOnly: true,
    }).exactOptional(),
    enabled: z.boolean().meta({ description: 'Enable Autopilot' }).exactOptional(),
    workloadPolicyConfig: WorkloadPolicyConfigSchema.meta({
      description: 'Workload policy configuration for Autopilot.',
    }).exactOptional(),
  })
  .meta({ description: 'Autopilot is the configuration for Autopilot settings on the cluster.' })

export type Autopilot = z.infer<typeof AutopilotSchema>

export const AutopilotCompatibilityIssueSchema = z
  .object({
    constraintType: z
      .string()
      .meta({ description: 'The constraint type of the issue.' })
      .exactOptional(),
    description: z.string().meta({ description: 'The description of the issue.' }).exactOptional(),
    documentationUrl: z
      .string()
      .meta({
        description: 'A URL to a public documnetation, which addresses resolving this issue.',
      })
      .exactOptional(),
    incompatibilityType: z
      .enum([
        'UNSPECIFIED',
        'INCOMPATIBILITY',
        'ADDITIONAL_CONFIG_REQUIRED',
        'PASSED_WITH_OPTIONAL_CONFIG',
      ])
      .meta({ description: 'The incompatibility type of this issue.' })
      .exactOptional(),
    lastObservation: z
      .string()
      .meta({ description: 'The last time when this issue was observed.' })
      .exactOptional(),
    subjects: z
      .array(z.string())
      .meta({ description: 'The name of the resources which are subject to this issue.' })
      .exactOptional(),
  })
  .meta({
    description:
      'AutopilotCompatibilityIssue contains information about a specific compatibility issue with Autopilot mode.',
  })

export type AutopilotCompatibilityIssue = z.infer<typeof AutopilotCompatibilityIssueSchema>

export const NodeManagementSchema = z
  .object({
    autoRepair: z
      .boolean()
      .meta({ description: 'Whether the nodes will be automatically repaired.' })
      .exactOptional(),
    autoUpgrade: z
      .boolean()
      .meta({ description: 'Whether the nodes will be automatically upgraded.' })
      .exactOptional(),
    upgradeOptions: AutoUpgradeOptionsSchema.meta({
      description: 'Specifies the Auto Upgrade knobs for the node pool.',
    }).exactOptional(),
  })
  .meta({
    description:
      'NodeManagement defines the set of node management services turned on for the node pool.',
  })

export type NodeManagement = z.infer<typeof NodeManagementSchema>

export const ShieldedInstanceConfigSchema = z
  .object({
    enableIntegrityMonitoring: z
      .boolean()
      .meta({
        description:
          'Defines whether the instance has integrity monitoring enabled. Enables monitoring and attestation of the boot integrity of the instance. The attestation is performed against the integrity policy baseline. This baseline is initially derived from the implicitly trusted boot image when the instance is created.',
      })
      .exactOptional(),
    enableSecureBoot: z
      .boolean()
      .meta({
        description:
          'Defines whether the instance has Secure Boot enabled. Secure Boot helps ensure that the system only runs authentic software by verifying the digital signature of all boot components, and halting the boot process if signature verification fails.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A set of Shielded Instance options.' })

export type ShieldedInstanceConfig = z.infer<typeof ShieldedInstanceConfigSchema>

export const AutoscaledRolloutPolicySchema = z
  .object({})
  .meta({
    description:
      'Autoscaled rollout policy uses cluster autoscaler during blue-green upgrades to scale both the green and blue pools.',
  })

export type AutoscaledRolloutPolicy = z.infer<typeof AutoscaledRolloutPolicySchema>

export const StandardRolloutPolicySchema = z
  .object({
    batchNodeCount: z
      .int32()
      .meta({ description: 'Number of blue nodes to drain in a batch.' })
      .exactOptional(),
    batchPercentage: z
      .float32()
      .meta({
        description:
          'Percentage of the blue pool nodes to drain in a batch. The range of this field should be (0.0, 1.0].',
      })
      .exactOptional(),
    batchSoakDuration: z
      .string()
      .meta({ description: 'Soak time after each batch gets drained. Default to zero.' })
      .exactOptional(),
  })
  .meta({ description: 'Standard rollout policy is the default policy for blue-green.' })

export type StandardRolloutPolicy = z.infer<typeof StandardRolloutPolicySchema>

export const BlueGreenSettingsSchema = z
  .object({
    autoscaledRolloutPolicy: AutoscaledRolloutPolicySchema.meta({
      description: 'Autoscaled policy for cluster autoscaler enabled blue-green upgrade.',
    }).exactOptional(),
    nodePoolSoakDuration: z
      .string()
      .meta({
        description:
          'Time needed after draining entire blue pool. After this period, blue pool will be cleaned up.',
      })
      .exactOptional(),
    standardRolloutPolicy: StandardRolloutPolicySchema.meta({
      description: 'Standard policy for the blue-green upgrade.',
    }).exactOptional(),
  })
  .meta({ description: 'Settings for blue-green upgrade.' })

export type BlueGreenSettings = z.infer<typeof BlueGreenSettingsSchema>

export const UpgradeSettingsSchema = z
  .object({
    blueGreenSettings: BlueGreenSettingsSchema.meta({
      description: 'Settings for blue-green upgrade strategy.',
    }).exactOptional(),
    maxSurge: z
      .int32()
      .meta({
        description:
          'The maximum number of nodes that can be created beyond the current size of the node pool during the upgrade process.',
      })
      .exactOptional(),
    maxUnavailable: z
      .int32()
      .meta({
        description:
          'The maximum number of nodes that can be simultaneously unavailable during the upgrade process. A node is considered available if its status is Ready.',
      })
      .exactOptional(),
    strategy: z
      .enum(['NODE_POOL_UPDATE_STRATEGY_UNSPECIFIED', 'BLUE_GREEN', 'SURGE'])
      .meta({ description: 'Update strategy of the node pool.' })
      .exactOptional(),
  })
  .meta({
    description:
      'These upgrade settings control the level of parallelism and the level of disruption caused by an upgrade. maxUnavailable controls the number of nodes that can be simultaneously unavailable. maxSurge controls the number of additional nodes that can be added to the node pool temporarily for the time of the upgrade to increase the number of available nodes. (maxUnavailable + maxSurge) determines the level of parallelism (how many nodes are being upgraded at the same time). Note: upgrades inevitably introduce some disruption since workloads need to be moved from old nodes to new, upgraded ones. Even if maxUnavailable=0, this holds true. (Disruption stays within the limits of PodDisruptionBudget, if it is configured.) Consider a hypothetical node pool with 5 nodes having maxSurge=2, maxUnavailable=1. This means the upgrade process upgrades 3 nodes simultaneously. It creates 2 additional (upgraded) nodes, then it brings down 3 old (not yet upgraded) nodes at the same time. This ensures that there are always at least 4 nodes available. These upgrade settings configure the upgrade strategy for the node pool. Use strategy to switch between the strategies applied to the node pool. If the strategy is SURGE, use max_surge and max_unavailable to control the level of parallelism and the level of disruption caused by upgrade. 1. maxSurge controls the number of additional nodes that can be added to the node pool temporarily for the time of the upgrade to increase the number of available nodes. 2. maxUnavailable controls the number of nodes that can be simultaneously unavailable. 3. (maxUnavailable + maxSurge) determines the level of parallelism (how many nodes are being upgraded at the same time). If the strategy is BLUE_GREEN, use blue_green_settings to configure the blue-green upgrade related settings. 1. standard_rollout_policy is the default policy. The policy is used to control the way blue pool gets drained. The draining is executed in the batch mode. The batch size could be specified as either percentage of the node pool size or the number of nodes. batch_soak_duration is the soak time after each batch gets drained. 2. node_pool_soak_duration is the soak time after all blue nodes are drained. After this period, the blue pool nodes will be deleted.',
  })

export type UpgradeSettings = z.infer<typeof UpgradeSettingsSchema>

export const AutoprovisioningNodePoolDefaultsSchema = z
  .object({
    bootDiskKmsKey: z
      .string()
      .meta({
        description:
          ' The Customer Managed Encryption Key used to encrypt the boot disk attached to each node in the node pool. This should be of the form projects/[KEY_PROJECT_ID]/locations/[LOCATION]/keyRings/[RING_NAME]/cryptoKeys/[KEY_NAME]. For more information about protecting resources with Cloud KMS Keys please see: https://cloud.google.com/compute/docs/disks/customer-managed-encryption',
      })
      .exactOptional(),
    diskSizeGb: z
      .int32()
      .meta({
        description:
          'Size of the disk attached to each node, specified in GB. The smallest allowed disk size is 10GB. If unspecified, the default disk size is 100GB.',
      })
      .exactOptional(),
    diskType: z
      .string()
      .meta({
        description:
          "Type of the disk attached to each node (e.g. 'pd-standard', 'pd-ssd' or 'pd-balanced') If unspecified, the default disk type is 'pd-standard'",
      })
      .exactOptional(),
    imageType: z
      .string()
      .meta({
        description:
          'The image type to use for NAP created node. Please see https://cloud.google.com/kubernetes-engine/docs/concepts/node-images for available image types.',
      })
      .exactOptional(),
    insecureKubeletReadonlyPortEnabled: z
      .boolean()
      .meta({ description: 'Enable or disable Kubelet read only port.' })
      .exactOptional(),
    management: NodeManagementSchema.meta({
      description: 'NodeManagement configuration for this NodePool.',
    }).exactOptional(),
    minCpuPlatform: z
      .string()
      .meta({
        description:
          'Deprecated. Minimum CPU platform to be used for NAP created node pools. The instance may be scheduled on the specified or newer CPU platform. Applicable values are the friendly names of CPU platforms, such as minCpuPlatform: Intel Haswell or minCpuPlatform: Intel Sandy Bridge. For more information, read [how to specify min CPU platform](https://cloud.google.com/compute/docs/instances/specify-min-cpu-platform). This field is deprecated, min_cpu_platform should be specified using `cloud.google.com/requested-min-cpu-platform` label selector on the pod. To unset the min cpu platform field pass "automatic" as field value.',
        deprecated: true,
      })
      .exactOptional(),
    oauthScopes: z
      .array(z.string())
      .meta({
        description:
          'The set of Google API scopes to be made available on all of the node VMs under the "default" service account. The following scopes are recommended, but not required, and by default are not included: * `https://www.googleapis.com/auth/compute` is required for mounting persistent storage on your nodes. * `https://www.googleapis.com/auth/devstorage.read_only` is required for communicating with **gcr.io** (the [Google Container Registry](https://cloud.google.com/container-registry/)). If unspecified, no scopes are added, unless Cloud Logging or Cloud Monitoring are enabled, in which case their required scopes will be added.',
      })
      .exactOptional(),
    serviceAccount: z
      .string()
      .meta({
        description:
          'The Google Cloud Platform Service Account to be used by the node VMs. Specify the email address of the Service Account; otherwise, if no Service Account is specified, the "default" service account is used.',
      })
      .exactOptional(),
    shieldedInstanceConfig: ShieldedInstanceConfigSchema.meta({
      description: 'Shielded Instance options.',
    }).exactOptional(),
    upgradeSettings: UpgradeSettingsSchema.meta({
      description: 'Upgrade settings control disruption and speed of the upgrade.',
    }).exactOptional(),
  })
  .meta({
    description:
      'AutoprovisioningNodePoolDefaults contains defaults for a node pool created by NAP.',
  })

export type AutoprovisioningNodePoolDefaults = z.infer<
  typeof AutoprovisioningNodePoolDefaultsSchema
>

export const AvailableVersionSchema = z
  .object({
    reason: z.string().meta({ description: 'Reason for availability.' }).exactOptional(),
    version: z.string().meta({ description: 'Kubernetes version.' }).exactOptional(),
  })
  .meta({ description: 'Deprecated.', deprecated: true })

export type AvailableVersion = z.infer<typeof AvailableVersionSchema>

export const BestEffortProvisioningSchema = z
  .object({
    enabled: z
      .boolean()
      .meta({
        description:
          'When this is enabled, cluster/node pool creations will ignore non-fatal errors like stockout to best provision as many nodes as possible right now and eventually bring up all target number of nodes',
      })
      .exactOptional(),
    minProvisionNodes: z
      .int32()
      .meta({
        description:
          'Minimum number of nodes to be provisioned to be considered as succeeded, and the rest of nodes will be provisioned gradually and eventually when stockout issue has been resolved.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Best effort provisioning.' })

export type BestEffortProvisioning = z.infer<typeof BestEffortProvisioningSchema>

export const BigQueryDestinationSchema = z
  .object({
    datasetId: z.string().meta({ description: 'The ID of a BigQuery Dataset.' }).exactOptional(),
  })
  .meta({
    description: 'Parameters for using BigQuery as the destination of resource usage export.',
  })

export type BigQueryDestination = z.infer<typeof BigQueryDestinationSchema>

export const PolicyBindingSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'The relative resource name of the binauthz platform policy to audit. GKE platform policies have the following format: `projects/{project_number}/platforms/gke/policies/{policy_id}`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Binauthz policy that applies to this cluster.' })

export type PolicyBinding = z.infer<typeof PolicyBindingSchema>

export const BinaryAuthorizationSchema = z
  .object({
    enabled: z
      .boolean()
      .meta({
        description:
          'This field is deprecated. Leave this unset and instead configure BinaryAuthorization using evaluation_mode. If evaluation_mode is set to anything other than EVALUATION_MODE_UNSPECIFIED, this field is ignored.',
        deprecated: true,
      })
      .exactOptional(),
    evaluationMode: z
      .enum([
        'EVALUATION_MODE_UNSPECIFIED',
        'DISABLED',
        'PROJECT_SINGLETON_POLICY_ENFORCE',
        'POLICY_BINDINGS',
        'POLICY_BINDINGS_AND_PROJECT_SINGLETON_POLICY_ENFORCE',
      ])
      .meta({
        description:
          'Mode of operation for binauthz policy evaluation. If unspecified, defaults to DISABLED.',
      })
      .exactOptional(),
    policyBindings: z
      .array(PolicyBindingSchema)
      .meta({ description: 'Optional. Binauthz policies that apply to this cluster.' })
      .exactOptional(),
  })
  .meta({ description: 'Configuration for Binary Authorization.' })

export type BinaryAuthorization = z.infer<typeof BinaryAuthorizationSchema>

export const BlueGreenInfoSchema = z
  .object({
    blueInstanceGroupUrls: z
      .array(z.string())
      .meta({
        description:
          'The resource URLs of the [managed instance groups] (/compute/docs/instance-groups/creating-groups-of-managed-instances) associated with blue pool.',
      })
      .exactOptional(),
    bluePoolDeletionStartTime: z
      .string()
      .meta({
        description:
          'Time to start deleting blue pool to complete blue-green upgrade, in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.',
      })
      .exactOptional(),
    greenInstanceGroupUrls: z
      .array(z.string())
      .meta({
        description:
          'The resource URLs of the [managed instance groups] (/compute/docs/instance-groups/creating-groups-of-managed-instances) associated with green pool.',
      })
      .exactOptional(),
    greenPoolVersion: z.string().meta({ description: 'Version of green pool.' }).exactOptional(),
    phase: z
      .enum([
        'PHASE_UNSPECIFIED',
        'UPDATE_STARTED',
        'CREATING_GREEN_POOL',
        'CORDONING_BLUE_POOL',
        'WAITING_TO_DRAIN_BLUE_POOL',
        'DRAINING_BLUE_POOL',
        'NODE_POOL_SOAKING',
        'DELETING_BLUE_POOL',
        'ROLLBACK_STARTED',
      ])
      .meta({ description: 'Current blue-green upgrade phase.' })
      .exactOptional(),
  })
  .meta({ description: 'Information relevant to blue-green upgrade.' })

export type BlueGreenInfo = z.infer<typeof BlueGreenInfoSchema>

export const CancelOperationRequestSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'The name (project, location, operation id) of the operation to cancel. Specified in the format `projects/*/locations/*/operations/*`.',
      })
      .exactOptional(),
    operationId: z
      .string()
      .meta({
        description:
          'Required. Deprecated. The server-assigned `name` of the operation. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      })
      .exactOptional(),
    projectId: z
      .string()
      .meta({
        description:
          'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
        deprecated: true,
      })
      .exactOptional(),
    zone: z
      .string()
      .meta({
        description:
          'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the operation resides. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'CancelOperationRequest cancels a single operation.' })

export type CancelOperationRequest = z.infer<typeof CancelOperationRequestSchema>

export const CheckAutopilotCompatibilityResponseSchema = z
  .object({
    issues: z
      .array(AutopilotCompatibilityIssueSchema)
      .meta({ description: 'The list of issues for the given operation.' })
      .exactOptional(),
    summary: z
      .string()
      .meta({ description: 'The summary of the autopilot compatibility response.' })
      .exactOptional(),
  })
  .meta({ description: 'CheckAutopilotCompatibilityResponse has a list of compatibility issues.' })

export type CheckAutopilotCompatibilityResponse = z.infer<
  typeof CheckAutopilotCompatibilityResponseSchema
>

export const CidrBlockSchema = z
  .object({
    cidrBlock: z
      .string()
      .meta({ description: 'cidr_block must be specified in CIDR notation.' })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'display_name is an optional field for users to identify CIDR blocks.' })
      .exactOptional(),
  })
  .meta({ description: 'CidrBlock contains an optional name and one CIDR block.' })

export type CidrBlock = z.infer<typeof CidrBlockSchema>

export const ClientCertificateConfigSchema = z
  .object({
    issueClientCertificate: z
      .boolean()
      .meta({ description: 'Issue a client certificate.' })
      .exactOptional(),
  })
  .meta({ description: 'Configuration for client certificates on the cluster.' })

export type ClientCertificateConfig = z.infer<typeof ClientCertificateConfigSchema>

export const ResourceLimitSchema = z
  .object({
    maximum: z
      .string()
      .meta({ description: 'Maximum amount of the resource in the cluster.' })
      .exactOptional(),
    minimum: z
      .string()
      .meta({ description: 'Minimum amount of the resource in the cluster.' })
      .exactOptional(),
    resourceType: z
      .string()
      .meta({ description: 'Resource name "cpu", "memory" or gpu-specific string.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information about amount of some resource in the cluster. For memory, value should be in GB.',
  })

export type ResourceLimit = z.infer<typeof ResourceLimitSchema>

export const ClusterAutoscalingSchema = z
  .object({
    autoprovisioningLocations: z
      .array(z.string())
      .meta({
        description:
          "The list of Google Compute Engine [zones](https://cloud.google.com/compute/docs/zones#available) in which the NodePool's nodes can be created by NAP.",
      })
      .exactOptional(),
    autoprovisioningNodePoolDefaults: AutoprovisioningNodePoolDefaultsSchema.meta({
      description:
        'AutoprovisioningNodePoolDefaults contains defaults for a node pool created by NAP.',
    }).exactOptional(),
    autoscalingProfile: z
      .enum(['PROFILE_UNSPECIFIED', 'OPTIMIZE_UTILIZATION', 'BALANCED'])
      .meta({ description: 'Defines autoscaling behaviour.' })
      .exactOptional(),
    enableNodeAutoprovisioning: z
      .boolean()
      .meta({ description: 'Enables automatic node pool creation and deletion.' })
      .exactOptional(),
    resourceLimits: z
      .array(ResourceLimitSchema)
      .meta({
        description:
          'Contains global constraints regarding minimum and maximum amount of resources in the cluster.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'ClusterAutoscaling contains global, per-cluster information required by Cluster Autoscaler to automatically adjust the size of the cluster and create/delete node pools based on the current needs.',
  })

export type ClusterAutoscaling = z.infer<typeof ClusterAutoscalingSchema>

export const ClusterTelemetrySchema = z
  .object({
    type: z
      .enum(['UNSPECIFIED', 'DISABLED', 'ENABLED', 'SYSTEM_ONLY'])
      .meta({ description: 'Type of the integration.' })
      .exactOptional(),
  })
  .meta({ description: 'Telemetry integration for the cluster.' })

export type ClusterTelemetry = z.infer<typeof ClusterTelemetrySchema>

export const StatusConditionSchema = z
  .object({
    canonicalCode: z
      .enum([
        'OK',
        'CANCELLED',
        'UNKNOWN',
        'INVALID_ARGUMENT',
        'DEADLINE_EXCEEDED',
        'NOT_FOUND',
        'ALREADY_EXISTS',
        'PERMISSION_DENIED',
        'UNAUTHENTICATED',
        'RESOURCE_EXHAUSTED',
        'FAILED_PRECONDITION',
        'ABORTED',
        'OUT_OF_RANGE',
        'UNIMPLEMENTED',
        'INTERNAL',
        'UNAVAILABLE',
        'DATA_LOSS',
      ])
      .meta({ description: 'Canonical code of the condition.' })
      .exactOptional(),
    code: z
      .enum([
        'UNKNOWN',
        'GCE_STOCKOUT',
        'GKE_SERVICE_ACCOUNT_DELETED',
        'GCE_QUOTA_EXCEEDED',
        'SET_BY_OPERATOR',
        'CLOUD_KMS_KEY_ERROR',
        'CA_EXPIRING',
      ])
      .meta({
        description:
          'Machine-friendly representation of the condition Deprecated. Use canonical_code instead.',
        deprecated: true,
      })
      .exactOptional(),
    message: z
      .string()
      .meta({ description: 'Human-friendly representation of the condition' })
      .exactOptional(),
  })
  .meta({
    description:
      'StatusCondition describes why a cluster or a node pool has a certain status (e.g., ERROR or DEGRADED).',
  })

export type StatusCondition = z.infer<typeof StatusConditionSchema>

export const ConfidentialNodesSchema = z
  .object({
    enabled: z
      .boolean()
      .meta({ description: 'Whether Confidential Nodes feature is enabled.' })
      .exactOptional(),
  })
  .meta({
    description:
      'ConfidentialNodes is configuration for the confidential nodes feature, which makes nodes run on confidential VMs.',
  })

export type ConfidentialNodes = z.infer<typeof ConfidentialNodesSchema>

export const CostManagementConfigSchema = z
  .object({
    enabled: z
      .boolean()
      .meta({ description: 'Whether the feature is enabled or not.' })
      .exactOptional(),
  })
  .meta({ description: 'Configuration for fine-grained cost management feature.' })

export type CostManagementConfig = z.infer<typeof CostManagementConfigSchema>

export const DatabaseEncryptionSchema = z
  .object({
    keyName: z
      .string()
      .meta({
        description:
          'Name of CloudKMS key to use for the encryption of secrets in etcd. Ex. projects/my-project/locations/global/keyRings/my-ring/cryptoKeys/my-key',
      })
      .exactOptional(),
    state: z
      .enum(['UNKNOWN', 'ENCRYPTED', 'DECRYPTED'])
      .meta({ description: 'The desired state of etcd encryption.' })
      .exactOptional(),
  })
  .meta({ description: 'Configuration of etcd encryption.' })

export type DatabaseEncryption = z.infer<typeof DatabaseEncryptionSchema>

export const K8sBetaAPIConfigSchema = z
  .object({
    enabledApis: z
      .array(z.string())
      .meta({ description: 'api name, e.g. storage.k8s.io/v1beta1/csistoragecapacities.' })
      .exactOptional(),
  })
  .meta({ description: 'Kubernetes open source beta apis enabled on the cluster.' })

export type K8sBetaAPIConfig = z.infer<typeof K8sBetaAPIConfigSchema>

export const EnterpriseConfigSchema = z
  .object({
    clusterTier: z
      .enum(['CLUSTER_TIER_UNSPECIFIED', 'STANDARD', 'ENTERPRISE'])
      .meta({
        description:
          'Output only. [Output only] cluster_tier specifies the premium tier of the cluster.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'EnterpriseConfig is the cluster enterprise configuration.' })

export type EnterpriseConfig = z.infer<typeof EnterpriseConfigSchema>

export const FleetSchema = z
  .object({
    membership: z
      .string()
      .meta({
        description:
          '[Output only] The full resource name of the registered fleet membership of the cluster, in the format `//gkehub.googleapis.com/projects/*/locations/*/memberships/*`.',
      })
      .exactOptional(),
    preRegistered: z
      .boolean()
      .meta({
        description: '[Output only] Whether the cluster has been registered through the fleet API.',
      })
      .exactOptional(),
    project: z
      .string()
      .meta({
        description:
          'The Fleet host project(project ID or project number) where this cluster will be registered to. This field cannot be changed after the cluster has been registered.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Fleet is the fleet configuration for the cluster.' })

export type Fleet = z.infer<typeof FleetSchema>

export const IdentityServiceConfigSchema = z
  .object({
    enabled: z
      .boolean()
      .meta({ description: 'Whether to enable the Identity Service component' })
      .exactOptional(),
  })
  .meta({
    description:
      'IdentityServiceConfig is configuration for Identity Service which allows customers to use external identity providers with the K8S API',
  })

export type IdentityServiceConfig = z.infer<typeof IdentityServiceConfigSchema>

export const PodCIDROverprovisionConfigSchema = z
  .object({
    disable: z
      .boolean()
      .meta({
        description:
          'Whether Pod CIDR overprovisioning is disabled. Note: Pod CIDR overprovisioning is enabled by default.',
      })
      .exactOptional(),
  })
  .meta({ description: '[PRIVATE FIELD] Config for pod CIDR size overprovisioning.' })

export type PodCIDROverprovisionConfig = z.infer<typeof PodCIDROverprovisionConfigSchema>

export const IPAllocationPolicySchema = z
  .object({
    additionalPodRangesConfig: AdditionalPodRangesConfigSchema.meta({
      description:
        'Output only. [Output only] The additional pod ranges that are added to the cluster. These pod ranges can be used by new node pools to allocate pod IPs automatically. Once the range is removed it will not show up in IPAllocationPolicy.',
      readOnly: true,
    }).exactOptional(),
    allowRouteOverlap: z
      .boolean()
      .meta({
        description:
          'If true, allow allocation of cluster CIDR ranges that overlap with certain kinds of network routes. By default we do not allow cluster CIDR ranges to intersect with any user declared routes. With allow_route_overlap == true, we allow overlapping with CIDR ranges that are larger than the cluster CIDR range. If this field is set to true, then cluster and services CIDRs must be fully-specified (e.g. `10.96.0.0/14`, but not `/14`), which means: 1) When `use_ip_aliases` is true, `cluster_ipv4_cidr_block` and `services_ipv4_cidr_block` must be fully-specified. 2) When `use_ip_aliases` is false, `cluster.cluster_ipv4_cidr` muse be fully-specified.',
      })
      .exactOptional(),
    clusterIpv4Cidr: z
      .string()
      .meta({
        description: 'This field is deprecated, use cluster_ipv4_cidr_block.',
        deprecated: true,
      })
      .exactOptional(),
    clusterIpv4CidrBlock: z
      .string()
      .meta({
        description:
          'The IP address range for the cluster pod IPs. If this field is set, then `cluster.cluster_ipv4_cidr` must be left blank. This field is only applicable when `use_ip_aliases` is true. Set to blank to have a range chosen with the default size. Set to /netmask (e.g. `/14`) to have a range chosen with a specific netmask. Set to a [CIDR](http://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing) notation (e.g. `10.96.0.0/14`) from the RFC-1918 private networks (e.g. `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`) to pick a specific range to use.',
      })
      .exactOptional(),
    clusterSecondaryRangeName: z
      .string()
      .meta({
        description:
          'The name of the secondary range to be used for the cluster CIDR block. The secondary range will be used for pod IP addresses. This must be an existing secondary range associated with the cluster subnetwork. This field is only applicable with use_ip_aliases and create_subnetwork is false.',
      })
      .exactOptional(),
    createSubnetwork: z
      .boolean()
      .meta({
        description:
          'Whether a new subnetwork will be created automatically for the cluster. This field is only applicable when `use_ip_aliases` is true.',
      })
      .exactOptional(),
    defaultPodIpv4RangeUtilization: z
      .number()
      .meta({
        description:
          'Output only. [Output only] The utilization of the cluster default IPv4 range for the pod. The ratio is Usage/[Total number of IPs in the secondary range], Usage=numNodes*numZones*podIPsPerNode.',
        readOnly: true,
      })
      .exactOptional(),
    ipv6AccessType: z
      .enum(['IPV6_ACCESS_TYPE_UNSPECIFIED', 'INTERNAL', 'EXTERNAL'])
      .meta({
        description: 'The ipv6 access type (internal or external) when create_subnetwork is true',
      })
      .exactOptional(),
    nodeIpv4Cidr: z
      .string()
      .meta({
        description: 'This field is deprecated, use node_ipv4_cidr_block.',
        deprecated: true,
      })
      .exactOptional(),
    nodeIpv4CidrBlock: z
      .string()
      .meta({
        description:
          'The IP address range of the instance IPs in this cluster. This is applicable only if `create_subnetwork` is true. Set to blank to have a range chosen with the default size. Set to /netmask (e.g. `/14`) to have a range chosen with a specific netmask. Set to a [CIDR](http://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing) notation (e.g. `10.96.0.0/14`) from the RFC-1918 private networks (e.g. `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`) to pick a specific range to use.',
      })
      .exactOptional(),
    podCidrOverprovisionConfig: PodCIDROverprovisionConfigSchema.meta({
      description:
        '[PRIVATE FIELD] Pod CIDR size overprovisioning config for the cluster. Pod CIDR size per node depends on max_pods_per_node. By default, the value of max_pods_per_node is doubled and then rounded off to next power of 2 to get the size of pod CIDR block per node. Example: max_pods_per_node of 30 would result in 64 IPs (/26). This config can disable the doubling of IPs (we still round off to next power of 2) Example: max_pods_per_node of 30 will result in 32 IPs (/27) when overprovisioning is disabled.',
    }).exactOptional(),
    servicesIpv4Cidr: z
      .string()
      .meta({
        description: 'This field is deprecated, use services_ipv4_cidr_block.',
        deprecated: true,
      })
      .exactOptional(),
    servicesIpv4CidrBlock: z
      .string()
      .meta({
        description:
          'The IP address range of the services IPs in this cluster. If blank, a range will be automatically chosen with the default size. This field is only applicable when `use_ip_aliases` is true. Set to blank to have a range chosen with the default size. Set to /netmask (e.g. `/14`) to have a range chosen with a specific netmask. Set to a [CIDR](http://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing) notation (e.g. `10.96.0.0/14`) from the RFC-1918 private networks (e.g. `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`) to pick a specific range to use.',
      })
      .exactOptional(),
    servicesIpv6CidrBlock: z
      .string()
      .meta({
        description: 'Output only. [Output only] The services IPv6 CIDR block for the cluster.',
        readOnly: true,
      })
      .exactOptional(),
    servicesSecondaryRangeName: z
      .string()
      .meta({
        description:
          'The name of the secondary range to be used as for the services CIDR block. The secondary range will be used for service ClusterIPs. This must be an existing secondary range associated with the cluster subnetwork. This field is only applicable with use_ip_aliases and create_subnetwork is false.',
      })
      .exactOptional(),
    stackType: z
      .enum(['STACK_TYPE_UNSPECIFIED', 'IPV4', 'IPV4_IPV6'])
      .meta({ description: 'IP stack type' })
      .exactOptional(),
    subnetIpv6CidrBlock: z
      .string()
      .meta({
        description:
          "Output only. [Output only] The subnet's IPv6 CIDR block used by nodes and pods.",
        readOnly: true,
      })
      .exactOptional(),
    subnetworkName: z
      .string()
      .meta({
        description:
          'A custom subnetwork name to be used if `create_subnetwork` is true. If this field is empty, then an automatic name will be chosen for the new subnetwork.',
      })
      .exactOptional(),
    tpuIpv4CidrBlock: z
      .string()
      .meta({
        description:
          'The IP address range of the Cloud TPUs in this cluster. If unspecified, a range will be automatically chosen with the default size. This field is only applicable when `use_ip_aliases` is true. If unspecified, the range will use the default size. Set to /netmask (e.g. `/14`) to have a range chosen with a specific netmask. Set to a [CIDR](http://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing) notation (e.g. `10.96.0.0/14`) from the RFC-1918 private networks (e.g. `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`) to pick a specific range to use. This field is deprecated, use cluster.tpu_config.ipv4_cidr_block instead.',
      })
      .exactOptional(),
    useIpAliases: z
      .boolean()
      .meta({
        description:
          'Whether alias IPs will be used for pod IPs in the cluster. This is used in conjunction with use_routes. It cannot be true if use_routes is true. If both use_ip_aliases and use_routes are false, then the server picks the default IP allocation mode',
      })
      .exactOptional(),
    useRoutes: z
      .boolean()
      .meta({
        description:
          'Whether routes will be used for pod IPs in the cluster. This is used in conjunction with use_ip_aliases. It cannot be true if use_ip_aliases is true. If both use_ip_aliases and use_routes are false, then the server picks the default IP allocation mode',
      })
      .exactOptional(),
  })
  .meta({ description: 'Configuration for controlling how IPs are allocated in the cluster.' })

export type IPAllocationPolicy = z.infer<typeof IPAllocationPolicySchema>

export const LegacyAbacSchema = z
  .object({
    enabled: z
      .boolean()
      .meta({
        description:
          'Whether the ABAC authorizer is enabled for this cluster. When enabled, identities in the system, including service accounts, nodes, and controllers, will have statically granted permissions beyond those provided by the RBAC configuration or IAM.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Configuration for the legacy Attribute Based Access Control authorization mode.',
  })

export type LegacyAbac = z.infer<typeof LegacyAbacSchema>

export const LoggingComponentConfigSchema = z
  .object({
    enableComponents: z
      .array(
        z.enum([
          'COMPONENT_UNSPECIFIED',
          'SYSTEM_COMPONENTS',
          'WORKLOADS',
          'APISERVER',
          'SCHEDULER',
          'CONTROLLER_MANAGER',
        ]),
      )
      .meta({
        description: 'Select components to collect logs. An empty set would disable all logging.',
      })
      .exactOptional(),
  })
  .meta({ description: 'LoggingComponentConfig is cluster logging component configuration.' })

export type LoggingComponentConfig = z.infer<typeof LoggingComponentConfigSchema>

export const LoggingConfigSchema = z
  .object({
    componentConfig: LoggingComponentConfigSchema.meta({
      description: 'Logging components configuration',
    }).exactOptional(),
  })
  .meta({ description: 'LoggingConfig is cluster logging configuration.' })

export type LoggingConfig = z.infer<typeof LoggingConfigSchema>

export const DailyMaintenanceWindowSchema = z
  .object({
    duration: z
      .string()
      .meta({
        description:
          '[Output only] Duration of the time window, automatically chosen to be smallest possible in the given scenario.',
      })
      .exactOptional(),
    startTime: z
      .string()
      .meta({
        description:
          'Time within the maintenance window to start the maintenance operations. It must be in format "HH:MM", where HH : [00-23] and MM : [00-59] GMT.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Time window specified for daily maintenance operations.' })

export type DailyMaintenanceWindow = z.infer<typeof DailyMaintenanceWindowSchema>

export const MaintenanceExclusionOptionsSchema = z
  .object({
    scope: z
      .enum(['NO_UPGRADES', 'NO_MINOR_UPGRADES', 'NO_MINOR_OR_NODE_UPGRADES'])
      .meta({
        description:
          'Scope specifies the upgrade scope which upgrades are blocked by the exclusion.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents the Maintenance exclusion option.' })

export type MaintenanceExclusionOptions = z.infer<typeof MaintenanceExclusionOptionsSchema>

export const TimeWindowSchema = z
  .object({
    endTime: z
      .string()
      .meta({
        description:
          'The time that the window ends. The end time should take place after the start time.',
      })
      .exactOptional(),
    maintenanceExclusionOptions: MaintenanceExclusionOptionsSchema.meta({
      description: 'MaintenanceExclusionOptions provides maintenance exclusion related options.',
    }).exactOptional(),
    startTime: z
      .string()
      .meta({ description: 'The time that the window first starts.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents an arbitrary window of time.' })

export type TimeWindow = z.infer<typeof TimeWindowSchema>

export const RecurringTimeWindowSchema = z
  .object({
    recurrence: z
      .string()
      .meta({
        description:
          "An RRULE (https://tools.ietf.org/html/rfc5545#section-3.8.5.3) for how this window reccurs. They go on for the span of time between the start and end time. For example, to have something repeat every weekday, you'd use: `FREQ=WEEKLY;BYDAY=MO,TU,WE,TH,FR` To repeat some window daily (equivalent to the DailyMaintenanceWindow): `FREQ=DAILY` For the first weekend of every month: `FREQ=MONTHLY;BYSETPOS=1;BYDAY=SA,SU` This specifies how frequently the window starts. Eg, if you wanted to have a 9-5 UTC-4 window every weekday, you'd use something like: ``` start time = 2019-01-01T09:00:00-0400 end time = 2019-01-01T17:00:00-0400 recurrence = FREQ=WEEKLY;BYDAY=MO,TU,WE,TH,FR ``` Windows can span multiple days. Eg, to make the window encompass every weekend from midnight Saturday till the last minute of Sunday UTC: ``` start time = 2019-01-05T00:00:00Z end time = 2019-01-07T23:59:00Z recurrence = FREQ=WEEKLY;BYDAY=SA ``` Note the start and end time's specific dates are largely arbitrary except to specify duration of the window and when it first starts. The FREQ values of HOURLY, MINUTELY, and SECONDLY are not supported.",
      })
      .exactOptional(),
    window: TimeWindowSchema.meta({
      description: 'The window of the first recurrence.',
    }).exactOptional(),
  })
  .meta({ description: 'Represents an arbitrary window of time that recurs.' })

export type RecurringTimeWindow = z.infer<typeof RecurringTimeWindowSchema>

export const MaintenanceWindowSchema = z
  .object({
    dailyMaintenanceWindow: DailyMaintenanceWindowSchema.meta({
      description: 'DailyMaintenanceWindow specifies a daily maintenance operation window.',
    }).exactOptional(),
    maintenanceExclusions: z
      .record(z.string(), TimeWindowSchema)
      .meta({
        description:
          'Exceptions to maintenance window. Non-emergency maintenance should not occur in these windows.',
      })
      .exactOptional(),
    recurringWindow: RecurringTimeWindowSchema.meta({
      description:
        'RecurringWindow specifies some number of recurring time periods for maintenance to occur. The time windows may be overlapping. If no maintenance windows are set, maintenance can occur at any time.',
    }).exactOptional(),
  })
  .meta({
    description: 'MaintenanceWindow defines the maintenance window to be used for the cluster.',
  })

export type MaintenanceWindow = z.infer<typeof MaintenanceWindowSchema>

export const MaintenancePolicySchema = z
  .object({
    resourceVersion: z
      .string()
      .meta({
        description:
          "A hash identifying the version of this policy, so that updates to fields of the policy won't accidentally undo intermediate changes (and so that users of the API unaware of some fields won't accidentally remove other fields). Make a `get()` request to the cluster to get the current resource version and include it with requests to set the policy.",
      })
      .exactOptional(),
    window: MaintenanceWindowSchema.meta({
      description: 'Specifies the maintenance window in which maintenance may be performed.',
    }).exactOptional(),
  })
  .meta({
    description: 'MaintenancePolicy defines the maintenance policy to be used for the cluster.',
  })

export type MaintenancePolicy = z.infer<typeof MaintenancePolicySchema>

export const MasterSchema = z
  .object({})
  .meta({ description: 'Master is the configuration for components on master.' })

export type Master = z.infer<typeof MasterSchema>

export const MasterAuthSchema = z
  .object({
    clientCertificate: z
      .string()
      .meta({
        description:
          '[Output only] Base64-encoded public certificate used by clients to authenticate to the cluster endpoint.',
      })
      .exactOptional(),
    clientCertificateConfig: ClientCertificateConfigSchema.meta({
      description:
        'Configuration for client certificate authentication on the cluster. For clusters before v1.12, if no configuration is specified, a client certificate is issued.',
    }).exactOptional(),
    clientKey: z
      .string()
      .meta({
        description:
          '[Output only] Base64-encoded private key used by clients to authenticate to the cluster endpoint.',
      })
      .exactOptional(),
    clusterCaCertificate: z.string().exactOptional(),
    password: z
      .string()
      .meta({
        description:
          'The password to use for HTTP basic authentication to the master endpoint. Because the master endpoint is open to the Internet, you should create a strong password. If a password is provided for cluster creation, username must be non-empty. Warning: basic authentication is deprecated, and will be removed in GKE control plane versions 1.19 and newer. For a list of recommended authentication methods, see: https://cloud.google.com/kubernetes-engine/docs/how-to/api-server-authentication',
        deprecated: true,
      })
      .exactOptional(),
    username: z
      .string()
      .meta({
        description:
          'The username to use for HTTP basic authentication to the master endpoint. For clusters v1.6.0 and later, basic authentication can be disabled by leaving username unspecified (or setting it to the empty string). Warning: basic authentication is deprecated, and will be removed in GKE control plane versions 1.19 and newer. For a list of recommended authentication methods, see: https://cloud.google.com/kubernetes-engine/docs/how-to/api-server-authentication',
        deprecated: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The authentication information for accessing the master endpoint. Authentication can be done using HTTP basic auth or using client certificates.',
  })

export type MasterAuth = z.infer<typeof MasterAuthSchema>

export const MasterAuthorizedNetworksConfigSchema = z
  .object({
    cidrBlocks: z
      .array(CidrBlockSchema)
      .meta({
        description:
          'cidr_blocks define up to 10 external networks that could access Kubernetes master through HTTPS.',
      })
      .exactOptional(),
    enabled: z
      .boolean()
      .meta({ description: 'Whether or not master authorized networks is enabled.' })
      .exactOptional(),
    gcpPublicCidrsAccessEnabled: z
      .boolean()
      .meta({
        description: 'Whether master is accessbile via Google Compute Engine Public IP addresses.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Configuration options for the master authorized networks feature. Enabled master authorized networks will disallow all external traffic to access Kubernetes master through HTTPS except traffic from the given CIDR blocks, Google Compute Engine Public IPs and Google Prod IPs.',
  })

export type MasterAuthorizedNetworksConfig = z.infer<typeof MasterAuthorizedNetworksConfigSchema>

export const MeshCertificatesSchema = z
  .object({
    enableCertificates: z
      .boolean()
      .meta({
        description:
          'enable_certificates controls issuance of workload mTLS certificates. If set, the GKE Workload Identity Certificates controller and node agent will be deployed in the cluster, which can then be configured by creating a WorkloadCertificateConfig Custom Resource. Requires Workload Identity (workload_pool must be non-empty).',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Configuration for issuance of mTLS keys and certificates to Kubernetes pods.',
  })

export type MeshCertificates = z.infer<typeof MeshCertificatesSchema>

export const MonitoringComponentConfigSchema = z
  .object({
    enableComponents: z
      .array(
        z.enum([
          'COMPONENT_UNSPECIFIED',
          'SYSTEM_COMPONENTS',
          'WORKLOADS',
          'APISERVER',
          'SCHEDULER',
          'CONTROLLER_MANAGER',
          'STORAGE',
          'HPA',
          'POD',
          'DAEMONSET',
          'DEPLOYMENT',
          'STATEFULSET',
        ]),
      )
      .meta({
        description:
          'Select components to collect metrics. An empty set would disable all monitoring.',
      })
      .exactOptional(),
  })
  .meta({ description: 'MonitoringComponentConfig is cluster monitoring component configuration.' })

export type MonitoringComponentConfig = z.infer<typeof MonitoringComponentConfigSchema>

export const ManagedPrometheusConfigSchema = z
  .object({
    enabled: z.boolean().meta({ description: 'Enable Managed Collection.' }).exactOptional(),
  })
  .meta({
    description:
      'ManagedPrometheusConfig defines the configuration for Google Cloud Managed Service for Prometheus.',
  })

export type ManagedPrometheusConfig = z.infer<typeof ManagedPrometheusConfigSchema>

export const MonitoringConfigSchema = z
  .object({
    advancedDatapathObservabilityConfig: AdvancedDatapathObservabilityConfigSchema.meta({
      description: 'Configuration of Advanced Datapath Observability features.',
    }).exactOptional(),
    componentConfig: MonitoringComponentConfigSchema.meta({
      description: 'Monitoring components configuration',
    }).exactOptional(),
    managedPrometheusConfig: ManagedPrometheusConfigSchema.meta({
      description: 'Enable Google Cloud Managed Service for Prometheus in the cluster.',
    }).exactOptional(),
  })
  .meta({ description: 'MonitoringConfig is cluster monitoring configuration.' })

export type MonitoringConfig = z.infer<typeof MonitoringConfigSchema>

export const DefaultSnatStatusSchema = z
  .object({
    disabled: z
      .boolean()
      .meta({ description: 'Disables cluster default sNAT rules.' })
      .exactOptional(),
  })
  .meta({
    description:
      'DefaultSnatStatus contains the desired state of whether default sNAT should be disabled on the cluster.',
  })

export type DefaultSnatStatus = z.infer<typeof DefaultSnatStatusSchema>

export const DNSConfigSchema = z
  .object({
    clusterDns: z
      .enum(['PROVIDER_UNSPECIFIED', 'PLATFORM_DEFAULT', 'CLOUD_DNS', 'KUBE_DNS'])
      .meta({ description: 'cluster_dns indicates which in-cluster DNS provider should be used.' })
      .exactOptional(),
    clusterDnsDomain: z
      .string()
      .meta({
        description: 'cluster_dns_domain is the suffix used for all cluster service records.',
      })
      .exactOptional(),
    clusterDnsScope: z
      .enum(['DNS_SCOPE_UNSPECIFIED', 'CLUSTER_SCOPE', 'VPC_SCOPE'])
      .meta({
        description: 'cluster_dns_scope indicates the scope of access to cluster DNS records.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'DNSConfig contains the desired set of options for configuring clusterDNS.',
  })

export type DNSConfig = z.infer<typeof DNSConfigSchema>

export const GatewayAPIConfigSchema = z
  .object({
    channel: z
      .enum(['CHANNEL_UNSPECIFIED', 'CHANNEL_DISABLED', 'CHANNEL_EXPERIMENTAL', 'CHANNEL_STANDARD'])
      .meta({ description: 'The Gateway API release channel to use for Gateway API.' })
      .exactOptional(),
  })
  .meta({
    description: 'GatewayAPIConfig contains the desired config of Gateway API on this cluster.',
  })

export type GatewayAPIConfig = z.infer<typeof GatewayAPIConfigSchema>

export const ClusterNetworkPerformanceConfigSchema = z
  .object({
    totalEgressBandwidthTier: z
      .enum(['TIER_UNSPECIFIED', 'TIER_1'])
      .meta({ description: 'Specifies the total network bandwidth tier for the NodePool.' })
      .exactOptional(),
  })
  .meta({ description: 'Configuration of all network bandwidth tiers' })

export type ClusterNetworkPerformanceConfig = z.infer<typeof ClusterNetworkPerformanceConfigSchema>

export const ServiceExternalIPsConfigSchema = z
  .object({
    enabled: z
      .boolean()
      .meta({ description: 'Whether Services with ExternalIPs field are allowed or not.' })
      .exactOptional(),
  })
  .meta({ description: 'Config to block services with externalIPs field.' })

export type ServiceExternalIPsConfig = z.infer<typeof ServiceExternalIPsConfigSchema>

export const NetworkConfigSchema = z
  .object({
    datapathProvider: z
      .enum(['DATAPATH_PROVIDER_UNSPECIFIED', 'LEGACY_DATAPATH', 'ADVANCED_DATAPATH'])
      .meta({
        description:
          'The desired datapath provider for this cluster. By default, uses the IPTables-based kube-proxy implementation.',
      })
      .exactOptional(),
    defaultSnatStatus: DefaultSnatStatusSchema.meta({
      description:
        'Whether the cluster disables default in-node sNAT rules. In-node sNAT rules will be disabled when default_snat_status is disabled. When disabled is set to false, default IP masquerade rules will be applied to the nodes to prevent sNAT on cluster internal traffic.',
    }).exactOptional(),
    dnsConfig: DNSConfigSchema.meta({
      description: 'DNSConfig contains clusterDNS config for this cluster.',
    }).exactOptional(),
    enableFqdnNetworkPolicy: z
      .boolean()
      .meta({ description: 'Whether FQDN Network Policy is enabled on this cluster.' })
      .exactOptional(),
    enableIntraNodeVisibility: z
      .boolean()
      .meta({
        description:
          'Whether Intra-node visibility is enabled for this cluster. This makes same node pod to pod traffic visible for VPC network.',
      })
      .exactOptional(),
    enableL4ilbSubsetting: z
      .boolean()
      .meta({ description: 'Whether L4ILB Subsetting is enabled for this cluster.' })
      .exactOptional(),
    enableMultiNetworking: z
      .boolean()
      .meta({ description: 'Whether multi-networking is enabled for this cluster.' })
      .exactOptional(),
    gatewayApiConfig: GatewayAPIConfigSchema.meta({
      description: 'GatewayAPIConfig contains the desired config of Gateway API on this cluster.',
    }).exactOptional(),
    inTransitEncryptionConfig: z
      .enum([
        'IN_TRANSIT_ENCRYPTION_CONFIG_UNSPECIFIED',
        'IN_TRANSIT_ENCRYPTION_DISABLED',
        'IN_TRANSIT_ENCRYPTION_INTER_NODE_TRANSPARENT',
      ])
      .meta({ description: 'Specify the details of in-transit encryption.' })
      .exactOptional(),
    network: z
      .string()
      .meta({
        description:
          'Output only. The relative name of the Google Compute Engine network(https://cloud.google.com/compute/docs/networks-and-firewalls#networks) to which the cluster is connected. Example: projects/my-project/global/networks/my-network',
      })
      .exactOptional(),
    networkPerformanceConfig: ClusterNetworkPerformanceConfigSchema.meta({
      description: 'Network bandwidth tier configuration.',
    }).exactOptional(),
    privateIpv6GoogleAccess: z
      .enum([
        'PRIVATE_IPV6_GOOGLE_ACCESS_UNSPECIFIED',
        'PRIVATE_IPV6_GOOGLE_ACCESS_DISABLED',
        'PRIVATE_IPV6_GOOGLE_ACCESS_TO_GOOGLE',
        'PRIVATE_IPV6_GOOGLE_ACCESS_BIDIRECTIONAL',
      ])
      .meta({
        description:
          'The desired state of IPv6 connectivity to Google Services. By default, no private IPv6 access to or from Google Services (all access will be via IPv4)',
      })
      .exactOptional(),
    serviceExternalIpsConfig: ServiceExternalIPsConfigSchema.meta({
      description:
        'ServiceExternalIPsConfig specifies if services with externalIPs field are blocked or not.',
    }).exactOptional(),
    subnetwork: z
      .string()
      .meta({
        description:
          'Output only. The relative name of the Google Compute Engine [subnetwork](https://cloud.google.com/compute/docs/vpc) to which the cluster is connected. Example: projects/my-project/regions/us-central1/subnetworks/my-subnet',
      })
      .exactOptional(),
  })
  .meta({ description: 'NetworkConfig reports the relative names of network & subnetwork.' })

export type NetworkConfig = z.infer<typeof NetworkConfigSchema>

export const NetworkPolicySchema = z
  .object({
    enabled: z
      .boolean()
      .meta({ description: 'Whether network policy is enabled on the cluster.' })
      .exactOptional(),
    provider: z
      .enum(['PROVIDER_UNSPECIFIED', 'CALICO'])
      .meta({ description: 'The selected network policy provider.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Configuration options for the NetworkPolicy feature. https://kubernetes.io/docs/concepts/services-networking/networkpolicies/',
  })

export type NetworkPolicy = z.infer<typeof NetworkPolicySchema>

export const EphemeralStorageConfigSchema = z
  .object({
    localSsdCount: z
      .int32()
      .meta({
        description:
          "Number of local SSDs to use to back ephemeral storage. Uses NVMe interfaces. The limit for this value is dependent upon the maximum number of disk available on a machine per zone. See: https://cloud.google.com/compute/docs/disks/local-ssd for more information. A zero (or unset) value has different meanings depending on machine type being used: 1. For pre-Gen3 machines, which support flexible numbers of local ssds, zero (or unset) means to disable using local SSDs as ephemeral storage. 2. For Gen3 machines which dictate a specific number of local ssds, zero (or unset) means to use the default number of local ssds that goes with that machine type. For example, for a c3-standard-8-lssd machine, 2 local ssds would be provisioned. For c3-standard-8 (which doesn't support local ssds), 0 will be provisioned. See https://cloud.google.com/compute/docs/disks/local-ssd#choose_number_local_ssds for more info.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'EphemeralStorageConfig contains configuration for the ephemeral storage filesystem.',
  })

export type EphemeralStorageConfig = z.infer<typeof EphemeralStorageConfigSchema>

export const EphemeralStorageLocalSsdConfigSchema = z
  .object({
    localSsdCount: z
      .int32()
      .meta({
        description:
          "Number of local SSDs to use to back ephemeral storage. Uses NVMe interfaces. A zero (or unset) value has different meanings depending on machine type being used: 1. For pre-Gen3 machines, which support flexible numbers of local ssds, zero (or unset) means to disable using local SSDs as ephemeral storage. The limit for this value is dependent upon the maximum number of disk available on a machine per zone. See: https://cloud.google.com/compute/docs/disks/local-ssd for more information. 2. For Gen3 machines which dictate a specific number of local ssds, zero (or unset) means to use the default number of local ssds that goes with that machine type. For example, for a c3-standard-8-lssd machine, 2 local ssds would be provisioned. For c3-standard-8 (which doesn't support local ssds), 0 will be provisioned. See https://cloud.google.com/compute/docs/disks/local-ssd#choose_number_local_ssds for more info.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'EphemeralStorageLocalSsdConfig contains configuration for the node ephemeral storage using Local SSDs.',
  })

export type EphemeralStorageLocalSsdConfig = z.infer<typeof EphemeralStorageLocalSsdConfigSchema>

export const FastSocketSchema = z
  .object({
    enabled: z
      .boolean()
      .meta({ description: 'Whether Fast Socket features are enabled in the node pool.' })
      .exactOptional(),
  })
  .meta({ description: 'Configuration of Fast Socket feature.' })

export type FastSocket = z.infer<typeof FastSocketSchema>

export const GcfsConfigSchema = z
  .object({ enabled: z.boolean().meta({ description: 'Whether to use GCFS.' }).exactOptional() })
  .meta({ description: 'GcfsConfig contains configurations of Google Container File System.' })

export type GcfsConfig = z.infer<typeof GcfsConfigSchema>

export const VirtualNICSchema = z
  .object({
    enabled: z
      .boolean()
      .meta({ description: 'Whether gVNIC features are enabled in the node pool.' })
      .exactOptional(),
  })
  .meta({ description: 'Configuration of gVNIC feature.' })

export type VirtualNIC = z.infer<typeof VirtualNICSchema>

export const OpportunisticMaintenanceStrategySchema = z
  .object({
    maintenanceAvailabilityWindow: z
      .string()
      .meta({
        description:
          'The window of time that opportunistic maintenance can run. Example: A setting of 14 days implies that opportunistic maintenance can only be ran in the 2 weeks leading up to the scheduled maintenance date. Setting 28 days allows opportunistic maintenance to run at any time in the scheduled maintenance window (all `PERIODIC` maintenance is set 28 days in advance).',
      })
      .exactOptional(),
    minNodesPerPool: z
      .string()
      .meta({
        description:
          'The minimum nodes required to be available in a pool. Blocks maintenance if it would cause the number of running nodes to dip below this value.',
      })
      .exactOptional(),
    nodeIdleTimeWindow: z
      .string()
      .meta({
        description:
          'The amount of time that a node can remain idle (no customer owned workloads running), before triggering maintenance.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Strategy that will trigger maintenance on behalf of the customer.' })

export type OpportunisticMaintenanceStrategy = z.infer<
  typeof OpportunisticMaintenanceStrategySchema
>

export const HostMaintenancePolicySchema = z
  .object({
    maintenanceInterval: z
      .enum(['MAINTENANCE_INTERVAL_UNSPECIFIED', 'AS_NEEDED', 'PERIODIC'])
      .meta({ description: 'Specifies the frequency of planned maintenance events.' })
      .exactOptional(),
    opportunisticMaintenanceStrategy: OpportunisticMaintenanceStrategySchema.meta({
      description: 'Strategy that will trigger maintenance on behalf of the customer.',
    }).exactOptional(),
  })
  .meta({
    description:
      'HostMaintenancePolicy contains the maintenance policy for the hosts on which the GKE VMs run on.',
  })

export type HostMaintenancePolicy = z.infer<typeof HostMaintenancePolicySchema>

export const NodeKubeletConfigSchema = z
  .object({
    cpuCfsQuota: z
      .boolean()
      .meta({
        description:
          "Enable CPU CFS quota enforcement for containers that specify CPU limits. This option is enabled by default which makes kubelet use CFS quota (https://www.kernel.org/doc/Documentation/scheduler/sched-bwc.txt) to enforce container CPU limits. Otherwise, CPU limits will not be enforced at all. Disable this option to mitigate CPU throttling problems while still having your pods to be in Guaranteed QoS class by specifying the CPU limits. The default value is 'true' if unspecified.",
      })
      .exactOptional(),
    cpuCfsQuotaPeriod: z
      .string()
      .meta({
        description:
          'Set the CPU CFS quota period value \'cpu.cfs_period_us\'. The string must be a sequence of decimal numbers, each with optional fraction and a unit suffix, such as "300ms". Valid time units are "ns", "us" (or "µs"), "ms", "s", "m", "h". The value must be a positive duration.',
      })
      .exactOptional(),
    cpuManagerPolicy: z
      .string()
      .meta({
        description:
          'Control the CPU management policy on the node. See https://kubernetes.io/docs/tasks/administer-cluster/cpu-management-policies/ The following values are allowed. * "none": the default, which represents the existing scheduling behavior. * "static": allows pods with certain resource characteristics to be granted increased CPU affinity and exclusivity on the node. The default value is \'none\' if unspecified.',
      })
      .exactOptional(),
    insecureKubeletReadonlyPortEnabled: z
      .boolean()
      .meta({ description: 'Enable or disable Kubelet read only port.' })
      .exactOptional(),
    podPidsLimit: z
      .string()
      .meta({
        description:
          'Set the Pod PID limits. See https://kubernetes.io/docs/concepts/policy/pid-limiting/#pod-pid-limits Controls the maximum number of processes allowed to run in a pod. The value must be greater than or equal to 1024 and less than 4194304.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Node kubelet configs.' })

export type NodeKubeletConfig = z.infer<typeof NodeKubeletConfigSchema>

export const LinuxNodeConfigSchema = z
  .object({
    cgroupMode: z
      .enum(['CGROUP_MODE_UNSPECIFIED', 'CGROUP_MODE_V1', 'CGROUP_MODE_V2'])
      .meta({ description: 'cgroup_mode specifies the cgroup mode to be used on the node.' })
      .exactOptional(),
    sysctls: z
      .record(z.string(), z.string())
      .meta({
        description:
          'The Linux kernel parameters to be applied to the nodes and all pods running on the nodes. The following parameters are supported. net.core.busy_poll net.core.busy_read net.core.netdev_max_backlog net.core.rmem_max net.core.wmem_default net.core.wmem_max net.core.optmem_max net.core.somaxconn net.ipv4.tcp_rmem net.ipv4.tcp_wmem net.ipv4.tcp_tw_reuse',
      })
      .exactOptional(),
  })
  .meta({ description: 'Parameters that can be configured on Linux nodes.' })

export type LinuxNodeConfig = z.infer<typeof LinuxNodeConfigSchema>

export const LocalNvmeSsdBlockConfigSchema = z
  .object({
    localSsdCount: z
      .int32()
      .meta({
        description:
          "Number of local NVMe SSDs to use. The limit for this value is dependent upon the maximum number of disk available on a machine per zone. See: https://cloud.google.com/compute/docs/disks/local-ssd for more information. A zero (or unset) value has different meanings depending on machine type being used: 1. For pre-Gen3 machines, which support flexible numbers of local ssds, zero (or unset) means to disable using local SSDs as ephemeral storage. 2. For Gen3 machines which dictate a specific number of local ssds, zero (or unset) means to use the default number of local ssds that goes with that machine type. For example, for a c3-standard-8-lssd machine, 2 local ssds would be provisioned. For c3-standard-8 (which doesn't support local ssds), 0 will be provisioned. See https://cloud.google.com/compute/docs/disks/local-ssd#choose_number_local_ssds for more info.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'LocalNvmeSsdBlockConfig contains configuration for using raw-block local NVMe SSDs',
  })

export type LocalNvmeSsdBlockConfig = z.infer<typeof LocalNvmeSsdBlockConfigSchema>

export const LoggingVariantConfigSchema = z
  .object({
    variant: z
      .enum(['VARIANT_UNSPECIFIED', 'DEFAULT', 'MAX_THROUGHPUT'])
      .meta({ description: 'Logging variant deployed on nodes.' })
      .exactOptional(),
  })
  .meta({ description: 'LoggingVariantConfig specifies the behaviour of the logging component.' })

export type LoggingVariantConfig = z.infer<typeof LoggingVariantConfigSchema>

export const NodePoolLoggingConfigSchema = z
  .object({
    variantConfig: LoggingVariantConfigSchema.meta({
      description: 'Logging variant configuration.',
    }).exactOptional(),
  })
  .meta({ description: 'NodePoolLoggingConfig specifies logging configuration for nodepools.' })

export type NodePoolLoggingConfig = z.infer<typeof NodePoolLoggingConfigSchema>

export const ReservationAffinitySchema = z
  .object({
    consumeReservationType: z
      .enum(['UNSPECIFIED', 'NO_RESERVATION', 'ANY_RESERVATION', 'SPECIFIC_RESERVATION'])
      .meta({ description: 'Corresponds to the type of reservation consumption.' })
      .exactOptional(),
    key: z
      .string()
      .meta({
        description:
          'Corresponds to the label key of a reservation resource. To target a SPECIFIC_RESERVATION by name, specify "compute.googleapis.com/reservation-name" as the key and specify the name of your reservation as its value.',
      })
      .exactOptional(),
    values: z
      .array(z.string())
      .meta({ description: 'Corresponds to the label value(s) of reservation resource(s).' })
      .exactOptional(),
  })
  .meta({
    description:
      '[ReservationAffinity](https://cloud.google.com/compute/docs/instances/reserving-zonal-resources) is the configuration of desired reservation which instances could take capacity from.',
  })

export type ReservationAffinity = z.infer<typeof ReservationAffinitySchema>

export const ResourceManagerTagsSchema = z
  .object({
    tags: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Tags must be in one of the following formats ([KEY]=[VALUE]) 1. `tagKeys/{tag_key_id}=tagValues/{tag_value_id}` 2. `{org_id}/{tag_key_name}={tag_value_name}` 3. `{project_id}/{tag_key_name}={tag_value_name}`',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A map of resource manager tag keys and values to be attached to the nodes for managing Compute Engine firewalls using Network Firewall Policies. Tags must be according to specifications in https://cloud.google.com/vpc/docs/tags-firewalls-overview#specifications. A maximum of 5 tag key-value pairs can be specified. Existing tags will be replaced with new values.',
  })

export type ResourceManagerTags = z.infer<typeof ResourceManagerTagsSchema>

export const SandboxConfigSchema = z
  .object({
    sandboxType: z
      .string()
      .meta({
        description: "Type of the sandbox to use for the node (e.g. 'gvisor')",
        deprecated: true,
      })
      .exactOptional(),
    type: z
      .enum(['UNSPECIFIED', 'GVISOR'])
      .meta({ description: 'Type of the sandbox to use for the node.' })
      .exactOptional(),
  })
  .meta({
    description: 'SandboxConfig contains configurations of the sandbox to use for the node.',
  })

export type SandboxConfig = z.infer<typeof SandboxConfigSchema>

export const SecondaryBootDiskSchema = z
  .object({
    diskImage: z
      .string()
      .meta({ description: 'Fully-qualified resource ID for an existing disk image.' })
      .exactOptional(),
    mode: z
      .enum(['MODE_UNSPECIFIED', 'CONTAINER_IMAGE_CACHE'])
      .meta({ description: 'Disk mode (container image cache, etc.)' })
      .exactOptional(),
  })
  .meta({
    description:
      'SecondaryBootDisk represents a persistent disk attached to a node with special configurations based on its mode.',
  })

export type SecondaryBootDisk = z.infer<typeof SecondaryBootDiskSchema>

export const NodeAffinitySchema = z
  .object({
    key: z.string().meta({ description: 'Key for NodeAffinity.' }).exactOptional(),
    operator: z
      .enum(['OPERATOR_UNSPECIFIED', 'IN', 'NOT_IN'])
      .meta({ description: 'Operator for NodeAffinity.' })
      .exactOptional(),
    values: z.array(z.string()).meta({ description: 'Values for NodeAffinity.' }).exactOptional(),
  })
  .meta({
    description:
      'Specifies the NodeAffinity key, values, and affinity operator according to [shared sole tenant node group affinities](https://cloud.google.com/compute/docs/nodes/sole-tenant-nodes#node_affinity_and_anti-affinity).',
  })

export type NodeAffinity = z.infer<typeof NodeAffinitySchema>

export const SoleTenantConfigSchema = z
  .object({
    nodeAffinities: z
      .array(NodeAffinitySchema)
      .meta({ description: 'NodeAffinities used to match to a shared sole tenant node group.' })
      .exactOptional(),
  })
  .meta({
    description:
      'SoleTenantConfig contains the NodeAffinities to specify what shared sole tenant node groups should back the node pool.',
  })

export type SoleTenantConfig = z.infer<typeof SoleTenantConfigSchema>

export const NodeTaintSchema = z
  .object({
    effect: z
      .enum(['EFFECT_UNSPECIFIED', 'NO_SCHEDULE', 'PREFER_NO_SCHEDULE', 'NO_EXECUTE'])
      .meta({ description: 'Effect for taint.' })
      .exactOptional(),
    key: z.string().meta({ description: 'Key for taint.' }).exactOptional(),
    value: z.string().meta({ description: 'Value for taint.' }).exactOptional(),
  })
  .meta({
    description:
      'Kubernetes taint is composed of three fields: key, value, and effect. Effect can only be one of three types: NoSchedule, PreferNoSchedule or NoExecute. See [here](https://kubernetes.io/docs/concepts/configuration/taint-and-toleration) for more information, including usage and the valid values.',
  })

export type NodeTaint = z.infer<typeof NodeTaintSchema>

export const WindowsNodeConfigSchema = z
  .object({
    osVersion: z
      .enum(['OS_VERSION_UNSPECIFIED', 'OS_VERSION_LTSC2019', 'OS_VERSION_LTSC2022'])
      .meta({ description: 'OSVersion specifies the Windows node config to be used on the node' })
      .exactOptional(),
  })
  .meta({
    description:
      'Parameters that can be configured on Windows nodes. Windows Node Config that define the parameters that will be used to configure the Windows node pool settings',
  })

export type WindowsNodeConfig = z.infer<typeof WindowsNodeConfigSchema>

export const WorkloadMetadataConfigSchema = z
  .object({
    mode: z
      .enum(['MODE_UNSPECIFIED', 'GCE_METADATA', 'GKE_METADATA'])
      .meta({
        description:
          'Mode is the configuration for how to expose metadata to workloads running on the node pool.',
      })
      .exactOptional(),
    nodeMetadata: z
      .enum(['UNSPECIFIED', 'SECURE', 'EXPOSE', 'GKE_METADATA_SERVER'])
      .meta({
        description:
          'NodeMetadata is the configuration for how to expose metadata to the workloads running on the node.',
        deprecated: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'WorkloadMetadataConfig defines the metadata configuration to expose to workloads on the node pool.',
  })

export type WorkloadMetadataConfig = z.infer<typeof WorkloadMetadataConfigSchema>

export const NodeConfigSchema = z
  .object({
    accelerators: z
      .array(AcceleratorConfigSchema)
      .meta({
        description:
          'A list of hardware accelerators to be attached to each node. See https://cloud.google.com/compute/docs/gpus for more information about support for GPUs.',
      })
      .exactOptional(),
    advancedMachineFeatures: AdvancedMachineFeaturesSchema.meta({
      description: 'Advanced features for the Compute Engine VM.',
    }).exactOptional(),
    bootDiskKmsKey: z
      .string()
      .meta({
        description:
          ' The Customer Managed Encryption Key used to encrypt the boot disk attached to each node in the node pool. This should be of the form projects/[KEY_PROJECT_ID]/locations/[LOCATION]/keyRings/[RING_NAME]/cryptoKeys/[KEY_NAME]. For more information about protecting resources with Cloud KMS Keys please see: https://cloud.google.com/compute/docs/disks/customer-managed-encryption',
      })
      .exactOptional(),
    confidentialNodes: ConfidentialNodesSchema.meta({
      description:
        'Confidential nodes config. All the nodes in the node pool will be Confidential VM once enabled.',
    }).exactOptional(),
    diskSizeGb: z
      .int32()
      .meta({
        description:
          'Size of the disk attached to each node, specified in GB. The smallest allowed disk size is 10GB. If unspecified, the default disk size is 100GB.',
      })
      .exactOptional(),
    diskType: z
      .string()
      .meta({
        description:
          "Type of the disk attached to each node (e.g. 'pd-standard', 'pd-ssd' or 'pd-balanced') If unspecified, the default disk type is 'pd-standard'",
      })
      .exactOptional(),
    enableConfidentialStorage: z
      .boolean()
      .meta({ description: 'Optional. Reserved for future use.' })
      .exactOptional(),
    ephemeralStorageConfig: EphemeralStorageConfigSchema.meta({
      description:
        'Parameters for the ephemeral storage filesystem. If unspecified, ephemeral storage is backed by the boot disk.',
    }).exactOptional(),
    ephemeralStorageLocalSsdConfig: EphemeralStorageLocalSsdConfigSchema.meta({
      description:
        'Parameters for the node ephemeral storage using Local SSDs. If unspecified, ephemeral storage is backed by the boot disk. This field is functionally equivalent to the ephemeral_storage_config',
    }).exactOptional(),
    fastSocket: FastSocketSchema.meta({
      description: 'Enable or disable NCCL fast socket for the node pool.',
    }).exactOptional(),
    gcfsConfig: GcfsConfigSchema.meta({
      description: 'GCFS (Google Container File System) configs.',
    }).exactOptional(),
    gvnic: VirtualNICSchema.meta({
      description: 'Enable or disable gvnic on the node pool.',
    }).exactOptional(),
    hostMaintenancePolicy: HostMaintenancePolicySchema.meta({
      description:
        'HostMaintenancePolicy contains the desired maintenance policy for the Google Compute Engine hosts.',
    }).exactOptional(),
    imageType: z
      .string()
      .meta({
        description:
          'The image type to use for this node. Note that for a given image type, the latest version of it will be used. Please see https://cloud.google.com/kubernetes-engine/docs/concepts/node-images for available image types.',
      })
      .exactOptional(),
    kubeletConfig: NodeKubeletConfigSchema.meta({
      description: 'Node kubelet configs.',
    }).exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          "The map of Kubernetes labels (key/value pairs) to be applied to each node. These will added in addition to any default label(s) that Kubernetes may apply to the node. In case of conflict in label keys, the applied set may differ depending on the Kubernetes version -- it's best to assume the behavior is undefined and conflicts should be avoided. For more information, including usage and the valid values, see: https://kubernetes.io/docs/concepts/overview/working-with-objects/labels/",
      })
      .exactOptional(),
    linuxNodeConfig: LinuxNodeConfigSchema.meta({
      description: 'Parameters that can be configured on Linux nodes.',
    }).exactOptional(),
    localNvmeSsdBlockConfig: LocalNvmeSsdBlockConfigSchema.meta({
      description: 'Parameters for using raw-block Local NVMe SSDs.',
    }).exactOptional(),
    localSsdCount: z
      .int32()
      .meta({
        description:
          'The number of local SSD disks to be attached to the node. The limit for this value is dependent upon the maximum number of disks available on a machine per zone. See: https://cloud.google.com/compute/docs/disks/local-ssd for more information.',
      })
      .exactOptional(),
    loggingConfig: NodePoolLoggingConfigSchema.meta({
      description: 'Logging configuration.',
    }).exactOptional(),
    machineType: z
      .string()
      .meta({
        description:
          'The name of a Google Compute Engine [machine type](https://cloud.google.com/compute/docs/machine-types). If unspecified, the default machine type is `e2-medium`.',
      })
      .exactOptional(),
    metadata: z
      .record(z.string(), z.string())
      .meta({
        description:
          'The metadata key/value pairs assigned to instances in the cluster. Keys must conform to the regexp `[a-zA-Z0-9-_]+` and be less than 128 bytes in length. These are reflected as part of a URL in the metadata server. Additionally, to avoid ambiguity, keys must not conflict with any other metadata keys for the project or be one of the reserved keys: - "cluster-location" - "cluster-name" - "cluster-uid" - "configure-sh" - "containerd-configure-sh" - "enable-oslogin" - "gci-ensure-gke-docker" - "gci-metrics-enabled" - "gci-update-strategy" - "instance-template" - "kube-env" - "startup-script" - "user-data" - "disable-address-manager" - "windows-startup-script-ps1" - "common-psm1" - "k8s-node-setup-psm1" - "install-ssh-psm1" - "user-profile-psm1" Values are free-form strings, and only have meaning as interpreted by the image running in the instance. The only restriction placed on them is that each value\'s size must be less than or equal to 32 KB. The total size of all keys and values must be less than 512 KB.',
      })
      .exactOptional(),
    minCpuPlatform: z
      .string()
      .meta({
        description:
          'Minimum CPU platform to be used by this instance. The instance may be scheduled on the specified or newer CPU platform. Applicable values are the friendly names of CPU platforms, such as `minCpuPlatform: "Intel Haswell"` or `minCpuPlatform: "Intel Sandy Bridge"`. For more information, read [how to specify min CPU platform](https://cloud.google.com/compute/docs/instances/specify-min-cpu-platform).',
      })
      .exactOptional(),
    nodeGroup: z
      .string()
      .meta({
        description:
          'Setting this field will assign instances of this pool to run on the specified node group. This is useful for running workloads on [sole tenant nodes](https://cloud.google.com/compute/docs/nodes/sole-tenant-nodes).',
      })
      .exactOptional(),
    oauthScopes: z
      .array(z.string())
      .meta({
        description:
          'The set of Google API scopes to be made available on all of the node VMs under the "default" service account. The following scopes are recommended, but not required, and by default are not included: * `https://www.googleapis.com/auth/compute` is required for mounting persistent storage on your nodes. * `https://www.googleapis.com/auth/devstorage.read_only` is required for communicating with **gcr.io** (the [Google Container Registry](https://cloud.google.com/container-registry/)). If unspecified, no scopes are added, unless Cloud Logging or Cloud Monitoring are enabled, in which case their required scopes will be added.',
      })
      .exactOptional(),
    preemptible: z
      .boolean()
      .meta({
        description:
          'Whether the nodes are created as preemptible VM instances. See: https://cloud.google.com/compute/docs/instances/preemptible for more information about preemptible VM instances.',
      })
      .exactOptional(),
    reservationAffinity: ReservationAffinitySchema.meta({
      description:
        'The optional reservation affinity. Setting this field will apply the specified [Zonal Compute Reservation](https://cloud.google.com/compute/docs/instances/reserving-zonal-resources) to this node pool.',
    }).exactOptional(),
    resourceLabels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'The resource labels for the node pool to use to annotate any related Google Compute Engine resources.',
      })
      .exactOptional(),
    resourceManagerTags: ResourceManagerTagsSchema.meta({
      description: 'A map of resource manager tag keys and values to be attached to the nodes.',
    }).exactOptional(),
    sandboxConfig: SandboxConfigSchema.meta({
      description: 'Sandbox configuration for this node.',
    }).exactOptional(),
    secondaryBootDisks: z
      .array(SecondaryBootDiskSchema)
      .meta({ description: 'List of secondary boot disks attached to the nodes.' })
      .exactOptional(),
    serviceAccount: z
      .string()
      .meta({
        description:
          'The Google Cloud Platform Service Account to be used by the node VMs. Specify the email address of the Service Account; otherwise, if no Service Account is specified, the "default" service account is used.',
      })
      .exactOptional(),
    shieldedInstanceConfig: ShieldedInstanceConfigSchema.meta({
      description: 'Shielded Instance options.',
    }).exactOptional(),
    soleTenantConfig: SoleTenantConfigSchema.meta({
      description: 'Parameters for node pools to be backed by shared sole tenant node groups.',
    }).exactOptional(),
    spot: z
      .boolean()
      .meta({
        description:
          'Spot flag for enabling Spot VM, which is a rebrand of the existing preemptible flag.',
      })
      .exactOptional(),
    tags: z
      .array(z.string())
      .meta({
        description:
          'The list of instance tags applied to all nodes. Tags are used to identify valid sources or targets for network firewalls and are specified by the client during cluster or node pool creation. Each tag within the list must comply with RFC1035.',
      })
      .exactOptional(),
    taints: z
      .array(NodeTaintSchema)
      .meta({
        description:
          'List of kubernetes taints to be applied to each node. For more information, including usage and the valid values, see: https://kubernetes.io/docs/concepts/configuration/taint-and-toleration/',
      })
      .exactOptional(),
    windowsNodeConfig: WindowsNodeConfigSchema.meta({
      description: 'Parameters that can be configured on Windows nodes.',
    }).exactOptional(),
    workloadMetadataConfig: WorkloadMetadataConfigSchema.meta({
      description: 'The workload metadata configuration for this node.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Parameters that describe the nodes in a cluster. GKE Autopilot clusters do not recognize parameters in `NodeConfig`. Use AutoprovisioningNodePoolDefaults instead.',
  })

export type NodeConfig = z.infer<typeof NodeConfigSchema>

export const NetworkTagsSchema = z
  .object({
    tags: z.array(z.string()).meta({ description: 'List of network tags.' }).exactOptional(),
  })
  .meta({
    description:
      "Collection of Compute Engine network tags that can be applied to a node's underlying VM instance. (See `tags` field in [`NodeConfig`](/kubernetes-engine/docs/reference/rest/v1/NodeConfig)).",
  })

export type NetworkTags = z.infer<typeof NetworkTagsSchema>

export const NodePoolAutoConfigSchema = z
  .object({
    networkTags: NetworkTagsSchema.meta({
      description:
        'The list of instance tags applied to all nodes. Tags are used to identify valid sources or targets for network firewalls and are specified by the client during cluster creation. Each tag within the list must comply with RFC1035.',
    }).exactOptional(),
    resourceManagerTags: ResourceManagerTagsSchema.meta({
      description:
        'Resource manager tag keys and values to be attached to the nodes for managing Compute Engine firewalls using Network Firewall Policies.',
    }).exactOptional(),
  })
  .meta({
    description:
      'node pool configs that apply to all auto-provisioned node pools in autopilot clusters and node auto-provisioning enabled clusters',
  })

export type NodePoolAutoConfig = z.infer<typeof NodePoolAutoConfigSchema>

export const NodeConfigDefaultsSchema = z
  .object({
    gcfsConfig: GcfsConfigSchema.meta({
      description: 'GCFS (Google Container File System, also known as Riptide) options.',
    }).exactOptional(),
    hostMaintenancePolicy: HostMaintenancePolicySchema.meta({
      description:
        'HostMaintenancePolicy contains the desired maintenance policy for the Google Compute Engine hosts.',
    }).exactOptional(),
    loggingConfig: NodePoolLoggingConfigSchema.meta({
      description: 'Logging configuration for node pools.',
    }).exactOptional(),
  })
  .meta({ description: 'Subset of NodeConfig message that has defaults.' })

export type NodeConfigDefaults = z.infer<typeof NodeConfigDefaultsSchema>

export const NodePoolDefaultsSchema = z
  .object({
    nodeConfigDefaults: NodeConfigDefaultsSchema.meta({
      description: 'Subset of NodeConfig message that has defaults.',
    }).exactOptional(),
  })
  .meta({ description: 'Subset of Nodepool message that has defaults.' })

export type NodePoolDefaults = z.infer<typeof NodePoolDefaultsSchema>

export const NodePoolAutoscalingSchema = z
  .object({
    autoprovisioned: z
      .boolean()
      .meta({ description: 'Can this node pool be deleted automatically.' })
      .exactOptional(),
    enabled: z
      .boolean()
      .meta({ description: 'Is autoscaling enabled for this node pool.' })
      .exactOptional(),
    locationPolicy: z
      .enum(['LOCATION_POLICY_UNSPECIFIED', 'BALANCED', 'ANY'])
      .meta({ description: 'Location policy used when scaling up a nodepool.' })
      .exactOptional(),
    maxNodeCount: z
      .int32()
      .meta({
        description:
          'Maximum number of nodes for one location in the NodePool. Must be >= min_node_count. There has to be enough quota to scale up the cluster.',
      })
      .exactOptional(),
    minNodeCount: z
      .int32()
      .meta({
        description:
          'Minimum number of nodes for one location in the NodePool. Must be >= 1 and <= max_node_count.',
      })
      .exactOptional(),
    totalMaxNodeCount: z
      .int32()
      .meta({
        description:
          'Maximum number of nodes in the node pool. Must be greater than total_min_node_count. There has to be enough quota to scale up the cluster. The total_*_node_count fields are mutually exclusive with the *_node_count fields.',
      })
      .exactOptional(),
    totalMinNodeCount: z
      .int32()
      .meta({
        description:
          'Minimum number of nodes in the node pool. Must be greater than 1 less than total_max_node_count. The total_*_node_count fields are mutually exclusive with the *_node_count fields.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'NodePoolAutoscaling contains information required by cluster autoscaler to adjust the size of the node pool to the current cluster usage.',
  })

export type NodePoolAutoscaling = z.infer<typeof NodePoolAutoscalingSchema>

export const NetworkPerformanceConfigSchema = z
  .object({
    externalIpEgressBandwidthTier: z
      .enum(['TIER_UNSPECIFIED', 'TIER_1'])
      .meta({
        description:
          'Specifies the network bandwidth tier for the NodePool for traffic to external/public IP addresses.',
      })
      .exactOptional(),
    totalEgressBandwidthTier: z
      .enum(['TIER_UNSPECIFIED', 'TIER_1'])
      .meta({ description: 'Specifies the total network bandwidth tier for the NodePool.' })
      .exactOptional(),
  })
  .meta({ description: 'Configuration of all network bandwidth tiers' })

export type NetworkPerformanceConfig = z.infer<typeof NetworkPerformanceConfigSchema>

export const NodeNetworkConfigSchema = z
  .object({
    additionalNodeNetworkConfigs: z
      .array(AdditionalNodeNetworkConfigSchema)
      .meta({
        description:
          'We specify the additional node networks for this node pool using this list. Each node network corresponds to an additional interface',
      })
      .exactOptional(),
    additionalPodNetworkConfigs: z
      .array(AdditionalPodNetworkConfigSchema)
      .meta({
        description:
          'We specify the additional pod networks for this node pool using this list. Each pod network corresponds to an additional alias IP range for the node',
      })
      .exactOptional(),
    createPodRange: z
      .boolean()
      .meta({
        description:
          'Input only. Whether to create a new range for pod IPs in this node pool. Defaults are provided for `pod_range` and `pod_ipv4_cidr_block` if they are not specified. If neither `create_pod_range` or `pod_range` are specified, the cluster-level default (`ip_allocation_policy.cluster_ipv4_cidr_block`) is used. Only applicable if `ip_allocation_policy.use_ip_aliases` is true. This field cannot be changed after the node pool has been created.',
      })
      .exactOptional(),
    enablePrivateNodes: z
      .boolean()
      .meta({
        description:
          'Whether nodes have internal IP addresses only. If enable_private_nodes is not specified, then the value is derived from cluster.privateClusterConfig.enablePrivateNodes',
      })
      .exactOptional(),
    networkPerformanceConfig: NetworkPerformanceConfigSchema.meta({
      description: 'Network bandwidth tier configuration.',
    }).exactOptional(),
    podCidrOverprovisionConfig: PodCIDROverprovisionConfigSchema.meta({
      description:
        '[PRIVATE FIELD] Pod CIDR size overprovisioning config for the nodepool. Pod CIDR size per node depends on max_pods_per_node. By default, the value of max_pods_per_node is rounded off to next power of 2 and we then double that to get the size of pod CIDR block per node. Example: max_pods_per_node of 30 would result in 64 IPs (/26). This config can disable the doubling of IPs (we still round off to next power of 2) Example: max_pods_per_node of 30 will result in 32 IPs (/27) when overprovisioning is disabled.',
    }).exactOptional(),
    podIpv4CidrBlock: z
      .string()
      .meta({
        description:
          'The IP address range for pod IPs in this node pool. Only applicable if `create_pod_range` is true. Set to blank to have a range chosen with the default size. Set to /netmask (e.g. `/14`) to have a range chosen with a specific netmask. Set to a [CIDR](https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing) notation (e.g. `10.96.0.0/14`) to pick a specific range to use. Only applicable if `ip_allocation_policy.use_ip_aliases` is true. This field cannot be changed after the node pool has been created.',
      })
      .exactOptional(),
    podIpv4RangeUtilization: z
      .number()
      .meta({
        description:
          'Output only. [Output only] The utilization of the IPv4 range for the pod. The ratio is Usage/[Total number of IPs in the secondary range], Usage=numNodes*numZones*podIPsPerNode.',
        readOnly: true,
      })
      .exactOptional(),
    podRange: z
      .string()
      .meta({
        description:
          'The ID of the secondary range for pod IPs. If `create_pod_range` is true, this ID is used for the new range. If `create_pod_range` is false, uses an existing secondary range with this ID. Only applicable if `ip_allocation_policy.use_ip_aliases` is true. This field cannot be changed after the node pool has been created.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Parameters for node pool-level network config.' })

export type NodeNetworkConfig = z.infer<typeof NodeNetworkConfigSchema>

export const PlacementPolicySchema = z
  .object({
    policyName: z
      .string()
      .meta({
        description:
          'If set, refers to the name of a custom resource policy supplied by the user. The resource policy must be in the same project and region as the node pool. If not found, InvalidArgument error is returned.',
      })
      .exactOptional(),
    tpuTopology: z
      .string()
      .meta({
        description:
          'TPU placement topology for pod slice node pool. https://cloud.google.com/tpu/docs/types-topologies#tpu_topologies',
      })
      .exactOptional(),
    type: z
      .enum(['TYPE_UNSPECIFIED', 'COMPACT'])
      .meta({ description: 'The type of placement.' })
      .exactOptional(),
  })
  .meta({ description: 'PlacementPolicy defines the placement policy used by the node pool.' })

export type PlacementPolicy = z.infer<typeof PlacementPolicySchema>

export const QueuedProvisioningSchema = z
  .object({
    enabled: z
      .boolean()
      .meta({
        description:
          'Denotes that this nodepool is QRM specific, meaning nodes can be only obtained through queuing via the Cluster Autoscaler ProvisioningRequest API.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'QueuedProvisioning defines the queued provisioning used by the node pool.',
  })

export type QueuedProvisioning = z.infer<typeof QueuedProvisioningSchema>

export const UpdateInfoSchema = z
  .object({
    blueGreenInfo: BlueGreenInfoSchema.meta({
      description: 'Information of a blue-green upgrade.',
    }).exactOptional(),
  })
  .meta({
    description:
      'UpdateInfo contains resource (instance groups, etc), status and other intermediate information relevant to a node pool upgrade.',
  })

export type UpdateInfo = z.infer<typeof UpdateInfoSchema>

export const NodePoolSchema = z
  .object({
    autoscaling: NodePoolAutoscalingSchema.meta({
      description:
        'Autoscaler configuration for this NodePool. Autoscaler is enabled only if a valid configuration is present.',
    }).exactOptional(),
    bestEffortProvisioning: BestEffortProvisioningSchema.meta({
      description: 'Enable best effort provisioning for nodes',
    }).exactOptional(),
    conditions: z
      .array(StatusConditionSchema)
      .meta({ description: 'Which conditions caused the current node pool state.' })
      .exactOptional(),
    config: NodeConfigSchema.meta({
      description: 'The node configuration of the pool.',
    }).exactOptional(),
    etag: z
      .string()
      .meta({
        description:
          'This checksum is computed by the server based on the value of node pool fields, and may be sent on update requests to ensure the client has an up-to-date value before proceeding.',
      })
      .exactOptional(),
    initialNodeCount: z
      .int32()
      .meta({
        description:
          'The initial node count for the pool. You must ensure that your Compute Engine [resource quota](https://cloud.google.com/compute/quotas) is sufficient for this number of instances. You must also have available firewall and routes quota.',
      })
      .exactOptional(),
    instanceGroupUrls: z
      .array(z.string())
      .meta({
        description:
          '[Output only] The resource URLs of the [managed instance groups](https://cloud.google.com/compute/docs/instance-groups/creating-groups-of-managed-instances) associated with this node pool. During the node pool blue-green upgrade operation, the URLs contain both blue and green resources.',
      })
      .exactOptional(),
    locations: z
      .array(z.string())
      .meta({
        description:
          "The list of Google Compute Engine [zones](https://cloud.google.com/compute/docs/zones#available) in which the NodePool's nodes should be located. If this value is unspecified during node pool creation, the [Cluster.Locations](https://cloud.google.com/kubernetes-engine/docs/reference/rest/v1/projects.locations.clusters#Cluster.FIELDS.locations) value will be used, instead. Warning: changing node pool locations will result in nodes being added and/or removed.",
      })
      .exactOptional(),
    management: NodeManagementSchema.meta({
      description: 'NodeManagement configuration for this NodePool.',
    }).exactOptional(),
    maxPodsConstraint: MaxPodsConstraintSchema.meta({
      description:
        'The constraint on the maximum number of pods that can be run simultaneously on a node in the node pool.',
    }).exactOptional(),
    name: z.string().meta({ description: 'The name of the node pool.' }).exactOptional(),
    networkConfig: NodeNetworkConfigSchema.meta({
      description:
        'Networking configuration for this NodePool. If specified, it overrides the cluster-level defaults.',
    }).exactOptional(),
    placementPolicy: PlacementPolicySchema.meta({
      description: 'Specifies the node placement policy.',
    }).exactOptional(),
    podIpv4CidrSize: z
      .int32()
      .meta({ description: '[Output only] The pod CIDR block size per node in this node pool.' })
      .exactOptional(),
    queuedProvisioning: QueuedProvisioningSchema.meta({
      description: 'Specifies the configuration of queued provisioning.',
    }).exactOptional(),
    selfLink: z
      .string()
      .meta({ description: '[Output only] Server-defined URL for the resource.' })
      .exactOptional(),
    status: z
      .enum([
        'STATUS_UNSPECIFIED',
        'PROVISIONING',
        'RUNNING',
        'RUNNING_WITH_ERROR',
        'RECONCILING',
        'STOPPING',
        'ERROR',
      ])
      .meta({ description: '[Output only] The status of the nodes in this pool instance.' })
      .exactOptional(),
    statusMessage: z
      .string()
      .meta({
        description:
          '[Output only] Deprecated. Use conditions instead. Additional information about the current status of this node pool instance, if available.',
        deprecated: true,
      })
      .exactOptional(),
    updateInfo: UpdateInfoSchema.meta({
      description:
        'Output only. [Output only] Update info contains relevant information during a node pool update.',
      readOnly: true,
    }).exactOptional(),
    upgradeSettings: UpgradeSettingsSchema.meta({
      description: 'Upgrade settings control disruption and speed of the upgrade.',
    }).exactOptional(),
    version: z
      .string()
      .meta({
        description:
          "The version of Kubernetes running on this NodePool's nodes. If unspecified, it defaults as described [here](https://cloud.google.com/kubernetes-engine/versioning#specifying_node_version).",
      })
      .exactOptional(),
  })
  .meta({
    description:
      "NodePool contains the name and configuration for a cluster's node pool. Node pools are a set of nodes (i.e. VM's), with a common configuration and specification, under the control of the cluster master. They may have a set of Kubernetes labels applied to them, which may be used to reference them during pod scheduling. They may also be resized up or down, to accommodate the workload.",
  })

export type NodePool = z.infer<typeof NodePoolSchema>

export const FilterSchema = z
  .object({
    eventType: z
      .array(
        z.enum([
          'EVENT_TYPE_UNSPECIFIED',
          'UPGRADE_AVAILABLE_EVENT',
          'UPGRADE_EVENT',
          'SECURITY_BULLETIN_EVENT',
        ]),
      )
      .meta({ description: 'Event types to allowlist.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Allows filtering to one or more specific event types. If event types are present, those and only those event types will be transmitted to the cluster. Other types will be skipped. If no filter is specified, or no event types are present, all event types will be sent',
  })

export type Filter = z.infer<typeof FilterSchema>

export const PubSubSchema = z
  .object({
    enabled: z.boolean().meta({ description: 'Enable notifications for Pub/Sub.' }).exactOptional(),
    filter: FilterSchema.meta({
      description:
        'Allows filtering to one or more specific event types. If no filter is specified, or if a filter is specified with no event types, all event types will be sent',
    }).exactOptional(),
    topic: z
      .string()
      .meta({
        description:
          'The desired Pub/Sub topic to which notifications will be sent by GKE. Format is `projects/{project}/topics/{topic}`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Pub/Sub specific notification config.' })

export type PubSub = z.infer<typeof PubSubSchema>

export const NotificationConfigSchema = z
  .object({
    pubsub: PubSubSchema.meta({ description: 'Notification config for Pub/Sub.' }).exactOptional(),
  })
  .meta({ description: 'NotificationConfig is the configuration of notifications.' })

export type NotificationConfig = z.infer<typeof NotificationConfigSchema>

export const ParentProductConfigSchema = z
  .object({
    labels: z
      .record(z.string(), z.string())
      .meta({ description: 'Labels contain the configuration of the parent product.' })
      .exactOptional(),
    productName: z
      .string()
      .meta({ description: 'Name of the parent product associated with the cluster.' })
      .exactOptional(),
  })
  .meta({
    description:
      'ParentProductConfig is the configuration of the parent product of the cluster. This field is used by Google internal products that are built on top of a GKE cluster and take the ownership of the cluster.',
  })

export type ParentProductConfig = z.infer<typeof ParentProductConfigSchema>

export const PodSecurityPolicyConfigSchema = z
  .object({
    enabled: z
      .boolean()
      .meta({
        description:
          'Enable the PodSecurityPolicy controller for this cluster. If enabled, pods must be valid under a PodSecurityPolicy to be created.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Configuration for the PodSecurityPolicy feature.' })

export type PodSecurityPolicyConfig = z.infer<typeof PodSecurityPolicyConfigSchema>

export const PrivateClusterMasterGlobalAccessConfigSchema = z
  .object({
    enabled: z
      .boolean()
      .meta({ description: 'Whenever master is accessible globally or not.' })
      .exactOptional(),
  })
  .meta({ description: 'Configuration for controlling master global access settings.' })

export type PrivateClusterMasterGlobalAccessConfig = z.infer<
  typeof PrivateClusterMasterGlobalAccessConfigSchema
>

export const PrivateClusterConfigSchema = z
  .object({
    enablePrivateEndpoint: z
      .boolean()
      .meta({
        description: "Whether the master's internal IP address is used as the cluster endpoint.",
      })
      .exactOptional(),
    enablePrivateNodes: z
      .boolean()
      .meta({
        description:
          'Whether nodes have internal IP addresses only. If enabled, all nodes are given only RFC 1918 private addresses and communicate with the master via private networking.',
      })
      .exactOptional(),
    masterGlobalAccessConfig: PrivateClusterMasterGlobalAccessConfigSchema.meta({
      description: 'Controls master global access settings.',
    }).exactOptional(),
    masterIpv4CidrBlock: z
      .string()
      .meta({
        description:
          "The IP range in CIDR notation to use for the hosted master network. This range will be used for assigning internal IP addresses to the master or set of masters, as well as the ILB VIP. This range must not overlap with any other ranges in use within the cluster's network.",
      })
      .exactOptional(),
    peeringName: z
      .string()
      .meta({
        description: 'Output only. The peering name in the customer VPC used by this cluster.',
      })
      .exactOptional(),
    privateEndpoint: z
      .string()
      .meta({
        description: "Output only. The internal IP address of this cluster's master endpoint.",
      })
      .exactOptional(),
    privateEndpointSubnetwork: z
      .string()
      .meta({
        description:
          "Subnet to provision the master's private endpoint during cluster creation. Specified in projects/*/regions/*/subnetworks/* format.",
      })
      .exactOptional(),
    publicEndpoint: z
      .string()
      .meta({
        description: "Output only. The external IP address of this cluster's master endpoint.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Configuration options for private clusters.' })

export type PrivateClusterConfig = z.infer<typeof PrivateClusterConfigSchema>

export const WorkloadConfigSchema = z
  .object({
    auditMode: z
      .enum(['MODE_UNSPECIFIED', 'DISABLED', 'BASIC', 'BASELINE', 'RESTRICTED'])
      .meta({
        description: "Sets which mode of auditing should be used for the cluster's workloads.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'WorkloadConfig defines the flags to enable or disable the workload configurations for the cluster.',
  })

export type WorkloadConfig = z.infer<typeof WorkloadConfigSchema>

export const ProtectConfigSchema = z
  .object({
    workloadConfig: WorkloadConfigSchema.meta({
      description:
        "WorkloadConfig defines which actions are enabled for a cluster's workload configurations.",
    }).exactOptional(),
    workloadVulnerabilityMode: z
      .enum(['WORKLOAD_VULNERABILITY_MODE_UNSPECIFIED', 'DISABLED', 'BASIC'])
      .meta({
        description: 'Sets which mode to use for Protect workload vulnerability scanning feature.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'ProtectConfig defines the flags needed to enable/disable features for the Protect API.',
  })

export type ProtectConfig = z.infer<typeof ProtectConfigSchema>

export const ReleaseChannelSchema = z
  .object({
    channel: z
      .enum(['UNSPECIFIED', 'RAPID', 'REGULAR', 'STABLE'])
      .meta({
        description: 'channel specifies which release channel the cluster is subscribed to.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'ReleaseChannel indicates which release channel a cluster is subscribed to. Release channels are arranged in order of risk. When a cluster is subscribed to a release channel, Google maintains both the master version and the node version. Node auto-upgrade defaults to true and cannot be disabled.',
  })

export type ReleaseChannel = z.infer<typeof ReleaseChannelSchema>

export const ConsumptionMeteringConfigSchema = z
  .object({
    enabled: z
      .boolean()
      .meta({
        description:
          'Whether to enable consumption metering for this cluster. If enabled, a second BigQuery table will be created to hold resource consumption records.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Parameters for controlling consumption metering.' })

export type ConsumptionMeteringConfig = z.infer<typeof ConsumptionMeteringConfigSchema>

export const ResourceUsageExportConfigSchema = z
  .object({
    bigqueryDestination: BigQueryDestinationSchema.meta({
      description: 'Configuration to use BigQuery as usage export destination.',
    }).exactOptional(),
    consumptionMeteringConfig: ConsumptionMeteringConfigSchema.meta({
      description: 'Configuration to enable resource consumption metering.',
    }).exactOptional(),
    enableNetworkEgressMetering: z
      .boolean()
      .meta({
        description:
          'Whether to enable network egress metering for this cluster. If enabled, a daemonset will be created in the cluster to meter network egress traffic.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Configuration for exporting cluster resource usages.' })

export type ResourceUsageExportConfig = z.infer<typeof ResourceUsageExportConfigSchema>

export const SecurityPostureConfigSchema = z
  .object({
    mode: z
      .enum(['MODE_UNSPECIFIED', 'DISABLED', 'BASIC'])
      .meta({ description: 'Sets which mode to use for Security Posture features.' })
      .exactOptional(),
    vulnerabilityMode: z
      .enum([
        'VULNERABILITY_MODE_UNSPECIFIED',
        'VULNERABILITY_DISABLED',
        'VULNERABILITY_BASIC',
        'VULNERABILITY_ENTERPRISE',
      ])
      .meta({ description: 'Sets which mode to use for vulnerability scanning.' })
      .exactOptional(),
  })
  .meta({
    description:
      'SecurityPostureConfig defines the flags needed to enable/disable features for the Security Posture API.',
  })

export type SecurityPostureConfig = z.infer<typeof SecurityPostureConfigSchema>

export const ShieldedNodesSchema = z
  .object({
    enabled: z
      .boolean()
      .meta({
        description: 'Whether Shielded Nodes features are enabled on all nodes in this cluster.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Configuration of Shielded Nodes feature.' })

export type ShieldedNodes = z.infer<typeof ShieldedNodesSchema>

export const TpuConfigSchema = z
  .object({
    enabled: z
      .boolean()
      .meta({ description: 'Whether Cloud TPU integration is enabled or not.' })
      .exactOptional(),
    ipv4CidrBlock: z
      .string()
      .meta({ description: 'IPv4 CIDR block reserved for Cloud TPU in the VPC.' })
      .exactOptional(),
    useServiceNetworking: z
      .boolean()
      .meta({ description: 'Whether to use service networking for Cloud TPU or not.' })
      .exactOptional(),
  })
  .meta({ description: 'Configuration for Cloud TPU.' })

export type TpuConfig = z.infer<typeof TpuConfigSchema>

export const VerticalPodAutoscalingSchema = z
  .object({
    enabled: z.boolean().meta({ description: 'Enables vertical pod autoscaling.' }).exactOptional(),
  })
  .meta({
    description:
      'VerticalPodAutoscaling contains global, per-cluster information required by Vertical Pod Autoscaler to automatically adjust the resources of pods controlled by it.',
  })

export type VerticalPodAutoscaling = z.infer<typeof VerticalPodAutoscalingSchema>

export const WorkloadALTSConfigSchema = z
  .object({
    enableAlts: z
      .boolean()
      .meta({
        description:
          'enable_alts controls whether the alts handshaker should be enabled or not for direct-path. Requires Workload Identity (workload_pool must be non-empty).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Configuration for direct-path (via ALTS) with workload identity.' })

export type WorkloadALTSConfig = z.infer<typeof WorkloadALTSConfigSchema>

export const WorkloadCertificatesSchema = z
  .object({
    enableCertificates: z
      .boolean()
      .meta({
        description:
          'enable_certificates controls issuance of workload mTLS certificates. If set, the GKE Workload Identity Certificates controller and node agent will be deployed in the cluster, which can then be configured by creating a WorkloadCertificateConfig Custom Resource. Requires Workload Identity (workload_pool must be non-empty).',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Configuration for issuance of mTLS keys and certificates to Kubernetes pods.',
  })

export type WorkloadCertificates = z.infer<typeof WorkloadCertificatesSchema>

export const WorkloadIdentityConfigSchema = z
  .object({
    identityNamespace: z
      .string()
      .meta({
        description: 'IAM Identity Namespace to attach all Kubernetes Service Accounts to.',
        deprecated: true,
      })
      .exactOptional(),
    identityProvider: z
      .string()
      .meta({ description: 'identity provider is the third party identity provider.' })
      .exactOptional(),
    workloadPool: z
      .string()
      .meta({ description: 'The workload pool to attach all Kubernetes service accounts to.' })
      .exactOptional(),
  })
  .meta({
    description: 'Configuration for the use of Kubernetes Service Accounts in GCP IAM policies.',
  })

export type WorkloadIdentityConfig = z.infer<typeof WorkloadIdentityConfigSchema>

export const ClusterSchema = z
  .object({
    addonsConfig: AddonsConfigSchema.meta({
      description: 'Configurations for the various addons available to run in the cluster.',
    }).exactOptional(),
    authenticatorGroupsConfig: AuthenticatorGroupsConfigSchema.meta({
      description: 'Configuration controlling RBAC group membership information.',
    }).exactOptional(),
    autopilot: AutopilotSchema.meta({
      description: 'Autopilot configuration for the cluster.',
    }).exactOptional(),
    autoscaling: ClusterAutoscalingSchema.meta({
      description: 'Cluster-level autoscaling configuration.',
    }).exactOptional(),
    binaryAuthorization: BinaryAuthorizationSchema.meta({
      description: 'Configuration for Binary Authorization.',
    }).exactOptional(),
    clusterIpv4Cidr: z
      .string()
      .meta({
        description:
          'The IP address range of the container pods in this cluster, in [CIDR](http://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing) notation (e.g. `10.96.0.0/14`). Leave blank to have one automatically chosen or specify a `/14` block in `10.0.0.0/8`.',
      })
      .exactOptional(),
    clusterTelemetry: ClusterTelemetrySchema.meta({
      description: 'Telemetry integration for the cluster.',
    }).exactOptional(),
    conditions: z
      .array(StatusConditionSchema)
      .meta({ description: 'Which conditions caused the current cluster state.' })
      .exactOptional(),
    confidentialNodes: ConfidentialNodesSchema.meta({
      description:
        'Configuration of Confidential Nodes. All the nodes in the cluster will be Confidential VM once enabled.',
    }).exactOptional(),
    costManagementConfig: CostManagementConfigSchema.meta({
      description: 'Configuration for the fine-grained cost management feature.',
    }).exactOptional(),
    createTime: z
      .string()
      .meta({
        description:
          '[Output only] The time the cluster was created, in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.',
      })
      .exactOptional(),
    currentMasterVersion: z
      .string()
      .meta({ description: '[Output only] The current software version of the master endpoint.' })
      .exactOptional(),
    currentNodeCount: z
      .int32()
      .meta({
        description:
          '[Output only] The number of nodes currently in the cluster. Deprecated. Call Kubernetes API directly to retrieve node information.',
        deprecated: true,
      })
      .exactOptional(),
    currentNodeVersion: z
      .string()
      .meta({
        description:
          "[Output only] Deprecated, use [NodePool.version](https://cloud.google.com/kubernetes-engine/docs/reference/rest/v1beta1/projects.locations.clusters.nodePools) instead. The current version of the node software components. If they are currently at multiple versions because they're in the process of being upgraded, this reflects the minimum version of all nodes.",
        deprecated: true,
      })
      .exactOptional(),
    databaseEncryption: DatabaseEncryptionSchema.meta({
      description: 'Configuration of etcd encryption.',
    }).exactOptional(),
    defaultMaxPodsConstraint: MaxPodsConstraintSchema.meta({
      description:
        'The default constraint on the maximum number of pods that can be run simultaneously on a node in the node pool of this cluster. Only honored if cluster created with IP Alias support.',
    }).exactOptional(),
    description: z
      .string()
      .meta({ description: 'An optional description of this cluster.' })
      .exactOptional(),
    enableK8sBetaApis: K8sBetaAPIConfigSchema.meta({
      description: 'Kubernetes open source beta apis enabled on the cluster. Only beta apis.',
    }).exactOptional(),
    enableKubernetesAlpha: z
      .boolean()
      .meta({
        description:
          'Kubernetes alpha features are enabled on this cluster. This includes alpha API groups (e.g. v1beta1) and features that may not be production ready in the kubernetes version of the master and nodes. The cluster has no SLA for uptime and master/node upgrades are disabled. Alpha enabled clusters are automatically deleted thirty days after creation.',
      })
      .exactOptional(),
    enableTpu: z
      .boolean()
      .meta({
        description:
          'Enable the ability to use Cloud TPUs in this cluster. This field is deprecated, use tpu_config.enabled instead.',
      })
      .exactOptional(),
    endpoint: z
      .string()
      .meta({
        description:
          "[Output only] The IP address of this cluster's master endpoint. The endpoint can be accessed from the internet at `https://username:password@endpoint/`. See the `masterAuth` property of this resource for username and password information.",
      })
      .exactOptional(),
    enterpriseConfig: EnterpriseConfigSchema.meta({
      description: 'GKE Enterprise Configuration.',
    }).exactOptional(),
    etag: z
      .string()
      .meta({
        description:
          'This checksum is computed by the server based on the value of cluster fields, and may be sent on update requests to ensure the client has an up-to-date value before proceeding.',
      })
      .exactOptional(),
    expireTime: z
      .string()
      .meta({
        description:
          '[Output only] The time the cluster will be automatically deleted in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.',
      })
      .exactOptional(),
    fleet: FleetSchema.meta({ description: 'Fleet information for the cluster.' }).exactOptional(),
    id: z
      .string()
      .meta({ description: 'Output only. Unique id for the cluster.', readOnly: true })
      .exactOptional(),
    identityServiceConfig: IdentityServiceConfigSchema.meta({
      description: 'Configuration for Identity Service component.',
    }).exactOptional(),
    initialClusterVersion: z
      .string()
      .meta({
        description:
          'The initial Kubernetes version for this cluster. Valid versions are those found in validMasterVersions returned by getServerConfig. The version can be upgraded over time; such upgrades are reflected in currentMasterVersion and currentNodeVersion. Users may specify either explicit versions offered by Kubernetes Engine or version aliases, which have the following behavior: - "latest": picks the highest valid Kubernetes version - "1.X": picks the highest valid patch+gke.N patch in the 1.X version - "1.X.Y": picks the highest valid gke.N patch in the 1.X.Y version - "1.X.Y-gke.N": picks an explicit Kubernetes version - "","-": picks the default Kubernetes version',
      })
      .exactOptional(),
    initialNodeCount: z
      .int32()
      .meta({
        description:
          'The number of nodes to create in this cluster. You must ensure that your Compute Engine [resource quota](https://cloud.google.com/compute/quotas) is sufficient for this number of instances. You must also have available firewall and routes quota. For requests, this field should only be used in lieu of a "node_pool" object, since this configuration (along with the "node_config") will be used to create a "NodePool" object with an auto-generated name. Do not use this and a node_pool at the same time. This field is deprecated, use node_pool.initial_node_count instead.',
        deprecated: true,
      })
      .exactOptional(),
    instanceGroupUrls: z
      .array(z.string())
      .meta({ description: 'Deprecated. Use node_pools.instance_group_urls.', deprecated: true })
      .exactOptional(),
    ipAllocationPolicy: IPAllocationPolicySchema.meta({
      description: 'Configuration for cluster IP allocation.',
    }).exactOptional(),
    labelFingerprint: z
      .string()
      .meta({ description: 'The fingerprint of the set of labels for this cluster.' })
      .exactOptional(),
    legacyAbac: LegacyAbacSchema.meta({
      description: 'Configuration for the legacy ABAC authorization mode.',
    }).exactOptional(),
    location: z
      .string()
      .meta({
        description:
          '[Output only] The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/regions-zones/regions-zones#available) or [region](https://cloud.google.com/compute/docs/regions-zones/regions-zones#available) in which the cluster resides.',
      })
      .exactOptional(),
    locations: z
      .array(z.string())
      .meta({
        description:
          "The list of Google Compute Engine [zones](https://cloud.google.com/compute/docs/zones#available) in which the cluster's nodes should be located. This field provides a default value if [NodePool.Locations](https://cloud.google.com/kubernetes-engine/docs/reference/rest/v1/projects.locations.clusters.nodePools#NodePool.FIELDS.locations) are not specified during node pool creation. Warning: changing cluster locations will update the [NodePool.Locations](https://cloud.google.com/kubernetes-engine/docs/reference/rest/v1/projects.locations.clusters.nodePools#NodePool.FIELDS.locations) of all node pools and will result in nodes being added and/or removed.",
      })
      .exactOptional(),
    loggingConfig: LoggingConfigSchema.meta({
      description: 'Logging configuration for the cluster.',
    }).exactOptional(),
    loggingService: z
      .string()
      .meta({
        description:
          'The logging service the cluster should use to write logs. Currently available options: * `logging.googleapis.com/kubernetes` - The Cloud Logging service with a Kubernetes-native resource model * `logging.googleapis.com` - The legacy Cloud Logging service (no longer available as of GKE 1.15). * `none` - no logs will be exported from the cluster. If left as an empty string,`logging.googleapis.com/kubernetes` will be used for GKE 1.14+ or `logging.googleapis.com` for earlier versions.',
      })
      .exactOptional(),
    maintenancePolicy: MaintenancePolicySchema.meta({
      description: 'Configure the maintenance policy for this cluster.',
    }).exactOptional(),
    master: MasterSchema.meta({
      description: 'Configuration for master components.',
    }).exactOptional(),
    masterAuth: MasterAuthSchema.meta({
      description:
        'The authentication information for accessing the master endpoint. If unspecified, the defaults are used: For clusters before v1.12, if master_auth is unspecified, `username` will be set to "admin", a random password will be generated, and a client certificate will be issued.',
    }).exactOptional(),
    masterAuthorizedNetworksConfig: MasterAuthorizedNetworksConfigSchema.meta({
      description: 'The configuration options for master authorized networks feature.',
    }).exactOptional(),
    masterIpv4CidrBlock: z
      .string()
      .meta({
        description:
          'The IP prefix in CIDR notation to use for the hosted master network. This prefix will be used for assigning private IP addresses to the master or set of masters, as well as the ILB VIP. This field is deprecated, use private_cluster_config.master_ipv4_cidr_block instead.',
        deprecated: true,
      })
      .exactOptional(),
    meshCertificates: MeshCertificatesSchema.meta({
      description: 'Configuration for issuance of mTLS keys and certificates to Kubernetes pods.',
    }).exactOptional(),
    monitoringConfig: MonitoringConfigSchema.meta({
      description: 'Monitoring configuration for the cluster.',
    }).exactOptional(),
    monitoringService: z
      .string()
      .meta({
        description:
          'The monitoring service the cluster should use to write metrics. Currently available options: * "monitoring.googleapis.com/kubernetes" - The Cloud Monitoring service with a Kubernetes-native resource model * `monitoring.googleapis.com` - The legacy Cloud Monitoring service (no longer available as of GKE 1.15). * `none` - No metrics will be exported from the cluster. If left as an empty string,`monitoring.googleapis.com/kubernetes` will be used for GKE 1.14+ or `monitoring.googleapis.com` for earlier versions.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of this cluster. The name must be unique within this project and location (e.g. zone or region), and can be up to 40 characters with the following restrictions: * Lowercase letters, numbers, and hyphens only. * Must start with a letter. * Must end with a number or a letter.',
      })
      .exactOptional(),
    network: z
      .string()
      .meta({
        description:
          'The name of the Google Compute Engine [network](https://cloud.google.com/compute/docs/networks-and-firewalls#networks) to which the cluster is connected. If left unspecified, the `default` network will be used. On output this shows the network ID instead of the name.',
      })
      .exactOptional(),
    networkConfig: NetworkConfigSchema.meta({
      description: 'Configuration for cluster networking.',
    }).exactOptional(),
    networkPolicy: NetworkPolicySchema.meta({
      description: 'Configuration options for the NetworkPolicy feature.',
    }).exactOptional(),
    nodeConfig: NodeConfigSchema.meta({
      description:
        'Parameters used in creating the cluster\'s nodes. For requests, this field should only be used in lieu of a "node_pool" object, since this configuration (along with the "initial_node_count") will be used to create a "NodePool" object with an auto-generated name. Do not use this and a node_pool at the same time. For responses, this field will be populated with the node configuration of the first node pool. (For configuration of each node pool, see `node_pool.config`) If unspecified, the defaults are used. This field is deprecated, use node_pool.config instead.',
      deprecated: true,
    }).exactOptional(),
    nodeIpv4CidrSize: z
      .int32()
      .meta({
        description:
          '[Output only] The size of the address space on each node for hosting containers. This is provisioned from within the `container_ipv4_cidr` range. This field will only be set when cluster is in route-based network mode.',
      })
      .exactOptional(),
    nodePoolAutoConfig: NodePoolAutoConfigSchema.meta({
      description:
        'Node pool configs that apply to all auto-provisioned node pools in autopilot clusters and node auto-provisioning enabled clusters.',
    }).exactOptional(),
    nodePoolDefaults: NodePoolDefaultsSchema.meta({
      description:
        'Default NodePool settings for the entire cluster. These settings are overridden if specified on the specific NodePool object.',
    }).exactOptional(),
    nodePools: z
      .array(NodePoolSchema)
      .meta({
        description:
          'The node pools associated with this cluster. This field should not be set if "node_config" or "initial_node_count" are specified.',
      })
      .exactOptional(),
    notificationConfig: NotificationConfigSchema.meta({
      description: 'Notification configuration of the cluster.',
    }).exactOptional(),
    parentProductConfig: ParentProductConfigSchema.meta({
      description:
        'The configuration of the parent product of the cluster. This field is used by Google internal products that are built on top of the GKE cluster and take the ownership of the cluster.',
    }).exactOptional(),
    podSecurityPolicyConfig: PodSecurityPolicyConfigSchema.meta({
      description: 'Configuration for the PodSecurityPolicy feature.',
    }).exactOptional(),
    privateCluster: z
      .boolean()
      .meta({
        description:
          'If this is a private cluster setup. Private clusters are clusters that, by default have no external IP addresses on the nodes and where nodes and the master communicate over private IP addresses. This field is deprecated, use private_cluster_config.enable_private_nodes instead.',
        deprecated: true,
      })
      .exactOptional(),
    privateClusterConfig: PrivateClusterConfigSchema.meta({
      description: 'Configuration for private cluster.',
    }).exactOptional(),
    protectConfig: ProtectConfigSchema.meta({
      description:
        'Deprecated: Use SecurityPostureConfig instead. Enable/Disable Protect API features for the cluster.',
      deprecated: true,
    }).exactOptional(),
    releaseChannel: ReleaseChannelSchema.meta({
      description:
        'Release channel configuration. If left unspecified on cluster creation and a version is specified, the cluster is enrolled in the most mature release channel where the version is available (first checking STABLE, then REGULAR, and finally RAPID). Otherwise, if no release channel configuration and no version is specified, the cluster is enrolled in the REGULAR channel with its default version.',
    }).exactOptional(),
    resourceLabels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'The resource labels for the cluster to use to annotate any related Google Compute Engine resources.',
      })
      .exactOptional(),
    resourceUsageExportConfig: ResourceUsageExportConfigSchema.meta({
      description:
        'Configuration for exporting resource usages. Resource usage export is disabled when this config unspecified.',
    }).exactOptional(),
    securityPostureConfig: SecurityPostureConfigSchema.meta({
      description: 'Enable/Disable Security Posture API features for the cluster.',
    }).exactOptional(),
    selfLink: z
      .string()
      .meta({ description: '[Output only] Server-defined URL for the resource.' })
      .exactOptional(),
    servicesIpv4Cidr: z
      .string()
      .meta({
        description:
          '[Output only] The IP address range of the Kubernetes services in this cluster, in [CIDR](http://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing) notation (e.g. `1.2.3.4/29`). Service addresses are typically put in the last `/16` from the container CIDR.',
      })
      .exactOptional(),
    shieldedNodes: ShieldedNodesSchema.meta({
      description: 'Shielded Nodes configuration.',
    }).exactOptional(),
    status: z
      .enum([
        'STATUS_UNSPECIFIED',
        'PROVISIONING',
        'RUNNING',
        'RECONCILING',
        'STOPPING',
        'ERROR',
        'DEGRADED',
      ])
      .meta({ description: '[Output only] The current status of this cluster.' })
      .exactOptional(),
    statusMessage: z
      .string()
      .meta({
        description:
          '[Output only] Deprecated. Use conditions instead. Additional information about the current status of this cluster, if available.',
        deprecated: true,
      })
      .exactOptional(),
    subnetwork: z
      .string()
      .meta({
        description:
          'The name of the Google Compute Engine [subnetwork](https://cloud.google.com/compute/docs/subnetworks) to which the cluster is connected. On output this shows the subnetwork ID instead of the name.',
      })
      .exactOptional(),
    tpuConfig: TpuConfigSchema.meta({
      description: 'Configuration for Cloud TPU support;',
    }).exactOptional(),
    tpuIpv4CidrBlock: z
      .string()
      .meta({
        description:
          '[Output only] The IP address range of the Cloud TPUs in this cluster, in [CIDR](http://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing) notation (e.g. `1.2.3.4/29`).',
      })
      .exactOptional(),
    verticalPodAutoscaling: VerticalPodAutoscalingSchema.meta({
      description: 'Cluster-level Vertical Pod Autoscaling configuration.',
    }).exactOptional(),
    workloadAltsConfig: WorkloadALTSConfigSchema.meta({
      description: 'Configuration for direct-path (via ALTS) with workload identity.',
    }).exactOptional(),
    workloadCertificates: WorkloadCertificatesSchema.meta({
      description: 'Configuration for issuance of mTLS keys and certificates to Kubernetes pods.',
    }).exactOptional(),
    workloadIdentityConfig: WorkloadIdentityConfigSchema.meta({
      description: 'Configuration for the use of Kubernetes Service Accounts in GCP IAM policies.',
    }).exactOptional(),
    zone: z
      .string()
      .meta({
        description:
          '[Output only] The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field is deprecated, use location instead.',
        deprecated: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'A Google Kubernetes Engine cluster.' })

export type Cluster = z.infer<typeof ClusterSchema>

export const IntraNodeVisibilityConfigSchema = z
  .object({
    enabled: z
      .boolean()
      .meta({ description: 'Enables intra node visibility for this cluster.' })
      .exactOptional(),
  })
  .meta({
    description:
      'IntraNodeVisibilityConfig contains the desired config of the intra-node visibility on this cluster.',
  })

export type IntraNodeVisibilityConfig = z.infer<typeof IntraNodeVisibilityConfigSchema>

export const ILBSubsettingConfigSchema = z
  .object({
    enabled: z
      .boolean()
      .meta({ description: 'Enables l4 ILB subsetting for this cluster' })
      .exactOptional(),
  })
  .meta({
    description:
      'ILBSubsettingConfig contains the desired config of L4 Internal LoadBalancer subsetting on this cluster.',
  })

export type ILBSubsettingConfig = z.infer<typeof ILBSubsettingConfigSchema>

export const ClusterUpdateSchema = z
  .object({
    additionalPodRangesConfig: AdditionalPodRangesConfigSchema.meta({
      description:
        'The additional pod ranges to be added to the cluster. These pod ranges can be used by node pools to allocate pod IPs.',
    }).exactOptional(),
    desiredAddonsConfig: AddonsConfigSchema.meta({
      description: 'Configurations for the various addons available to run in the cluster.',
    }).exactOptional(),
    desiredAuthenticatorGroupsConfig: AuthenticatorGroupsConfigSchema.meta({
      description:
        'AuthenticatorGroupsConfig specifies the config for the cluster security groups settings.',
    }).exactOptional(),
    desiredAutopilotWorkloadPolicyConfig: WorkloadPolicyConfigSchema.meta({
      description: 'The desired workload policy configuration for the autopilot cluster.',
    }).exactOptional(),
    desiredBinaryAuthorization: BinaryAuthorizationSchema.meta({
      description: 'The desired configuration options for the Binary Authorization feature.',
    }).exactOptional(),
    desiredClusterAutoscaling: ClusterAutoscalingSchema.meta({
      description: 'Cluster-level autoscaling configuration.',
    }).exactOptional(),
    desiredClusterTelemetry: ClusterTelemetrySchema.meta({
      description: 'The desired telemetry integration for the cluster.',
    }).exactOptional(),
    desiredCostManagementConfig: CostManagementConfigSchema.meta({
      description: 'The desired configuration for the fine-grained cost management feature.',
    }).exactOptional(),
    desiredDatabaseEncryption: DatabaseEncryptionSchema.meta({
      description: 'Configuration of etcd encryption.',
    }).exactOptional(),
    desiredDatapathProvider: z
      .enum(['DATAPATH_PROVIDER_UNSPECIFIED', 'LEGACY_DATAPATH', 'ADVANCED_DATAPATH'])
      .meta({ description: 'The desired datapath provider for the cluster.' })
      .exactOptional(),
    desiredDefaultSnatStatus: DefaultSnatStatusSchema.meta({
      description: 'The desired status of whether to disable default sNAT for this cluster.',
    }).exactOptional(),
    desiredDnsConfig: DNSConfigSchema.meta({
      description: 'DNSConfig contains clusterDNS config for this cluster.',
    }).exactOptional(),
    desiredEnableFqdnNetworkPolicy: z
      .boolean()
      .meta({ description: 'Enable/Disable FQDN Network Policy for the cluster.' })
      .exactOptional(),
    desiredEnablePrivateEndpoint: z
      .boolean()
      .meta({ description: "Enable/Disable private endpoint for the cluster's master." })
      .exactOptional(),
    desiredFleet: FleetSchema.meta({
      description: 'The desired fleet configuration for the cluster.',
    }).exactOptional(),
    desiredGatewayApiConfig: GatewayAPIConfigSchema.meta({
      description: 'The desired config of Gateway API on this cluster.',
    }).exactOptional(),
    desiredGcfsConfig: GcfsConfigSchema.meta({
      description: 'The desired GCFS config for the cluster.',
    }).exactOptional(),
    desiredHostMaintenancePolicy: HostMaintenancePolicySchema.meta({
      description:
        'HostMaintenancePolicy contains the desired maintenance policy for the Google Compute Engine hosts.',
    }).exactOptional(),
    desiredIdentityServiceConfig: IdentityServiceConfigSchema.meta({
      description: 'The desired Identity Service component configuration.',
    }).exactOptional(),
    desiredImageType: z
      .string()
      .meta({
        description:
          'The desired image type for the node pool. NOTE: Set the "desired_node_pool" field as well.',
      })
      .exactOptional(),
    desiredInTransitEncryptionConfig: z
      .enum([
        'IN_TRANSIT_ENCRYPTION_CONFIG_UNSPECIFIED',
        'IN_TRANSIT_ENCRYPTION_DISABLED',
        'IN_TRANSIT_ENCRYPTION_INTER_NODE_TRANSPARENT',
      ])
      .meta({ description: 'Specify the details of in-transit encryption.' })
      .exactOptional(),
    desiredIntraNodeVisibilityConfig: IntraNodeVisibilityConfigSchema.meta({
      description: 'The desired config of Intra-node visibility.',
    }).exactOptional(),
    desiredK8sBetaApis: K8sBetaAPIConfigSchema.meta({
      description: 'Beta APIs enabled for cluster.',
    }).exactOptional(),
    desiredL4ilbSubsettingConfig: ILBSubsettingConfigSchema.meta({
      description: 'The desired L4 Internal Load Balancer Subsetting configuration.',
    }).exactOptional(),
    desiredLocations: z
      .array(z.string())
      .meta({
        description:
          "The desired list of Google Compute Engine [zones](https://cloud.google.com/compute/docs/zones#available) in which the cluster's nodes should be located. This list must always include the cluster's primary zone. Warning: changing cluster locations will update the locations of all node pools and will result in nodes being added and/or removed.",
      })
      .exactOptional(),
    desiredLoggingConfig: LoggingConfigSchema.meta({
      description: 'The desired logging configuration.',
    }).exactOptional(),
    desiredLoggingService: z
      .string()
      .meta({
        description:
          'The logging service the cluster should use to write logs. Currently available options: * `logging.googleapis.com/kubernetes` - The Cloud Logging service with a Kubernetes-native resource model * `logging.googleapis.com` - The legacy Cloud Logging service (no longer available as of GKE 1.15). * `none` - no logs will be exported from the cluster. If left as an empty string,`logging.googleapis.com/kubernetes` will be used for GKE 1.14+ or `logging.googleapis.com` for earlier versions.',
      })
      .exactOptional(),
    desiredMaster: MasterSchema.meta({
      description: 'Configuration for master components.',
    }).exactOptional(),
    desiredMasterAuthorizedNetworksConfig: MasterAuthorizedNetworksConfigSchema.meta({
      description: 'The desired configuration options for master authorized networks feature.',
    }).exactOptional(),
    desiredMasterVersion: z
      .string()
      .meta({
        description:
          'The Kubernetes version to change the master to. The only valid value is the latest supported version. Users may specify either explicit versions offered by Kubernetes Engine or version aliases, which have the following behavior: - "latest": picks the highest valid Kubernetes version - "1.X": picks the highest valid patch+gke.N patch in the 1.X version - "1.X.Y": picks the highest valid gke.N patch in the 1.X.Y version - "1.X.Y-gke.N": picks an explicit Kubernetes version - "-": picks the default Kubernetes version',
      })
      .exactOptional(),
    desiredMeshCertificates: MeshCertificatesSchema.meta({
      description: 'Configuration for issuance of mTLS keys and certificates to Kubernetes pods.',
    }).exactOptional(),
    desiredMonitoringConfig: MonitoringConfigSchema.meta({
      description: 'The desired monitoring configuration.',
    }).exactOptional(),
    desiredMonitoringService: z
      .string()
      .meta({
        description:
          'The monitoring service the cluster should use to write metrics. Currently available options: * "monitoring.googleapis.com/kubernetes" - The Cloud Monitoring service with a Kubernetes-native resource model * `monitoring.googleapis.com` - The legacy Cloud Monitoring service (no longer available as of GKE 1.15). * `none` - No metrics will be exported from the cluster. If left as an empty string,`monitoring.googleapis.com/kubernetes` will be used for GKE 1.14+ or `monitoring.googleapis.com` for earlier versions.',
      })
      .exactOptional(),
    desiredNetworkPerformanceConfig: ClusterNetworkPerformanceConfigSchema.meta({
      description: 'The desired network performance config.',
    }).exactOptional(),
    desiredNodePoolAutoConfigNetworkTags: NetworkTagsSchema.meta({
      description:
        'The desired network tags that apply to all auto-provisioned node pools in autopilot clusters and node auto-provisioning enabled clusters.',
    }).exactOptional(),
    desiredNodePoolAutoConfigResourceManagerTags: ResourceManagerTagsSchema.meta({
      description:
        'The desired resource manager tags that apply to all auto-provisioned node pools in autopilot clusters and node auto-provisioning enabled clusters.',
    }).exactOptional(),
    desiredNodePoolAutoscaling: NodePoolAutoscalingSchema.meta({
      description:
        'Autoscaler configuration for the node pool specified in desired_node_pool_id. If there is only one pool in the cluster and desired_node_pool_id is not provided then the change applies to that single node pool.',
    }).exactOptional(),
    desiredNodePoolId: z
      .string()
      .meta({
        description:
          'The node pool to be upgraded. This field is mandatory if "desired_node_version", "desired_image_family", "desired_node_pool_autoscaling", or "desired_workload_metadata_config" is specified and there is more than one node pool on the cluster.',
      })
      .exactOptional(),
    desiredNodePoolLoggingConfig: NodePoolLoggingConfigSchema.meta({
      description: 'The desired node pool logging configuration defaults for the cluster.',
    }).exactOptional(),
    desiredNodeVersion: z
      .string()
      .meta({
        description:
          'The Kubernetes version to change the nodes to (typically an upgrade). Users may specify either explicit versions offered by Kubernetes Engine or version aliases, which have the following behavior: - "latest": picks the highest valid Kubernetes version - "1.X": picks the highest valid patch+gke.N patch in the 1.X version - "1.X.Y": picks the highest valid gke.N patch in the 1.X.Y version - "1.X.Y-gke.N": picks an explicit Kubernetes version - "-": picks the Kubernetes master version',
      })
      .exactOptional(),
    desiredNotificationConfig: NotificationConfigSchema.meta({
      description: 'The desired notification configuration.',
    }).exactOptional(),
    desiredParentProductConfig: ParentProductConfigSchema.meta({
      description: 'The desired parent product config for the cluster.',
    }).exactOptional(),
    desiredPodSecurityPolicyConfig: PodSecurityPolicyConfigSchema.meta({
      description: 'The desired configuration options for the PodSecurityPolicy feature.',
    }).exactOptional(),
    desiredPrivateClusterConfig: PrivateClusterConfigSchema.meta({
      description: 'The desired private cluster configuration.',
    }).exactOptional(),
    desiredPrivateIpv6GoogleAccess: z
      .enum([
        'PRIVATE_IPV6_GOOGLE_ACCESS_UNSPECIFIED',
        'PRIVATE_IPV6_GOOGLE_ACCESS_DISABLED',
        'PRIVATE_IPV6_GOOGLE_ACCESS_TO_GOOGLE',
        'PRIVATE_IPV6_GOOGLE_ACCESS_BIDIRECTIONAL',
      ])
      .meta({ description: 'The desired state of IPv6 connectivity to Google Services.' })
      .exactOptional(),
    desiredProtectConfig: ProtectConfigSchema.meta({
      description:
        'Deprecated: Use DesiredSecurityPostureConfig instead. Enable/Disable Protect API features for the cluster.',
      deprecated: true,
    }).exactOptional(),
    desiredReleaseChannel: ReleaseChannelSchema.meta({
      description: 'The desired release channel configuration.',
    }).exactOptional(),
    desiredResourceUsageExportConfig: ResourceUsageExportConfigSchema.meta({
      description: 'The desired configuration for exporting resource usage.',
    }).exactOptional(),
    desiredSecurityPostureConfig: SecurityPostureConfigSchema.meta({
      description: 'Enable/Disable Security Posture API features for the cluster.',
    }).exactOptional(),
    desiredServiceExternalIpsConfig: ServiceExternalIPsConfigSchema.meta({
      description:
        'ServiceExternalIPsConfig specifies the config for the use of Services with ExternalIPs field.',
    }).exactOptional(),
    desiredShieldedNodes: ShieldedNodesSchema.meta({
      description: 'Configuration for Shielded Nodes.',
    }).exactOptional(),
    desiredStackType: z
      .enum(['STACK_TYPE_UNSPECIFIED', 'IPV4', 'IPV4_IPV6'])
      .meta({
        description:
          'The desired stack type of the cluster. If a stack type is provided and does not match the current stack type of the cluster, update will attempt to change the stack type to the new type.',
      })
      .exactOptional(),
    desiredTpuConfig: TpuConfigSchema.meta({
      description: 'The desired Cloud TPU configuration.',
    }).exactOptional(),
    desiredVerticalPodAutoscaling: VerticalPodAutoscalingSchema.meta({
      description: 'Cluster-level Vertical Pod Autoscaling configuration.',
    }).exactOptional(),
    desiredWorkloadAltsConfig: WorkloadALTSConfigSchema.meta({
      description: 'Configuration for direct-path (via ALTS) with workload identity.',
    }).exactOptional(),
    desiredWorkloadCertificates: WorkloadCertificatesSchema.meta({
      description: 'Configuration for issuance of mTLS keys and certificates to Kubernetes pods.',
    }).exactOptional(),
    desiredWorkloadIdentityConfig: WorkloadIdentityConfigSchema.meta({
      description: 'Configuration for Workload Identity.',
    }).exactOptional(),
    enableK8sBetaApis: K8sBetaAPIConfigSchema.meta({
      description: 'Kubernetes open source beta apis enabled on the cluster. Only beta apis',
    }).exactOptional(),
    etag: z
      .string()
      .meta({
        description:
          'The current etag of the cluster. If an etag is provided and does not match the current etag of the cluster, update will be blocked and an ABORTED error will be returned.',
      })
      .exactOptional(),
    removedAdditionalPodRangesConfig: AdditionalPodRangesConfigSchema.meta({
      description:
        "The additional pod ranges that are to be removed from the cluster. The pod ranges specified here must have been specified earlier in the 'additional_pod_ranges_config' argument.",
    }).exactOptional(),
  })
  .meta({
    description:
      'ClusterUpdate describes an update to the cluster. Exactly one update can be applied to a cluster with each request, so at most one field can be provided.',
  })

export type ClusterUpdate = z.infer<typeof ClusterUpdateSchema>

export const CompleteIPRotationRequestSchema = z
  .object({
    clusterId: z
      .string()
      .meta({
        description:
          'Required. Deprecated. The name of the cluster. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name (project, location, cluster name) of the cluster to complete IP rotation. Specified in the format `projects/*/locations/*/clusters/*`.',
      })
      .exactOptional(),
    projectId: z
      .string()
      .meta({
        description:
          'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
        deprecated: true,
      })
      .exactOptional(),
    zone: z
      .string()
      .meta({
        description:
          'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      })
      .exactOptional(),
  })
  .meta({
    description: 'CompleteIPRotationRequest moves the cluster master back into single-IP mode.',
  })

export type CompleteIPRotationRequest = z.infer<typeof CompleteIPRotationRequestSchema>

export const CompleteNodePoolUpgradeRequestSchema = z
  .object({})
  .meta({
    description:
      'CompleteNodePoolUpgradeRequest sets the name of target node pool to complete upgrade.',
  })

export type CompleteNodePoolUpgradeRequest = z.infer<typeof CompleteNodePoolUpgradeRequestSchema>

export const CreateClusterRequestSchema = z
  .object({
    cluster: ClusterSchema.meta({
      description:
        'Required. A [cluster resource](https://cloud.google.com/container-engine/reference/rest/v1beta1/projects.locations.clusters)',
    }).exactOptional(),
    parent: z
      .string()
      .meta({
        description:
          'The parent (project and location) where the cluster will be created. Specified in the format `projects/*/locations/*`.',
      })
      .exactOptional(),
    projectId: z
      .string()
      .meta({
        description:
          'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the parent field.',
        deprecated: true,
      })
      .exactOptional(),
    zone: z
      .string()
      .meta({
        description:
          'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the parent field.',
        deprecated: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'CreateClusterRequest creates a cluster.' })

export type CreateClusterRequest = z.infer<typeof CreateClusterRequestSchema>

export const CreateNodePoolRequestSchema = z
  .object({
    clusterId: z
      .string()
      .meta({
        description:
          'Required. Deprecated. The name of the cluster. This field has been deprecated and replaced by the parent field.',
        deprecated: true,
      })
      .exactOptional(),
    nodePool: NodePoolSchema.meta({
      description: 'Required. The node pool to create.',
    }).exactOptional(),
    parent: z
      .string()
      .meta({
        description:
          'The parent (project, location, cluster name) where the node pool will be created. Specified in the format `projects/*/locations/*/clusters/*`.',
      })
      .exactOptional(),
    projectId: z
      .string()
      .meta({
        description:
          'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the parent field.',
        deprecated: true,
      })
      .exactOptional(),
    zone: z
      .string()
      .meta({
        description:
          'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the parent field.',
        deprecated: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'CreateNodePoolRequest creates a node pool for a cluster.' })

export type CreateNodePoolRequest = z.infer<typeof CreateNodePoolRequestSchema>

export const DateSchema = z
  .object({
    day: z
      .int32()
      .meta({
        description:
          "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
      })
      .exactOptional(),
    month: z
      .int32()
      .meta({
        description:
          'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
      })
      .exactOptional(),
    year: z
      .int32()
      .meta({
        description:
          'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
  })

export type Date = z.infer<typeof DateSchema>

export const EmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type Empty = z.infer<typeof EmptySchema>

export const HttpCacheControlResponseHeaderSchema = z
  .object({
    age: z
      .string()
      .meta({ description: '14.6 response cache age, in seconds since the response is generated' })
      .exactOptional(),
    directive: z
      .string()
      .meta({ description: '14.9 request and response directives' })
      .exactOptional(),
    expires: z
      .string()
      .meta({ description: '14.21 response cache expires, in RFC 1123 date format' })
      .exactOptional(),
  })
  .meta({ description: 'RFC-2616: cache control support' })

export type HttpCacheControlResponseHeader = z.infer<typeof HttpCacheControlResponseHeaderSchema>

export const JwkSchema = z
  .object({
    alg: z.string().meta({ description: 'Algorithm.' }).exactOptional(),
    crv: z.string().meta({ description: 'Used for ECDSA keys.' }).exactOptional(),
    e: z.string().meta({ description: 'Used for RSA keys.' }).exactOptional(),
    kid: z.string().meta({ description: 'Key ID.' }).exactOptional(),
    kty: z.string().meta({ description: 'Key Type.' }).exactOptional(),
    n: z.string().meta({ description: 'Used for RSA keys.' }).exactOptional(),
    use: z.string().meta({ description: 'Permitted uses for the public keys.' }).exactOptional(),
    x: z.string().meta({ description: 'Used for ECDSA keys.' }).exactOptional(),
    y: z.string().meta({ description: 'Used for ECDSA keys.' }).exactOptional(),
  })
  .meta({ description: 'Jwk is a JSON Web Key as specified in RFC 7517' })

export type Jwk = z.infer<typeof JwkSchema>

export const GetJSONWebKeysResponseSchema = z
  .object({
    cacheHeader: HttpCacheControlResponseHeaderSchema.meta({
      description:
        'OnePlatform automatically extracts this field and uses it to set the HTTP Cache-Control header.',
    }).exactOptional(),
    keys: z
      .array(JwkSchema)
      .meta({
        description: 'The public component of the keys used by the cluster to sign token requests.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'GetJSONWebKeysResponse is a valid JSON Web Key Set as specififed in rfc 7517',
  })

export type GetJSONWebKeysResponse = z.infer<typeof GetJSONWebKeysResponseSchema>

export const GetOpenIDConfigResponseSchema = z
  .object({
    cacheHeader: HttpCacheControlResponseHeaderSchema.meta({
      description:
        'OnePlatform automatically extracts this field and uses it to set the HTTP Cache-Control header.',
    }).exactOptional(),
    claims_supported: z
      .array(z.string())
      .meta({ description: 'Supported claims.' })
      .exactOptional(),
    grant_types: z
      .array(z.string())
      .meta({ description: 'Supported grant types.' })
      .exactOptional(),
    id_token_signing_alg_values_supported: z
      .array(z.string())
      .meta({ description: 'supported ID Token signing Algorithms.' })
      .exactOptional(),
    issuer: z.string().meta({ description: 'OIDC Issuer.' }).exactOptional(),
    jwks_uri: z.string().meta({ description: 'JSON Web Key uri.' }).exactOptional(),
    response_types_supported: z
      .array(z.string())
      .meta({ description: 'Supported response types.' })
      .exactOptional(),
    subject_types_supported: z
      .array(z.string())
      .meta({ description: 'Supported subject types.' })
      .exactOptional(),
  })
  .meta({
    description:
      'GetOpenIDConfigResponse is an OIDC discovery document for the cluster. See the OpenID Connect Discovery 1.0 specification for details.',
  })

export type GetOpenIDConfigResponse = z.infer<typeof GetOpenIDConfigResponseSchema>

export const ListClustersResponseSchema = z
  .object({
    clusters: z
      .array(ClusterSchema)
      .meta({
        description: 'A list of clusters in the project in the specified zone, or across all ones.',
      })
      .exactOptional(),
    missingZones: z
      .array(z.string())
      .meta({
        description:
          'If any zones are listed here, the list of clusters returned may be missing those zones.',
      })
      .exactOptional(),
  })
  .meta({ description: 'ListClustersResponse is the result of ListClustersRequest.' })

export type ListClustersResponse = z.infer<typeof ListClustersResponseSchema>

export const LocationSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'Contains the name of the resource requested. Specified in the format `projects/*/locations/*`.',
      })
      .exactOptional(),
    recommended: z
      .boolean()
      .meta({ description: 'Whether the location is recommended for GKE cluster scheduling.' })
      .exactOptional(),
    type: z
      .enum(['LOCATION_TYPE_UNSPECIFIED', 'ZONE', 'REGION'])
      .meta({
        description: 'Contains the type of location this Location is for. Regional or Zonal.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Location returns the location name, and if the location is recommended for GKE cluster scheduling.',
  })

export type Location = z.infer<typeof LocationSchema>

export const ListLocationsResponseSchema = z
  .object({
    locations: z
      .array(LocationSchema)
      .meta({ description: 'A full list of GKE locations.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Only return ListLocationsResponse that occur after the page_token. This value should be populated from the ListLocationsResponse.next_page_token if that response token was set (which happens when listing more Locations than fit in a single ListLocationsResponse).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'ListLocationsResponse returns the list of all GKE locations and their recommendation state.',
  })

export type ListLocationsResponse = z.infer<typeof ListLocationsResponseSchema>

export const ListNodePoolsResponseSchema = z
  .object({
    nodePools: z
      .array(NodePoolSchema)
      .meta({ description: 'A list of node pools for a cluster.' })
      .exactOptional(),
  })
  .meta({ description: 'ListNodePoolsResponse is the result of ListNodePoolsRequest.' })

export type ListNodePoolsResponse = z.infer<typeof ListNodePoolsResponseSchema>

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
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  })

export type Status = z.infer<typeof StatusSchema>

export const MetricSchema = z
  .object({
    doubleValue: z
      .number()
      .meta({ description: 'For metrics with floating point value.' })
      .exactOptional(),
    intValue: z.string().meta({ description: 'For metrics with integer value.' }).exactOptional(),
    name: z
      .string()
      .meta({ description: 'Required. Metric name, e.g., "nodes total", "percent done".' })
      .exactOptional(),
    stringValue: z
      .string()
      .meta({ description: 'For metrics with custom values (ratios, visual progress, etc.).' })
      .exactOptional(),
  })
  .meta({ description: 'Progress metric is (string, int|float|string) pair.' })

export type Metric = z.infer<typeof MetricSchema>

type OperationProgressType = {
  metrics?: z.infer<typeof MetricSchema>[]
  name?: string
  stages?: OperationProgressType[]
  status?: 'STATUS_UNSPECIFIED' | 'PENDING' | 'RUNNING' | 'DONE' | 'ABORTING'
}

export const OperationProgressSchema: z.ZodType<OperationProgressType> = z
  .object({
    metrics: z
      .array(MetricSchema)
      .meta({
        description:
          'Progress metric bundle, for example: metrics: [{name: "nodes done", int_value: 15}, {name: "nodes total", int_value: 32}] or metrics: [{name: "progress", double_value: 0.56}, {name: "progress scale", double_value: 1.0}]',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'A non-parameterized string describing an operation stage. Unset for single-stage operations.',
      })
      .exactOptional(),
    stages: z
      .array(z.lazy(() => OperationProgressSchema))
      .meta({ description: 'Substages of an operation or a stage.' })
      .exactOptional(),
    status: z
      .enum(['STATUS_UNSPECIFIED', 'PENDING', 'RUNNING', 'DONE', 'ABORTING'])
      .meta({ description: 'Status of an operation stage. Unset for single-stage operations.' })
      .exactOptional(),
  })
  .meta({ description: 'Information about operation (or operation stage) progress.' })

export type OperationProgress = z.infer<typeof OperationProgressSchema>

export const OperationSchema = z
  .object({
    clusterConditions: z
      .array(StatusConditionSchema)
      .meta({
        description:
          'Which conditions caused the current cluster state. Deprecated. Use field error instead.',
        deprecated: true,
      })
      .exactOptional(),
    detail: z
      .string()
      .meta({ description: 'Detailed operation progress, if available.' })
      .exactOptional(),
    endTime: z
      .string()
      .meta({
        description:
          '[Output only] The time the operation completed, in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.',
      })
      .exactOptional(),
    error: StatusSchema.meta({
      description: 'The error result of the operation in case of failure.',
    }).exactOptional(),
    location: z
      .string()
      .meta({
        description:
          '[Output only] The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/regions-zones/regions-zones#available) or [region](https://cloud.google.com/compute/docs/regions-zones/regions-zones#available) in which the cluster resides.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The server-assigned ID for the operation.' })
      .exactOptional(),
    nodepoolConditions: z
      .array(StatusConditionSchema)
      .meta({
        description:
          'Which conditions caused the current node pool state. Deprecated. Use field error instead.',
        deprecated: true,
      })
      .exactOptional(),
    operationType: z
      .enum([
        'TYPE_UNSPECIFIED',
        'CREATE_CLUSTER',
        'DELETE_CLUSTER',
        'UPGRADE_MASTER',
        'UPGRADE_NODES',
        'REPAIR_CLUSTER',
        'UPDATE_CLUSTER',
        'CREATE_NODE_POOL',
        'DELETE_NODE_POOL',
        'SET_NODE_POOL_MANAGEMENT',
        'AUTO_REPAIR_NODES',
        'AUTO_UPGRADE_NODES',
        'SET_LABELS',
        'SET_MASTER_AUTH',
        'SET_NODE_POOL_SIZE',
        'SET_NETWORK_POLICY',
        'SET_MAINTENANCE_POLICY',
        'RESIZE_CLUSTER',
        'FLEET_FEATURE_UPGRADE',
      ])
      .meta({ description: 'The operation type.' })
      .exactOptional(),
    progress: OperationProgressSchema.meta({
      description: 'Output only. [Output only] Progress information for an operation.',
      readOnly: true,
    }).exactOptional(),
    selfLink: z
      .string()
      .meta({
        description:
          'Server-defined URI for the operation. Example: `https://container.googleapis.com/v1alpha1/projects/123/locations/us-central1/operations/operation-123`.',
      })
      .exactOptional(),
    startTime: z
      .string()
      .meta({
        description:
          '[Output only] The time the operation started, in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.',
      })
      .exactOptional(),
    status: z
      .enum(['STATUS_UNSPECIFIED', 'PENDING', 'RUNNING', 'DONE', 'ABORTING'])
      .meta({ description: 'The current status of the operation.' })
      .exactOptional(),
    statusMessage: z
      .string()
      .meta({
        description:
          'Output only. If an error has occurred, a textual description of the error. Deprecated. Use field error instead.',
        deprecated: true,
        readOnly: true,
      })
      .exactOptional(),
    targetLink: z
      .string()
      .meta({
        description:
          'Server-defined URI for the target of the operation. The format of this is a URI to the resource being modified (such as a cluster, node pool, or node). For node pool repairs, there may be multiple nodes being repaired, but only one will be the target. Examples: - ## `https://container.googleapis.com/v1/projects/123/locations/us-central1/clusters/my-cluster` ## `https://container.googleapis.com/v1/projects/123/zones/us-central1-c/clusters/my-cluster/nodePools/my-np` `https://container.googleapis.com/v1/projects/123/zones/us-central1-c/clusters/my-cluster/nodePools/my-np/node/my-node`',
      })
      .exactOptional(),
    zone: z
      .string()
      .meta({
        description:
          'The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the operation is taking place. This field is deprecated, use location instead.',
        deprecated: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This operation resource represents operations that may have happened or are happening on the cluster. All fields are output only.',
  })

export type Operation = z.infer<typeof OperationSchema>

export const ListOperationsResponseSchema = z
  .object({
    missingZones: z
      .array(z.string())
      .meta({
        description:
          'If any zones are listed here, the list of operations returned may be missing the operations from those zones.',
      })
      .exactOptional(),
    operations: z
      .array(OperationSchema)
      .meta({ description: 'A list of operations in the project in the specified zone.' })
      .exactOptional(),
  })
  .meta({ description: 'ListOperationsResponse is the result of ListOperationsRequest.' })

export type ListOperationsResponse = z.infer<typeof ListOperationsResponseSchema>

export const UsableSubnetworkSecondaryRangeSchema = z
  .object({
    ipCidrRange: z
      .string()
      .meta({
        description: 'The range of IP addresses belonging to this subnetwork secondary range.',
      })
      .exactOptional(),
    rangeName: z
      .string()
      .meta({
        description:
          'The name associated with this subnetwork secondary range, used when adding an alias IP range to a VM instance.',
      })
      .exactOptional(),
    status: z
      .enum(['UNKNOWN', 'UNUSED', 'IN_USE_SERVICE', 'IN_USE_SHAREABLE_POD', 'IN_USE_MANAGED_POD'])
      .meta({
        description: 'This field is to determine the status of the secondary range programmably.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Secondary IP range of a usable subnetwork.' })

export type UsableSubnetworkSecondaryRange = z.infer<typeof UsableSubnetworkSecondaryRangeSchema>

export const UsableSubnetworkSchema = z
  .object({
    ipCidrRange: z
      .string()
      .meta({ description: 'The range of internal addresses that are owned by this subnetwork.' })
      .exactOptional(),
    network: z
      .string()
      .meta({
        description: 'Network Name. Example: projects/my-project/global/networks/my-network',
      })
      .exactOptional(),
    secondaryIpRanges: z
      .array(UsableSubnetworkSecondaryRangeSchema)
      .meta({ description: 'Secondary IP ranges.' })
      .exactOptional(),
    statusMessage: z
      .string()
      .meta({
        description:
          'A human readable status message representing the reasons for cases where the caller cannot use the secondary ranges under the subnet. For example if the secondary_ip_ranges is empty due to a permission issue, an insufficient permission message will be given by status_message.',
      })
      .exactOptional(),
    subnetwork: z
      .string()
      .meta({
        description:
          'Subnetwork Name. Example: projects/my-project/regions/us-central1/subnetworks/my-subnet',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'UsableSubnetwork resource returns the subnetwork name, its associated network and the primary CIDR range.',
  })

export type UsableSubnetwork = z.infer<typeof UsableSubnetworkSchema>

export const ListUsableSubnetworksResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'This token allows you to get the next page of results for list requests. If the number of results is larger than `page_size`, use the `next_page_token` as a value for the query parameter `page_token` in the next request. The value will become empty when there are no more pages.',
      })
      .exactOptional(),
    subnetworks: z
      .array(UsableSubnetworkSchema)
      .meta({ description: 'A list of usable subnetworks in the specified network project.' })
      .exactOptional(),
  })
  .meta({
    description: 'ListUsableSubnetworksResponse is the response of ListUsableSubnetworksRequest.',
  })

export type ListUsableSubnetworksResponse = z.infer<typeof ListUsableSubnetworksResponseSchema>

export const NodeLabelsSchema = z
  .object({
    labels: z
      .record(z.string(), z.string())
      .meta({ description: 'Map of node label keys and node label values.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Collection of node-level [Kubernetes labels](https://kubernetes.io/docs/concepts/overview/working-with-objects/labels).',
  })

export type NodeLabels = z.infer<typeof NodeLabelsSchema>

export const NodeTaintsSchema = z
  .object({
    taints: z.array(NodeTaintSchema).meta({ description: 'List of node taints.' }).exactOptional(),
  })
  .meta({
    description:
      'Collection of Kubernetes [node taints](https://kubernetes.io/docs/concepts/configuration/taint-and-toleration).',
  })

export type NodeTaints = z.infer<typeof NodeTaintsSchema>

export const ReleaseChannelConfigSchema = z
  .object({
    availableVersions: z
      .array(AvailableVersionSchema)
      .meta({
        description:
          'Deprecated. This field has been deprecated and replaced with the valid_versions field.',
        deprecated: true,
      })
      .exactOptional(),
    channel: z
      .enum(['UNSPECIFIED', 'RAPID', 'REGULAR', 'STABLE'])
      .meta({ description: 'The release channel this configuration applies to.' })
      .exactOptional(),
    defaultVersion: z
      .string()
      .meta({ description: 'The default version for newly created clusters on the channel.' })
      .exactOptional(),
    validVersions: z
      .array(z.string())
      .meta({ description: 'List of valid versions for the channel.' })
      .exactOptional(),
  })
  .meta({ description: 'ReleaseChannelConfig exposes configuration for a release channel.' })

export type ReleaseChannelConfig = z.infer<typeof ReleaseChannelConfigSchema>

export const ResourceLabelsSchema = z
  .object({
    labels: z
      .record(z.string(), z.string())
      .meta({ description: 'Map of node label keys and node label values.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Collection of [GCP labels](https://cloud.google.com/resource-manager/docs/creating-managing-labels).',
  })

export type ResourceLabels = z.infer<typeof ResourceLabelsSchema>

export const RollbackNodePoolUpgradeRequestSchema = z
  .object({
    clusterId: z
      .string()
      .meta({
        description:
          'Required. Deprecated. The name of the cluster to rollback. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name (project, location, cluster, node pool id) of the node poll to rollback upgrade. Specified in the format `projects/*/locations/*/clusters/*/nodePools/*`.',
      })
      .exactOptional(),
    nodePoolId: z
      .string()
      .meta({
        description:
          'Required. Deprecated. The name of the node pool to rollback. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      })
      .exactOptional(),
    projectId: z
      .string()
      .meta({
        description:
          'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
        deprecated: true,
      })
      .exactOptional(),
    respectPdb: z
      .boolean()
      .meta({
        description:
          'Option for rollback to ignore the PodDisruptionBudget. Default value is false.',
      })
      .exactOptional(),
    zone: z
      .string()
      .meta({
        description:
          'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'RollbackNodePoolUpgradeRequest rollbacks the previously Aborted or Failed NodePool upgrade. This will be an no-op if the last upgrade successfully completed.',
  })

export type RollbackNodePoolUpgradeRequest = z.infer<typeof RollbackNodePoolUpgradeRequestSchema>

export const SecurityBulletinEventSchema = z
  .object({
    affectedSupportedMinors: z
      .array(z.string())
      .meta({ description: 'The GKE minor versions affected by this vulnerability.' })
      .exactOptional(),
    briefDescription: z
      .string()
      .meta({
        description:
          'A brief description of the bulletin. See the bulletin pointed to by the bulletin_uri field for an expanded description.',
      })
      .exactOptional(),
    bulletinId: z
      .string()
      .meta({ description: 'The ID of the bulletin corresponding to the vulnerability.' })
      .exactOptional(),
    bulletinUri: z
      .string()
      .meta({ description: 'The URI link to the bulletin on the website for more information.' })
      .exactOptional(),
    cveIds: z
      .array(z.string())
      .meta({ description: 'The CVEs associated with this bulletin.' })
      .exactOptional(),
    manualStepsRequired: z
      .boolean()
      .meta({
        description:
          'If this field is specified, it means there are manual steps that the user must take to make their clusters safe.',
      })
      .exactOptional(),
    patchedVersions: z
      .array(z.string())
      .meta({ description: 'The GKE versions where this vulnerability is patched.' })
      .exactOptional(),
    resourceTypeAffected: z
      .string()
      .meta({
        description:
          'The resource type (node/control plane) that has the vulnerability. Multiple notifications (1 notification per resource type) will be sent for a vulnerability that affects > 1 resource type.',
      })
      .exactOptional(),
    severity: z
      .string()
      .meta({ description: 'The severity of this bulletin as it relates to GKE.' })
      .exactOptional(),
    suggestedUpgradeTarget: z
      .string()
      .meta({
        description:
          "This represents a version selected from the patched_versions field that the cluster receiving this notification should most likely want to upgrade to based on its current version. Note that if this notification is being received by a given cluster, it means that this version is currently available as an upgrade target in that cluster's location.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'SecurityBulletinEvent is a notification sent to customers when a security bulletin has been posted that they are vulnerable to.',
  })

export type SecurityBulletinEvent = z.infer<typeof SecurityBulletinEventSchema>

export const WindowsVersionSchema = z
  .object({
    imageType: z.string().meta({ description: 'Windows server image type' }).exactOptional(),
    osVersion: z.string().meta({ description: 'Windows server build number' }).exactOptional(),
    supportEndDate: DateSchema.meta({ description: 'Mainstream support end date' }).exactOptional(),
  })
  .meta({ description: 'Windows server version.' })

export type WindowsVersion = z.infer<typeof WindowsVersionSchema>

export const WindowsVersionsSchema = z
  .object({
    windowsVersions: z
      .array(WindowsVersionSchema)
      .meta({ description: 'List of Windows server versions.' })
      .exactOptional(),
  })
  .meta({ description: 'Windows server versions.' })

export type WindowsVersions = z.infer<typeof WindowsVersionsSchema>

export const ServerConfigSchema = z
  .object({
    channels: z
      .array(ReleaseChannelConfigSchema)
      .meta({ description: 'List of release channel configurations.' })
      .exactOptional(),
    defaultClusterVersion: z
      .string()
      .meta({ description: 'Version of Kubernetes the service deploys by default.' })
      .exactOptional(),
    defaultImageType: z.string().meta({ description: 'Default image type.' }).exactOptional(),
    validImageTypes: z
      .array(z.string())
      .meta({ description: 'List of valid image types.' })
      .exactOptional(),
    validMasterVersions: z
      .array(z.string())
      .meta({ description: 'List of valid master versions, in descending order.' })
      .exactOptional(),
    validNodeVersions: z
      .array(z.string())
      .meta({ description: 'List of valid node upgrade target versions, in descending order.' })
      .exactOptional(),
    windowsVersionMaps: z
      .record(z.string(), WindowsVersionsSchema)
      .meta({ description: 'Maps of Kubernetes version and supported Windows server versions.' })
      .exactOptional(),
  })
  .meta({ description: 'Kubernetes Engine service configuration.' })

export type ServerConfig = z.infer<typeof ServerConfigSchema>

export const SetAddonsConfigRequestSchema = z
  .object({
    addonsConfig: AddonsConfigSchema.meta({
      description:
        'Required. The desired configurations for the various addons available to run in the cluster.',
    }).exactOptional(),
    clusterId: z
      .string()
      .meta({
        description:
          'Required. Deprecated. The name of the cluster to upgrade. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name (project, location, cluster) of the cluster to set addons. Specified in the format `projects/*/locations/*/clusters/*`.',
      })
      .exactOptional(),
    projectId: z
      .string()
      .meta({
        description:
          'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
        deprecated: true,
      })
      .exactOptional(),
    zone: z
      .string()
      .meta({
        description:
          'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'SetAddonsRequest sets the addons associated with the cluster.' })

export type SetAddonsConfigRequest = z.infer<typeof SetAddonsConfigRequestSchema>

export const SetLabelsRequestSchema = z
  .object({
    clusterId: z
      .string()
      .meta({
        description:
          'Required. Deprecated. The name of the cluster. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      })
      .exactOptional(),
    labelFingerprint: z
      .string()
      .meta({
        description:
          'Required. The fingerprint of the previous set of labels for this resource, used to detect conflicts. The fingerprint is initially generated by Kubernetes Engine and changes after every request to modify or update labels. You must always provide an up-to-date fingerprint hash when updating or changing labels. Make a `get()` request to the resource to get the latest fingerprint.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name (project, location, cluster name) of the cluster to set labels. Specified in the format `projects/*/locations/*/clusters/*`.',
      })
      .exactOptional(),
    projectId: z
      .string()
      .meta({
        description:
          'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
        deprecated: true,
      })
      .exactOptional(),
    resourceLabels: z
      .record(z.string(), z.string())
      .meta({ description: 'Required. The labels to set for that cluster.' })
      .exactOptional(),
    zone: z
      .string()
      .meta({
        description:
          'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'SetLabelsRequest sets the Google Cloud Platform labels on a Google Container Engine cluster, which will in turn set them for Google Compute Engine resources used by that cluster',
  })

export type SetLabelsRequest = z.infer<typeof SetLabelsRequestSchema>

export const SetLegacyAbacRequestSchema = z
  .object({
    clusterId: z
      .string()
      .meta({
        description:
          'Required. Deprecated. The name of the cluster to update. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      })
      .exactOptional(),
    enabled: z
      .boolean()
      .meta({ description: 'Required. Whether ABAC authorization will be enabled in the cluster.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name (project, location, cluster name) of the cluster to set legacy abac. Specified in the format `projects/*/locations/*/clusters/*`.',
      })
      .exactOptional(),
    projectId: z
      .string()
      .meta({
        description:
          'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
        deprecated: true,
      })
      .exactOptional(),
    zone: z
      .string()
      .meta({
        description:
          'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'SetLegacyAbacRequest enables or disables the ABAC authorization mechanism for a cluster.',
  })

export type SetLegacyAbacRequest = z.infer<typeof SetLegacyAbacRequestSchema>

export const SetLocationsRequestSchema = z
  .object({
    clusterId: z
      .string()
      .meta({
        description:
          'Required. Deprecated. The name of the cluster to upgrade. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      })
      .exactOptional(),
    locations: z
      .array(z.string())
      .meta({
        description:
          "Required. The desired list of Google Compute Engine [zones](https://cloud.google.com/compute/docs/zones#available) in which the cluster's nodes should be located. Changing the locations a cluster is in will result in nodes being either created or removed from the cluster, depending on whether locations are being added or removed. This list must always include the cluster's primary zone.",
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name (project, location, cluster) of the cluster to set locations. Specified in the format `projects/*/locations/*/clusters/*`.',
      })
      .exactOptional(),
    projectId: z
      .string()
      .meta({
        description:
          'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
        deprecated: true,
      })
      .exactOptional(),
    zone: z
      .string()
      .meta({
        description:
          'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'SetLocationsRequest sets the locations of the cluster.' })

export type SetLocationsRequest = z.infer<typeof SetLocationsRequestSchema>

export const SetLoggingServiceRequestSchema = z
  .object({
    clusterId: z
      .string()
      .meta({
        description:
          'Required. Deprecated. The name of the cluster to upgrade. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      })
      .exactOptional(),
    loggingService: z
      .string()
      .meta({
        description:
          'Required. The logging service the cluster should use to write logs. Currently available options: * `logging.googleapis.com/kubernetes` - The Cloud Logging service with a Kubernetes-native resource model * `logging.googleapis.com` - The legacy Cloud Logging service (no longer available as of GKE 1.15). * `none` - no logs will be exported from the cluster. If left as an empty string,`logging.googleapis.com/kubernetes` will be used for GKE 1.14+ or `logging.googleapis.com` for earlier versions.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name (project, location, cluster) of the cluster to set logging. Specified in the format `projects/*/locations/*/clusters/*`.',
      })
      .exactOptional(),
    projectId: z
      .string()
      .meta({
        description:
          'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
        deprecated: true,
      })
      .exactOptional(),
    zone: z
      .string()
      .meta({
        description:
          'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'SetLoggingServiceRequest sets the logging service of a cluster.' })

export type SetLoggingServiceRequest = z.infer<typeof SetLoggingServiceRequestSchema>

export const SetMaintenancePolicyRequestSchema = z
  .object({
    clusterId: z
      .string()
      .meta({ description: 'Required. The name of the cluster to update.' })
      .exactOptional(),
    maintenancePolicy: MaintenancePolicySchema.meta({
      description:
        'Required. The maintenance policy to be set for the cluster. An empty field clears the existing maintenance policy.',
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name (project, location, cluster name) of the cluster to set maintenance policy. Specified in the format `projects/*/locations/*/clusters/*`.',
      })
      .exactOptional(),
    projectId: z
      .string()
      .meta({
        description:
          'Required. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects).',
      })
      .exactOptional(),
    zone: z
      .string()
      .meta({
        description:
          'Required. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides.',
      })
      .exactOptional(),
  })
  .meta({ description: 'SetMaintenancePolicyRequest sets the maintenance policy for a cluster.' })

export type SetMaintenancePolicyRequest = z.infer<typeof SetMaintenancePolicyRequestSchema>

export const SetMasterAuthRequestSchema = z
  .object({
    action: z
      .enum(['UNKNOWN', 'SET_PASSWORD', 'GENERATE_PASSWORD', 'SET_USERNAME'])
      .meta({ description: 'Required. The exact form of action to be taken on the master auth.' })
      .exactOptional(),
    clusterId: z
      .string()
      .meta({
        description:
          'Required. Deprecated. The name of the cluster to upgrade. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name (project, location, cluster) of the cluster to set auth. Specified in the format `projects/*/locations/*/clusters/*`.',
      })
      .exactOptional(),
    projectId: z
      .string()
      .meta({
        description:
          'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
        deprecated: true,
      })
      .exactOptional(),
    update: MasterAuthSchema.meta({
      description: 'Required. A description of the update.',
    }).exactOptional(),
    zone: z
      .string()
      .meta({
        description:
          'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'SetMasterAuthRequest updates the admin password of a cluster.' })

export type SetMasterAuthRequest = z.infer<typeof SetMasterAuthRequestSchema>

export const SetMonitoringServiceRequestSchema = z
  .object({
    clusterId: z
      .string()
      .meta({
        description:
          'Required. Deprecated. The name of the cluster to upgrade. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      })
      .exactOptional(),
    monitoringService: z
      .string()
      .meta({
        description:
          'Required. The monitoring service the cluster should use to write metrics. Currently available options: * "monitoring.googleapis.com/kubernetes" - The Cloud Monitoring service with a Kubernetes-native resource model * `monitoring.googleapis.com` - The legacy Cloud Monitoring service (no longer available as of GKE 1.15). * `none` - No metrics will be exported from the cluster. If left as an empty string,`monitoring.googleapis.com/kubernetes` will be used for GKE 1.14+ or `monitoring.googleapis.com` for earlier versions.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name (project, location, cluster) of the cluster to set monitoring. Specified in the format `projects/*/locations/*/clusters/*`.',
      })
      .exactOptional(),
    projectId: z
      .string()
      .meta({
        description:
          'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
        deprecated: true,
      })
      .exactOptional(),
    zone: z
      .string()
      .meta({
        description:
          'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'SetMonitoringServiceRequest sets the monitoring service of a cluster.' })

export type SetMonitoringServiceRequest = z.infer<typeof SetMonitoringServiceRequestSchema>

export const SetNetworkPolicyRequestSchema = z
  .object({
    clusterId: z
      .string()
      .meta({
        description:
          'Required. Deprecated. The name of the cluster. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name (project, location, cluster name) of the cluster to set networking policy. Specified in the format `projects/*/locations/*/clusters/*`.',
      })
      .exactOptional(),
    networkPolicy: NetworkPolicySchema.meta({
      description: 'Required. Configuration options for the NetworkPolicy feature.',
    }).exactOptional(),
    projectId: z
      .string()
      .meta({
        description:
          'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
        deprecated: true,
      })
      .exactOptional(),
    zone: z
      .string()
      .meta({
        description:
          'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'SetNetworkPolicyRequest enables/disables network policy for a cluster.' })

export type SetNetworkPolicyRequest = z.infer<typeof SetNetworkPolicyRequestSchema>

export const SetNodePoolAutoscalingRequestSchema = z
  .object({
    autoscaling: NodePoolAutoscalingSchema.meta({
      description: 'Required. Autoscaling configuration for the node pool.',
    }).exactOptional(),
    clusterId: z
      .string()
      .meta({
        description:
          'Required. Deprecated. The name of the cluster to upgrade. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name (project, location, cluster, node pool) of the node pool to set autoscaler settings. Specified in the format `projects/*/locations/*/clusters/*/nodePools/*`.',
      })
      .exactOptional(),
    nodePoolId: z
      .string()
      .meta({
        description:
          'Required. Deprecated. The name of the node pool to upgrade. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      })
      .exactOptional(),
    projectId: z
      .string()
      .meta({
        description:
          'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
        deprecated: true,
      })
      .exactOptional(),
    zone: z
      .string()
      .meta({
        description:
          'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      })
      .exactOptional(),
  })
  .meta({
    description: 'SetNodePoolAutoscalingRequest sets the autoscaler settings of a node pool.',
  })

export type SetNodePoolAutoscalingRequest = z.infer<typeof SetNodePoolAutoscalingRequestSchema>

export const SetNodePoolManagementRequestSchema = z
  .object({
    clusterId: z
      .string()
      .meta({
        description:
          'Required. Deprecated. The name of the cluster to update. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      })
      .exactOptional(),
    management: NodeManagementSchema.meta({
      description: 'Required. NodeManagement configuration for the node pool.',
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name (project, location, cluster, node pool id) of the node pool to set management properties. Specified in the format `projects/*/locations/*/clusters/*/nodePools/*`.',
      })
      .exactOptional(),
    nodePoolId: z
      .string()
      .meta({
        description:
          'Required. Deprecated. The name of the node pool to update. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      })
      .exactOptional(),
    projectId: z
      .string()
      .meta({
        description:
          'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
        deprecated: true,
      })
      .exactOptional(),
    zone: z
      .string()
      .meta({
        description:
          'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      })
      .exactOptional(),
  })
  .meta({
    description: 'SetNodePoolManagementRequest sets the node management properties of a node pool.',
  })

export type SetNodePoolManagementRequest = z.infer<typeof SetNodePoolManagementRequestSchema>

export const SetNodePoolSizeRequestSchema = z
  .object({
    clusterId: z
      .string()
      .meta({
        description:
          'Required. Deprecated. The name of the cluster to update. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name (project, location, cluster, node pool id) of the node pool to set size. Specified in the format `projects/*/locations/*/clusters/*/nodePools/*`.',
      })
      .exactOptional(),
    nodeCount: z
      .int32()
      .meta({ description: 'Required. The desired node count for the pool.' })
      .exactOptional(),
    nodePoolId: z
      .string()
      .meta({
        description:
          'Required. Deprecated. The name of the node pool to update. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      })
      .exactOptional(),
    projectId: z
      .string()
      .meta({
        description:
          'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
        deprecated: true,
      })
      .exactOptional(),
    zone: z
      .string()
      .meta({
        description:
          'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'SetNodePoolSizeRequest sets the size of a node pool.' })

export type SetNodePoolSizeRequest = z.infer<typeof SetNodePoolSizeRequestSchema>

export const StartIPRotationRequestSchema = z
  .object({
    clusterId: z
      .string()
      .meta({
        description:
          'Required. Deprecated. The name of the cluster. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name (project, location, cluster name) of the cluster to start IP rotation. Specified in the format `projects/*/locations/*/clusters/*`.',
      })
      .exactOptional(),
    projectId: z
      .string()
      .meta({
        description:
          'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
        deprecated: true,
      })
      .exactOptional(),
    rotateCredentials: z
      .boolean()
      .meta({ description: 'Whether to rotate credentials during IP rotation.' })
      .exactOptional(),
    zone: z
      .string()
      .meta({
        description:
          'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'StartIPRotationRequest creates a new IP for the cluster and then performs a node upgrade on each node pool to point to the new IP.',
  })

export type StartIPRotationRequest = z.infer<typeof StartIPRotationRequestSchema>

export const UpdateClusterRequestSchema = z
  .object({
    clusterId: z
      .string()
      .meta({
        description:
          'Required. Deprecated. The name of the cluster to upgrade. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name (project, location, cluster) of the cluster to update. Specified in the format `projects/*/locations/*/clusters/*`.',
      })
      .exactOptional(),
    projectId: z
      .string()
      .meta({
        description:
          'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
        deprecated: true,
      })
      .exactOptional(),
    update: ClusterUpdateSchema.meta({
      description: 'Required. A description of the update.',
    }).exactOptional(),
    zone: z
      .string()
      .meta({
        description:
          'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'UpdateClusterRequest updates the settings of a cluster.' })

export type UpdateClusterRequest = z.infer<typeof UpdateClusterRequestSchema>

export const UpdateMasterRequestSchema = z
  .object({
    clusterId: z
      .string()
      .meta({
        description:
          'Required. Deprecated. The name of the cluster to upgrade. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      })
      .exactOptional(),
    masterVersion: z
      .string()
      .meta({
        description:
          'Required. The Kubernetes version to change the master to. Users may specify either explicit versions offered by Kubernetes Engine or version aliases, which have the following behavior: - "latest": picks the highest valid Kubernetes version - "1.X": picks the highest valid patch+gke.N patch in the 1.X version - "1.X.Y": picks the highest valid gke.N patch in the 1.X.Y version - "1.X.Y-gke.N": picks an explicit Kubernetes version - "-": picks the default Kubernetes version',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name (project, location, cluster) of the cluster to update. Specified in the format `projects/*/locations/*/clusters/*`.',
      })
      .exactOptional(),
    projectId: z
      .string()
      .meta({
        description:
          'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
        deprecated: true,
      })
      .exactOptional(),
    zone: z
      .string()
      .meta({
        description:
          'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'UpdateMasterRequest updates the master of the cluster.' })

export type UpdateMasterRequest = z.infer<typeof UpdateMasterRequestSchema>

export const UpdateNodePoolRequestSchema = z
  .object({
    clusterId: z
      .string()
      .meta({
        description:
          'Required. Deprecated. The name of the cluster to upgrade. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      })
      .exactOptional(),
    confidentialNodes: ConfidentialNodesSchema.meta({
      description:
        'Confidential nodes config. All the nodes in the node pool will be Confidential VM once enabled.',
    }).exactOptional(),
    diskSizeGb: z
      .string()
      .meta({
        description:
          'Optional. The desired disk size for nodes in the node pool. Initiates an upgrade operation that migrates the nodes in the node pool to the specified disk size.',
      })
      .exactOptional(),
    diskType: z
      .string()
      .meta({
        description:
          'Optional. The desired disk type for nodes in the node pool. Initiates an upgrade operation that migrates the nodes in the node pool to the specified disk type.',
      })
      .exactOptional(),
    etag: z
      .string()
      .meta({
        description:
          'The current etag of the node pool. If an etag is provided and does not match the current etag of the node pool, update will be blocked and an ABORTED error will be returned.',
      })
      .exactOptional(),
    fastSocket: FastSocketSchema.meta({
      description: 'Enable or disable NCCL fast socket for the node pool.',
    }).exactOptional(),
    gcfsConfig: GcfsConfigSchema.meta({ description: 'GCFS config.' }).exactOptional(),
    gvnic: VirtualNICSchema.meta({
      description: 'Enable or disable gvnic on the node pool.',
    }).exactOptional(),
    imageType: z
      .string()
      .meta({
        description:
          'Required. The desired image type for the node pool. Please see https://cloud.google.com/kubernetes-engine/docs/concepts/node-images for available image types.',
      })
      .exactOptional(),
    kubeletConfig: NodeKubeletConfigSchema.meta({
      description: 'Node kubelet configs.',
    }).exactOptional(),
    labels: NodeLabelsSchema.meta({
      description:
        'The desired node labels to be applied to all nodes in the node pool. If this field is not present, the labels will not be changed. Otherwise, the existing node labels will be *replaced* with the provided labels.',
    }).exactOptional(),
    linuxNodeConfig: LinuxNodeConfigSchema.meta({
      description: 'Parameters that can be configured on Linux nodes.',
    }).exactOptional(),
    locations: z
      .array(z.string())
      .meta({
        description:
          "The desired list of Google Compute Engine [zones](https://cloud.google.com/compute/docs/zones#available) in which the node pool's nodes should be located. Changing the locations for a node pool will result in nodes being either created or removed from the node pool, depending on whether locations are being added or removed.",
      })
      .exactOptional(),
    loggingConfig: NodePoolLoggingConfigSchema.meta({
      description: 'Logging configuration.',
    }).exactOptional(),
    machineType: z
      .string()
      .meta({
        description:
          'Optional. The desired machine type for nodes in the node pool. Initiates an upgrade operation that migrates the nodes in the node pool to the specified machine type.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name (project, location, cluster, node pool) of the node pool to update. Specified in the format `projects/*/locations/*/clusters/*/nodePools/*`.',
      })
      .exactOptional(),
    nodeNetworkConfig: NodeNetworkConfigSchema.meta({
      description: 'Node network config.',
    }).exactOptional(),
    nodePoolId: z
      .string()
      .meta({
        description:
          'Required. Deprecated. The name of the node pool to upgrade. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      })
      .exactOptional(),
    nodeVersion: z
      .string()
      .meta({
        description:
          'Required. The Kubernetes version to change the nodes to (typically an upgrade). Users may specify either explicit versions offered by Kubernetes Engine or version aliases, which have the following behavior: - "latest": picks the highest valid Kubernetes version - "1.X": picks the highest valid patch+gke.N patch in the 1.X version - "1.X.Y": picks the highest valid gke.N patch in the 1.X.Y version - "1.X.Y-gke.N": picks an explicit Kubernetes version - "-": picks the Kubernetes master version',
      })
      .exactOptional(),
    projectId: z
      .string()
      .meta({
        description:
          'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
        deprecated: true,
      })
      .exactOptional(),
    queuedProvisioning: QueuedProvisioningSchema.meta({
      description: 'Specifies the configuration of queued provisioning.',
    }).exactOptional(),
    resourceLabels: ResourceLabelsSchema.meta({
      description:
        'The resource labels for the node pool to use to annotate any related Google Compute Engine resources.',
    }).exactOptional(),
    resourceManagerTags: ResourceManagerTagsSchema.meta({
      description:
        'Desired resource manager tag keys and values to be attached to the nodes for managing Compute Engine firewalls using Network Firewall Policies. Existing tags will be replaced with new values.',
    }).exactOptional(),
    tags: NetworkTagsSchema.meta({
      description:
        'The desired network tags to be applied to all nodes in the node pool. If this field is not present, the tags will not be changed. Otherwise, the existing network tags will be *replaced* with the provided tags.',
    }).exactOptional(),
    taints: NodeTaintsSchema.meta({
      description:
        'The desired node taints to be applied to all nodes in the node pool. If this field is not present, the taints will not be changed. Otherwise, the existing node taints will be *replaced* with the provided taints.',
    }).exactOptional(),
    upgradeSettings: UpgradeSettingsSchema.meta({
      description: 'Upgrade settings control disruption and speed of the upgrade.',
    }).exactOptional(),
    windowsNodeConfig: WindowsNodeConfigSchema.meta({
      description: 'Parameters that can be configured on Windows nodes.',
    }).exactOptional(),
    workloadMetadataConfig: WorkloadMetadataConfigSchema.meta({
      description: 'The desired workload metadata config for the node pool.',
    }).exactOptional(),
    zone: z
      .string()
      .meta({
        description:
          'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'SetNodePoolVersionRequest updates the version of a node pool.' })

export type UpdateNodePoolRequest = z.infer<typeof UpdateNodePoolRequestSchema>

export const UpgradeAvailableEventSchema = z
  .object({
    releaseChannel: ReleaseChannelSchema.meta({
      description: 'The release channel of the version. If empty, it means a non-channel release.',
    }).exactOptional(),
    resource: z
      .string()
      .meta({
        description:
          'Optional relative path to the resource. For example, the relative path of the node pool.',
      })
      .exactOptional(),
    resourceType: z
      .enum(['UPGRADE_RESOURCE_TYPE_UNSPECIFIED', 'MASTER', 'NODE_POOL'])
      .meta({ description: 'The resource type of the release version.' })
      .exactOptional(),
    version: z
      .string()
      .meta({ description: 'The release version available for upgrade.' })
      .exactOptional(),
    windowsVersions: WindowsVersionsSchema.meta({
      description: 'Windows node versions info.',
    }).exactOptional(),
  })
  .meta({
    description:
      'UpgradeAvailableEvent is a notification sent to customers when a new available version is released.',
  })

export type UpgradeAvailableEvent = z.infer<typeof UpgradeAvailableEventSchema>

export const UpgradeEventSchema = z
  .object({
    currentVersion: z
      .string()
      .meta({ description: 'The current version before the upgrade.' })
      .exactOptional(),
    operation: z
      .string()
      .meta({ description: 'The operation associated with this upgrade.' })
      .exactOptional(),
    operationStartTime: z
      .string()
      .meta({ description: 'The time when the operation was started.' })
      .exactOptional(),
    resource: z
      .string()
      .meta({
        description:
          'Optional relative path to the resource. For example in node pool upgrades, the relative path of the node pool.',
      })
      .exactOptional(),
    resourceType: z
      .enum(['UPGRADE_RESOURCE_TYPE_UNSPECIFIED', 'MASTER', 'NODE_POOL'])
      .meta({ description: 'The resource type that is upgrading.' })
      .exactOptional(),
    targetVersion: z
      .string()
      .meta({ description: 'The target version for the upgrade.' })
      .exactOptional(),
  })
  .meta({
    description:
      'UpgradeEvent is a notification sent to customers by the cluster server when a resource is upgrading.',
  })

export type UpgradeEvent = z.infer<typeof UpgradeEventSchema>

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

export const getV1beta1ProjectsProjectIdZonesZoneClustersHandler = defineHandler({
  param: z.object({ projectId: z.string(), zone: z.string() }),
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
    parent: z.string().exactOptional(),
  }),
  response: ListClustersResponseSchema,
})

export const postV1beta1ProjectsProjectIdZonesZoneClustersHandler = defineHandler({
  param: z.object({ projectId: z.string(), zone: z.string() }),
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
  json: CreateClusterRequestSchema,
  response: OperationSchema,
})

export const getV1beta1ProjectsProjectIdZonesZoneClustersClusterIdHandler = defineHandler({
  param: z.object({ projectId: z.string(), zone: z.string(), clusterId: z.string() }),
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
    name: z.string().exactOptional(),
  }),
  response: ClusterSchema,
})

export const putV1beta1ProjectsProjectIdZonesZoneClustersClusterIdHandler = defineHandler({
  param: z.object({ projectId: z.string(), zone: z.string(), clusterId: z.string() }),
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
  json: UpdateClusterRequestSchema,
  response: OperationSchema,
})

export const deleteV1beta1ProjectsProjectIdZonesZoneClustersClusterIdHandler = defineHandler({
  param: z.object({ projectId: z.string(), zone: z.string(), clusterId: z.string() }),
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
    name: z.string().exactOptional(),
  }),
  response: OperationSchema,
})

export const postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdAddonsHandler = defineHandler({
  param: z.object({ projectId: z.string(), zone: z.string(), clusterId: z.string() }),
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
  json: SetAddonsConfigRequestSchema,
  response: OperationSchema,
})

export const postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdLegacyAbacHandler =
  defineHandler({
    param: z.object({ projectId: z.string(), zone: z.string(), clusterId: z.string() }),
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
    json: SetLegacyAbacRequestSchema,
    response: OperationSchema,
  })

export const postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdLocationsHandler = defineHandler(
  {
    param: z.object({ projectId: z.string(), zone: z.string(), clusterId: z.string() }),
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
    json: SetLocationsRequestSchema,
    response: OperationSchema,
  },
)

export const postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdLoggingHandler = defineHandler({
  param: z.object({ projectId: z.string(), zone: z.string(), clusterId: z.string() }),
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
  json: SetLoggingServiceRequestSchema,
  response: OperationSchema,
})

export const postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdMasterHandler = defineHandler({
  param: z.object({ projectId: z.string(), zone: z.string(), clusterId: z.string() }),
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
  json: UpdateMasterRequestSchema,
  response: OperationSchema,
})

export const postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdMonitoringHandler =
  defineHandler({
    param: z.object({ projectId: z.string(), zone: z.string(), clusterId: z.string() }),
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
    json: SetMonitoringServiceRequestSchema,
    response: OperationSchema,
  })

export const getV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsHandler = defineHandler({
  param: z.object({ projectId: z.string(), zone: z.string(), clusterId: z.string() }),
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
    parent: z.string().exactOptional(),
  }),
  response: ListNodePoolsResponseSchema,
})

export const postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsHandler = defineHandler(
  {
    param: z.object({ projectId: z.string(), zone: z.string(), clusterId: z.string() }),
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
    json: CreateNodePoolRequestSchema,
    response: OperationSchema,
  },
)

export const getV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdHandler =
  defineHandler({
    param: z.object({
      projectId: z.string(),
      zone: z.string(),
      clusterId: z.string(),
      nodePoolId: z.string(),
    }),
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
      name: z.string().exactOptional(),
    }),
    response: NodePoolSchema,
  })

export const deleteV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdHandler =
  defineHandler({
    param: z.object({
      projectId: z.string(),
      zone: z.string(),
      clusterId: z.string(),
      nodePoolId: z.string(),
    }),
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
      name: z.string().exactOptional(),
    }),
    response: OperationSchema,
  })

export const postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdAutoscalingHandler =
  defineHandler({
    param: z.object({
      projectId: z.string(),
      zone: z.string(),
      clusterId: z.string(),
      nodePoolId: z.string(),
    }),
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
    json: SetNodePoolAutoscalingRequestSchema,
    response: OperationSchema,
  })

export const postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdSetManagementHandler =
  defineHandler({
    param: z.object({
      projectId: z.string(),
      zone: z.string(),
      clusterId: z.string(),
      nodePoolId: z.string(),
    }),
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
    json: SetNodePoolManagementRequestSchema,
    response: OperationSchema,
  })

export const postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdSetSizeHandler =
  defineHandler({
    param: z.object({
      projectId: z.string(),
      zone: z.string(),
      clusterId: z.string(),
      nodePoolId: z.string(),
    }),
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
    json: SetNodePoolSizeRequestSchema,
    response: OperationSchema,
  })

export const postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdUpdateHandler =
  defineHandler({
    param: z.object({
      projectId: z.string(),
      zone: z.string(),
      clusterId: z.string(),
      nodePoolId: z.string(),
    }),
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
    json: UpdateNodePoolRequestSchema,
    response: OperationSchema,
  })

export const postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdRollbackHandler =
  defineHandler({
    param: z.object({
      projectId: z.string(),
      zone: z.string(),
      clusterId: z.string(),
      nodePoolId: z.string(),
    }),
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
    json: RollbackNodePoolUpgradeRequestSchema,
    response: OperationSchema,
  })

export const postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdResourceLabelsHandler =
  defineHandler({
    param: z.object({ projectId: z.string(), zone: z.string(), clusterId: z.string() }),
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
    json: SetLabelsRequestSchema,
    response: OperationSchema,
  })

export const postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdCompleteIpRotationHandler =
  defineHandler({
    param: z.object({ projectId: z.string(), zone: z.string(), clusterId: z.string() }),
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
    json: CompleteIPRotationRequestSchema,
    response: OperationSchema,
  })

export const postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdSetMaintenancePolicyHandler =
  defineHandler({
    param: z.object({ projectId: z.string(), zone: z.string(), clusterId: z.string() }),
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
    json: SetMaintenancePolicyRequestSchema,
    response: OperationSchema,
  })

export const postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdSetMasterAuthHandler =
  defineHandler({
    param: z.object({ projectId: z.string(), zone: z.string(), clusterId: z.string() }),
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
    json: SetMasterAuthRequestSchema,
    response: OperationSchema,
  })

export const postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdSetNetworkPolicyHandler =
  defineHandler({
    param: z.object({ projectId: z.string(), zone: z.string(), clusterId: z.string() }),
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
    json: SetNetworkPolicyRequestSchema,
    response: OperationSchema,
  })

export const postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdStartIpRotationHandler =
  defineHandler({
    param: z.object({ projectId: z.string(), zone: z.string(), clusterId: z.string() }),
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
    json: StartIPRotationRequestSchema,
    response: OperationSchema,
  })

export const getV1beta1ProjectsProjectIdZonesZoneOperationsHandler = defineHandler({
  param: z.object({ projectId: z.string(), zone: z.string() }),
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
    parent: z.string().exactOptional(),
  }),
  response: ListOperationsResponseSchema,
})

export const getV1beta1ProjectsProjectIdZonesZoneOperationsOperationIdHandler = defineHandler({
  param: z.object({ projectId: z.string(), zone: z.string(), operationId: z.string() }),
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
    name: z.string().exactOptional(),
  }),
  response: OperationSchema,
})

export const postV1beta1ProjectsProjectIdZonesZoneOperationsOperationIdCancelHandler =
  defineHandler({
    param: z.object({ projectId: z.string(), zone: z.string(), operationId: z.string() }),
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
    json: CancelOperationRequestSchema,
    response: EmptySchema,
  })

export const getV1beta1ProjectsProjectIdZonesZoneServerconfigHandler = defineHandler({
  param: z.object({ projectId: z.string(), zone: z.string() }),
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
    name: z.string().exactOptional(),
  }),
  response: ServerConfigSchema,
})

export const getV1beta1NameHandler = defineHandler({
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
    operationId: z.string().exactOptional(),
    projectId: z.string().exactOptional(),
    zone: z.string().exactOptional(),
  }),
  response: OperationSchema,
})

export const putV1beta1NameHandler = defineHandler({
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
  json: UpdateNodePoolRequestSchema,
  response: OperationSchema,
})

export const deleteV1beta1NameHandler = defineHandler({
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
    clusterId: z.string().exactOptional(),
    nodePoolId: z.string().exactOptional(),
    projectId: z.string().exactOptional(),
    zone: z.string().exactOptional(),
  }),
  response: OperationSchema,
})

export const getV1beta1NameServerConfigHandler = defineHandler({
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
    projectId: z.string().exactOptional(),
    zone: z.string().exactOptional(),
  }),
  response: ServerConfigSchema,
})

export const postV1beta1NameCancelHandler = defineHandler({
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
  json: CancelOperationRequestSchema,
  response: EmptySchema,
})

export const getV1beta1NameCheckAutopilotCompatibilityHandler = defineHandler({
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
  response: CheckAutopilotCompatibilityResponseSchema,
})

export const postV1beta1NameCompleteIpRotationHandler = defineHandler({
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
  json: CompleteIPRotationRequestSchema,
  response: OperationSchema,
})

export const postV1beta1NameCompleteUpgradeHandler = defineHandler({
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
  json: CompleteNodePoolUpgradeRequestSchema,
  response: EmptySchema,
})

export const postV1beta1NameRollbackHandler = defineHandler({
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
  json: RollbackNodePoolUpgradeRequestSchema,
  response: OperationSchema,
})

export const postV1beta1NameSetAddonsHandler = defineHandler({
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
  json: SetAddonsConfigRequestSchema,
  response: OperationSchema,
})

export const postV1beta1NameSetAutoscalingHandler = defineHandler({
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
  json: SetNodePoolAutoscalingRequestSchema,
  response: OperationSchema,
})

export const postV1beta1NameSetLegacyAbacHandler = defineHandler({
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
  json: SetLegacyAbacRequestSchema,
  response: OperationSchema,
})

export const postV1beta1NameSetLocationsHandler = defineHandler({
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
  json: SetLocationsRequestSchema,
  response: OperationSchema,
})

export const postV1beta1NameSetLoggingHandler = defineHandler({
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
  json: SetLoggingServiceRequestSchema,
  response: OperationSchema,
})

export const postV1beta1NameSetMaintenancePolicyHandler = defineHandler({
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
  json: SetMaintenancePolicyRequestSchema,
  response: OperationSchema,
})

export const postV1beta1NameSetManagementHandler = defineHandler({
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
  json: SetNodePoolManagementRequestSchema,
  response: OperationSchema,
})

export const postV1beta1NameSetMasterAuthHandler = defineHandler({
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
  json: SetMasterAuthRequestSchema,
  response: OperationSchema,
})

export const postV1beta1NameSetMonitoringHandler = defineHandler({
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
  json: SetMonitoringServiceRequestSchema,
  response: OperationSchema,
})

export const postV1beta1NameSetNetworkPolicyHandler = defineHandler({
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
  json: SetNetworkPolicyRequestSchema,
  response: OperationSchema,
})

export const postV1beta1NameSetResourceLabelsHandler = defineHandler({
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
  json: SetLabelsRequestSchema,
  response: OperationSchema,
})

export const postV1beta1NameSetSizeHandler = defineHandler({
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
  json: SetNodePoolSizeRequestSchema,
  response: OperationSchema,
})

export const postV1beta1NameStartIpRotationHandler = defineHandler({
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
  json: StartIPRotationRequestSchema,
  response: OperationSchema,
})

export const postV1beta1NameUpdateMasterHandler = defineHandler({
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
  json: UpdateMasterRequestSchema,
  response: OperationSchema,
})

export const getV1beta1ParentWellKnownOpenidConfigurationHandler = defineHandler({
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
  response: GetOpenIDConfigResponseSchema,
})

export const getV1beta1ParentAggregatedUsableSubnetworksHandler = defineHandler({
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
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListUsableSubnetworksResponseSchema,
})

export const getV1beta1ParentClustersHandler = defineHandler({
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
    projectId: z.string().exactOptional(),
    zone: z.string().exactOptional(),
  }),
  response: ListClustersResponseSchema,
})

export const postV1beta1ParentClustersHandler = defineHandler({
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
  json: CreateClusterRequestSchema,
  response: OperationSchema,
})

export const getV1beta1ParentJwksHandler = defineHandler({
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
  response: GetJSONWebKeysResponseSchema,
})

export const getV1beta1ParentLocationsHandler = defineHandler({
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
  response: ListLocationsResponseSchema,
})

export const getV1beta1ParentNodePoolsHandler = defineHandler({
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
    clusterId: z.string().exactOptional(),
    projectId: z.string().exactOptional(),
    zone: z.string().exactOptional(),
  }),
  response: ListNodePoolsResponseSchema,
})

export const postV1beta1ParentNodePoolsHandler = defineHandler({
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
  json: CreateNodePoolRequestSchema,
  response: OperationSchema,
})

export const getV1beta1ParentOperationsHandler = defineHandler({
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
    projectId: z.string().exactOptional(),
    zone: z.string().exactOptional(),
  }),
  response: ListOperationsResponseSchema,
})
