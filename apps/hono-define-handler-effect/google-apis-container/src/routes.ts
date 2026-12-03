import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const GPUDriverInstallationConfigSchema = Schema.Struct({
  gpuDriverVersion: Schema.optionalKey(
    Schema.Literals([
      'GPU_DRIVER_VERSION_UNSPECIFIED',
      'INSTALLATION_DISABLED',
      'DEFAULT',
      'LATEST',
    ]).annotate({ description: 'Mode for how the GPU driver is installed.' }),
  ),
}).annotate({
  description:
    'GPUDriverInstallationConfig specifies the version of GPU driver to be auto installed.',
})

export type GPUDriverInstallationConfig = Schema.Schema.Type<
  typeof GPUDriverInstallationConfigSchema
>

export const GPUSharingConfigSchema = Schema.Struct({
  gpuSharingStrategy: Schema.optionalKey(
    Schema.Literals(['GPU_SHARING_STRATEGY_UNSPECIFIED', 'TIME_SHARING']).annotate({
      description: 'The type of GPU sharing strategy to enable on the GPU node.',
    }),
  ),
  maxSharedClientsPerGpu: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The max number of containers that can share a physical GPU.',
    }),
  ),
}).annotate({
  description:
    'GPUSharingConfig represents the GPU sharing configuration for Hardware Accelerators.',
})

export type GPUSharingConfig = Schema.Schema.Type<typeof GPUSharingConfigSchema>

export const AcceleratorConfigSchema = Schema.Struct({
  acceleratorCount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The number of the accelerator cards exposed to an instance.',
    }),
  ),
  acceleratorType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The accelerator type resource name. List of supported accelerators [here](https://cloud.google.com/compute/docs/gpus)',
    }),
  ),
  gpuDriverInstallationConfig: Schema.optionalKey(
    GPUDriverInstallationConfigSchema.annotate({
      description: 'The configuration for auto installation of GPU driver.',
    }),
  ),
  gpuPartitionSize: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Size of partitions to create on the GPU. Valid values are described in the NVIDIA [mig user guide](https://docs.nvidia.com/datacenter/tesla/mig-user-guide/#partitioning).',
    }),
  ),
  gpuSharingConfig: Schema.optionalKey(
    GPUSharingConfigSchema.annotate({ description: 'The configuration for GPU sharing options.' }),
  ),
  maxTimeSharedClientsPerGpu: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The number of time-shared GPU resources to expose for each physical GPU.',
      jsonSchemaDeprecated: true,
    }),
  ),
}).annotate({ description: 'AcceleratorConfig represents a Hardware Accelerator request.' })

export type AcceleratorConfig = Schema.Schema.Type<typeof AcceleratorConfigSchema>

export const AdditionalNodeNetworkConfigSchema = Schema.Struct({
  network: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the VPC where the additional interface belongs',
    }),
  ),
  subnetwork: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the subnetwork where the additional interface belongs',
    }),
  ),
}).annotate({
  description:
    'AdditionalNodeNetworkConfig is the configuration for additional node networks within the NodeNetworkConfig message',
})

export type AdditionalNodeNetworkConfig = Schema.Schema.Type<
  typeof AdditionalNodeNetworkConfigSchema
>

export const MaxPodsConstraintSchema = Schema.Struct({
  maxPodsPerNode: Schema.optionalKey(
    Schema.String.annotate({ description: 'Constraint enforced on the max num of pods per node.' }),
  ),
}).annotate({ description: 'Constraints applied to pods.' })

export type MaxPodsConstraint = Schema.Schema.Type<typeof MaxPodsConstraintSchema>

export const AdditionalPodNetworkConfigSchema = Schema.Struct({
  maxPodsPerNode: Schema.optionalKey(
    MaxPodsConstraintSchema.annotate({
      description: 'The maximum number of pods per node which use this pod network',
    }),
  ),
  secondaryPodRange: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the secondary range on the subnet which provides IP address for this pod range',
    }),
  ),
  subnetwork: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the subnetwork where the additional pod network belongs',
    }),
  ),
}).annotate({
  description:
    'AdditionalPodNetworkConfig is the configuration for additional pod networks within the NodeNetworkConfig message',
})

export type AdditionalPodNetworkConfig = Schema.Schema.Type<typeof AdditionalPodNetworkConfigSchema>

export const RangeInfoSchema = Schema.Struct({
  rangeName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. [Output only] Name of a range.',
      readOnly: true,
    }),
  ),
  utilization: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Output only. [Output only] The utilization of the range.',
      readOnly: true,
    }),
  ),
}).annotate({
  description: 'RangeInfo contains the range name and the range utilization by this cluster.',
})

export type RangeInfo = Schema.Schema.Type<typeof RangeInfoSchema>

export const AdditionalPodRangesConfigSchema = Schema.Struct({
  podRangeInfo: Schema.optionalKey(
    Schema.Array(RangeInfoSchema).annotate({
      description: 'Output only. [Output only] Information for additional pod range.',
      readOnly: true,
    }),
  ),
  podRangeNames: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Name for pod secondary ipv4 range which has the actual range defined ahead.',
    }),
  ),
}).annotate({
  description:
    'AdditionalPodRangesConfig is the configuration for additional pod secondary ranges supporting the ClusterUpdate message.',
})

export type AdditionalPodRangesConfig = Schema.Schema.Type<typeof AdditionalPodRangesConfigSchema>

export const CloudRunConfigSchema = Schema.Struct({
  disabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether Cloud Run addon is enabled for this cluster.',
    }),
  ),
  loadBalancerType: Schema.optionalKey(
    Schema.Literals([
      'LOAD_BALANCER_TYPE_UNSPECIFIED',
      'LOAD_BALANCER_TYPE_EXTERNAL',
      'LOAD_BALANCER_TYPE_INTERNAL',
    ]).annotate({ description: 'Which load balancer type is installed for Cloud Run.' }),
  ),
}).annotate({ description: 'Configuration options for the Cloud Run feature.' })

export type CloudRunConfig = Schema.Schema.Type<typeof CloudRunConfigSchema>

export const ConfigConnectorConfigSchema = Schema.Struct({
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether Cloud Connector is enabled for this cluster.',
    }),
  ),
}).annotate({ description: 'Configuration options for the Config Connector add-on.' })

export type ConfigConnectorConfig = Schema.Schema.Type<typeof ConfigConnectorConfigSchema>

export const DnsCacheConfigSchema = Schema.Struct({
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether NodeLocal DNSCache is enabled for this cluster.',
    }),
  ),
}).annotate({ description: 'Configuration for NodeLocal DNSCache' })

export type DnsCacheConfig = Schema.Schema.Type<typeof DnsCacheConfigSchema>

export const GcePersistentDiskCsiDriverConfigSchema = Schema.Struct({
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the Compute Engine PD CSI driver is enabled for this cluster.',
    }),
  ),
}).annotate({ description: 'Configuration for the Compute Engine PD CSI driver.' })

export type GcePersistentDiskCsiDriverConfig = Schema.Schema.Type<
  typeof GcePersistentDiskCsiDriverConfigSchema
>

export const GcpFilestoreCsiDriverConfigSchema = Schema.Struct({
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the GCP Filestore CSI driver is enabled for this cluster.',
    }),
  ),
}).annotate({ description: 'Configuration for the GCP Filestore CSI driver.' })

export type GcpFilestoreCsiDriverConfig = Schema.Schema.Type<
  typeof GcpFilestoreCsiDriverConfigSchema
>

export const GcsFuseCsiDriverConfigSchema = Schema.Struct({
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the Cloud Storage Fuse CSI driver is enabled for this cluster.',
    }),
  ),
}).annotate({ description: 'Configuration for the Cloud Storage Fuse CSI driver.' })

export type GcsFuseCsiDriverConfig = Schema.Schema.Type<typeof GcsFuseCsiDriverConfigSchema>

export const GkeBackupAgentConfigSchema = Schema.Struct({
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the Backup for GKE agent is enabled for this cluster.',
    }),
  ),
}).annotate({ description: 'Configuration for the Backup for GKE Agent.' })

export type GkeBackupAgentConfig = Schema.Schema.Type<typeof GkeBackupAgentConfigSchema>

export const HorizontalPodAutoscalingSchema = Schema.Struct({
  disabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the Horizontal Pod Autoscaling feature is enabled in the cluster. When enabled, it ensures that metrics are collected into Stackdriver Monitoring.',
    }),
  ),
}).annotate({
  description:
    'Configuration options for the horizontal pod autoscaling feature, which increases or decreases the number of replica pods a replication controller has based on the resource usage of the existing pods.',
})

export type HorizontalPodAutoscaling = Schema.Schema.Type<typeof HorizontalPodAutoscalingSchema>

export const HttpLoadBalancingSchema = Schema.Struct({
  disabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the HTTP Load Balancing controller is enabled in the cluster. When enabled, it runs a small pod in the cluster that manages the load balancers.',
    }),
  ),
}).annotate({
  description:
    'Configuration options for the HTTP (L7) load balancing controller addon, which makes it easy to set up HTTP load balancers for services in a cluster.',
})

export type HttpLoadBalancing = Schema.Schema.Type<typeof HttpLoadBalancingSchema>

export const IstioConfigSchema = Schema.Struct({
  auth: Schema.optionalKey(
    Schema.Literals(['AUTH_NONE', 'AUTH_MUTUAL_TLS']).annotate({
      description: 'The specified Istio auth mode, either none, or mutual TLS.',
      jsonSchemaDeprecated: true,
    }),
  ),
  disabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether Istio is enabled for this cluster.',
      jsonSchemaDeprecated: true,
    }),
  ),
}).annotate({ description: 'Configuration options for Istio addon.' })

export type IstioConfig = Schema.Schema.Type<typeof IstioConfigSchema>

export const KalmConfigSchema = Schema.Struct({
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether KALM is enabled for this cluster.',
      jsonSchemaDeprecated: true,
    }),
  ),
}).annotate({ description: 'Configuration options for the KALM addon.' })

export type KalmConfig = Schema.Schema.Type<typeof KalmConfigSchema>

export const KubernetesDashboardSchema = Schema.Struct({
  disabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the Kubernetes Dashboard is enabled for this cluster.',
    }),
  ),
}).annotate({ description: 'Configuration for the Kubernetes Dashboard.' })

export type KubernetesDashboard = Schema.Schema.Type<typeof KubernetesDashboardSchema>

export const NetworkPolicyConfigSchema = Schema.Struct({
  disabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether NetworkPolicy is enabled for this cluster.' }),
  ),
}).annotate({
  description:
    'Configuration for NetworkPolicy. This only tracks whether the addon is enabled or not on the Master, it does not track whether network policy is enabled for the nodes.',
})

export type NetworkPolicyConfig = Schema.Schema.Type<typeof NetworkPolicyConfigSchema>

export const StatefulHAConfigSchema = Schema.Struct({
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the Stateful HA add-on is enabled for this cluster.',
    }),
  ),
}).annotate({ description: 'Configuration for the Stateful HA add-on.' })

export type StatefulHAConfig = Schema.Schema.Type<typeof StatefulHAConfigSchema>

export const AddonsConfigSchema = Schema.Struct({
  cloudRunConfig: Schema.optionalKey(
    CloudRunConfigSchema.annotate({
      description:
        'Configuration for the Cloud Run addon. The `IstioConfig` addon must be enabled in order to enable Cloud Run addon. This option can only be enabled at cluster creation time.',
    }),
  ),
  configConnectorConfig: Schema.optionalKey(
    ConfigConnectorConfigSchema.annotate({
      description:
        'Configuration for the ConfigConnector add-on, a Kubernetes extension to manage hosted GCP services through the Kubernetes API',
    }),
  ),
  dnsCacheConfig: Schema.optionalKey(
    DnsCacheConfigSchema.annotate({
      description: 'Configuration for NodeLocalDNS, a dns cache running on cluster nodes',
    }),
  ),
  gcePersistentDiskCsiDriverConfig: Schema.optionalKey(
    GcePersistentDiskCsiDriverConfigSchema.annotate({
      description: 'Configuration for the Compute Engine Persistent Disk CSI driver.',
    }),
  ),
  gcpFilestoreCsiDriverConfig: Schema.optionalKey(
    GcpFilestoreCsiDriverConfigSchema.annotate({
      description: 'Configuration for the GCP Filestore CSI driver.',
    }),
  ),
  gcsFuseCsiDriverConfig: Schema.optionalKey(
    GcsFuseCsiDriverConfigSchema.annotate({
      description: 'Configuration for the Cloud Storage Fuse CSI driver.',
    }),
  ),
  gkeBackupAgentConfig: Schema.optionalKey(
    GkeBackupAgentConfigSchema.annotate({
      description: 'Configuration for the Backup for GKE agent addon.',
    }),
  ),
  horizontalPodAutoscaling: Schema.optionalKey(
    HorizontalPodAutoscalingSchema.annotate({
      description:
        'Configuration for the horizontal pod autoscaling feature, which increases or decreases the number of replica pods a replication controller has based on the resource usage of the existing pods.',
    }),
  ),
  httpLoadBalancing: Schema.optionalKey(
    HttpLoadBalancingSchema.annotate({
      description:
        'Configuration for the HTTP (L7) load balancing controller addon, which makes it easy to set up HTTP load balancers for services in a cluster.',
    }),
  ),
  istioConfig: Schema.optionalKey(
    IstioConfigSchema.annotate({
      description:
        'Configuration for Istio, an open platform to connect, manage, and secure microservices.',
      jsonSchemaDeprecated: true,
    }),
  ),
  kalmConfig: Schema.optionalKey(
    KalmConfigSchema.annotate({
      description:
        'Configuration for the KALM addon, which manages the lifecycle of k8s applications.',
      jsonSchemaDeprecated: true,
    }),
  ),
  kubernetesDashboard: Schema.optionalKey(
    KubernetesDashboardSchema.annotate({
      description:
        'Configuration for the Kubernetes Dashboard. This addon is deprecated, and will be disabled in 1.15. It is recommended to use the Cloud Console to manage and monitor your Kubernetes clusters, workloads and applications. For more information, see: https://cloud.google.com/kubernetes-engine/docs/concepts/dashboards',
      jsonSchemaDeprecated: true,
    }),
  ),
  networkPolicyConfig: Schema.optionalKey(
    NetworkPolicyConfigSchema.annotate({
      description:
        'Configuration for NetworkPolicy. This only tracks whether the addon is enabled or not on the Master, it does not track whether network policy is enabled for the nodes.',
    }),
  ),
  statefulHaConfig: Schema.optionalKey(
    StatefulHAConfigSchema.annotate({
      description: 'Optional. Configuration for the StatefulHA add-on.',
    }),
  ),
}).annotate({
  description:
    'Configuration for the addons that can be automatically spun up in the cluster, enabling additional functionality.',
})

export type AddonsConfig = Schema.Schema.Type<typeof AddonsConfigSchema>

export const AdvancedDatapathObservabilityConfigSchema = Schema.Struct({
  enableMetrics: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Expose flow metrics on nodes' }),
  ),
  enableRelay: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Enable Relay component' }),
  ),
  relayMode: Schema.optionalKey(
    Schema.Literals([
      'RELAY_MODE_UNSPECIFIED',
      'DISABLED',
      'INTERNAL_VPC_LB',
      'EXTERNAL_LB',
    ]).annotate({ description: 'Method used to make Relay available' }),
  ),
}).annotate({
  description:
    'AdvancedDatapathObservabilityConfig specifies configuration of observability features of advanced datapath.',
})

export type AdvancedDatapathObservabilityConfig = Schema.Schema.Type<
  typeof AdvancedDatapathObservabilityConfigSchema
>

export const AdvancedMachineFeaturesSchema = Schema.Struct({
  threadsPerCore: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The number of threads per physical core. To disable simultaneous multithreading (SMT) set this to 1. If unset, the maximum number of threads supported per core by the underlying processor is assumed.',
    }),
  ),
}).annotate({ description: 'Specifies options for controlling advanced machine features.' })

export type AdvancedMachineFeatures = Schema.Schema.Type<typeof AdvancedMachineFeaturesSchema>

export const AuthenticatorGroupsConfigSchema = Schema.Struct({
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether this cluster should return group membership lookups during authentication using a group of security groups.',
    }),
  ),
  securityGroup: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the security group-of-groups to be used. Only relevant if enabled = true.',
    }),
  ),
}).annotate({ description: 'Configuration for returning group information from authenticators.' })

export type AuthenticatorGroupsConfig = Schema.Schema.Type<typeof AuthenticatorGroupsConfigSchema>

export const AutoUpgradeOptionsSchema = Schema.Struct({
  autoUpgradeStartTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '[Output only] This field is set when upgrades are about to commence with the approximate start time for the upgrades, in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '[Output only] This field is set when upgrades are about to commence with the description of the upgrade.',
    }),
  ),
}).annotate({
  description:
    'AutoUpgradeOptions defines the set of options for the user to control how the Auto Upgrades will proceed.',
})

export type AutoUpgradeOptions = Schema.Schema.Type<typeof AutoUpgradeOptionsSchema>

export const AutopilotConversionStatusSchema = Schema.Struct({
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'DONE']).annotate({
      description: 'Output only. The current state of the conversion.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'AutopilotConversionStatus represents conversion status.' })

export type AutopilotConversionStatus = Schema.Schema.Type<typeof AutopilotConversionStatusSchema>

export const WorkloadPolicyConfigSchema = Schema.Struct({
  allowNetAdmin: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'If true, workloads can use NET_ADMIN capability.' }),
  ),
}).annotate({
  description:
    'WorkloadPolicyConfig is the configuration of workload policy for autopilot clusters.',
})

export type WorkloadPolicyConfig = Schema.Schema.Type<typeof WorkloadPolicyConfigSchema>

export const AutopilotSchema = Schema.Struct({
  conversionStatus: Schema.optionalKey(
    AutopilotConversionStatusSchema.annotate({
      description: 'Output only. ConversionStatus shows conversion status.',
      readOnly: true,
    }),
  ),
  enabled: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Enable Autopilot' })),
  workloadPolicyConfig: Schema.optionalKey(
    WorkloadPolicyConfigSchema.annotate({
      description: 'Workload policy configuration for Autopilot.',
    }),
  ),
}).annotate({
  description: 'Autopilot is the configuration for Autopilot settings on the cluster.',
})

export type Autopilot = Schema.Schema.Type<typeof AutopilotSchema>

export const AutopilotCompatibilityIssueSchema = Schema.Struct({
  constraintType: Schema.optionalKey(
    Schema.String.annotate({ description: 'The constraint type of the issue.' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The description of the issue.' }),
  ),
  documentationUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A URL to a public documnetation, which addresses resolving this issue.',
    }),
  ),
  incompatibilityType: Schema.optionalKey(
    Schema.Literals([
      'UNSPECIFIED',
      'INCOMPATIBILITY',
      'ADDITIONAL_CONFIG_REQUIRED',
      'PASSED_WITH_OPTIONAL_CONFIG',
    ]).annotate({ description: 'The incompatibility type of this issue.' }),
  ),
  lastObservation: Schema.optionalKey(
    Schema.String.annotate({ description: 'The last time when this issue was observed.' }),
  ),
  subjects: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The name of the resources which are subject to this issue.',
    }),
  ),
}).annotate({
  description:
    'AutopilotCompatibilityIssue contains information about a specific compatibility issue with Autopilot mode.',
})

export type AutopilotCompatibilityIssue = Schema.Schema.Type<
  typeof AutopilotCompatibilityIssueSchema
>

export const NodeManagementSchema = Schema.Struct({
  autoRepair: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the nodes will be automatically repaired.' }),
  ),
  autoUpgrade: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the nodes will be automatically upgraded.' }),
  ),
  upgradeOptions: Schema.optionalKey(
    AutoUpgradeOptionsSchema.annotate({
      description: 'Specifies the Auto Upgrade knobs for the node pool.',
    }),
  ),
}).annotate({
  description:
    'NodeManagement defines the set of node management services turned on for the node pool.',
})

export type NodeManagement = Schema.Schema.Type<typeof NodeManagementSchema>

export const ShieldedInstanceConfigSchema = Schema.Struct({
  enableIntegrityMonitoring: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Defines whether the instance has integrity monitoring enabled. Enables monitoring and attestation of the boot integrity of the instance. The attestation is performed against the integrity policy baseline. This baseline is initially derived from the implicitly trusted boot image when the instance is created.',
    }),
  ),
  enableSecureBoot: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Defines whether the instance has Secure Boot enabled. Secure Boot helps ensure that the system only runs authentic software by verifying the digital signature of all boot components, and halting the boot process if signature verification fails.',
    }),
  ),
}).annotate({ description: 'A set of Shielded Instance options.' })

export type ShieldedInstanceConfig = Schema.Schema.Type<typeof ShieldedInstanceConfigSchema>

export const AutoscaledRolloutPolicySchema = Schema.Struct({}).annotate({
  description:
    'Autoscaled rollout policy uses cluster autoscaler during blue-green upgrades to scale both the green and blue pools.',
})

export type AutoscaledRolloutPolicy = Schema.Schema.Type<typeof AutoscaledRolloutPolicySchema>

export const StandardRolloutPolicySchema = Schema.Struct({
  batchNodeCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Number of blue nodes to drain in a batch.',
    }),
  ),
  batchPercentage: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Percentage of the blue pool nodes to drain in a batch. The range of this field should be (0.0, 1.0].',
    }),
  ),
  batchSoakDuration: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Soak time after each batch gets drained. Default to zero.',
    }),
  ),
}).annotate({ description: 'Standard rollout policy is the default policy for blue-green.' })

export type StandardRolloutPolicy = Schema.Schema.Type<typeof StandardRolloutPolicySchema>

export const BlueGreenSettingsSchema = Schema.Struct({
  autoscaledRolloutPolicy: Schema.optionalKey(
    AutoscaledRolloutPolicySchema.annotate({
      description: 'Autoscaled policy for cluster autoscaler enabled blue-green upgrade.',
    }),
  ),
  nodePoolSoakDuration: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time needed after draining entire blue pool. After this period, blue pool will be cleaned up.',
    }),
  ),
  standardRolloutPolicy: Schema.optionalKey(
    StandardRolloutPolicySchema.annotate({
      description: 'Standard policy for the blue-green upgrade.',
    }),
  ),
}).annotate({ description: 'Settings for blue-green upgrade.' })

export type BlueGreenSettings = Schema.Schema.Type<typeof BlueGreenSettingsSchema>

export const UpgradeSettingsSchema = Schema.Struct({
  blueGreenSettings: Schema.optionalKey(
    BlueGreenSettingsSchema.annotate({ description: 'Settings for blue-green upgrade strategy.' }),
  ),
  maxSurge: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The maximum number of nodes that can be created beyond the current size of the node pool during the upgrade process.',
    }),
  ),
  maxUnavailable: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The maximum number of nodes that can be simultaneously unavailable during the upgrade process. A node is considered available if its status is Ready.',
    }),
  ),
  strategy: Schema.optionalKey(
    Schema.Literals(['NODE_POOL_UPDATE_STRATEGY_UNSPECIFIED', 'BLUE_GREEN', 'SURGE']).annotate({
      description: 'Update strategy of the node pool.',
    }),
  ),
}).annotate({
  description:
    'These upgrade settings control the level of parallelism and the level of disruption caused by an upgrade. maxUnavailable controls the number of nodes that can be simultaneously unavailable. maxSurge controls the number of additional nodes that can be added to the node pool temporarily for the time of the upgrade to increase the number of available nodes. (maxUnavailable + maxSurge) determines the level of parallelism (how many nodes are being upgraded at the same time). Note: upgrades inevitably introduce some disruption since workloads need to be moved from old nodes to new, upgraded ones. Even if maxUnavailable=0, this holds true. (Disruption stays within the limits of PodDisruptionBudget, if it is configured.) Consider a hypothetical node pool with 5 nodes having maxSurge=2, maxUnavailable=1. This means the upgrade process upgrades 3 nodes simultaneously. It creates 2 additional (upgraded) nodes, then it brings down 3 old (not yet upgraded) nodes at the same time. This ensures that there are always at least 4 nodes available. These upgrade settings configure the upgrade strategy for the node pool. Use strategy to switch between the strategies applied to the node pool. If the strategy is SURGE, use max_surge and max_unavailable to control the level of parallelism and the level of disruption caused by upgrade. 1. maxSurge controls the number of additional nodes that can be added to the node pool temporarily for the time of the upgrade to increase the number of available nodes. 2. maxUnavailable controls the number of nodes that can be simultaneously unavailable. 3. (maxUnavailable + maxSurge) determines the level of parallelism (how many nodes are being upgraded at the same time). If the strategy is BLUE_GREEN, use blue_green_settings to configure the blue-green upgrade related settings. 1. standard_rollout_policy is the default policy. The policy is used to control the way blue pool gets drained. The draining is executed in the batch mode. The batch size could be specified as either percentage of the node pool size or the number of nodes. batch_soak_duration is the soak time after each batch gets drained. 2. node_pool_soak_duration is the soak time after all blue nodes are drained. After this period, the blue pool nodes will be deleted.',
})

export type UpgradeSettings = Schema.Schema.Type<typeof UpgradeSettingsSchema>

export const AutoprovisioningNodePoolDefaultsSchema = Schema.Struct({
  bootDiskKmsKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        ' The Customer Managed Encryption Key used to encrypt the boot disk attached to each node in the node pool. This should be of the form projects/[KEY_PROJECT_ID]/locations/[LOCATION]/keyRings/[RING_NAME]/cryptoKeys/[KEY_NAME]. For more information about protecting resources with Cloud KMS Keys please see: https://cloud.google.com/compute/docs/disks/customer-managed-encryption',
    }),
  ),
  diskSizeGb: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Size of the disk attached to each node, specified in GB. The smallest allowed disk size is 10GB. If unspecified, the default disk size is 100GB.',
    }),
  ),
  diskType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Type of the disk attached to each node (e.g. 'pd-standard', 'pd-ssd' or 'pd-balanced') If unspecified, the default disk type is 'pd-standard'",
    }),
  ),
  imageType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The image type to use for NAP created node. Please see https://cloud.google.com/kubernetes-engine/docs/concepts/node-images for available image types.',
    }),
  ),
  insecureKubeletReadonlyPortEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Enable or disable Kubelet read only port.' }),
  ),
  management: Schema.optionalKey(
    NodeManagementSchema.annotate({
      description: 'NodeManagement configuration for this NodePool.',
    }),
  ),
  minCpuPlatform: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Deprecated. Minimum CPU platform to be used for NAP created node pools. The instance may be scheduled on the specified or newer CPU platform. Applicable values are the friendly names of CPU platforms, such as minCpuPlatform: Intel Haswell or minCpuPlatform: Intel Sandy Bridge. For more information, read [how to specify min CPU platform](https://cloud.google.com/compute/docs/instances/specify-min-cpu-platform). This field is deprecated, min_cpu_platform should be specified using `cloud.google.com/requested-min-cpu-platform` label selector on the pod. To unset the min cpu platform field pass "automatic" as field value.',
      jsonSchemaDeprecated: true,
    }),
  ),
  oauthScopes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The set of Google API scopes to be made available on all of the node VMs under the "default" service account. The following scopes are recommended, but not required, and by default are not included: * `https://www.googleapis.com/auth/compute` is required for mounting persistent storage on your nodes. * `https://www.googleapis.com/auth/devstorage.read_only` is required for communicating with **gcr.io** (the [Google Container Registry](https://cloud.google.com/container-registry/)). If unspecified, no scopes are added, unless Cloud Logging or Cloud Monitoring are enabled, in which case their required scopes will be added.',
    }),
  ),
  serviceAccount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Google Cloud Platform Service Account to be used by the node VMs. Specify the email address of the Service Account; otherwise, if no Service Account is specified, the "default" service account is used.',
    }),
  ),
  shieldedInstanceConfig: Schema.optionalKey(
    ShieldedInstanceConfigSchema.annotate({ description: 'Shielded Instance options.' }),
  ),
  upgradeSettings: Schema.optionalKey(
    UpgradeSettingsSchema.annotate({
      description: 'Upgrade settings control disruption and speed of the upgrade.',
    }),
  ),
}).annotate({
  description: 'AutoprovisioningNodePoolDefaults contains defaults for a node pool created by NAP.',
})

export type AutoprovisioningNodePoolDefaults = Schema.Schema.Type<
  typeof AutoprovisioningNodePoolDefaultsSchema
>

export const AvailableVersionSchema = Schema.Struct({
  reason: Schema.optionalKey(Schema.String.annotate({ description: 'Reason for availability.' })),
  version: Schema.optionalKey(Schema.String.annotate({ description: 'Kubernetes version.' })),
}).annotate({ description: 'Deprecated.', jsonSchemaDeprecated: true })

export type AvailableVersion = Schema.Schema.Type<typeof AvailableVersionSchema>

export const BestEffortProvisioningSchema = Schema.Struct({
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'When this is enabled, cluster/node pool creations will ignore non-fatal errors like stockout to best provision as many nodes as possible right now and eventually bring up all target number of nodes',
    }),
  ),
  minProvisionNodes: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Minimum number of nodes to be provisioned to be considered as succeeded, and the rest of nodes will be provisioned gradually and eventually when stockout issue has been resolved.',
    }),
  ),
}).annotate({ description: 'Best effort provisioning.' })

export type BestEffortProvisioning = Schema.Schema.Type<typeof BestEffortProvisioningSchema>

export const BigQueryDestinationSchema = Schema.Struct({
  datasetId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of a BigQuery Dataset.' }),
  ),
}).annotate({
  description: 'Parameters for using BigQuery as the destination of resource usage export.',
})

export type BigQueryDestination = Schema.Schema.Type<typeof BigQueryDestinationSchema>

export const PolicyBindingSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The relative resource name of the binauthz platform policy to audit. GKE platform policies have the following format: `projects/{project_number}/platforms/gke/policies/{policy_id}`.',
    }),
  ),
}).annotate({ description: 'Binauthz policy that applies to this cluster.' })

export type PolicyBinding = Schema.Schema.Type<typeof PolicyBindingSchema>

export const BinaryAuthorizationSchema = Schema.Struct({
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'This field is deprecated. Leave this unset and instead configure BinaryAuthorization using evaluation_mode. If evaluation_mode is set to anything other than EVALUATION_MODE_UNSPECIFIED, this field is ignored.',
      jsonSchemaDeprecated: true,
    }),
  ),
  evaluationMode: Schema.optionalKey(
    Schema.Literals([
      'EVALUATION_MODE_UNSPECIFIED',
      'DISABLED',
      'PROJECT_SINGLETON_POLICY_ENFORCE',
      'POLICY_BINDINGS',
      'POLICY_BINDINGS_AND_PROJECT_SINGLETON_POLICY_ENFORCE',
    ]).annotate({
      description:
        'Mode of operation for binauthz policy evaluation. If unspecified, defaults to DISABLED.',
    }),
  ),
  policyBindings: Schema.optionalKey(
    Schema.Array(PolicyBindingSchema).annotate({
      description: 'Optional. Binauthz policies that apply to this cluster.',
    }),
  ),
}).annotate({ description: 'Configuration for Binary Authorization.' })

export type BinaryAuthorization = Schema.Schema.Type<typeof BinaryAuthorizationSchema>

export const BlueGreenInfoSchema = Schema.Struct({
  blueInstanceGroupUrls: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The resource URLs of the [managed instance groups] (/compute/docs/instance-groups/creating-groups-of-managed-instances) associated with blue pool.',
    }),
  ),
  bluePoolDeletionStartTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time to start deleting blue pool to complete blue-green upgrade, in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.',
    }),
  ),
  greenInstanceGroupUrls: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The resource URLs of the [managed instance groups] (/compute/docs/instance-groups/creating-groups-of-managed-instances) associated with green pool.',
    }),
  ),
  greenPoolVersion: Schema.optionalKey(
    Schema.String.annotate({ description: 'Version of green pool.' }),
  ),
  phase: Schema.optionalKey(
    Schema.Literals([
      'PHASE_UNSPECIFIED',
      'UPDATE_STARTED',
      'CREATING_GREEN_POOL',
      'CORDONING_BLUE_POOL',
      'WAITING_TO_DRAIN_BLUE_POOL',
      'DRAINING_BLUE_POOL',
      'NODE_POOL_SOAKING',
      'DELETING_BLUE_POOL',
      'ROLLBACK_STARTED',
    ]).annotate({ description: 'Current blue-green upgrade phase.' }),
  ),
}).annotate({ description: 'Information relevant to blue-green upgrade.' })

export type BlueGreenInfo = Schema.Schema.Type<typeof BlueGreenInfoSchema>

export const CancelOperationRequestSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name (project, location, operation id) of the operation to cancel. Specified in the format `projects/*/locations/*/operations/*`.',
    }),
  ),
  operationId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Deprecated. The server-assigned `name` of the operation. This field has been deprecated and replaced by the name field.',
      jsonSchemaDeprecated: true,
    }),
  ),
  projectId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
      jsonSchemaDeprecated: true,
    }),
  ),
  zone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the operation resides. This field has been deprecated and replaced by the name field.',
      jsonSchemaDeprecated: true,
    }),
  ),
}).annotate({ description: 'CancelOperationRequest cancels a single operation.' })

export type CancelOperationRequest = Schema.Schema.Type<typeof CancelOperationRequestSchema>

export const CheckAutopilotCompatibilityResponseSchema = Schema.Struct({
  issues: Schema.optionalKey(
    Schema.Array(AutopilotCompatibilityIssueSchema).annotate({
      description: 'The list of issues for the given operation.',
    }),
  ),
  summary: Schema.optionalKey(
    Schema.String.annotate({ description: 'The summary of the autopilot compatibility response.' }),
  ),
}).annotate({
  description: 'CheckAutopilotCompatibilityResponse has a list of compatibility issues.',
})

export type CheckAutopilotCompatibilityResponse = Schema.Schema.Type<
  typeof CheckAutopilotCompatibilityResponseSchema
>

export const CidrBlockSchema = Schema.Struct({
  cidrBlock: Schema.optionalKey(
    Schema.String.annotate({ description: 'cidr_block must be specified in CIDR notation.' }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'display_name is an optional field for users to identify CIDR blocks.',
    }),
  ),
}).annotate({ description: 'CidrBlock contains an optional name and one CIDR block.' })

export type CidrBlock = Schema.Schema.Type<typeof CidrBlockSchema>

export const ClientCertificateConfigSchema = Schema.Struct({
  issueClientCertificate: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Issue a client certificate.' }),
  ),
}).annotate({ description: 'Configuration for client certificates on the cluster.' })

export type ClientCertificateConfig = Schema.Schema.Type<typeof ClientCertificateConfigSchema>

export const ResourceLimitSchema = Schema.Struct({
  maximum: Schema.optionalKey(
    Schema.String.annotate({ description: 'Maximum amount of the resource in the cluster.' }),
  ),
  minimum: Schema.optionalKey(
    Schema.String.annotate({ description: 'Minimum amount of the resource in the cluster.' }),
  ),
  resourceType: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Resource name "cpu", "memory" or gpu-specific string.',
    }),
  ),
}).annotate({
  description:
    'Contains information about amount of some resource in the cluster. For memory, value should be in GB.',
})

export type ResourceLimit = Schema.Schema.Type<typeof ResourceLimitSchema>

export const ClusterAutoscalingSchema = Schema.Struct({
  autoprovisioningLocations: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "The list of Google Compute Engine [zones](https://cloud.google.com/compute/docs/zones#available) in which the NodePool's nodes can be created by NAP.",
    }),
  ),
  autoprovisioningNodePoolDefaults: Schema.optionalKey(
    AutoprovisioningNodePoolDefaultsSchema.annotate({
      description:
        'AutoprovisioningNodePoolDefaults contains defaults for a node pool created by NAP.',
    }),
  ),
  autoscalingProfile: Schema.optionalKey(
    Schema.Literals(['PROFILE_UNSPECIFIED', 'OPTIMIZE_UTILIZATION', 'BALANCED']).annotate({
      description: 'Defines autoscaling behaviour.',
    }),
  ),
  enableNodeAutoprovisioning: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Enables automatic node pool creation and deletion.' }),
  ),
  resourceLimits: Schema.optionalKey(
    Schema.Array(ResourceLimitSchema).annotate({
      description:
        'Contains global constraints regarding minimum and maximum amount of resources in the cluster.',
    }),
  ),
}).annotate({
  description:
    'ClusterAutoscaling contains global, per-cluster information required by Cluster Autoscaler to automatically adjust the size of the cluster and create/delete node pools based on the current needs.',
})

export type ClusterAutoscaling = Schema.Schema.Type<typeof ClusterAutoscalingSchema>

export const ClusterTelemetrySchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literals(['UNSPECIFIED', 'DISABLED', 'ENABLED', 'SYSTEM_ONLY']).annotate({
      description: 'Type of the integration.',
    }),
  ),
}).annotate({ description: 'Telemetry integration for the cluster.' })

export type ClusterTelemetry = Schema.Schema.Type<typeof ClusterTelemetrySchema>

export const StatusConditionSchema = Schema.Struct({
  canonicalCode: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Canonical code of the condition.' }),
  ),
  code: Schema.optionalKey(
    Schema.Literals([
      'UNKNOWN',
      'GCE_STOCKOUT',
      'GKE_SERVICE_ACCOUNT_DELETED',
      'GCE_QUOTA_EXCEEDED',
      'SET_BY_OPERATOR',
      'CLOUD_KMS_KEY_ERROR',
      'CA_EXPIRING',
    ]).annotate({
      description:
        'Machine-friendly representation of the condition Deprecated. Use canonical_code instead.',
      jsonSchemaDeprecated: true,
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Human-friendly representation of the condition' }),
  ),
}).annotate({
  description:
    'StatusCondition describes why a cluster or a node pool has a certain status (e.g., ERROR or DEGRADED).',
})

export type StatusCondition = Schema.Schema.Type<typeof StatusConditionSchema>

export const ConfidentialNodesSchema = Schema.Struct({
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether Confidential Nodes feature is enabled.' }),
  ),
}).annotate({
  description:
    'ConfidentialNodes is configuration for the confidential nodes feature, which makes nodes run on confidential VMs.',
})

export type ConfidentialNodes = Schema.Schema.Type<typeof ConfidentialNodesSchema>

export const CostManagementConfigSchema = Schema.Struct({
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the feature is enabled or not.' }),
  ),
}).annotate({ description: 'Configuration for fine-grained cost management feature.' })

export type CostManagementConfig = Schema.Schema.Type<typeof CostManagementConfigSchema>

export const DatabaseEncryptionSchema = Schema.Struct({
  keyName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of CloudKMS key to use for the encryption of secrets in etcd. Ex. projects/my-project/locations/global/keyRings/my-ring/cryptoKeys/my-key',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['UNKNOWN', 'ENCRYPTED', 'DECRYPTED']).annotate({
      description: 'The desired state of etcd encryption.',
    }),
  ),
}).annotate({ description: 'Configuration of etcd encryption.' })

export type DatabaseEncryption = Schema.Schema.Type<typeof DatabaseEncryptionSchema>

export const K8sBetaAPIConfigSchema = Schema.Struct({
  enabledApis: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'api name, e.g. storage.k8s.io/v1beta1/csistoragecapacities.',
    }),
  ),
}).annotate({ description: 'Kubernetes open source beta apis enabled on the cluster.' })

export type K8sBetaAPIConfig = Schema.Schema.Type<typeof K8sBetaAPIConfigSchema>

export const EnterpriseConfigSchema = Schema.Struct({
  clusterTier: Schema.optionalKey(
    Schema.Literals(['CLUSTER_TIER_UNSPECIFIED', 'STANDARD', 'ENTERPRISE']).annotate({
      description:
        'Output only. [Output only] cluster_tier specifies the premium tier of the cluster.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'EnterpriseConfig is the cluster enterprise configuration.' })

export type EnterpriseConfig = Schema.Schema.Type<typeof EnterpriseConfigSchema>

export const FleetSchema = Schema.Struct({
  membership: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '[Output only] The full resource name of the registered fleet membership of the cluster, in the format `//gkehub.googleapis.com/projects/*/locations/*/memberships/*`.',
    }),
  ),
  preRegistered: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: '[Output only] Whether the cluster has been registered through the fleet API.',
    }),
  ),
  project: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Fleet host project(project ID or project number) where this cluster will be registered to. This field cannot be changed after the cluster has been registered.',
    }),
  ),
}).annotate({ description: 'Fleet is the fleet configuration for the cluster.' })

export type Fleet = Schema.Schema.Type<typeof FleetSchema>

export const IdentityServiceConfigSchema = Schema.Struct({
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether to enable the Identity Service component' }),
  ),
}).annotate({
  description:
    'IdentityServiceConfig is configuration for Identity Service which allows customers to use external identity providers with the K8S API',
})

export type IdentityServiceConfig = Schema.Schema.Type<typeof IdentityServiceConfigSchema>

export const PodCIDROverprovisionConfigSchema = Schema.Struct({
  disable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether Pod CIDR overprovisioning is disabled. Note: Pod CIDR overprovisioning is enabled by default.',
    }),
  ),
}).annotate({ description: '[PRIVATE FIELD] Config for pod CIDR size overprovisioning.' })

export type PodCIDROverprovisionConfig = Schema.Schema.Type<typeof PodCIDROverprovisionConfigSchema>

export const IPAllocationPolicySchema = Schema.Struct({
  additionalPodRangesConfig: Schema.optionalKey(
    AdditionalPodRangesConfigSchema.annotate({
      description:
        'Output only. [Output only] The additional pod ranges that are added to the cluster. These pod ranges can be used by new node pools to allocate pod IPs automatically. Once the range is removed it will not show up in IPAllocationPolicy.',
      readOnly: true,
    }),
  ),
  allowRouteOverlap: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, allow allocation of cluster CIDR ranges that overlap with certain kinds of network routes. By default we do not allow cluster CIDR ranges to intersect with any user declared routes. With allow_route_overlap == true, we allow overlapping with CIDR ranges that are larger than the cluster CIDR range. If this field is set to true, then cluster and services CIDRs must be fully-specified (e.g. `10.96.0.0/14`, but not `/14`), which means: 1) When `use_ip_aliases` is true, `cluster_ipv4_cidr_block` and `services_ipv4_cidr_block` must be fully-specified. 2) When `use_ip_aliases` is false, `cluster.cluster_ipv4_cidr` muse be fully-specified.',
    }),
  ),
  clusterIpv4Cidr: Schema.optionalKey(
    Schema.String.annotate({
      description: 'This field is deprecated, use cluster_ipv4_cidr_block.',
      jsonSchemaDeprecated: true,
    }),
  ),
  clusterIpv4CidrBlock: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The IP address range for the cluster pod IPs. If this field is set, then `cluster.cluster_ipv4_cidr` must be left blank. This field is only applicable when `use_ip_aliases` is true. Set to blank to have a range chosen with the default size. Set to /netmask (e.g. `/14`) to have a range chosen with a specific netmask. Set to a [CIDR](http://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing) notation (e.g. `10.96.0.0/14`) from the RFC-1918 private networks (e.g. `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`) to pick a specific range to use.',
    }),
  ),
  clusterSecondaryRangeName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the secondary range to be used for the cluster CIDR block. The secondary range will be used for pod IP addresses. This must be an existing secondary range associated with the cluster subnetwork. This field is only applicable with use_ip_aliases and create_subnetwork is false.',
    }),
  ),
  createSubnetwork: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether a new subnetwork will be created automatically for the cluster. This field is only applicable when `use_ip_aliases` is true.',
    }),
  ),
  defaultPodIpv4RangeUtilization: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Output only. [Output only] The utilization of the cluster default IPv4 range for the pod. The ratio is Usage/[Total number of IPs in the secondary range], Usage=numNodes*numZones*podIPsPerNode.',
      readOnly: true,
    }),
  ),
  ipv6AccessType: Schema.optionalKey(
    Schema.Literals(['IPV6_ACCESS_TYPE_UNSPECIFIED', 'INTERNAL', 'EXTERNAL']).annotate({
      description: 'The ipv6 access type (internal or external) when create_subnetwork is true',
    }),
  ),
  nodeIpv4Cidr: Schema.optionalKey(
    Schema.String.annotate({
      description: 'This field is deprecated, use node_ipv4_cidr_block.',
      jsonSchemaDeprecated: true,
    }),
  ),
  nodeIpv4CidrBlock: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The IP address range of the instance IPs in this cluster. This is applicable only if `create_subnetwork` is true. Set to blank to have a range chosen with the default size. Set to /netmask (e.g. `/14`) to have a range chosen with a specific netmask. Set to a [CIDR](http://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing) notation (e.g. `10.96.0.0/14`) from the RFC-1918 private networks (e.g. `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`) to pick a specific range to use.',
    }),
  ),
  podCidrOverprovisionConfig: Schema.optionalKey(
    PodCIDROverprovisionConfigSchema.annotate({
      description:
        '[PRIVATE FIELD] Pod CIDR size overprovisioning config for the cluster. Pod CIDR size per node depends on max_pods_per_node. By default, the value of max_pods_per_node is doubled and then rounded off to next power of 2 to get the size of pod CIDR block per node. Example: max_pods_per_node of 30 would result in 64 IPs (/26). This config can disable the doubling of IPs (we still round off to next power of 2) Example: max_pods_per_node of 30 will result in 32 IPs (/27) when overprovisioning is disabled.',
    }),
  ),
  servicesIpv4Cidr: Schema.optionalKey(
    Schema.String.annotate({
      description: 'This field is deprecated, use services_ipv4_cidr_block.',
      jsonSchemaDeprecated: true,
    }),
  ),
  servicesIpv4CidrBlock: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The IP address range of the services IPs in this cluster. If blank, a range will be automatically chosen with the default size. This field is only applicable when `use_ip_aliases` is true. Set to blank to have a range chosen with the default size. Set to /netmask (e.g. `/14`) to have a range chosen with a specific netmask. Set to a [CIDR](http://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing) notation (e.g. `10.96.0.0/14`) from the RFC-1918 private networks (e.g. `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`) to pick a specific range to use.',
    }),
  ),
  servicesIpv6CidrBlock: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. [Output only] The services IPv6 CIDR block for the cluster.',
      readOnly: true,
    }),
  ),
  servicesSecondaryRangeName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the secondary range to be used as for the services CIDR block. The secondary range will be used for service ClusterIPs. This must be an existing secondary range associated with the cluster subnetwork. This field is only applicable with use_ip_aliases and create_subnetwork is false.',
    }),
  ),
  stackType: Schema.optionalKey(
    Schema.Literals(['STACK_TYPE_UNSPECIFIED', 'IPV4', 'IPV4_IPV6']).annotate({
      description: 'IP stack type',
    }),
  ),
  subnetIpv6CidrBlock: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Output only. [Output only] The subnet's IPv6 CIDR block used by nodes and pods.",
      readOnly: true,
    }),
  ),
  subnetworkName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A custom subnetwork name to be used if `create_subnetwork` is true. If this field is empty, then an automatic name will be chosen for the new subnetwork.',
    }),
  ),
  tpuIpv4CidrBlock: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The IP address range of the Cloud TPUs in this cluster. If unspecified, a range will be automatically chosen with the default size. This field is only applicable when `use_ip_aliases` is true. If unspecified, the range will use the default size. Set to /netmask (e.g. `/14`) to have a range chosen with a specific netmask. Set to a [CIDR](http://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing) notation (e.g. `10.96.0.0/14`) from the RFC-1918 private networks (e.g. `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`) to pick a specific range to use. This field is deprecated, use cluster.tpu_config.ipv4_cidr_block instead.',
    }),
  ),
  useIpAliases: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether alias IPs will be used for pod IPs in the cluster. This is used in conjunction with use_routes. It cannot be true if use_routes is true. If both use_ip_aliases and use_routes are false, then the server picks the default IP allocation mode',
    }),
  ),
  useRoutes: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether routes will be used for pod IPs in the cluster. This is used in conjunction with use_ip_aliases. It cannot be true if use_ip_aliases is true. If both use_ip_aliases and use_routes are false, then the server picks the default IP allocation mode',
    }),
  ),
}).annotate({ description: 'Configuration for controlling how IPs are allocated in the cluster.' })

export type IPAllocationPolicy = Schema.Schema.Type<typeof IPAllocationPolicySchema>

export const LegacyAbacSchema = Schema.Struct({
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the ABAC authorizer is enabled for this cluster. When enabled, identities in the system, including service accounts, nodes, and controllers, will have statically granted permissions beyond those provided by the RBAC configuration or IAM.',
    }),
  ),
}).annotate({
  description: 'Configuration for the legacy Attribute Based Access Control authorization mode.',
})

export type LegacyAbac = Schema.Schema.Type<typeof LegacyAbacSchema>

export const LoggingComponentConfigSchema = Schema.Struct({
  enableComponents: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'COMPONENT_UNSPECIFIED',
        'SYSTEM_COMPONENTS',
        'WORKLOADS',
        'APISERVER',
        'SCHEDULER',
        'CONTROLLER_MANAGER',
      ]),
    ).annotate({
      description: 'Select components to collect logs. An empty set would disable all logging.',
    }),
  ),
}).annotate({ description: 'LoggingComponentConfig is cluster logging component configuration.' })

export type LoggingComponentConfig = Schema.Schema.Type<typeof LoggingComponentConfigSchema>

export const LoggingConfigSchema = Schema.Struct({
  componentConfig: Schema.optionalKey(
    LoggingComponentConfigSchema.annotate({ description: 'Logging components configuration' }),
  ),
}).annotate({ description: 'LoggingConfig is cluster logging configuration.' })

export type LoggingConfig = Schema.Schema.Type<typeof LoggingConfigSchema>

export const DailyMaintenanceWindowSchema = Schema.Struct({
  duration: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '[Output only] Duration of the time window, automatically chosen to be smallest possible in the given scenario.',
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time within the maintenance window to start the maintenance operations. It must be in format "HH:MM", where HH : [00-23] and MM : [00-59] GMT.',
    }),
  ),
}).annotate({ description: 'Time window specified for daily maintenance operations.' })

export type DailyMaintenanceWindow = Schema.Schema.Type<typeof DailyMaintenanceWindowSchema>

export const MaintenanceExclusionOptionsSchema = Schema.Struct({
  scope: Schema.optionalKey(
    Schema.Literals(['NO_UPGRADES', 'NO_MINOR_UPGRADES', 'NO_MINOR_OR_NODE_UPGRADES']).annotate({
      description: 'Scope specifies the upgrade scope which upgrades are blocked by the exclusion.',
    }),
  ),
}).annotate({ description: 'Represents the Maintenance exclusion option.' })

export type MaintenanceExclusionOptions = Schema.Schema.Type<
  typeof MaintenanceExclusionOptionsSchema
>

export const TimeWindowSchema = Schema.Struct({
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The time that the window ends. The end time should take place after the start time.',
    }),
  ),
  maintenanceExclusionOptions: Schema.optionalKey(
    MaintenanceExclusionOptionsSchema.annotate({
      description: 'MaintenanceExclusionOptions provides maintenance exclusion related options.',
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time that the window first starts.' }),
  ),
}).annotate({ description: 'Represents an arbitrary window of time.' })

export type TimeWindow = Schema.Schema.Type<typeof TimeWindowSchema>

export const RecurringTimeWindowSchema = Schema.Struct({
  recurrence: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An RRULE (https://tools.ietf.org/html/rfc5545#section-3.8.5.3) for how this window reccurs. They go on for the span of time between the start and end time. For example, to have something repeat every weekday, you'd use: `FREQ=WEEKLY;BYDAY=MO,TU,WE,TH,FR` To repeat some window daily (equivalent to the DailyMaintenanceWindow): `FREQ=DAILY` For the first weekend of every month: `FREQ=MONTHLY;BYSETPOS=1;BYDAY=SA,SU` This specifies how frequently the window starts. Eg, if you wanted to have a 9-5 UTC-4 window every weekday, you'd use something like: ``` start time = 2019-01-01T09:00:00-0400 end time = 2019-01-01T17:00:00-0400 recurrence = FREQ=WEEKLY;BYDAY=MO,TU,WE,TH,FR ``` Windows can span multiple days. Eg, to make the window encompass every weekend from midnight Saturday till the last minute of Sunday UTC: ``` start time = 2019-01-05T00:00:00Z end time = 2019-01-07T23:59:00Z recurrence = FREQ=WEEKLY;BYDAY=SA ``` Note the start and end time's specific dates are largely arbitrary except to specify duration of the window and when it first starts. The FREQ values of HOURLY, MINUTELY, and SECONDLY are not supported.",
    }),
  ),
  window: Schema.optionalKey(
    TimeWindowSchema.annotate({ description: 'The window of the first recurrence.' }),
  ),
}).annotate({ description: 'Represents an arbitrary window of time that recurs.' })

export type RecurringTimeWindow = Schema.Schema.Type<typeof RecurringTimeWindowSchema>

export const MaintenanceWindowSchema = Schema.Struct({
  dailyMaintenanceWindow: Schema.optionalKey(
    DailyMaintenanceWindowSchema.annotate({
      description: 'DailyMaintenanceWindow specifies a daily maintenance operation window.',
    }),
  ),
  maintenanceExclusions: Schema.optionalKey(
    Schema.Record(Schema.String, TimeWindowSchema).annotate({
      description:
        'Exceptions to maintenance window. Non-emergency maintenance should not occur in these windows.',
    }),
  ),
  recurringWindow: Schema.optionalKey(
    RecurringTimeWindowSchema.annotate({
      description:
        'RecurringWindow specifies some number of recurring time periods for maintenance to occur. The time windows may be overlapping. If no maintenance windows are set, maintenance can occur at any time.',
    }),
  ),
}).annotate({
  description: 'MaintenanceWindow defines the maintenance window to be used for the cluster.',
})

export type MaintenanceWindow = Schema.Schema.Type<typeof MaintenanceWindowSchema>

export const MaintenancePolicySchema = Schema.Struct({
  resourceVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A hash identifying the version of this policy, so that updates to fields of the policy won't accidentally undo intermediate changes (and so that users of the API unaware of some fields won't accidentally remove other fields). Make a `get()` request to the cluster to get the current resource version and include it with requests to set the policy.",
    }),
  ),
  window: Schema.optionalKey(
    MaintenanceWindowSchema.annotate({
      description: 'Specifies the maintenance window in which maintenance may be performed.',
    }),
  ),
}).annotate({
  description: 'MaintenancePolicy defines the maintenance policy to be used for the cluster.',
})

export type MaintenancePolicy = Schema.Schema.Type<typeof MaintenancePolicySchema>

export const MasterSchema = Schema.Struct({}).annotate({
  description: 'Master is the configuration for components on master.',
})

export type Master = Schema.Schema.Type<typeof MasterSchema>

export const MasterAuthSchema = Schema.Struct({
  clientCertificate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '[Output only] Base64-encoded public certificate used by clients to authenticate to the cluster endpoint.',
    }),
  ),
  clientCertificateConfig: Schema.optionalKey(
    ClientCertificateConfigSchema.annotate({
      description:
        'Configuration for client certificate authentication on the cluster. For clusters before v1.12, if no configuration is specified, a client certificate is issued.',
    }),
  ),
  clientKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '[Output only] Base64-encoded private key used by clients to authenticate to the cluster endpoint.',
    }),
  ),
  clusterCaCertificate: Schema.optionalKey(Schema.String),
  password: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The password to use for HTTP basic authentication to the master endpoint. Because the master endpoint is open to the Internet, you should create a strong password. If a password is provided for cluster creation, username must be non-empty. Warning: basic authentication is deprecated, and will be removed in GKE control plane versions 1.19 and newer. For a list of recommended authentication methods, see: https://cloud.google.com/kubernetes-engine/docs/how-to/api-server-authentication',
      jsonSchemaDeprecated: true,
    }),
  ),
  username: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The username to use for HTTP basic authentication to the master endpoint. For clusters v1.6.0 and later, basic authentication can be disabled by leaving username unspecified (or setting it to the empty string). Warning: basic authentication is deprecated, and will be removed in GKE control plane versions 1.19 and newer. For a list of recommended authentication methods, see: https://cloud.google.com/kubernetes-engine/docs/how-to/api-server-authentication',
      jsonSchemaDeprecated: true,
    }),
  ),
}).annotate({
  description:
    'The authentication information for accessing the master endpoint. Authentication can be done using HTTP basic auth or using client certificates.',
})

export type MasterAuth = Schema.Schema.Type<typeof MasterAuthSchema>

export const MasterAuthorizedNetworksConfigSchema = Schema.Struct({
  cidrBlocks: Schema.optionalKey(
    Schema.Array(CidrBlockSchema).annotate({
      description:
        'cidr_blocks define up to 10 external networks that could access Kubernetes master through HTTPS.',
    }),
  ),
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether or not master authorized networks is enabled.',
    }),
  ),
  gcpPublicCidrsAccessEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether master is accessbile via Google Compute Engine Public IP addresses.',
    }),
  ),
}).annotate({
  description:
    'Configuration options for the master authorized networks feature. Enabled master authorized networks will disallow all external traffic to access Kubernetes master through HTTPS except traffic from the given CIDR blocks, Google Compute Engine Public IPs and Google Prod IPs.',
})

export type MasterAuthorizedNetworksConfig = Schema.Schema.Type<
  typeof MasterAuthorizedNetworksConfigSchema
>

export const MeshCertificatesSchema = Schema.Struct({
  enableCertificates: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'enable_certificates controls issuance of workload mTLS certificates. If set, the GKE Workload Identity Certificates controller and node agent will be deployed in the cluster, which can then be configured by creating a WorkloadCertificateConfig Custom Resource. Requires Workload Identity (workload_pool must be non-empty).',
    }),
  ),
}).annotate({
  description: 'Configuration for issuance of mTLS keys and certificates to Kubernetes pods.',
})

export type MeshCertificates = Schema.Schema.Type<typeof MeshCertificatesSchema>

export const MonitoringComponentConfigSchema = Schema.Struct({
  enableComponents: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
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
    ).annotate({
      description:
        'Select components to collect metrics. An empty set would disable all monitoring.',
    }),
  ),
}).annotate({
  description: 'MonitoringComponentConfig is cluster monitoring component configuration.',
})

export type MonitoringComponentConfig = Schema.Schema.Type<typeof MonitoringComponentConfigSchema>

export const ManagedPrometheusConfigSchema = Schema.Struct({
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Enable Managed Collection.' }),
  ),
}).annotate({
  description:
    'ManagedPrometheusConfig defines the configuration for Google Cloud Managed Service for Prometheus.',
})

export type ManagedPrometheusConfig = Schema.Schema.Type<typeof ManagedPrometheusConfigSchema>

export const MonitoringConfigSchema = Schema.Struct({
  advancedDatapathObservabilityConfig: Schema.optionalKey(
    AdvancedDatapathObservabilityConfigSchema.annotate({
      description: 'Configuration of Advanced Datapath Observability features.',
    }),
  ),
  componentConfig: Schema.optionalKey(
    MonitoringComponentConfigSchema.annotate({
      description: 'Monitoring components configuration',
    }),
  ),
  managedPrometheusConfig: Schema.optionalKey(
    ManagedPrometheusConfigSchema.annotate({
      description: 'Enable Google Cloud Managed Service for Prometheus in the cluster.',
    }),
  ),
}).annotate({ description: 'MonitoringConfig is cluster monitoring configuration.' })

export type MonitoringConfig = Schema.Schema.Type<typeof MonitoringConfigSchema>

export const DefaultSnatStatusSchema = Schema.Struct({
  disabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Disables cluster default sNAT rules.' }),
  ),
}).annotate({
  description:
    'DefaultSnatStatus contains the desired state of whether default sNAT should be disabled on the cluster.',
})

export type DefaultSnatStatus = Schema.Schema.Type<typeof DefaultSnatStatusSchema>

export const DNSConfigSchema = Schema.Struct({
  clusterDns: Schema.optionalKey(
    Schema.Literals(['PROVIDER_UNSPECIFIED', 'PLATFORM_DEFAULT', 'CLOUD_DNS', 'KUBE_DNS']).annotate(
      { description: 'cluster_dns indicates which in-cluster DNS provider should be used.' },
    ),
  ),
  clusterDnsDomain: Schema.optionalKey(
    Schema.String.annotate({
      description: 'cluster_dns_domain is the suffix used for all cluster service records.',
    }),
  ),
  clusterDnsScope: Schema.optionalKey(
    Schema.Literals(['DNS_SCOPE_UNSPECIFIED', 'CLUSTER_SCOPE', 'VPC_SCOPE']).annotate({
      description: 'cluster_dns_scope indicates the scope of access to cluster DNS records.',
    }),
  ),
}).annotate({
  description: 'DNSConfig contains the desired set of options for configuring clusterDNS.',
})

export type DNSConfig = Schema.Schema.Type<typeof DNSConfigSchema>

export const GatewayAPIConfigSchema = Schema.Struct({
  channel: Schema.optionalKey(
    Schema.Literals([
      'CHANNEL_UNSPECIFIED',
      'CHANNEL_DISABLED',
      'CHANNEL_EXPERIMENTAL',
      'CHANNEL_STANDARD',
    ]).annotate({ description: 'The Gateway API release channel to use for Gateway API.' }),
  ),
}).annotate({
  description: 'GatewayAPIConfig contains the desired config of Gateway API on this cluster.',
})

export type GatewayAPIConfig = Schema.Schema.Type<typeof GatewayAPIConfigSchema>

export const ClusterNetworkPerformanceConfigSchema = Schema.Struct({
  totalEgressBandwidthTier: Schema.optionalKey(
    Schema.Literals(['TIER_UNSPECIFIED', 'TIER_1']).annotate({
      description: 'Specifies the total network bandwidth tier for the NodePool.',
    }),
  ),
}).annotate({ description: 'Configuration of all network bandwidth tiers' })

export type ClusterNetworkPerformanceConfig = Schema.Schema.Type<
  typeof ClusterNetworkPerformanceConfigSchema
>

export const ServiceExternalIPsConfigSchema = Schema.Struct({
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether Services with ExternalIPs field are allowed or not.',
    }),
  ),
}).annotate({ description: 'Config to block services with externalIPs field.' })

export type ServiceExternalIPsConfig = Schema.Schema.Type<typeof ServiceExternalIPsConfigSchema>

export const NetworkConfigSchema = Schema.Struct({
  datapathProvider: Schema.optionalKey(
    Schema.Literals([
      'DATAPATH_PROVIDER_UNSPECIFIED',
      'LEGACY_DATAPATH',
      'ADVANCED_DATAPATH',
    ]).annotate({
      description:
        'The desired datapath provider for this cluster. By default, uses the IPTables-based kube-proxy implementation.',
    }),
  ),
  defaultSnatStatus: Schema.optionalKey(
    DefaultSnatStatusSchema.annotate({
      description:
        'Whether the cluster disables default in-node sNAT rules. In-node sNAT rules will be disabled when default_snat_status is disabled. When disabled is set to false, default IP masquerade rules will be applied to the nodes to prevent sNAT on cluster internal traffic.',
    }),
  ),
  dnsConfig: Schema.optionalKey(
    DNSConfigSchema.annotate({
      description: 'DNSConfig contains clusterDNS config for this cluster.',
    }),
  ),
  enableFqdnNetworkPolicy: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether FQDN Network Policy is enabled on this cluster.',
    }),
  ),
  enableIntraNodeVisibility: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether Intra-node visibility is enabled for this cluster. This makes same node pod to pod traffic visible for VPC network.',
    }),
  ),
  enableL4ilbSubsetting: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether L4ILB Subsetting is enabled for this cluster.',
    }),
  ),
  enableMultiNetworking: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether multi-networking is enabled for this cluster.',
    }),
  ),
  gatewayApiConfig: Schema.optionalKey(
    GatewayAPIConfigSchema.annotate({
      description: 'GatewayAPIConfig contains the desired config of Gateway API on this cluster.',
    }),
  ),
  inTransitEncryptionConfig: Schema.optionalKey(
    Schema.Literals([
      'IN_TRANSIT_ENCRYPTION_CONFIG_UNSPECIFIED',
      'IN_TRANSIT_ENCRYPTION_DISABLED',
      'IN_TRANSIT_ENCRYPTION_INTER_NODE_TRANSPARENT',
    ]).annotate({ description: 'Specify the details of in-transit encryption.' }),
  ),
  network: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The relative name of the Google Compute Engine network(https://cloud.google.com/compute/docs/networks-and-firewalls#networks) to which the cluster is connected. Example: projects/my-project/global/networks/my-network',
    }),
  ),
  networkPerformanceConfig: Schema.optionalKey(
    ClusterNetworkPerformanceConfigSchema.annotate({
      description: 'Network bandwidth tier configuration.',
    }),
  ),
  privateIpv6GoogleAccess: Schema.optionalKey(
    Schema.Literals([
      'PRIVATE_IPV6_GOOGLE_ACCESS_UNSPECIFIED',
      'PRIVATE_IPV6_GOOGLE_ACCESS_DISABLED',
      'PRIVATE_IPV6_GOOGLE_ACCESS_TO_GOOGLE',
      'PRIVATE_IPV6_GOOGLE_ACCESS_BIDIRECTIONAL',
    ]).annotate({
      description:
        'The desired state of IPv6 connectivity to Google Services. By default, no private IPv6 access to or from Google Services (all access will be via IPv4)',
    }),
  ),
  serviceExternalIpsConfig: Schema.optionalKey(
    ServiceExternalIPsConfigSchema.annotate({
      description:
        'ServiceExternalIPsConfig specifies if services with externalIPs field are blocked or not.',
    }),
  ),
  subnetwork: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The relative name of the Google Compute Engine [subnetwork](https://cloud.google.com/compute/docs/vpc) to which the cluster is connected. Example: projects/my-project/regions/us-central1/subnetworks/my-subnet',
    }),
  ),
}).annotate({ description: 'NetworkConfig reports the relative names of network & subnetwork.' })

export type NetworkConfig = Schema.Schema.Type<typeof NetworkConfigSchema>

export const NetworkPolicySchema = Schema.Struct({
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether network policy is enabled on the cluster.' }),
  ),
  provider: Schema.optionalKey(
    Schema.Literals(['PROVIDER_UNSPECIFIED', 'CALICO']).annotate({
      description: 'The selected network policy provider.',
    }),
  ),
}).annotate({
  description:
    'Configuration options for the NetworkPolicy feature. https://kubernetes.io/docs/concepts/services-networking/networkpolicies/',
})

export type NetworkPolicy = Schema.Schema.Type<typeof NetworkPolicySchema>

export const EphemeralStorageConfigSchema = Schema.Struct({
  localSsdCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "Number of local SSDs to use to back ephemeral storage. Uses NVMe interfaces. The limit for this value is dependent upon the maximum number of disk available on a machine per zone. See: https://cloud.google.com/compute/docs/disks/local-ssd for more information. A zero (or unset) value has different meanings depending on machine type being used: 1. For pre-Gen3 machines, which support flexible numbers of local ssds, zero (or unset) means to disable using local SSDs as ephemeral storage. 2. For Gen3 machines which dictate a specific number of local ssds, zero (or unset) means to use the default number of local ssds that goes with that machine type. For example, for a c3-standard-8-lssd machine, 2 local ssds would be provisioned. For c3-standard-8 (which doesn't support local ssds), 0 will be provisioned. See https://cloud.google.com/compute/docs/disks/local-ssd#choose_number_local_ssds for more info.",
    }),
  ),
}).annotate({
  description:
    'EphemeralStorageConfig contains configuration for the ephemeral storage filesystem.',
})

export type EphemeralStorageConfig = Schema.Schema.Type<typeof EphemeralStorageConfigSchema>

export const EphemeralStorageLocalSsdConfigSchema = Schema.Struct({
  localSsdCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "Number of local SSDs to use to back ephemeral storage. Uses NVMe interfaces. A zero (or unset) value has different meanings depending on machine type being used: 1. For pre-Gen3 machines, which support flexible numbers of local ssds, zero (or unset) means to disable using local SSDs as ephemeral storage. The limit for this value is dependent upon the maximum number of disk available on a machine per zone. See: https://cloud.google.com/compute/docs/disks/local-ssd for more information. 2. For Gen3 machines which dictate a specific number of local ssds, zero (or unset) means to use the default number of local ssds that goes with that machine type. For example, for a c3-standard-8-lssd machine, 2 local ssds would be provisioned. For c3-standard-8 (which doesn't support local ssds), 0 will be provisioned. See https://cloud.google.com/compute/docs/disks/local-ssd#choose_number_local_ssds for more info.",
    }),
  ),
}).annotate({
  description:
    'EphemeralStorageLocalSsdConfig contains configuration for the node ephemeral storage using Local SSDs.',
})

export type EphemeralStorageLocalSsdConfig = Schema.Schema.Type<
  typeof EphemeralStorageLocalSsdConfigSchema
>

export const FastSocketSchema = Schema.Struct({
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether Fast Socket features are enabled in the node pool.',
    }),
  ),
}).annotate({ description: 'Configuration of Fast Socket feature.' })

export type FastSocket = Schema.Schema.Type<typeof FastSocketSchema>

export const GcfsConfigSchema = Schema.Struct({
  enabled: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Whether to use GCFS.' })),
}).annotate({ description: 'GcfsConfig contains configurations of Google Container File System.' })

export type GcfsConfig = Schema.Schema.Type<typeof GcfsConfigSchema>

export const VirtualNICSchema = Schema.Struct({
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether gVNIC features are enabled in the node pool.',
    }),
  ),
}).annotate({ description: 'Configuration of gVNIC feature.' })

export type VirtualNIC = Schema.Schema.Type<typeof VirtualNICSchema>

export const OpportunisticMaintenanceStrategySchema = Schema.Struct({
  maintenanceAvailabilityWindow: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The window of time that opportunistic maintenance can run. Example: A setting of 14 days implies that opportunistic maintenance can only be ran in the 2 weeks leading up to the scheduled maintenance date. Setting 28 days allows opportunistic maintenance to run at any time in the scheduled maintenance window (all `PERIODIC` maintenance is set 28 days in advance).',
    }),
  ),
  minNodesPerPool: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The minimum nodes required to be available in a pool. Blocks maintenance if it would cause the number of running nodes to dip below this value.',
    }),
  ),
  nodeIdleTimeWindow: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The amount of time that a node can remain idle (no customer owned workloads running), before triggering maintenance.',
    }),
  ),
}).annotate({ description: 'Strategy that will trigger maintenance on behalf of the customer.' })

export type OpportunisticMaintenanceStrategy = Schema.Schema.Type<
  typeof OpportunisticMaintenanceStrategySchema
>

export const HostMaintenancePolicySchema = Schema.Struct({
  maintenanceInterval: Schema.optionalKey(
    Schema.Literals(['MAINTENANCE_INTERVAL_UNSPECIFIED', 'AS_NEEDED', 'PERIODIC']).annotate({
      description: 'Specifies the frequency of planned maintenance events.',
    }),
  ),
  opportunisticMaintenanceStrategy: Schema.optionalKey(
    OpportunisticMaintenanceStrategySchema.annotate({
      description: 'Strategy that will trigger maintenance on behalf of the customer.',
    }),
  ),
}).annotate({
  description:
    'HostMaintenancePolicy contains the maintenance policy for the hosts on which the GKE VMs run on.',
})

export type HostMaintenancePolicy = Schema.Schema.Type<typeof HostMaintenancePolicySchema>

export const NodeKubeletConfigSchema = Schema.Struct({
  cpuCfsQuota: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Enable CPU CFS quota enforcement for containers that specify CPU limits. This option is enabled by default which makes kubelet use CFS quota (https://www.kernel.org/doc/Documentation/scheduler/sched-bwc.txt) to enforce container CPU limits. Otherwise, CPU limits will not be enforced at all. Disable this option to mitigate CPU throttling problems while still having your pods to be in Guaranteed QoS class by specifying the CPU limits. The default value is 'true' if unspecified.",
    }),
  ),
  cpuCfsQuotaPeriod: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Set the CPU CFS quota period value \'cpu.cfs_period_us\'. The string must be a sequence of decimal numbers, each with optional fraction and a unit suffix, such as "300ms". Valid time units are "ns", "us" (or "µs"), "ms", "s", "m", "h". The value must be a positive duration.',
    }),
  ),
  cpuManagerPolicy: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Control the CPU management policy on the node. See https://kubernetes.io/docs/tasks/administer-cluster/cpu-management-policies/ The following values are allowed. * "none": the default, which represents the existing scheduling behavior. * "static": allows pods with certain resource characteristics to be granted increased CPU affinity and exclusivity on the node. The default value is \'none\' if unspecified.',
    }),
  ),
  insecureKubeletReadonlyPortEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Enable or disable Kubelet read only port.' }),
  ),
  podPidsLimit: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Set the Pod PID limits. See https://kubernetes.io/docs/concepts/policy/pid-limiting/#pod-pid-limits Controls the maximum number of processes allowed to run in a pod. The value must be greater than or equal to 1024 and less than 4194304.',
    }),
  ),
}).annotate({ description: 'Node kubelet configs.' })

export type NodeKubeletConfig = Schema.Schema.Type<typeof NodeKubeletConfigSchema>

export const LinuxNodeConfigSchema = Schema.Struct({
  cgroupMode: Schema.optionalKey(
    Schema.Literals(['CGROUP_MODE_UNSPECIFIED', 'CGROUP_MODE_V1', 'CGROUP_MODE_V2']).annotate({
      description: 'cgroup_mode specifies the cgroup mode to be used on the node.',
    }),
  ),
  sysctls: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'The Linux kernel parameters to be applied to the nodes and all pods running on the nodes. The following parameters are supported. net.core.busy_poll net.core.busy_read net.core.netdev_max_backlog net.core.rmem_max net.core.wmem_default net.core.wmem_max net.core.optmem_max net.core.somaxconn net.ipv4.tcp_rmem net.ipv4.tcp_wmem net.ipv4.tcp_tw_reuse',
    }),
  ),
}).annotate({ description: 'Parameters that can be configured on Linux nodes.' })

export type LinuxNodeConfig = Schema.Schema.Type<typeof LinuxNodeConfigSchema>

export const LocalNvmeSsdBlockConfigSchema = Schema.Struct({
  localSsdCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "Number of local NVMe SSDs to use. The limit for this value is dependent upon the maximum number of disk available on a machine per zone. See: https://cloud.google.com/compute/docs/disks/local-ssd for more information. A zero (or unset) value has different meanings depending on machine type being used: 1. For pre-Gen3 machines, which support flexible numbers of local ssds, zero (or unset) means to disable using local SSDs as ephemeral storage. 2. For Gen3 machines which dictate a specific number of local ssds, zero (or unset) means to use the default number of local ssds that goes with that machine type. For example, for a c3-standard-8-lssd machine, 2 local ssds would be provisioned. For c3-standard-8 (which doesn't support local ssds), 0 will be provisioned. See https://cloud.google.com/compute/docs/disks/local-ssd#choose_number_local_ssds for more info.",
    }),
  ),
}).annotate({
  description: 'LocalNvmeSsdBlockConfig contains configuration for using raw-block local NVMe SSDs',
})

export type LocalNvmeSsdBlockConfig = Schema.Schema.Type<typeof LocalNvmeSsdBlockConfigSchema>

export const LoggingVariantConfigSchema = Schema.Struct({
  variant: Schema.optionalKey(
    Schema.Literals(['VARIANT_UNSPECIFIED', 'DEFAULT', 'MAX_THROUGHPUT']).annotate({
      description: 'Logging variant deployed on nodes.',
    }),
  ),
}).annotate({
  description: 'LoggingVariantConfig specifies the behaviour of the logging component.',
})

export type LoggingVariantConfig = Schema.Schema.Type<typeof LoggingVariantConfigSchema>

export const NodePoolLoggingConfigSchema = Schema.Struct({
  variantConfig: Schema.optionalKey(
    LoggingVariantConfigSchema.annotate({ description: 'Logging variant configuration.' }),
  ),
}).annotate({ description: 'NodePoolLoggingConfig specifies logging configuration for nodepools.' })

export type NodePoolLoggingConfig = Schema.Schema.Type<typeof NodePoolLoggingConfigSchema>

export const ReservationAffinitySchema = Schema.Struct({
  consumeReservationType: Schema.optionalKey(
    Schema.Literals([
      'UNSPECIFIED',
      'NO_RESERVATION',
      'ANY_RESERVATION',
      'SPECIFIC_RESERVATION',
    ]).annotate({ description: 'Corresponds to the type of reservation consumption.' }),
  ),
  key: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Corresponds to the label key of a reservation resource. To target a SPECIFIC_RESERVATION by name, specify "compute.googleapis.com/reservation-name" as the key and specify the name of your reservation as its value.',
    }),
  ),
  values: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Corresponds to the label value(s) of reservation resource(s).',
    }),
  ),
}).annotate({
  description:
    '[ReservationAffinity](https://cloud.google.com/compute/docs/instances/reserving-zonal-resources) is the configuration of desired reservation which instances could take capacity from.',
})

export type ReservationAffinity = Schema.Schema.Type<typeof ReservationAffinitySchema>

export const ResourceManagerTagsSchema = Schema.Struct({
  tags: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Tags must be in one of the following formats ([KEY]=[VALUE]) 1. `tagKeys/{tag_key_id}=tagValues/{tag_value_id}` 2. `{org_id}/{tag_key_name}={tag_value_name}` 3. `{project_id}/{tag_key_name}={tag_value_name}`',
    }),
  ),
}).annotate({
  description:
    'A map of resource manager tag keys and values to be attached to the nodes for managing Compute Engine firewalls using Network Firewall Policies. Tags must be according to specifications in https://cloud.google.com/vpc/docs/tags-firewalls-overview#specifications. A maximum of 5 tag key-value pairs can be specified. Existing tags will be replaced with new values.',
})

export type ResourceManagerTags = Schema.Schema.Type<typeof ResourceManagerTagsSchema>

export const SandboxConfigSchema = Schema.Struct({
  sandboxType: Schema.optionalKey(
    Schema.String.annotate({
      description: "Type of the sandbox to use for the node (e.g. 'gvisor')",
      jsonSchemaDeprecated: true,
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['UNSPECIFIED', 'GVISOR']).annotate({
      description: 'Type of the sandbox to use for the node.',
    }),
  ),
}).annotate({
  description: 'SandboxConfig contains configurations of the sandbox to use for the node.',
})

export type SandboxConfig = Schema.Schema.Type<typeof SandboxConfigSchema>

export const SecondaryBootDiskSchema = Schema.Struct({
  diskImage: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Fully-qualified resource ID for an existing disk image.',
    }),
  ),
  mode: Schema.optionalKey(
    Schema.Literals(['MODE_UNSPECIFIED', 'CONTAINER_IMAGE_CACHE']).annotate({
      description: 'Disk mode (container image cache, etc.)',
    }),
  ),
}).annotate({
  description:
    'SecondaryBootDisk represents a persistent disk attached to a node with special configurations based on its mode.',
})

export type SecondaryBootDisk = Schema.Schema.Type<typeof SecondaryBootDiskSchema>

export const NodeAffinitySchema = Schema.Struct({
  key: Schema.optionalKey(Schema.String.annotate({ description: 'Key for NodeAffinity.' })),
  operator: Schema.optionalKey(
    Schema.Literals(['OPERATOR_UNSPECIFIED', 'IN', 'NOT_IN']).annotate({
      description: 'Operator for NodeAffinity.',
    }),
  ),
  values: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Values for NodeAffinity.' }),
  ),
}).annotate({
  description:
    'Specifies the NodeAffinity key, values, and affinity operator according to [shared sole tenant node group affinities](https://cloud.google.com/compute/docs/nodes/sole-tenant-nodes#node_affinity_and_anti-affinity).',
})

export type NodeAffinity = Schema.Schema.Type<typeof NodeAffinitySchema>

export const SoleTenantConfigSchema = Schema.Struct({
  nodeAffinities: Schema.optionalKey(
    Schema.Array(NodeAffinitySchema).annotate({
      description: 'NodeAffinities used to match to a shared sole tenant node group.',
    }),
  ),
}).annotate({
  description:
    'SoleTenantConfig contains the NodeAffinities to specify what shared sole tenant node groups should back the node pool.',
})

export type SoleTenantConfig = Schema.Schema.Type<typeof SoleTenantConfigSchema>

export const NodeTaintSchema = Schema.Struct({
  effect: Schema.optionalKey(
    Schema.Literals([
      'EFFECT_UNSPECIFIED',
      'NO_SCHEDULE',
      'PREFER_NO_SCHEDULE',
      'NO_EXECUTE',
    ]).annotate({ description: 'Effect for taint.' }),
  ),
  key: Schema.optionalKey(Schema.String.annotate({ description: 'Key for taint.' })),
  value: Schema.optionalKey(Schema.String.annotate({ description: 'Value for taint.' })),
}).annotate({
  description:
    'Kubernetes taint is composed of three fields: key, value, and effect. Effect can only be one of three types: NoSchedule, PreferNoSchedule or NoExecute. See [here](https://kubernetes.io/docs/concepts/configuration/taint-and-toleration) for more information, including usage and the valid values.',
})

export type NodeTaint = Schema.Schema.Type<typeof NodeTaintSchema>

export const WindowsNodeConfigSchema = Schema.Struct({
  osVersion: Schema.optionalKey(
    Schema.Literals([
      'OS_VERSION_UNSPECIFIED',
      'OS_VERSION_LTSC2019',
      'OS_VERSION_LTSC2022',
    ]).annotate({
      description: 'OSVersion specifies the Windows node config to be used on the node',
    }),
  ),
}).annotate({
  description:
    'Parameters that can be configured on Windows nodes. Windows Node Config that define the parameters that will be used to configure the Windows node pool settings',
})

export type WindowsNodeConfig = Schema.Schema.Type<typeof WindowsNodeConfigSchema>

export const WorkloadMetadataConfigSchema = Schema.Struct({
  mode: Schema.optionalKey(
    Schema.Literals(['MODE_UNSPECIFIED', 'GCE_METADATA', 'GKE_METADATA']).annotate({
      description:
        'Mode is the configuration for how to expose metadata to workloads running on the node pool.',
    }),
  ),
  nodeMetadata: Schema.optionalKey(
    Schema.Literals(['UNSPECIFIED', 'SECURE', 'EXPOSE', 'GKE_METADATA_SERVER']).annotate({
      description:
        'NodeMetadata is the configuration for how to expose metadata to the workloads running on the node.',
      jsonSchemaDeprecated: true,
    }),
  ),
}).annotate({
  description:
    'WorkloadMetadataConfig defines the metadata configuration to expose to workloads on the node pool.',
})

export type WorkloadMetadataConfig = Schema.Schema.Type<typeof WorkloadMetadataConfigSchema>

export const NodeConfigSchema = Schema.Struct({
  accelerators: Schema.optionalKey(
    Schema.Array(AcceleratorConfigSchema).annotate({
      description:
        'A list of hardware accelerators to be attached to each node. See https://cloud.google.com/compute/docs/gpus for more information about support for GPUs.',
    }),
  ),
  advancedMachineFeatures: Schema.optionalKey(
    AdvancedMachineFeaturesSchema.annotate({
      description: 'Advanced features for the Compute Engine VM.',
    }),
  ),
  bootDiskKmsKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        ' The Customer Managed Encryption Key used to encrypt the boot disk attached to each node in the node pool. This should be of the form projects/[KEY_PROJECT_ID]/locations/[LOCATION]/keyRings/[RING_NAME]/cryptoKeys/[KEY_NAME]. For more information about protecting resources with Cloud KMS Keys please see: https://cloud.google.com/compute/docs/disks/customer-managed-encryption',
    }),
  ),
  confidentialNodes: Schema.optionalKey(
    ConfidentialNodesSchema.annotate({
      description:
        'Confidential nodes config. All the nodes in the node pool will be Confidential VM once enabled.',
    }),
  ),
  diskSizeGb: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Size of the disk attached to each node, specified in GB. The smallest allowed disk size is 10GB. If unspecified, the default disk size is 100GB.',
    }),
  ),
  diskType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Type of the disk attached to each node (e.g. 'pd-standard', 'pd-ssd' or 'pd-balanced') If unspecified, the default disk type is 'pd-standard'",
    }),
  ),
  enableConfidentialStorage: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Optional. Reserved for future use.' }),
  ),
  ephemeralStorageConfig: Schema.optionalKey(
    EphemeralStorageConfigSchema.annotate({
      description:
        'Parameters for the ephemeral storage filesystem. If unspecified, ephemeral storage is backed by the boot disk.',
    }),
  ),
  ephemeralStorageLocalSsdConfig: Schema.optionalKey(
    EphemeralStorageLocalSsdConfigSchema.annotate({
      description:
        'Parameters for the node ephemeral storage using Local SSDs. If unspecified, ephemeral storage is backed by the boot disk. This field is functionally equivalent to the ephemeral_storage_config',
    }),
  ),
  fastSocket: Schema.optionalKey(
    FastSocketSchema.annotate({
      description: 'Enable or disable NCCL fast socket for the node pool.',
    }),
  ),
  gcfsConfig: Schema.optionalKey(
    GcfsConfigSchema.annotate({ description: 'GCFS (Google Container File System) configs.' }),
  ),
  gvnic: Schema.optionalKey(
    VirtualNICSchema.annotate({ description: 'Enable or disable gvnic on the node pool.' }),
  ),
  hostMaintenancePolicy: Schema.optionalKey(
    HostMaintenancePolicySchema.annotate({
      description:
        'HostMaintenancePolicy contains the desired maintenance policy for the Google Compute Engine hosts.',
    }),
  ),
  imageType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The image type to use for this node. Note that for a given image type, the latest version of it will be used. Please see https://cloud.google.com/kubernetes-engine/docs/concepts/node-images for available image types.',
    }),
  ),
  kubeletConfig: Schema.optionalKey(
    NodeKubeletConfigSchema.annotate({ description: 'Node kubelet configs.' }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        "The map of Kubernetes labels (key/value pairs) to be applied to each node. These will added in addition to any default label(s) that Kubernetes may apply to the node. In case of conflict in label keys, the applied set may differ depending on the Kubernetes version -- it's best to assume the behavior is undefined and conflicts should be avoided. For more information, including usage and the valid values, see: https://kubernetes.io/docs/concepts/overview/working-with-objects/labels/",
    }),
  ),
  linuxNodeConfig: Schema.optionalKey(
    LinuxNodeConfigSchema.annotate({
      description: 'Parameters that can be configured on Linux nodes.',
    }),
  ),
  localNvmeSsdBlockConfig: Schema.optionalKey(
    LocalNvmeSsdBlockConfigSchema.annotate({
      description: 'Parameters for using raw-block Local NVMe SSDs.',
    }),
  ),
  localSsdCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of local SSD disks to be attached to the node. The limit for this value is dependent upon the maximum number of disks available on a machine per zone. See: https://cloud.google.com/compute/docs/disks/local-ssd for more information.',
    }),
  ),
  loggingConfig: Schema.optionalKey(
    NodePoolLoggingConfigSchema.annotate({ description: 'Logging configuration.' }),
  ),
  machineType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of a Google Compute Engine [machine type](https://cloud.google.com/compute/docs/machine-types). If unspecified, the default machine type is `e2-medium`.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'The metadata key/value pairs assigned to instances in the cluster. Keys must conform to the regexp `[a-zA-Z0-9-_]+` and be less than 128 bytes in length. These are reflected as part of a URL in the metadata server. Additionally, to avoid ambiguity, keys must not conflict with any other metadata keys for the project or be one of the reserved keys: - "cluster-location" - "cluster-name" - "cluster-uid" - "configure-sh" - "containerd-configure-sh" - "enable-oslogin" - "gci-ensure-gke-docker" - "gci-metrics-enabled" - "gci-update-strategy" - "instance-template" - "kube-env" - "startup-script" - "user-data" - "disable-address-manager" - "windows-startup-script-ps1" - "common-psm1" - "k8s-node-setup-psm1" - "install-ssh-psm1" - "user-profile-psm1" Values are free-form strings, and only have meaning as interpreted by the image running in the instance. The only restriction placed on them is that each value\'s size must be less than or equal to 32 KB. The total size of all keys and values must be less than 512 KB.',
    }),
  ),
  minCpuPlatform: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Minimum CPU platform to be used by this instance. The instance may be scheduled on the specified or newer CPU platform. Applicable values are the friendly names of CPU platforms, such as `minCpuPlatform: "Intel Haswell"` or `minCpuPlatform: "Intel Sandy Bridge"`. For more information, read [how to specify min CPU platform](https://cloud.google.com/compute/docs/instances/specify-min-cpu-platform).',
    }),
  ),
  nodeGroup: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Setting this field will assign instances of this pool to run on the specified node group. This is useful for running workloads on [sole tenant nodes](https://cloud.google.com/compute/docs/nodes/sole-tenant-nodes).',
    }),
  ),
  oauthScopes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The set of Google API scopes to be made available on all of the node VMs under the "default" service account. The following scopes are recommended, but not required, and by default are not included: * `https://www.googleapis.com/auth/compute` is required for mounting persistent storage on your nodes. * `https://www.googleapis.com/auth/devstorage.read_only` is required for communicating with **gcr.io** (the [Google Container Registry](https://cloud.google.com/container-registry/)). If unspecified, no scopes are added, unless Cloud Logging or Cloud Monitoring are enabled, in which case their required scopes will be added.',
    }),
  ),
  preemptible: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the nodes are created as preemptible VM instances. See: https://cloud.google.com/compute/docs/instances/preemptible for more information about preemptible VM instances.',
    }),
  ),
  reservationAffinity: Schema.optionalKey(
    ReservationAffinitySchema.annotate({
      description:
        'The optional reservation affinity. Setting this field will apply the specified [Zonal Compute Reservation](https://cloud.google.com/compute/docs/instances/reserving-zonal-resources) to this node pool.',
    }),
  ),
  resourceLabels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'The resource labels for the node pool to use to annotate any related Google Compute Engine resources.',
    }),
  ),
  resourceManagerTags: Schema.optionalKey(
    ResourceManagerTagsSchema.annotate({
      description: 'A map of resource manager tag keys and values to be attached to the nodes.',
    }),
  ),
  sandboxConfig: Schema.optionalKey(
    SandboxConfigSchema.annotate({ description: 'Sandbox configuration for this node.' }),
  ),
  secondaryBootDisks: Schema.optionalKey(
    Schema.Array(SecondaryBootDiskSchema).annotate({
      description: 'List of secondary boot disks attached to the nodes.',
    }),
  ),
  serviceAccount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Google Cloud Platform Service Account to be used by the node VMs. Specify the email address of the Service Account; otherwise, if no Service Account is specified, the "default" service account is used.',
    }),
  ),
  shieldedInstanceConfig: Schema.optionalKey(
    ShieldedInstanceConfigSchema.annotate({ description: 'Shielded Instance options.' }),
  ),
  soleTenantConfig: Schema.optionalKey(
    SoleTenantConfigSchema.annotate({
      description: 'Parameters for node pools to be backed by shared sole tenant node groups.',
    }),
  ),
  spot: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Spot flag for enabling Spot VM, which is a rebrand of the existing preemptible flag.',
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The list of instance tags applied to all nodes. Tags are used to identify valid sources or targets for network firewalls and are specified by the client during cluster or node pool creation. Each tag within the list must comply with RFC1035.',
    }),
  ),
  taints: Schema.optionalKey(
    Schema.Array(NodeTaintSchema).annotate({
      description:
        'List of kubernetes taints to be applied to each node. For more information, including usage and the valid values, see: https://kubernetes.io/docs/concepts/configuration/taint-and-toleration/',
    }),
  ),
  windowsNodeConfig: Schema.optionalKey(
    WindowsNodeConfigSchema.annotate({
      description: 'Parameters that can be configured on Windows nodes.',
    }),
  ),
  workloadMetadataConfig: Schema.optionalKey(
    WorkloadMetadataConfigSchema.annotate({
      description: 'The workload metadata configuration for this node.',
    }),
  ),
}).annotate({
  description:
    'Parameters that describe the nodes in a cluster. GKE Autopilot clusters do not recognize parameters in `NodeConfig`. Use AutoprovisioningNodePoolDefaults instead.',
})

export type NodeConfig = Schema.Schema.Type<typeof NodeConfigSchema>

export const NetworkTagsSchema = Schema.Struct({
  tags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'List of network tags.' }),
  ),
}).annotate({
  description:
    "Collection of Compute Engine network tags that can be applied to a node's underlying VM instance. (See `tags` field in [`NodeConfig`](/kubernetes-engine/docs/reference/rest/v1/NodeConfig)).",
})

export type NetworkTags = Schema.Schema.Type<typeof NetworkTagsSchema>

export const NodePoolAutoConfigSchema = Schema.Struct({
  networkTags: Schema.optionalKey(
    NetworkTagsSchema.annotate({
      description:
        'The list of instance tags applied to all nodes. Tags are used to identify valid sources or targets for network firewalls and are specified by the client during cluster creation. Each tag within the list must comply with RFC1035.',
    }),
  ),
  resourceManagerTags: Schema.optionalKey(
    ResourceManagerTagsSchema.annotate({
      description:
        'Resource manager tag keys and values to be attached to the nodes for managing Compute Engine firewalls using Network Firewall Policies.',
    }),
  ),
}).annotate({
  description:
    'node pool configs that apply to all auto-provisioned node pools in autopilot clusters and node auto-provisioning enabled clusters',
})

export type NodePoolAutoConfig = Schema.Schema.Type<typeof NodePoolAutoConfigSchema>

export const NodeConfigDefaultsSchema = Schema.Struct({
  gcfsConfig: Schema.optionalKey(
    GcfsConfigSchema.annotate({
      description: 'GCFS (Google Container File System, also known as Riptide) options.',
    }),
  ),
  hostMaintenancePolicy: Schema.optionalKey(
    HostMaintenancePolicySchema.annotate({
      description:
        'HostMaintenancePolicy contains the desired maintenance policy for the Google Compute Engine hosts.',
    }),
  ),
  loggingConfig: Schema.optionalKey(
    NodePoolLoggingConfigSchema.annotate({ description: 'Logging configuration for node pools.' }),
  ),
}).annotate({ description: 'Subset of NodeConfig message that has defaults.' })

export type NodeConfigDefaults = Schema.Schema.Type<typeof NodeConfigDefaultsSchema>

export const NodePoolDefaultsSchema = Schema.Struct({
  nodeConfigDefaults: Schema.optionalKey(
    NodeConfigDefaultsSchema.annotate({
      description: 'Subset of NodeConfig message that has defaults.',
    }),
  ),
}).annotate({ description: 'Subset of Nodepool message that has defaults.' })

export type NodePoolDefaults = Schema.Schema.Type<typeof NodePoolDefaultsSchema>

export const NodePoolAutoscalingSchema = Schema.Struct({
  autoprovisioned: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Can this node pool be deleted automatically.' }),
  ),
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Is autoscaling enabled for this node pool.' }),
  ),
  locationPolicy: Schema.optionalKey(
    Schema.Literals(['LOCATION_POLICY_UNSPECIFIED', 'BALANCED', 'ANY']).annotate({
      description: 'Location policy used when scaling up a nodepool.',
    }),
  ),
  maxNodeCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Maximum number of nodes for one location in the NodePool. Must be >= min_node_count. There has to be enough quota to scale up the cluster.',
    }),
  ),
  minNodeCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Minimum number of nodes for one location in the NodePool. Must be >= 1 and <= max_node_count.',
    }),
  ),
  totalMaxNodeCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Maximum number of nodes in the node pool. Must be greater than total_min_node_count. There has to be enough quota to scale up the cluster. The total_*_node_count fields are mutually exclusive with the *_node_count fields.',
    }),
  ),
  totalMinNodeCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Minimum number of nodes in the node pool. Must be greater than 1 less than total_max_node_count. The total_*_node_count fields are mutually exclusive with the *_node_count fields.',
    }),
  ),
}).annotate({
  description:
    'NodePoolAutoscaling contains information required by cluster autoscaler to adjust the size of the node pool to the current cluster usage.',
})

export type NodePoolAutoscaling = Schema.Schema.Type<typeof NodePoolAutoscalingSchema>

export const NetworkPerformanceConfigSchema = Schema.Struct({
  externalIpEgressBandwidthTier: Schema.optionalKey(
    Schema.Literals(['TIER_UNSPECIFIED', 'TIER_1']).annotate({
      description:
        'Specifies the network bandwidth tier for the NodePool for traffic to external/public IP addresses.',
    }),
  ),
  totalEgressBandwidthTier: Schema.optionalKey(
    Schema.Literals(['TIER_UNSPECIFIED', 'TIER_1']).annotate({
      description: 'Specifies the total network bandwidth tier for the NodePool.',
    }),
  ),
}).annotate({ description: 'Configuration of all network bandwidth tiers' })

export type NetworkPerformanceConfig = Schema.Schema.Type<typeof NetworkPerformanceConfigSchema>

export const NodeNetworkConfigSchema = Schema.Struct({
  additionalNodeNetworkConfigs: Schema.optionalKey(
    Schema.Array(AdditionalNodeNetworkConfigSchema).annotate({
      description:
        'We specify the additional node networks for this node pool using this list. Each node network corresponds to an additional interface',
    }),
  ),
  additionalPodNetworkConfigs: Schema.optionalKey(
    Schema.Array(AdditionalPodNetworkConfigSchema).annotate({
      description:
        'We specify the additional pod networks for this node pool using this list. Each pod network corresponds to an additional alias IP range for the node',
    }),
  ),
  createPodRange: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Input only. Whether to create a new range for pod IPs in this node pool. Defaults are provided for `pod_range` and `pod_ipv4_cidr_block` if they are not specified. If neither `create_pod_range` or `pod_range` are specified, the cluster-level default (`ip_allocation_policy.cluster_ipv4_cidr_block`) is used. Only applicable if `ip_allocation_policy.use_ip_aliases` is true. This field cannot be changed after the node pool has been created.',
    }),
  ),
  enablePrivateNodes: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether nodes have internal IP addresses only. If enable_private_nodes is not specified, then the value is derived from cluster.privateClusterConfig.enablePrivateNodes',
    }),
  ),
  networkPerformanceConfig: Schema.optionalKey(
    NetworkPerformanceConfigSchema.annotate({
      description: 'Network bandwidth tier configuration.',
    }),
  ),
  podCidrOverprovisionConfig: Schema.optionalKey(
    PodCIDROverprovisionConfigSchema.annotate({
      description:
        '[PRIVATE FIELD] Pod CIDR size overprovisioning config for the nodepool. Pod CIDR size per node depends on max_pods_per_node. By default, the value of max_pods_per_node is rounded off to next power of 2 and we then double that to get the size of pod CIDR block per node. Example: max_pods_per_node of 30 would result in 64 IPs (/26). This config can disable the doubling of IPs (we still round off to next power of 2) Example: max_pods_per_node of 30 will result in 32 IPs (/27) when overprovisioning is disabled.',
    }),
  ),
  podIpv4CidrBlock: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The IP address range for pod IPs in this node pool. Only applicable if `create_pod_range` is true. Set to blank to have a range chosen with the default size. Set to /netmask (e.g. `/14`) to have a range chosen with a specific netmask. Set to a [CIDR](https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing) notation (e.g. `10.96.0.0/14`) to pick a specific range to use. Only applicable if `ip_allocation_policy.use_ip_aliases` is true. This field cannot be changed after the node pool has been created.',
    }),
  ),
  podIpv4RangeUtilization: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Output only. [Output only] The utilization of the IPv4 range for the pod. The ratio is Usage/[Total number of IPs in the secondary range], Usage=numNodes*numZones*podIPsPerNode.',
      readOnly: true,
    }),
  ),
  podRange: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the secondary range for pod IPs. If `create_pod_range` is true, this ID is used for the new range. If `create_pod_range` is false, uses an existing secondary range with this ID. Only applicable if `ip_allocation_policy.use_ip_aliases` is true. This field cannot be changed after the node pool has been created.',
    }),
  ),
}).annotate({ description: 'Parameters for node pool-level network config.' })

export type NodeNetworkConfig = Schema.Schema.Type<typeof NodeNetworkConfigSchema>

export const PlacementPolicySchema = Schema.Struct({
  policyName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If set, refers to the name of a custom resource policy supplied by the user. The resource policy must be in the same project and region as the node pool. If not found, InvalidArgument error is returned.',
    }),
  ),
  tpuTopology: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'TPU placement topology for pod slice node pool. https://cloud.google.com/tpu/docs/types-topologies#tpu_topologies',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['TYPE_UNSPECIFIED', 'COMPACT']).annotate({
      description: 'The type of placement.',
    }),
  ),
}).annotate({ description: 'PlacementPolicy defines the placement policy used by the node pool.' })

export type PlacementPolicy = Schema.Schema.Type<typeof PlacementPolicySchema>

export const QueuedProvisioningSchema = Schema.Struct({
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Denotes that this nodepool is QRM specific, meaning nodes can be only obtained through queuing via the Cluster Autoscaler ProvisioningRequest API.',
    }),
  ),
}).annotate({
  description: 'QueuedProvisioning defines the queued provisioning used by the node pool.',
})

export type QueuedProvisioning = Schema.Schema.Type<typeof QueuedProvisioningSchema>

export const UpdateInfoSchema = Schema.Struct({
  blueGreenInfo: Schema.optionalKey(
    BlueGreenInfoSchema.annotate({ description: 'Information of a blue-green upgrade.' }),
  ),
}).annotate({
  description:
    'UpdateInfo contains resource (instance groups, etc), status and other intermediate information relevant to a node pool upgrade.',
})

export type UpdateInfo = Schema.Schema.Type<typeof UpdateInfoSchema>

export const NodePoolSchema = Schema.Struct({
  autoscaling: Schema.optionalKey(
    NodePoolAutoscalingSchema.annotate({
      description:
        'Autoscaler configuration for this NodePool. Autoscaler is enabled only if a valid configuration is present.',
    }),
  ),
  bestEffortProvisioning: Schema.optionalKey(
    BestEffortProvisioningSchema.annotate({
      description: 'Enable best effort provisioning for nodes',
    }),
  ),
  conditions: Schema.optionalKey(
    Schema.Array(StatusConditionSchema).annotate({
      description: 'Which conditions caused the current node pool state.',
    }),
  ),
  config: Schema.optionalKey(
    NodeConfigSchema.annotate({ description: 'The node configuration of the pool.' }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This checksum is computed by the server based on the value of node pool fields, and may be sent on update requests to ensure the client has an up-to-date value before proceeding.',
    }),
  ),
  initialNodeCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The initial node count for the pool. You must ensure that your Compute Engine [resource quota](https://cloud.google.com/compute/quotas) is sufficient for this number of instances. You must also have available firewall and routes quota.',
    }),
  ),
  instanceGroupUrls: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        '[Output only] The resource URLs of the [managed instance groups](https://cloud.google.com/compute/docs/instance-groups/creating-groups-of-managed-instances) associated with this node pool. During the node pool blue-green upgrade operation, the URLs contain both blue and green resources.',
    }),
  ),
  locations: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "The list of Google Compute Engine [zones](https://cloud.google.com/compute/docs/zones#available) in which the NodePool's nodes should be located. If this value is unspecified during node pool creation, the [Cluster.Locations](https://cloud.google.com/kubernetes-engine/docs/reference/rest/v1/projects.locations.clusters#Cluster.FIELDS.locations) value will be used, instead. Warning: changing node pool locations will result in nodes being added and/or removed.",
    }),
  ),
  management: Schema.optionalKey(
    NodeManagementSchema.annotate({
      description: 'NodeManagement configuration for this NodePool.',
    }),
  ),
  maxPodsConstraint: Schema.optionalKey(
    MaxPodsConstraintSchema.annotate({
      description:
        'The constraint on the maximum number of pods that can be run simultaneously on a node in the node pool.',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the node pool.' })),
  networkConfig: Schema.optionalKey(
    NodeNetworkConfigSchema.annotate({
      description:
        'Networking configuration for this NodePool. If specified, it overrides the cluster-level defaults.',
    }),
  ),
  placementPolicy: Schema.optionalKey(
    PlacementPolicySchema.annotate({ description: 'Specifies the node placement policy.' }),
  ),
  podIpv4CidrSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: '[Output only] The pod CIDR block size per node in this node pool.',
    }),
  ),
  queuedProvisioning: Schema.optionalKey(
    QueuedProvisioningSchema.annotate({
      description: 'Specifies the configuration of queued provisioning.',
    }),
  ),
  selfLink: Schema.optionalKey(
    Schema.String.annotate({ description: '[Output only] Server-defined URL for the resource.' }),
  ),
  status: Schema.optionalKey(
    Schema.Literals([
      'STATUS_UNSPECIFIED',
      'PROVISIONING',
      'RUNNING',
      'RUNNING_WITH_ERROR',
      'RECONCILING',
      'STOPPING',
      'ERROR',
    ]).annotate({ description: '[Output only] The status of the nodes in this pool instance.' }),
  ),
  statusMessage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '[Output only] Deprecated. Use conditions instead. Additional information about the current status of this node pool instance, if available.',
      jsonSchemaDeprecated: true,
    }),
  ),
  updateInfo: Schema.optionalKey(
    UpdateInfoSchema.annotate({
      description:
        'Output only. [Output only] Update info contains relevant information during a node pool update.',
      readOnly: true,
    }),
  ),
  upgradeSettings: Schema.optionalKey(
    UpgradeSettingsSchema.annotate({
      description: 'Upgrade settings control disruption and speed of the upgrade.',
    }),
  ),
  version: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The version of Kubernetes running on this NodePool's nodes. If unspecified, it defaults as described [here](https://cloud.google.com/kubernetes-engine/versioning#specifying_node_version).",
    }),
  ),
}).annotate({
  description:
    "NodePool contains the name and configuration for a cluster's node pool. Node pools are a set of nodes (i.e. VM's), with a common configuration and specification, under the control of the cluster master. They may have a set of Kubernetes labels applied to them, which may be used to reference them during pod scheduling. They may also be resized up or down, to accommodate the workload.",
})

export type NodePool = Schema.Schema.Type<typeof NodePoolSchema>

export const FilterSchema = Schema.Struct({
  eventType: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'EVENT_TYPE_UNSPECIFIED',
        'UPGRADE_AVAILABLE_EVENT',
        'UPGRADE_EVENT',
        'SECURITY_BULLETIN_EVENT',
      ]),
    ).annotate({ description: 'Event types to allowlist.' }),
  ),
}).annotate({
  description:
    'Allows filtering to one or more specific event types. If event types are present, those and only those event types will be transmitted to the cluster. Other types will be skipped. If no filter is specified, or no event types are present, all event types will be sent',
})

export type Filter = Schema.Schema.Type<typeof FilterSchema>

export const PubSubSchema = Schema.Struct({
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Enable notifications for Pub/Sub.' }),
  ),
  filter: Schema.optionalKey(
    FilterSchema.annotate({
      description:
        'Allows filtering to one or more specific event types. If no filter is specified, or if a filter is specified with no event types, all event types will be sent',
    }),
  ),
  topic: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The desired Pub/Sub topic to which notifications will be sent by GKE. Format is `projects/{project}/topics/{topic}`.',
    }),
  ),
}).annotate({ description: 'Pub/Sub specific notification config.' })

export type PubSub = Schema.Schema.Type<typeof PubSubSchema>

export const NotificationConfigSchema = Schema.Struct({
  pubsub: Schema.optionalKey(
    PubSubSchema.annotate({ description: 'Notification config for Pub/Sub.' }),
  ),
}).annotate({ description: 'NotificationConfig is the configuration of notifications.' })

export type NotificationConfig = Schema.Schema.Type<typeof NotificationConfigSchema>

export const ParentProductConfigSchema = Schema.Struct({
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Labels contain the configuration of the parent product.',
    }),
  ),
  productName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the parent product associated with the cluster.',
    }),
  ),
}).annotate({
  description:
    'ParentProductConfig is the configuration of the parent product of the cluster. This field is used by Google internal products that are built on top of a GKE cluster and take the ownership of the cluster.',
})

export type ParentProductConfig = Schema.Schema.Type<typeof ParentProductConfigSchema>

export const PodSecurityPolicyConfigSchema = Schema.Struct({
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Enable the PodSecurityPolicy controller for this cluster. If enabled, pods must be valid under a PodSecurityPolicy to be created.',
    }),
  ),
}).annotate({ description: 'Configuration for the PodSecurityPolicy feature.' })

export type PodSecurityPolicyConfig = Schema.Schema.Type<typeof PodSecurityPolicyConfigSchema>

export const PrivateClusterMasterGlobalAccessConfigSchema = Schema.Struct({
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whenever master is accessible globally or not.' }),
  ),
}).annotate({ description: 'Configuration for controlling master global access settings.' })

export type PrivateClusterMasterGlobalAccessConfig = Schema.Schema.Type<
  typeof PrivateClusterMasterGlobalAccessConfigSchema
>

export const PrivateClusterConfigSchema = Schema.Struct({
  enablePrivateEndpoint: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Whether the master's internal IP address is used as the cluster endpoint.",
    }),
  ),
  enablePrivateNodes: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether nodes have internal IP addresses only. If enabled, all nodes are given only RFC 1918 private addresses and communicate with the master via private networking.',
    }),
  ),
  masterGlobalAccessConfig: Schema.optionalKey(
    PrivateClusterMasterGlobalAccessConfigSchema.annotate({
      description: 'Controls master global access settings.',
    }),
  ),
  masterIpv4CidrBlock: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The IP range in CIDR notation to use for the hosted master network. This range will be used for assigning internal IP addresses to the master or set of masters, as well as the ILB VIP. This range must not overlap with any other ranges in use within the cluster's network.",
    }),
  ),
  peeringName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The peering name in the customer VPC used by this cluster.',
    }),
  ),
  privateEndpoint: Schema.optionalKey(
    Schema.String.annotate({
      description: "Output only. The internal IP address of this cluster's master endpoint.",
    }),
  ),
  privateEndpointSubnetwork: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Subnet to provision the master's private endpoint during cluster creation. Specified in projects/*/regions/*/subnetworks/* format.",
    }),
  ),
  publicEndpoint: Schema.optionalKey(
    Schema.String.annotate({
      description: "Output only. The external IP address of this cluster's master endpoint.",
    }),
  ),
}).annotate({ description: 'Configuration options for private clusters.' })

export type PrivateClusterConfig = Schema.Schema.Type<typeof PrivateClusterConfigSchema>

export const WorkloadConfigSchema = Schema.Struct({
  auditMode: Schema.optionalKey(
    Schema.Literals(['MODE_UNSPECIFIED', 'DISABLED', 'BASIC', 'BASELINE', 'RESTRICTED']).annotate({
      description: "Sets which mode of auditing should be used for the cluster's workloads.",
    }),
  ),
}).annotate({
  description:
    'WorkloadConfig defines the flags to enable or disable the workload configurations for the cluster.',
})

export type WorkloadConfig = Schema.Schema.Type<typeof WorkloadConfigSchema>

export const ProtectConfigSchema = Schema.Struct({
  workloadConfig: Schema.optionalKey(
    WorkloadConfigSchema.annotate({
      description:
        "WorkloadConfig defines which actions are enabled for a cluster's workload configurations.",
    }),
  ),
  workloadVulnerabilityMode: Schema.optionalKey(
    Schema.Literals(['WORKLOAD_VULNERABILITY_MODE_UNSPECIFIED', 'DISABLED', 'BASIC']).annotate({
      description: 'Sets which mode to use for Protect workload vulnerability scanning feature.',
    }),
  ),
}).annotate({
  description:
    'ProtectConfig defines the flags needed to enable/disable features for the Protect API.',
})

export type ProtectConfig = Schema.Schema.Type<typeof ProtectConfigSchema>

export const ReleaseChannelSchema = Schema.Struct({
  channel: Schema.optionalKey(
    Schema.Literals(['UNSPECIFIED', 'RAPID', 'REGULAR', 'STABLE']).annotate({
      description: 'channel specifies which release channel the cluster is subscribed to.',
    }),
  ),
}).annotate({
  description:
    'ReleaseChannel indicates which release channel a cluster is subscribed to. Release channels are arranged in order of risk. When a cluster is subscribed to a release channel, Google maintains both the master version and the node version. Node auto-upgrade defaults to true and cannot be disabled.',
})

export type ReleaseChannel = Schema.Schema.Type<typeof ReleaseChannelSchema>

export const ConsumptionMeteringConfigSchema = Schema.Struct({
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether to enable consumption metering for this cluster. If enabled, a second BigQuery table will be created to hold resource consumption records.',
    }),
  ),
}).annotate({ description: 'Parameters for controlling consumption metering.' })

export type ConsumptionMeteringConfig = Schema.Schema.Type<typeof ConsumptionMeteringConfigSchema>

export const ResourceUsageExportConfigSchema = Schema.Struct({
  bigqueryDestination: Schema.optionalKey(
    BigQueryDestinationSchema.annotate({
      description: 'Configuration to use BigQuery as usage export destination.',
    }),
  ),
  consumptionMeteringConfig: Schema.optionalKey(
    ConsumptionMeteringConfigSchema.annotate({
      description: 'Configuration to enable resource consumption metering.',
    }),
  ),
  enableNetworkEgressMetering: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether to enable network egress metering for this cluster. If enabled, a daemonset will be created in the cluster to meter network egress traffic.',
    }),
  ),
}).annotate({ description: 'Configuration for exporting cluster resource usages.' })

export type ResourceUsageExportConfig = Schema.Schema.Type<typeof ResourceUsageExportConfigSchema>

export const SecurityPostureConfigSchema = Schema.Struct({
  mode: Schema.optionalKey(
    Schema.Literals(['MODE_UNSPECIFIED', 'DISABLED', 'BASIC']).annotate({
      description: 'Sets which mode to use for Security Posture features.',
    }),
  ),
  vulnerabilityMode: Schema.optionalKey(
    Schema.Literals([
      'VULNERABILITY_MODE_UNSPECIFIED',
      'VULNERABILITY_DISABLED',
      'VULNERABILITY_BASIC',
      'VULNERABILITY_ENTERPRISE',
    ]).annotate({ description: 'Sets which mode to use for vulnerability scanning.' }),
  ),
}).annotate({
  description:
    'SecurityPostureConfig defines the flags needed to enable/disable features for the Security Posture API.',
})

export type SecurityPostureConfig = Schema.Schema.Type<typeof SecurityPostureConfigSchema>

export const ShieldedNodesSchema = Schema.Struct({
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether Shielded Nodes features are enabled on all nodes in this cluster.',
    }),
  ),
}).annotate({ description: 'Configuration of Shielded Nodes feature.' })

export type ShieldedNodes = Schema.Schema.Type<typeof ShieldedNodesSchema>

export const TpuConfigSchema = Schema.Struct({
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether Cloud TPU integration is enabled or not.' }),
  ),
  ipv4CidrBlock: Schema.optionalKey(
    Schema.String.annotate({ description: 'IPv4 CIDR block reserved for Cloud TPU in the VPC.' }),
  ),
  useServiceNetworking: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether to use service networking for Cloud TPU or not.',
    }),
  ),
}).annotate({ description: 'Configuration for Cloud TPU.' })

export type TpuConfig = Schema.Schema.Type<typeof TpuConfigSchema>

export const VerticalPodAutoscalingSchema = Schema.Struct({
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Enables vertical pod autoscaling.' }),
  ),
}).annotate({
  description:
    'VerticalPodAutoscaling contains global, per-cluster information required by Vertical Pod Autoscaler to automatically adjust the resources of pods controlled by it.',
})

export type VerticalPodAutoscaling = Schema.Schema.Type<typeof VerticalPodAutoscalingSchema>

export const WorkloadALTSConfigSchema = Schema.Struct({
  enableAlts: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'enable_alts controls whether the alts handshaker should be enabled or not for direct-path. Requires Workload Identity (workload_pool must be non-empty).',
    }),
  ),
}).annotate({ description: 'Configuration for direct-path (via ALTS) with workload identity.' })

export type WorkloadALTSConfig = Schema.Schema.Type<typeof WorkloadALTSConfigSchema>

export const WorkloadCertificatesSchema = Schema.Struct({
  enableCertificates: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'enable_certificates controls issuance of workload mTLS certificates. If set, the GKE Workload Identity Certificates controller and node agent will be deployed in the cluster, which can then be configured by creating a WorkloadCertificateConfig Custom Resource. Requires Workload Identity (workload_pool must be non-empty).',
    }),
  ),
}).annotate({
  description: 'Configuration for issuance of mTLS keys and certificates to Kubernetes pods.',
})

export type WorkloadCertificates = Schema.Schema.Type<typeof WorkloadCertificatesSchema>

export const WorkloadIdentityConfigSchema = Schema.Struct({
  identityNamespace: Schema.optionalKey(
    Schema.String.annotate({
      description: 'IAM Identity Namespace to attach all Kubernetes Service Accounts to.',
      jsonSchemaDeprecated: true,
    }),
  ),
  identityProvider: Schema.optionalKey(
    Schema.String.annotate({
      description: 'identity provider is the third party identity provider.',
    }),
  ),
  workloadPool: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The workload pool to attach all Kubernetes service accounts to.',
    }),
  ),
}).annotate({
  description: 'Configuration for the use of Kubernetes Service Accounts in GCP IAM policies.',
})

export type WorkloadIdentityConfig = Schema.Schema.Type<typeof WorkloadIdentityConfigSchema>

export const ClusterSchema = Schema.Struct({
  addonsConfig: Schema.optionalKey(
    AddonsConfigSchema.annotate({
      description: 'Configurations for the various addons available to run in the cluster.',
    }),
  ),
  authenticatorGroupsConfig: Schema.optionalKey(
    AuthenticatorGroupsConfigSchema.annotate({
      description: 'Configuration controlling RBAC group membership information.',
    }),
  ),
  autopilot: Schema.optionalKey(
    AutopilotSchema.annotate({ description: 'Autopilot configuration for the cluster.' }),
  ),
  autoscaling: Schema.optionalKey(
    ClusterAutoscalingSchema.annotate({ description: 'Cluster-level autoscaling configuration.' }),
  ),
  binaryAuthorization: Schema.optionalKey(
    BinaryAuthorizationSchema.annotate({ description: 'Configuration for Binary Authorization.' }),
  ),
  clusterIpv4Cidr: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The IP address range of the container pods in this cluster, in [CIDR](http://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing) notation (e.g. `10.96.0.0/14`). Leave blank to have one automatically chosen or specify a `/14` block in `10.0.0.0/8`.',
    }),
  ),
  clusterTelemetry: Schema.optionalKey(
    ClusterTelemetrySchema.annotate({ description: 'Telemetry integration for the cluster.' }),
  ),
  conditions: Schema.optionalKey(
    Schema.Array(StatusConditionSchema).annotate({
      description: 'Which conditions caused the current cluster state.',
    }),
  ),
  confidentialNodes: Schema.optionalKey(
    ConfidentialNodesSchema.annotate({
      description:
        'Configuration of Confidential Nodes. All the nodes in the cluster will be Confidential VM once enabled.',
    }),
  ),
  costManagementConfig: Schema.optionalKey(
    CostManagementConfigSchema.annotate({
      description: 'Configuration for the fine-grained cost management feature.',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '[Output only] The time the cluster was created, in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.',
    }),
  ),
  currentMasterVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: '[Output only] The current software version of the master endpoint.',
    }),
  ),
  currentNodeCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        '[Output only] The number of nodes currently in the cluster. Deprecated. Call Kubernetes API directly to retrieve node information.',
      jsonSchemaDeprecated: true,
    }),
  ),
  currentNodeVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "[Output only] Deprecated, use [NodePool.version](https://cloud.google.com/kubernetes-engine/docs/reference/rest/v1beta1/projects.locations.clusters.nodePools) instead. The current version of the node software components. If they are currently at multiple versions because they're in the process of being upgraded, this reflects the minimum version of all nodes.",
      jsonSchemaDeprecated: true,
    }),
  ),
  databaseEncryption: Schema.optionalKey(
    DatabaseEncryptionSchema.annotate({ description: 'Configuration of etcd encryption.' }),
  ),
  defaultMaxPodsConstraint: Schema.optionalKey(
    MaxPodsConstraintSchema.annotate({
      description:
        'The default constraint on the maximum number of pods that can be run simultaneously on a node in the node pool of this cluster. Only honored if cluster created with IP Alias support.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'An optional description of this cluster.' }),
  ),
  enableK8sBetaApis: Schema.optionalKey(
    K8sBetaAPIConfigSchema.annotate({
      description: 'Kubernetes open source beta apis enabled on the cluster. Only beta apis.',
    }),
  ),
  enableKubernetesAlpha: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Kubernetes alpha features are enabled on this cluster. This includes alpha API groups (e.g. v1beta1) and features that may not be production ready in the kubernetes version of the master and nodes. The cluster has no SLA for uptime and master/node upgrades are disabled. Alpha enabled clusters are automatically deleted thirty days after creation.',
    }),
  ),
  enableTpu: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Enable the ability to use Cloud TPUs in this cluster. This field is deprecated, use tpu_config.enabled instead.',
    }),
  ),
  endpoint: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "[Output only] The IP address of this cluster's master endpoint. The endpoint can be accessed from the internet at `https://username:password@endpoint/`. See the `masterAuth` property of this resource for username and password information.",
    }),
  ),
  enterpriseConfig: Schema.optionalKey(
    EnterpriseConfigSchema.annotate({ description: 'GKE Enterprise Configuration.' }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This checksum is computed by the server based on the value of cluster fields, and may be sent on update requests to ensure the client has an up-to-date value before proceeding.',
    }),
  ),
  expireTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '[Output only] The time the cluster will be automatically deleted in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.',
    }),
  ),
  fleet: Schema.optionalKey(
    FleetSchema.annotate({ description: 'Fleet information for the cluster.' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Unique id for the cluster.',
      readOnly: true,
    }),
  ),
  identityServiceConfig: Schema.optionalKey(
    IdentityServiceConfigSchema.annotate({
      description: 'Configuration for Identity Service component.',
    }),
  ),
  initialClusterVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The initial Kubernetes version for this cluster. Valid versions are those found in validMasterVersions returned by getServerConfig. The version can be upgraded over time; such upgrades are reflected in currentMasterVersion and currentNodeVersion. Users may specify either explicit versions offered by Kubernetes Engine or version aliases, which have the following behavior: - "latest": picks the highest valid Kubernetes version - "1.X": picks the highest valid patch+gke.N patch in the 1.X version - "1.X.Y": picks the highest valid gke.N patch in the 1.X.Y version - "1.X.Y-gke.N": picks an explicit Kubernetes version - "","-": picks the default Kubernetes version',
    }),
  ),
  initialNodeCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of nodes to create in this cluster. You must ensure that your Compute Engine [resource quota](https://cloud.google.com/compute/quotas) is sufficient for this number of instances. You must also have available firewall and routes quota. For requests, this field should only be used in lieu of a "node_pool" object, since this configuration (along with the "node_config") will be used to create a "NodePool" object with an auto-generated name. Do not use this and a node_pool at the same time. This field is deprecated, use node_pool.initial_node_count instead.',
      jsonSchemaDeprecated: true,
    }),
  ),
  instanceGroupUrls: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Deprecated. Use node_pools.instance_group_urls.',
      jsonSchemaDeprecated: true,
    }),
  ),
  ipAllocationPolicy: Schema.optionalKey(
    IPAllocationPolicySchema.annotate({ description: 'Configuration for cluster IP allocation.' }),
  ),
  labelFingerprint: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The fingerprint of the set of labels for this cluster.',
    }),
  ),
  legacyAbac: Schema.optionalKey(
    LegacyAbacSchema.annotate({
      description: 'Configuration for the legacy ABAC authorization mode.',
    }),
  ),
  location: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '[Output only] The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/regions-zones/regions-zones#available) or [region](https://cloud.google.com/compute/docs/regions-zones/regions-zones#available) in which the cluster resides.',
    }),
  ),
  locations: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "The list of Google Compute Engine [zones](https://cloud.google.com/compute/docs/zones#available) in which the cluster's nodes should be located. This field provides a default value if [NodePool.Locations](https://cloud.google.com/kubernetes-engine/docs/reference/rest/v1/projects.locations.clusters.nodePools#NodePool.FIELDS.locations) are not specified during node pool creation. Warning: changing cluster locations will update the [NodePool.Locations](https://cloud.google.com/kubernetes-engine/docs/reference/rest/v1/projects.locations.clusters.nodePools#NodePool.FIELDS.locations) of all node pools and will result in nodes being added and/or removed.",
    }),
  ),
  loggingConfig: Schema.optionalKey(
    LoggingConfigSchema.annotate({ description: 'Logging configuration for the cluster.' }),
  ),
  loggingService: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The logging service the cluster should use to write logs. Currently available options: * `logging.googleapis.com/kubernetes` - The Cloud Logging service with a Kubernetes-native resource model * `logging.googleapis.com` - The legacy Cloud Logging service (no longer available as of GKE 1.15). * `none` - no logs will be exported from the cluster. If left as an empty string,`logging.googleapis.com/kubernetes` will be used for GKE 1.14+ or `logging.googleapis.com` for earlier versions.',
    }),
  ),
  maintenancePolicy: Schema.optionalKey(
    MaintenancePolicySchema.annotate({
      description: 'Configure the maintenance policy for this cluster.',
    }),
  ),
  master: Schema.optionalKey(
    MasterSchema.annotate({ description: 'Configuration for master components.' }),
  ),
  masterAuth: Schema.optionalKey(
    MasterAuthSchema.annotate({
      description:
        'The authentication information for accessing the master endpoint. If unspecified, the defaults are used: For clusters before v1.12, if master_auth is unspecified, `username` will be set to "admin", a random password will be generated, and a client certificate will be issued.',
    }),
  ),
  masterAuthorizedNetworksConfig: Schema.optionalKey(
    MasterAuthorizedNetworksConfigSchema.annotate({
      description: 'The configuration options for master authorized networks feature.',
    }),
  ),
  masterIpv4CidrBlock: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The IP prefix in CIDR notation to use for the hosted master network. This prefix will be used for assigning private IP addresses to the master or set of masters, as well as the ILB VIP. This field is deprecated, use private_cluster_config.master_ipv4_cidr_block instead.',
      jsonSchemaDeprecated: true,
    }),
  ),
  meshCertificates: Schema.optionalKey(
    MeshCertificatesSchema.annotate({
      description: 'Configuration for issuance of mTLS keys and certificates to Kubernetes pods.',
    }),
  ),
  monitoringConfig: Schema.optionalKey(
    MonitoringConfigSchema.annotate({ description: 'Monitoring configuration for the cluster.' }),
  ),
  monitoringService: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The monitoring service the cluster should use to write metrics. Currently available options: * "monitoring.googleapis.com/kubernetes" - The Cloud Monitoring service with a Kubernetes-native resource model * `monitoring.googleapis.com` - The legacy Cloud Monitoring service (no longer available as of GKE 1.15). * `none` - No metrics will be exported from the cluster. If left as an empty string,`monitoring.googleapis.com/kubernetes` will be used for GKE 1.14+ or `monitoring.googleapis.com` for earlier versions.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of this cluster. The name must be unique within this project and location (e.g. zone or region), and can be up to 40 characters with the following restrictions: * Lowercase letters, numbers, and hyphens only. * Must start with a letter. * Must end with a number or a letter.',
    }),
  ),
  network: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the Google Compute Engine [network](https://cloud.google.com/compute/docs/networks-and-firewalls#networks) to which the cluster is connected. If left unspecified, the `default` network will be used. On output this shows the network ID instead of the name.',
    }),
  ),
  networkConfig: Schema.optionalKey(
    NetworkConfigSchema.annotate({ description: 'Configuration for cluster networking.' }),
  ),
  networkPolicy: Schema.optionalKey(
    NetworkPolicySchema.annotate({
      description: 'Configuration options for the NetworkPolicy feature.',
    }),
  ),
  nodeConfig: Schema.optionalKey(
    NodeConfigSchema.annotate({
      description:
        'Parameters used in creating the cluster\'s nodes. For requests, this field should only be used in lieu of a "node_pool" object, since this configuration (along with the "initial_node_count") will be used to create a "NodePool" object with an auto-generated name. Do not use this and a node_pool at the same time. For responses, this field will be populated with the node configuration of the first node pool. (For configuration of each node pool, see `node_pool.config`) If unspecified, the defaults are used. This field is deprecated, use node_pool.config instead.',
      jsonSchemaDeprecated: true,
    }),
  ),
  nodeIpv4CidrSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        '[Output only] The size of the address space on each node for hosting containers. This is provisioned from within the `container_ipv4_cidr` range. This field will only be set when cluster is in route-based network mode.',
    }),
  ),
  nodePoolAutoConfig: Schema.optionalKey(
    NodePoolAutoConfigSchema.annotate({
      description:
        'Node pool configs that apply to all auto-provisioned node pools in autopilot clusters and node auto-provisioning enabled clusters.',
    }),
  ),
  nodePoolDefaults: Schema.optionalKey(
    NodePoolDefaultsSchema.annotate({
      description:
        'Default NodePool settings for the entire cluster. These settings are overridden if specified on the specific NodePool object.',
    }),
  ),
  nodePools: Schema.optionalKey(
    Schema.Array(NodePoolSchema).annotate({
      description:
        'The node pools associated with this cluster. This field should not be set if "node_config" or "initial_node_count" are specified.',
    }),
  ),
  notificationConfig: Schema.optionalKey(
    NotificationConfigSchema.annotate({
      description: 'Notification configuration of the cluster.',
    }),
  ),
  parentProductConfig: Schema.optionalKey(
    ParentProductConfigSchema.annotate({
      description:
        'The configuration of the parent product of the cluster. This field is used by Google internal products that are built on top of the GKE cluster and take the ownership of the cluster.',
    }),
  ),
  podSecurityPolicyConfig: Schema.optionalKey(
    PodSecurityPolicyConfigSchema.annotate({
      description: 'Configuration for the PodSecurityPolicy feature.',
    }),
  ),
  privateCluster: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If this is a private cluster setup. Private clusters are clusters that, by default have no external IP addresses on the nodes and where nodes and the master communicate over private IP addresses. This field is deprecated, use private_cluster_config.enable_private_nodes instead.',
      jsonSchemaDeprecated: true,
    }),
  ),
  privateClusterConfig: Schema.optionalKey(
    PrivateClusterConfigSchema.annotate({ description: 'Configuration for private cluster.' }),
  ),
  protectConfig: Schema.optionalKey(
    ProtectConfigSchema.annotate({
      description:
        'Deprecated: Use SecurityPostureConfig instead. Enable/Disable Protect API features for the cluster.',
      jsonSchemaDeprecated: true,
    }),
  ),
  releaseChannel: Schema.optionalKey(
    ReleaseChannelSchema.annotate({
      description:
        'Release channel configuration. If left unspecified on cluster creation and a version is specified, the cluster is enrolled in the most mature release channel where the version is available (first checking STABLE, then REGULAR, and finally RAPID). Otherwise, if no release channel configuration and no version is specified, the cluster is enrolled in the REGULAR channel with its default version.',
    }),
  ),
  resourceLabels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'The resource labels for the cluster to use to annotate any related Google Compute Engine resources.',
    }),
  ),
  resourceUsageExportConfig: Schema.optionalKey(
    ResourceUsageExportConfigSchema.annotate({
      description:
        'Configuration for exporting resource usages. Resource usage export is disabled when this config unspecified.',
    }),
  ),
  securityPostureConfig: Schema.optionalKey(
    SecurityPostureConfigSchema.annotate({
      description: 'Enable/Disable Security Posture API features for the cluster.',
    }),
  ),
  selfLink: Schema.optionalKey(
    Schema.String.annotate({ description: '[Output only] Server-defined URL for the resource.' }),
  ),
  servicesIpv4Cidr: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '[Output only] The IP address range of the Kubernetes services in this cluster, in [CIDR](http://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing) notation (e.g. `1.2.3.4/29`). Service addresses are typically put in the last `/16` from the container CIDR.',
    }),
  ),
  shieldedNodes: Schema.optionalKey(
    ShieldedNodesSchema.annotate({ description: 'Shielded Nodes configuration.' }),
  ),
  status: Schema.optionalKey(
    Schema.Literals([
      'STATUS_UNSPECIFIED',
      'PROVISIONING',
      'RUNNING',
      'RECONCILING',
      'STOPPING',
      'ERROR',
      'DEGRADED',
    ]).annotate({ description: '[Output only] The current status of this cluster.' }),
  ),
  statusMessage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '[Output only] Deprecated. Use conditions instead. Additional information about the current status of this cluster, if available.',
      jsonSchemaDeprecated: true,
    }),
  ),
  subnetwork: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the Google Compute Engine [subnetwork](https://cloud.google.com/compute/docs/subnetworks) to which the cluster is connected. On output this shows the subnetwork ID instead of the name.',
    }),
  ),
  tpuConfig: Schema.optionalKey(
    TpuConfigSchema.annotate({ description: 'Configuration for Cloud TPU support;' }),
  ),
  tpuIpv4CidrBlock: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '[Output only] The IP address range of the Cloud TPUs in this cluster, in [CIDR](http://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing) notation (e.g. `1.2.3.4/29`).',
    }),
  ),
  verticalPodAutoscaling: Schema.optionalKey(
    VerticalPodAutoscalingSchema.annotate({
      description: 'Cluster-level Vertical Pod Autoscaling configuration.',
    }),
  ),
  workloadAltsConfig: Schema.optionalKey(
    WorkloadALTSConfigSchema.annotate({
      description: 'Configuration for direct-path (via ALTS) with workload identity.',
    }),
  ),
  workloadCertificates: Schema.optionalKey(
    WorkloadCertificatesSchema.annotate({
      description: 'Configuration for issuance of mTLS keys and certificates to Kubernetes pods.',
    }),
  ),
  workloadIdentityConfig: Schema.optionalKey(
    WorkloadIdentityConfigSchema.annotate({
      description: 'Configuration for the use of Kubernetes Service Accounts in GCP IAM policies.',
    }),
  ),
  zone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '[Output only] The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field is deprecated, use location instead.',
      jsonSchemaDeprecated: true,
    }),
  ),
}).annotate({ description: 'A Google Kubernetes Engine cluster.' })

export type Cluster = Schema.Schema.Type<typeof ClusterSchema>

export const IntraNodeVisibilityConfigSchema = Schema.Struct({
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Enables intra node visibility for this cluster.' }),
  ),
}).annotate({
  description:
    'IntraNodeVisibilityConfig contains the desired config of the intra-node visibility on this cluster.',
})

export type IntraNodeVisibilityConfig = Schema.Schema.Type<typeof IntraNodeVisibilityConfigSchema>

export const ILBSubsettingConfigSchema = Schema.Struct({
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Enables l4 ILB subsetting for this cluster' }),
  ),
}).annotate({
  description:
    'ILBSubsettingConfig contains the desired config of L4 Internal LoadBalancer subsetting on this cluster.',
})

export type ILBSubsettingConfig = Schema.Schema.Type<typeof ILBSubsettingConfigSchema>

export const ClusterUpdateSchema = Schema.Struct({
  additionalPodRangesConfig: Schema.optionalKey(
    AdditionalPodRangesConfigSchema.annotate({
      description:
        'The additional pod ranges to be added to the cluster. These pod ranges can be used by node pools to allocate pod IPs.',
    }),
  ),
  desiredAddonsConfig: Schema.optionalKey(
    AddonsConfigSchema.annotate({
      description: 'Configurations for the various addons available to run in the cluster.',
    }),
  ),
  desiredAuthenticatorGroupsConfig: Schema.optionalKey(
    AuthenticatorGroupsConfigSchema.annotate({
      description:
        'AuthenticatorGroupsConfig specifies the config for the cluster security groups settings.',
    }),
  ),
  desiredAutopilotWorkloadPolicyConfig: Schema.optionalKey(
    WorkloadPolicyConfigSchema.annotate({
      description: 'The desired workload policy configuration for the autopilot cluster.',
    }),
  ),
  desiredBinaryAuthorization: Schema.optionalKey(
    BinaryAuthorizationSchema.annotate({
      description: 'The desired configuration options for the Binary Authorization feature.',
    }),
  ),
  desiredClusterAutoscaling: Schema.optionalKey(
    ClusterAutoscalingSchema.annotate({ description: 'Cluster-level autoscaling configuration.' }),
  ),
  desiredClusterTelemetry: Schema.optionalKey(
    ClusterTelemetrySchema.annotate({
      description: 'The desired telemetry integration for the cluster.',
    }),
  ),
  desiredCostManagementConfig: Schema.optionalKey(
    CostManagementConfigSchema.annotate({
      description: 'The desired configuration for the fine-grained cost management feature.',
    }),
  ),
  desiredDatabaseEncryption: Schema.optionalKey(
    DatabaseEncryptionSchema.annotate({ description: 'Configuration of etcd encryption.' }),
  ),
  desiredDatapathProvider: Schema.optionalKey(
    Schema.Literals([
      'DATAPATH_PROVIDER_UNSPECIFIED',
      'LEGACY_DATAPATH',
      'ADVANCED_DATAPATH',
    ]).annotate({ description: 'The desired datapath provider for the cluster.' }),
  ),
  desiredDefaultSnatStatus: Schema.optionalKey(
    DefaultSnatStatusSchema.annotate({
      description: 'The desired status of whether to disable default sNAT for this cluster.',
    }),
  ),
  desiredDnsConfig: Schema.optionalKey(
    DNSConfigSchema.annotate({
      description: 'DNSConfig contains clusterDNS config for this cluster.',
    }),
  ),
  desiredEnableFqdnNetworkPolicy: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Enable/Disable FQDN Network Policy for the cluster.' }),
  ),
  desiredEnablePrivateEndpoint: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Enable/Disable private endpoint for the cluster's master.",
    }),
  ),
  desiredFleet: Schema.optionalKey(
    FleetSchema.annotate({ description: 'The desired fleet configuration for the cluster.' }),
  ),
  desiredGatewayApiConfig: Schema.optionalKey(
    GatewayAPIConfigSchema.annotate({
      description: 'The desired config of Gateway API on this cluster.',
    }),
  ),
  desiredGcfsConfig: Schema.optionalKey(
    GcfsConfigSchema.annotate({ description: 'The desired GCFS config for the cluster.' }),
  ),
  desiredHostMaintenancePolicy: Schema.optionalKey(
    HostMaintenancePolicySchema.annotate({
      description:
        'HostMaintenancePolicy contains the desired maintenance policy for the Google Compute Engine hosts.',
    }),
  ),
  desiredIdentityServiceConfig: Schema.optionalKey(
    IdentityServiceConfigSchema.annotate({
      description: 'The desired Identity Service component configuration.',
    }),
  ),
  desiredImageType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The desired image type for the node pool. NOTE: Set the "desired_node_pool" field as well.',
    }),
  ),
  desiredInTransitEncryptionConfig: Schema.optionalKey(
    Schema.Literals([
      'IN_TRANSIT_ENCRYPTION_CONFIG_UNSPECIFIED',
      'IN_TRANSIT_ENCRYPTION_DISABLED',
      'IN_TRANSIT_ENCRYPTION_INTER_NODE_TRANSPARENT',
    ]).annotate({ description: 'Specify the details of in-transit encryption.' }),
  ),
  desiredIntraNodeVisibilityConfig: Schema.optionalKey(
    IntraNodeVisibilityConfigSchema.annotate({
      description: 'The desired config of Intra-node visibility.',
    }),
  ),
  desiredK8sBetaApis: Schema.optionalKey(
    K8sBetaAPIConfigSchema.annotate({ description: 'Beta APIs enabled for cluster.' }),
  ),
  desiredL4ilbSubsettingConfig: Schema.optionalKey(
    ILBSubsettingConfigSchema.annotate({
      description: 'The desired L4 Internal Load Balancer Subsetting configuration.',
    }),
  ),
  desiredLocations: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "The desired list of Google Compute Engine [zones](https://cloud.google.com/compute/docs/zones#available) in which the cluster's nodes should be located. This list must always include the cluster's primary zone. Warning: changing cluster locations will update the locations of all node pools and will result in nodes being added and/or removed.",
    }),
  ),
  desiredLoggingConfig: Schema.optionalKey(
    LoggingConfigSchema.annotate({ description: 'The desired logging configuration.' }),
  ),
  desiredLoggingService: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The logging service the cluster should use to write logs. Currently available options: * `logging.googleapis.com/kubernetes` - The Cloud Logging service with a Kubernetes-native resource model * `logging.googleapis.com` - The legacy Cloud Logging service (no longer available as of GKE 1.15). * `none` - no logs will be exported from the cluster. If left as an empty string,`logging.googleapis.com/kubernetes` will be used for GKE 1.14+ or `logging.googleapis.com` for earlier versions.',
    }),
  ),
  desiredMaster: Schema.optionalKey(
    MasterSchema.annotate({ description: 'Configuration for master components.' }),
  ),
  desiredMasterAuthorizedNetworksConfig: Schema.optionalKey(
    MasterAuthorizedNetworksConfigSchema.annotate({
      description: 'The desired configuration options for master authorized networks feature.',
    }),
  ),
  desiredMasterVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Kubernetes version to change the master to. The only valid value is the latest supported version. Users may specify either explicit versions offered by Kubernetes Engine or version aliases, which have the following behavior: - "latest": picks the highest valid Kubernetes version - "1.X": picks the highest valid patch+gke.N patch in the 1.X version - "1.X.Y": picks the highest valid gke.N patch in the 1.X.Y version - "1.X.Y-gke.N": picks an explicit Kubernetes version - "-": picks the default Kubernetes version',
    }),
  ),
  desiredMeshCertificates: Schema.optionalKey(
    MeshCertificatesSchema.annotate({
      description: 'Configuration for issuance of mTLS keys and certificates to Kubernetes pods.',
    }),
  ),
  desiredMonitoringConfig: Schema.optionalKey(
    MonitoringConfigSchema.annotate({ description: 'The desired monitoring configuration.' }),
  ),
  desiredMonitoringService: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The monitoring service the cluster should use to write metrics. Currently available options: * "monitoring.googleapis.com/kubernetes" - The Cloud Monitoring service with a Kubernetes-native resource model * `monitoring.googleapis.com` - The legacy Cloud Monitoring service (no longer available as of GKE 1.15). * `none` - No metrics will be exported from the cluster. If left as an empty string,`monitoring.googleapis.com/kubernetes` will be used for GKE 1.14+ or `monitoring.googleapis.com` for earlier versions.',
    }),
  ),
  desiredNetworkPerformanceConfig: Schema.optionalKey(
    ClusterNetworkPerformanceConfigSchema.annotate({
      description: 'The desired network performance config.',
    }),
  ),
  desiredNodePoolAutoConfigNetworkTags: Schema.optionalKey(
    NetworkTagsSchema.annotate({
      description:
        'The desired network tags that apply to all auto-provisioned node pools in autopilot clusters and node auto-provisioning enabled clusters.',
    }),
  ),
  desiredNodePoolAutoConfigResourceManagerTags: Schema.optionalKey(
    ResourceManagerTagsSchema.annotate({
      description:
        'The desired resource manager tags that apply to all auto-provisioned node pools in autopilot clusters and node auto-provisioning enabled clusters.',
    }),
  ),
  desiredNodePoolAutoscaling: Schema.optionalKey(
    NodePoolAutoscalingSchema.annotate({
      description:
        'Autoscaler configuration for the node pool specified in desired_node_pool_id. If there is only one pool in the cluster and desired_node_pool_id is not provided then the change applies to that single node pool.',
    }),
  ),
  desiredNodePoolId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The node pool to be upgraded. This field is mandatory if "desired_node_version", "desired_image_family", "desired_node_pool_autoscaling", or "desired_workload_metadata_config" is specified and there is more than one node pool on the cluster.',
    }),
  ),
  desiredNodePoolLoggingConfig: Schema.optionalKey(
    NodePoolLoggingConfigSchema.annotate({
      description: 'The desired node pool logging configuration defaults for the cluster.',
    }),
  ),
  desiredNodeVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Kubernetes version to change the nodes to (typically an upgrade). Users may specify either explicit versions offered by Kubernetes Engine or version aliases, which have the following behavior: - "latest": picks the highest valid Kubernetes version - "1.X": picks the highest valid patch+gke.N patch in the 1.X version - "1.X.Y": picks the highest valid gke.N patch in the 1.X.Y version - "1.X.Y-gke.N": picks an explicit Kubernetes version - "-": picks the Kubernetes master version',
    }),
  ),
  desiredNotificationConfig: Schema.optionalKey(
    NotificationConfigSchema.annotate({ description: 'The desired notification configuration.' }),
  ),
  desiredParentProductConfig: Schema.optionalKey(
    ParentProductConfigSchema.annotate({
      description: 'The desired parent product config for the cluster.',
    }),
  ),
  desiredPodSecurityPolicyConfig: Schema.optionalKey(
    PodSecurityPolicyConfigSchema.annotate({
      description: 'The desired configuration options for the PodSecurityPolicy feature.',
    }),
  ),
  desiredPrivateClusterConfig: Schema.optionalKey(
    PrivateClusterConfigSchema.annotate({
      description: 'The desired private cluster configuration.',
    }),
  ),
  desiredPrivateIpv6GoogleAccess: Schema.optionalKey(
    Schema.Literals([
      'PRIVATE_IPV6_GOOGLE_ACCESS_UNSPECIFIED',
      'PRIVATE_IPV6_GOOGLE_ACCESS_DISABLED',
      'PRIVATE_IPV6_GOOGLE_ACCESS_TO_GOOGLE',
      'PRIVATE_IPV6_GOOGLE_ACCESS_BIDIRECTIONAL',
    ]).annotate({ description: 'The desired state of IPv6 connectivity to Google Services.' }),
  ),
  desiredProtectConfig: Schema.optionalKey(
    ProtectConfigSchema.annotate({
      description:
        'Deprecated: Use DesiredSecurityPostureConfig instead. Enable/Disable Protect API features for the cluster.',
      jsonSchemaDeprecated: true,
    }),
  ),
  desiredReleaseChannel: Schema.optionalKey(
    ReleaseChannelSchema.annotate({ description: 'The desired release channel configuration.' }),
  ),
  desiredResourceUsageExportConfig: Schema.optionalKey(
    ResourceUsageExportConfigSchema.annotate({
      description: 'The desired configuration for exporting resource usage.',
    }),
  ),
  desiredSecurityPostureConfig: Schema.optionalKey(
    SecurityPostureConfigSchema.annotate({
      description: 'Enable/Disable Security Posture API features for the cluster.',
    }),
  ),
  desiredServiceExternalIpsConfig: Schema.optionalKey(
    ServiceExternalIPsConfigSchema.annotate({
      description:
        'ServiceExternalIPsConfig specifies the config for the use of Services with ExternalIPs field.',
    }),
  ),
  desiredShieldedNodes: Schema.optionalKey(
    ShieldedNodesSchema.annotate({ description: 'Configuration for Shielded Nodes.' }),
  ),
  desiredStackType: Schema.optionalKey(
    Schema.Literals(['STACK_TYPE_UNSPECIFIED', 'IPV4', 'IPV4_IPV6']).annotate({
      description:
        'The desired stack type of the cluster. If a stack type is provided and does not match the current stack type of the cluster, update will attempt to change the stack type to the new type.',
    }),
  ),
  desiredTpuConfig: Schema.optionalKey(
    TpuConfigSchema.annotate({ description: 'The desired Cloud TPU configuration.' }),
  ),
  desiredVerticalPodAutoscaling: Schema.optionalKey(
    VerticalPodAutoscalingSchema.annotate({
      description: 'Cluster-level Vertical Pod Autoscaling configuration.',
    }),
  ),
  desiredWorkloadAltsConfig: Schema.optionalKey(
    WorkloadALTSConfigSchema.annotate({
      description: 'Configuration for direct-path (via ALTS) with workload identity.',
    }),
  ),
  desiredWorkloadCertificates: Schema.optionalKey(
    WorkloadCertificatesSchema.annotate({
      description: 'Configuration for issuance of mTLS keys and certificates to Kubernetes pods.',
    }),
  ),
  desiredWorkloadIdentityConfig: Schema.optionalKey(
    WorkloadIdentityConfigSchema.annotate({ description: 'Configuration for Workload Identity.' }),
  ),
  enableK8sBetaApis: Schema.optionalKey(
    K8sBetaAPIConfigSchema.annotate({
      description: 'Kubernetes open source beta apis enabled on the cluster. Only beta apis',
    }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The current etag of the cluster. If an etag is provided and does not match the current etag of the cluster, update will be blocked and an ABORTED error will be returned.',
    }),
  ),
  removedAdditionalPodRangesConfig: Schema.optionalKey(
    AdditionalPodRangesConfigSchema.annotate({
      description:
        "The additional pod ranges that are to be removed from the cluster. The pod ranges specified here must have been specified earlier in the 'additional_pod_ranges_config' argument.",
    }),
  ),
}).annotate({
  description:
    'ClusterUpdate describes an update to the cluster. Exactly one update can be applied to a cluster with each request, so at most one field can be provided.',
})

export type ClusterUpdate = Schema.Schema.Type<typeof ClusterUpdateSchema>

export const CompleteIPRotationRequestSchema = Schema.Struct({
  clusterId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Deprecated. The name of the cluster. This field has been deprecated and replaced by the name field.',
      jsonSchemaDeprecated: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name (project, location, cluster name) of the cluster to complete IP rotation. Specified in the format `projects/*/locations/*/clusters/*`.',
    }),
  ),
  projectId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
      jsonSchemaDeprecated: true,
    }),
  ),
  zone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
      jsonSchemaDeprecated: true,
    }),
  ),
}).annotate({
  description: 'CompleteIPRotationRequest moves the cluster master back into single-IP mode.',
})

export type CompleteIPRotationRequest = Schema.Schema.Type<typeof CompleteIPRotationRequestSchema>

export const CompleteNodePoolUpgradeRequestSchema = Schema.Struct({}).annotate({
  description:
    'CompleteNodePoolUpgradeRequest sets the name of target node pool to complete upgrade.',
})

export type CompleteNodePoolUpgradeRequest = Schema.Schema.Type<
  typeof CompleteNodePoolUpgradeRequestSchema
>

export const CreateClusterRequestSchema = Schema.Struct({
  cluster: Schema.optionalKey(
    ClusterSchema.annotate({
      description:
        'Required. A [cluster resource](https://cloud.google.com/container-engine/reference/rest/v1beta1/projects.locations.clusters)',
    }),
  ),
  parent: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The parent (project and location) where the cluster will be created. Specified in the format `projects/*/locations/*`.',
    }),
  ),
  projectId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the parent field.',
      jsonSchemaDeprecated: true,
    }),
  ),
  zone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the parent field.',
      jsonSchemaDeprecated: true,
    }),
  ),
}).annotate({ description: 'CreateClusterRequest creates a cluster.' })

export type CreateClusterRequest = Schema.Schema.Type<typeof CreateClusterRequestSchema>

export const CreateNodePoolRequestSchema = Schema.Struct({
  clusterId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Deprecated. The name of the cluster. This field has been deprecated and replaced by the parent field.',
      jsonSchemaDeprecated: true,
    }),
  ),
  nodePool: Schema.optionalKey(
    NodePoolSchema.annotate({ description: 'Required. The node pool to create.' }),
  ),
  parent: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The parent (project, location, cluster name) where the node pool will be created. Specified in the format `projects/*/locations/*/clusters/*`.',
    }),
  ),
  projectId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the parent field.',
      jsonSchemaDeprecated: true,
    }),
  ),
  zone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the parent field.',
      jsonSchemaDeprecated: true,
    }),
  ),
}).annotate({ description: 'CreateNodePoolRequest creates a node pool for a cluster.' })

export type CreateNodePoolRequest = Schema.Schema.Type<typeof CreateNodePoolRequestSchema>

export const DateSchema = Schema.Struct({
  day: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
    }),
  ),
  month: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
    }),
  ),
  year: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
    }),
  ),
}).annotate({
  description:
    'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
})

export type Date = Schema.Schema.Type<typeof DateSchema>

export const EmptySchema = Schema.Struct({}).annotate({
  description:
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
})

export type Empty = Schema.Schema.Type<typeof EmptySchema>

export const HttpCacheControlResponseHeaderSchema = Schema.Struct({
  age: Schema.optionalKey(
    Schema.String.annotate({
      description: '14.6 response cache age, in seconds since the response is generated',
    }),
  ),
  directive: Schema.optionalKey(
    Schema.String.annotate({ description: '14.9 request and response directives' }),
  ),
  expires: Schema.optionalKey(
    Schema.String.annotate({
      description: '14.21 response cache expires, in RFC 1123 date format',
    }),
  ),
}).annotate({ description: 'RFC-2616: cache control support' })

export type HttpCacheControlResponseHeader = Schema.Schema.Type<
  typeof HttpCacheControlResponseHeaderSchema
>

export const JwkSchema = Schema.Struct({
  alg: Schema.optionalKey(Schema.String.annotate({ description: 'Algorithm.' })),
  crv: Schema.optionalKey(Schema.String.annotate({ description: 'Used for ECDSA keys.' })),
  e: Schema.optionalKey(Schema.String.annotate({ description: 'Used for RSA keys.' })),
  kid: Schema.optionalKey(Schema.String.annotate({ description: 'Key ID.' })),
  kty: Schema.optionalKey(Schema.String.annotate({ description: 'Key Type.' })),
  n: Schema.optionalKey(Schema.String.annotate({ description: 'Used for RSA keys.' })),
  use: Schema.optionalKey(
    Schema.String.annotate({ description: 'Permitted uses for the public keys.' }),
  ),
  x: Schema.optionalKey(Schema.String.annotate({ description: 'Used for ECDSA keys.' })),
  y: Schema.optionalKey(Schema.String.annotate({ description: 'Used for ECDSA keys.' })),
}).annotate({ description: 'Jwk is a JSON Web Key as specified in RFC 7517' })

export type Jwk = Schema.Schema.Type<typeof JwkSchema>

export const GetJSONWebKeysResponseSchema = Schema.Struct({
  cacheHeader: Schema.optionalKey(
    HttpCacheControlResponseHeaderSchema.annotate({
      description:
        'OnePlatform automatically extracts this field and uses it to set the HTTP Cache-Control header.',
    }),
  ),
  keys: Schema.optionalKey(
    Schema.Array(JwkSchema).annotate({
      description: 'The public component of the keys used by the cluster to sign token requests.',
    }),
  ),
}).annotate({
  description: 'GetJSONWebKeysResponse is a valid JSON Web Key Set as specififed in rfc 7517',
})

export type GetJSONWebKeysResponse = Schema.Schema.Type<typeof GetJSONWebKeysResponseSchema>

export const GetOpenIDConfigResponseSchema = Schema.Struct({
  cacheHeader: Schema.optionalKey(
    HttpCacheControlResponseHeaderSchema.annotate({
      description:
        'OnePlatform automatically extracts this field and uses it to set the HTTP Cache-Control header.',
    }),
  ),
  claims_supported: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Supported claims.' }),
  ),
  grant_types: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Supported grant types.' }),
  ),
  id_token_signing_alg_values_supported: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'supported ID Token signing Algorithms.' }),
  ),
  issuer: Schema.optionalKey(Schema.String.annotate({ description: 'OIDC Issuer.' })),
  jwks_uri: Schema.optionalKey(Schema.String.annotate({ description: 'JSON Web Key uri.' })),
  response_types_supported: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Supported response types.' }),
  ),
  subject_types_supported: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Supported subject types.' }),
  ),
}).annotate({
  description:
    'GetOpenIDConfigResponse is an OIDC discovery document for the cluster. See the OpenID Connect Discovery 1.0 specification for details.',
})

export type GetOpenIDConfigResponse = Schema.Schema.Type<typeof GetOpenIDConfigResponseSchema>

export const ListClustersResponseSchema = Schema.Struct({
  clusters: Schema.optionalKey(
    Schema.Array(ClusterSchema).annotate({
      description: 'A list of clusters in the project in the specified zone, or across all ones.',
    }),
  ),
  missingZones: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'If any zones are listed here, the list of clusters returned may be missing those zones.',
    }),
  ),
}).annotate({ description: 'ListClustersResponse is the result of ListClustersRequest.' })

export type ListClustersResponse = Schema.Schema.Type<typeof ListClustersResponseSchema>

export const LocationSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Contains the name of the resource requested. Specified in the format `projects/*/locations/*`.',
    }),
  ),
  recommended: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the location is recommended for GKE cluster scheduling.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['LOCATION_TYPE_UNSPECIFIED', 'ZONE', 'REGION']).annotate({
      description: 'Contains the type of location this Location is for. Regional or Zonal.',
    }),
  ),
}).annotate({
  description:
    'Location returns the location name, and if the location is recommended for GKE cluster scheduling.',
})

export type Location = Schema.Schema.Type<typeof LocationSchema>

export const ListLocationsResponseSchema = Schema.Struct({
  locations: Schema.optionalKey(
    Schema.Array(LocationSchema).annotate({ description: 'A full list of GKE locations.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Only return ListLocationsResponse that occur after the page_token. This value should be populated from the ListLocationsResponse.next_page_token if that response token was set (which happens when listing more Locations than fit in a single ListLocationsResponse).',
    }),
  ),
}).annotate({
  description:
    'ListLocationsResponse returns the list of all GKE locations and their recommendation state.',
})

export type ListLocationsResponse = Schema.Schema.Type<typeof ListLocationsResponseSchema>

export const ListNodePoolsResponseSchema = Schema.Struct({
  nodePools: Schema.optionalKey(
    Schema.Array(NodePoolSchema).annotate({ description: 'A list of node pools for a cluster.' }),
  ),
}).annotate({ description: 'ListNodePoolsResponse is the result of ListNodePoolsRequest.' })

export type ListNodePoolsResponse = Schema.Schema.Type<typeof ListNodePoolsResponseSchema>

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
    'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
})

export type Status = Schema.Schema.Type<typeof StatusSchema>

export const MetricSchema = Schema.Struct({
  doubleValue: Schema.optionalKey(
    Schema.Number.annotate({ description: 'For metrics with floating point value.' }),
  ),
  intValue: Schema.optionalKey(
    Schema.String.annotate({ description: 'For metrics with integer value.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. Metric name, e.g., "nodes total", "percent done".',
    }),
  ),
  stringValue: Schema.optionalKey(
    Schema.String.annotate({
      description: 'For metrics with custom values (ratios, visual progress, etc.).',
    }),
  ),
}).annotate({ description: 'Progress metric is (string, int|float|string) pair.' })

export type Metric = Schema.Schema.Type<typeof MetricSchema>

type OperationProgressType = {
  metrics?: readonly Schema.Schema.Type<typeof MetricSchema>[]
  name?: string
  stages?: readonly OperationProgressType[]
  status?: 'STATUS_UNSPECIFIED' | 'PENDING' | 'RUNNING' | 'DONE' | 'ABORTING'
}

export const OperationProgressSchema: Schema.Codec<OperationProgressType, unknown> = Schema.Struct({
  metrics: Schema.optionalKey(
    Schema.Array(MetricSchema).annotate({
      description:
        'Progress metric bundle, for example: metrics: [{name: "nodes done", int_value: 15}, {name: "nodes total", int_value: 32}] or metrics: [{name: "progress", double_value: 0.56}, {name: "progress scale", double_value: 1.0}]',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A non-parameterized string describing an operation stage. Unset for single-stage operations.',
    }),
  ),
  stages: Schema.optionalKey(
    Schema.Array(Schema.suspend(() => OperationProgressSchema)).annotate({
      description: 'Substages of an operation or a stage.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['STATUS_UNSPECIFIED', 'PENDING', 'RUNNING', 'DONE', 'ABORTING']).annotate({
      description: 'Status of an operation stage. Unset for single-stage operations.',
    }),
  ),
}).annotate({ description: 'Information about operation (or operation stage) progress.' })

export type OperationProgress = Schema.Schema.Type<typeof OperationProgressSchema>

export const OperationSchema = Schema.Struct({
  clusterConditions: Schema.optionalKey(
    Schema.Array(StatusConditionSchema).annotate({
      description:
        'Which conditions caused the current cluster state. Deprecated. Use field error instead.',
      jsonSchemaDeprecated: true,
    }),
  ),
  detail: Schema.optionalKey(
    Schema.String.annotate({ description: 'Detailed operation progress, if available.' }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '[Output only] The time the operation completed, in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.',
    }),
  ),
  error: Schema.optionalKey(
    StatusSchema.annotate({ description: 'The error result of the operation in case of failure.' }),
  ),
  location: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '[Output only] The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/regions-zones/regions-zones#available) or [region](https://cloud.google.com/compute/docs/regions-zones/regions-zones#available) in which the cluster resides.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The server-assigned ID for the operation.' }),
  ),
  nodepoolConditions: Schema.optionalKey(
    Schema.Array(StatusConditionSchema).annotate({
      description:
        'Which conditions caused the current node pool state. Deprecated. Use field error instead.',
      jsonSchemaDeprecated: true,
    }),
  ),
  operationType: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'The operation type.' }),
  ),
  progress: Schema.optionalKey(
    OperationProgressSchema.annotate({
      description: 'Output only. [Output only] Progress information for an operation.',
      readOnly: true,
    }),
  ),
  selfLink: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Server-defined URI for the operation. Example: `https://container.googleapis.com/v1alpha1/projects/123/locations/us-central1/operations/operation-123`.',
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '[Output only] The time the operation started, in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['STATUS_UNSPECIFIED', 'PENDING', 'RUNNING', 'DONE', 'ABORTING']).annotate({
      description: 'The current status of the operation.',
    }),
  ),
  statusMessage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. If an error has occurred, a textual description of the error. Deprecated. Use field error instead.',
      jsonSchemaDeprecated: true,
      readOnly: true,
    }),
  ),
  targetLink: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Server-defined URI for the target of the operation. The format of this is a URI to the resource being modified (such as a cluster, node pool, or node). For node pool repairs, there may be multiple nodes being repaired, but only one will be the target. Examples: - ## `https://container.googleapis.com/v1/projects/123/locations/us-central1/clusters/my-cluster` ## `https://container.googleapis.com/v1/projects/123/zones/us-central1-c/clusters/my-cluster/nodePools/my-np` `https://container.googleapis.com/v1/projects/123/zones/us-central1-c/clusters/my-cluster/nodePools/my-np/node/my-node`',
    }),
  ),
  zone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the operation is taking place. This field is deprecated, use location instead.',
      jsonSchemaDeprecated: true,
    }),
  ),
}).annotate({
  description:
    'This operation resource represents operations that may have happened or are happening on the cluster. All fields are output only.',
})

export type Operation = Schema.Schema.Type<typeof OperationSchema>

export const ListOperationsResponseSchema = Schema.Struct({
  missingZones: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'If any zones are listed here, the list of operations returned may be missing the operations from those zones.',
    }),
  ),
  operations: Schema.optionalKey(
    Schema.Array(OperationSchema).annotate({
      description: 'A list of operations in the project in the specified zone.',
    }),
  ),
}).annotate({ description: 'ListOperationsResponse is the result of ListOperationsRequest.' })

export type ListOperationsResponse = Schema.Schema.Type<typeof ListOperationsResponseSchema>

export const UsableSubnetworkSecondaryRangeSchema = Schema.Struct({
  ipCidrRange: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The range of IP addresses belonging to this subnetwork secondary range.',
    }),
  ),
  rangeName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name associated with this subnetwork secondary range, used when adding an alias IP range to a VM instance.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals([
      'UNKNOWN',
      'UNUSED',
      'IN_USE_SERVICE',
      'IN_USE_SHAREABLE_POD',
      'IN_USE_MANAGED_POD',
    ]).annotate({
      description: 'This field is to determine the status of the secondary range programmably.',
    }),
  ),
}).annotate({ description: 'Secondary IP range of a usable subnetwork.' })

export type UsableSubnetworkSecondaryRange = Schema.Schema.Type<
  typeof UsableSubnetworkSecondaryRangeSchema
>

export const UsableSubnetworkSchema = Schema.Struct({
  ipCidrRange: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The range of internal addresses that are owned by this subnetwork.',
    }),
  ),
  network: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Network Name. Example: projects/my-project/global/networks/my-network',
    }),
  ),
  secondaryIpRanges: Schema.optionalKey(
    Schema.Array(UsableSubnetworkSecondaryRangeSchema).annotate({
      description: 'Secondary IP ranges.',
    }),
  ),
  statusMessage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A human readable status message representing the reasons for cases where the caller cannot use the secondary ranges under the subnet. For example if the secondary_ip_ranges is empty due to a permission issue, an insufficient permission message will be given by status_message.',
    }),
  ),
  subnetwork: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Subnetwork Name. Example: projects/my-project/regions/us-central1/subnetworks/my-subnet',
    }),
  ),
}).annotate({
  description:
    'UsableSubnetwork resource returns the subnetwork name, its associated network and the primary CIDR range.',
})

export type UsableSubnetwork = Schema.Schema.Type<typeof UsableSubnetworkSchema>

export const ListUsableSubnetworksResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This token allows you to get the next page of results for list requests. If the number of results is larger than `page_size`, use the `next_page_token` as a value for the query parameter `page_token` in the next request. The value will become empty when there are no more pages.',
    }),
  ),
  subnetworks: Schema.optionalKey(
    Schema.Array(UsableSubnetworkSchema).annotate({
      description: 'A list of usable subnetworks in the specified network project.',
    }),
  ),
}).annotate({
  description: 'ListUsableSubnetworksResponse is the response of ListUsableSubnetworksRequest.',
})

export type ListUsableSubnetworksResponse = Schema.Schema.Type<
  typeof ListUsableSubnetworksResponseSchema
>

export const NodeLabelsSchema = Schema.Struct({
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Map of node label keys and node label values.',
    }),
  ),
}).annotate({
  description:
    'Collection of node-level [Kubernetes labels](https://kubernetes.io/docs/concepts/overview/working-with-objects/labels).',
})

export type NodeLabels = Schema.Schema.Type<typeof NodeLabelsSchema>

export const NodeTaintsSchema = Schema.Struct({
  taints: Schema.optionalKey(
    Schema.Array(NodeTaintSchema).annotate({ description: 'List of node taints.' }),
  ),
}).annotate({
  description:
    'Collection of Kubernetes [node taints](https://kubernetes.io/docs/concepts/configuration/taint-and-toleration).',
})

export type NodeTaints = Schema.Schema.Type<typeof NodeTaintsSchema>

export const ReleaseChannelConfigSchema = Schema.Struct({
  availableVersions: Schema.optionalKey(
    Schema.Array(AvailableVersionSchema).annotate({
      description:
        'Deprecated. This field has been deprecated and replaced with the valid_versions field.',
      jsonSchemaDeprecated: true,
    }),
  ),
  channel: Schema.optionalKey(
    Schema.Literals(['UNSPECIFIED', 'RAPID', 'REGULAR', 'STABLE']).annotate({
      description: 'The release channel this configuration applies to.',
    }),
  ),
  defaultVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The default version for newly created clusters on the channel.',
    }),
  ),
  validVersions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of valid versions for the channel.',
    }),
  ),
}).annotate({ description: 'ReleaseChannelConfig exposes configuration for a release channel.' })

export type ReleaseChannelConfig = Schema.Schema.Type<typeof ReleaseChannelConfigSchema>

export const ResourceLabelsSchema = Schema.Struct({
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Map of node label keys and node label values.',
    }),
  ),
}).annotate({
  description:
    'Collection of [GCP labels](https://cloud.google.com/resource-manager/docs/creating-managing-labels).',
})

export type ResourceLabels = Schema.Schema.Type<typeof ResourceLabelsSchema>

export const RollbackNodePoolUpgradeRequestSchema = Schema.Struct({
  clusterId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Deprecated. The name of the cluster to rollback. This field has been deprecated and replaced by the name field.',
      jsonSchemaDeprecated: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name (project, location, cluster, node pool id) of the node poll to rollback upgrade. Specified in the format `projects/*/locations/*/clusters/*/nodePools/*`.',
    }),
  ),
  nodePoolId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Deprecated. The name of the node pool to rollback. This field has been deprecated and replaced by the name field.',
      jsonSchemaDeprecated: true,
    }),
  ),
  projectId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
      jsonSchemaDeprecated: true,
    }),
  ),
  respectPdb: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Option for rollback to ignore the PodDisruptionBudget. Default value is false.',
    }),
  ),
  zone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
      jsonSchemaDeprecated: true,
    }),
  ),
}).annotate({
  description:
    'RollbackNodePoolUpgradeRequest rollbacks the previously Aborted or Failed NodePool upgrade. This will be an no-op if the last upgrade successfully completed.',
})

export type RollbackNodePoolUpgradeRequest = Schema.Schema.Type<
  typeof RollbackNodePoolUpgradeRequestSchema
>

export const SecurityBulletinEventSchema = Schema.Struct({
  affectedSupportedMinors: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The GKE minor versions affected by this vulnerability.',
    }),
  ),
  briefDescription: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A brief description of the bulletin. See the bulletin pointed to by the bulletin_uri field for an expanded description.',
    }),
  ),
  bulletinId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the bulletin corresponding to the vulnerability.',
    }),
  ),
  bulletinUri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URI link to the bulletin on the website for more information.',
    }),
  ),
  cveIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The CVEs associated with this bulletin.',
    }),
  ),
  manualStepsRequired: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If this field is specified, it means there are manual steps that the user must take to make their clusters safe.',
    }),
  ),
  patchedVersions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The GKE versions where this vulnerability is patched.',
    }),
  ),
  resourceTypeAffected: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource type (node/control plane) that has the vulnerability. Multiple notifications (1 notification per resource type) will be sent for a vulnerability that affects > 1 resource type.',
    }),
  ),
  severity: Schema.optionalKey(
    Schema.String.annotate({ description: 'The severity of this bulletin as it relates to GKE.' }),
  ),
  suggestedUpgradeTarget: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "This represents a version selected from the patched_versions field that the cluster receiving this notification should most likely want to upgrade to based on its current version. Note that if this notification is being received by a given cluster, it means that this version is currently available as an upgrade target in that cluster's location.",
    }),
  ),
}).annotate({
  description:
    'SecurityBulletinEvent is a notification sent to customers when a security bulletin has been posted that they are vulnerable to.',
})

export type SecurityBulletinEvent = Schema.Schema.Type<typeof SecurityBulletinEventSchema>

export const WindowsVersionSchema = Schema.Struct({
  imageType: Schema.optionalKey(
    Schema.String.annotate({ description: 'Windows server image type' }),
  ),
  osVersion: Schema.optionalKey(
    Schema.String.annotate({ description: 'Windows server build number' }),
  ),
  supportEndDate: Schema.optionalKey(
    DateSchema.annotate({ description: 'Mainstream support end date' }),
  ),
}).annotate({ description: 'Windows server version.' })

export type WindowsVersion = Schema.Schema.Type<typeof WindowsVersionSchema>

export const WindowsVersionsSchema = Schema.Struct({
  windowsVersions: Schema.optionalKey(
    Schema.Array(WindowsVersionSchema).annotate({
      description: 'List of Windows server versions.',
    }),
  ),
}).annotate({ description: 'Windows server versions.' })

export type WindowsVersions = Schema.Schema.Type<typeof WindowsVersionsSchema>

export const ServerConfigSchema = Schema.Struct({
  channels: Schema.optionalKey(
    Schema.Array(ReleaseChannelConfigSchema).annotate({
      description: 'List of release channel configurations.',
    }),
  ),
  defaultClusterVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Version of Kubernetes the service deploys by default.',
    }),
  ),
  defaultImageType: Schema.optionalKey(
    Schema.String.annotate({ description: 'Default image type.' }),
  ),
  validImageTypes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'List of valid image types.' }),
  ),
  validMasterVersions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of valid master versions, in descending order.',
    }),
  ),
  validNodeVersions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of valid node upgrade target versions, in descending order.',
    }),
  ),
  windowsVersionMaps: Schema.optionalKey(
    Schema.Record(Schema.String, WindowsVersionsSchema).annotate({
      description: 'Maps of Kubernetes version and supported Windows server versions.',
    }),
  ),
}).annotate({ description: 'Kubernetes Engine service configuration.' })

export type ServerConfig = Schema.Schema.Type<typeof ServerConfigSchema>

export const SetAddonsConfigRequestSchema = Schema.Struct({
  addonsConfig: Schema.optionalKey(
    AddonsConfigSchema.annotate({
      description:
        'Required. The desired configurations for the various addons available to run in the cluster.',
    }),
  ),
  clusterId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Deprecated. The name of the cluster to upgrade. This field has been deprecated and replaced by the name field.',
      jsonSchemaDeprecated: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name (project, location, cluster) of the cluster to set addons. Specified in the format `projects/*/locations/*/clusters/*`.',
    }),
  ),
  projectId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
      jsonSchemaDeprecated: true,
    }),
  ),
  zone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
      jsonSchemaDeprecated: true,
    }),
  ),
}).annotate({ description: 'SetAddonsRequest sets the addons associated with the cluster.' })

export type SetAddonsConfigRequest = Schema.Schema.Type<typeof SetAddonsConfigRequestSchema>

export const SetLabelsRequestSchema = Schema.Struct({
  clusterId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Deprecated. The name of the cluster. This field has been deprecated and replaced by the name field.',
      jsonSchemaDeprecated: true,
    }),
  ),
  labelFingerprint: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The fingerprint of the previous set of labels for this resource, used to detect conflicts. The fingerprint is initially generated by Kubernetes Engine and changes after every request to modify or update labels. You must always provide an up-to-date fingerprint hash when updating or changing labels. Make a `get()` request to the resource to get the latest fingerprint.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name (project, location, cluster name) of the cluster to set labels. Specified in the format `projects/*/locations/*/clusters/*`.',
    }),
  ),
  projectId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
      jsonSchemaDeprecated: true,
    }),
  ),
  resourceLabels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Required. The labels to set for that cluster.',
    }),
  ),
  zone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
      jsonSchemaDeprecated: true,
    }),
  ),
}).annotate({
  description:
    'SetLabelsRequest sets the Google Cloud Platform labels on a Google Container Engine cluster, which will in turn set them for Google Compute Engine resources used by that cluster',
})

export type SetLabelsRequest = Schema.Schema.Type<typeof SetLabelsRequestSchema>

export const SetLegacyAbacRequestSchema = Schema.Struct({
  clusterId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Deprecated. The name of the cluster to update. This field has been deprecated and replaced by the name field.',
      jsonSchemaDeprecated: true,
    }),
  ),
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Required. Whether ABAC authorization will be enabled in the cluster.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name (project, location, cluster name) of the cluster to set legacy abac. Specified in the format `projects/*/locations/*/clusters/*`.',
    }),
  ),
  projectId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
      jsonSchemaDeprecated: true,
    }),
  ),
  zone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
      jsonSchemaDeprecated: true,
    }),
  ),
}).annotate({
  description:
    'SetLegacyAbacRequest enables or disables the ABAC authorization mechanism for a cluster.',
})

export type SetLegacyAbacRequest = Schema.Schema.Type<typeof SetLegacyAbacRequestSchema>

export const SetLocationsRequestSchema = Schema.Struct({
  clusterId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Deprecated. The name of the cluster to upgrade. This field has been deprecated and replaced by the name field.',
      jsonSchemaDeprecated: true,
    }),
  ),
  locations: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "Required. The desired list of Google Compute Engine [zones](https://cloud.google.com/compute/docs/zones#available) in which the cluster's nodes should be located. Changing the locations a cluster is in will result in nodes being either created or removed from the cluster, depending on whether locations are being added or removed. This list must always include the cluster's primary zone.",
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name (project, location, cluster) of the cluster to set locations. Specified in the format `projects/*/locations/*/clusters/*`.',
    }),
  ),
  projectId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
      jsonSchemaDeprecated: true,
    }),
  ),
  zone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
      jsonSchemaDeprecated: true,
    }),
  ),
}).annotate({ description: 'SetLocationsRequest sets the locations of the cluster.' })

export type SetLocationsRequest = Schema.Schema.Type<typeof SetLocationsRequestSchema>

export const SetLoggingServiceRequestSchema = Schema.Struct({
  clusterId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Deprecated. The name of the cluster to upgrade. This field has been deprecated and replaced by the name field.',
      jsonSchemaDeprecated: true,
    }),
  ),
  loggingService: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The logging service the cluster should use to write logs. Currently available options: * `logging.googleapis.com/kubernetes` - The Cloud Logging service with a Kubernetes-native resource model * `logging.googleapis.com` - The legacy Cloud Logging service (no longer available as of GKE 1.15). * `none` - no logs will be exported from the cluster. If left as an empty string,`logging.googleapis.com/kubernetes` will be used for GKE 1.14+ or `logging.googleapis.com` for earlier versions.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name (project, location, cluster) of the cluster to set logging. Specified in the format `projects/*/locations/*/clusters/*`.',
    }),
  ),
  projectId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
      jsonSchemaDeprecated: true,
    }),
  ),
  zone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
      jsonSchemaDeprecated: true,
    }),
  ),
}).annotate({ description: 'SetLoggingServiceRequest sets the logging service of a cluster.' })

export type SetLoggingServiceRequest = Schema.Schema.Type<typeof SetLoggingServiceRequestSchema>

export const SetMaintenancePolicyRequestSchema = Schema.Struct({
  clusterId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The name of the cluster to update.' }),
  ),
  maintenancePolicy: Schema.optionalKey(
    MaintenancePolicySchema.annotate({
      description:
        'Required. The maintenance policy to be set for the cluster. An empty field clears the existing maintenance policy.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name (project, location, cluster name) of the cluster to set maintenance policy. Specified in the format `projects/*/locations/*/clusters/*`.',
    }),
  ),
  projectId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects).',
    }),
  ),
  zone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides.',
    }),
  ),
}).annotate({
  description: 'SetMaintenancePolicyRequest sets the maintenance policy for a cluster.',
})

export type SetMaintenancePolicyRequest = Schema.Schema.Type<
  typeof SetMaintenancePolicyRequestSchema
>

export const SetMasterAuthRequestSchema = Schema.Struct({
  action: Schema.optionalKey(
    Schema.Literals(['UNKNOWN', 'SET_PASSWORD', 'GENERATE_PASSWORD', 'SET_USERNAME']).annotate({
      description: 'Required. The exact form of action to be taken on the master auth.',
    }),
  ),
  clusterId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Deprecated. The name of the cluster to upgrade. This field has been deprecated and replaced by the name field.',
      jsonSchemaDeprecated: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name (project, location, cluster) of the cluster to set auth. Specified in the format `projects/*/locations/*/clusters/*`.',
    }),
  ),
  projectId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
      jsonSchemaDeprecated: true,
    }),
  ),
  update: Schema.optionalKey(
    MasterAuthSchema.annotate({ description: 'Required. A description of the update.' }),
  ),
  zone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
      jsonSchemaDeprecated: true,
    }),
  ),
}).annotate({ description: 'SetMasterAuthRequest updates the admin password of a cluster.' })

export type SetMasterAuthRequest = Schema.Schema.Type<typeof SetMasterAuthRequestSchema>

export const SetMonitoringServiceRequestSchema = Schema.Struct({
  clusterId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Deprecated. The name of the cluster to upgrade. This field has been deprecated and replaced by the name field.',
      jsonSchemaDeprecated: true,
    }),
  ),
  monitoringService: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The monitoring service the cluster should use to write metrics. Currently available options: * "monitoring.googleapis.com/kubernetes" - The Cloud Monitoring service with a Kubernetes-native resource model * `monitoring.googleapis.com` - The legacy Cloud Monitoring service (no longer available as of GKE 1.15). * `none` - No metrics will be exported from the cluster. If left as an empty string,`monitoring.googleapis.com/kubernetes` will be used for GKE 1.14+ or `monitoring.googleapis.com` for earlier versions.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name (project, location, cluster) of the cluster to set monitoring. Specified in the format `projects/*/locations/*/clusters/*`.',
    }),
  ),
  projectId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
      jsonSchemaDeprecated: true,
    }),
  ),
  zone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
      jsonSchemaDeprecated: true,
    }),
  ),
}).annotate({
  description: 'SetMonitoringServiceRequest sets the monitoring service of a cluster.',
})

export type SetMonitoringServiceRequest = Schema.Schema.Type<
  typeof SetMonitoringServiceRequestSchema
>

export const SetNetworkPolicyRequestSchema = Schema.Struct({
  clusterId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Deprecated. The name of the cluster. This field has been deprecated and replaced by the name field.',
      jsonSchemaDeprecated: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name (project, location, cluster name) of the cluster to set networking policy. Specified in the format `projects/*/locations/*/clusters/*`.',
    }),
  ),
  networkPolicy: Schema.optionalKey(
    NetworkPolicySchema.annotate({
      description: 'Required. Configuration options for the NetworkPolicy feature.',
    }),
  ),
  projectId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
      jsonSchemaDeprecated: true,
    }),
  ),
  zone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
      jsonSchemaDeprecated: true,
    }),
  ),
}).annotate({
  description: 'SetNetworkPolicyRequest enables/disables network policy for a cluster.',
})

export type SetNetworkPolicyRequest = Schema.Schema.Type<typeof SetNetworkPolicyRequestSchema>

export const SetNodePoolAutoscalingRequestSchema = Schema.Struct({
  autoscaling: Schema.optionalKey(
    NodePoolAutoscalingSchema.annotate({
      description: 'Required. Autoscaling configuration for the node pool.',
    }),
  ),
  clusterId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Deprecated. The name of the cluster to upgrade. This field has been deprecated and replaced by the name field.',
      jsonSchemaDeprecated: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name (project, location, cluster, node pool) of the node pool to set autoscaler settings. Specified in the format `projects/*/locations/*/clusters/*/nodePools/*`.',
    }),
  ),
  nodePoolId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Deprecated. The name of the node pool to upgrade. This field has been deprecated and replaced by the name field.',
      jsonSchemaDeprecated: true,
    }),
  ),
  projectId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
      jsonSchemaDeprecated: true,
    }),
  ),
  zone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
      jsonSchemaDeprecated: true,
    }),
  ),
}).annotate({
  description: 'SetNodePoolAutoscalingRequest sets the autoscaler settings of a node pool.',
})

export type SetNodePoolAutoscalingRequest = Schema.Schema.Type<
  typeof SetNodePoolAutoscalingRequestSchema
>

export const SetNodePoolManagementRequestSchema = Schema.Struct({
  clusterId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Deprecated. The name of the cluster to update. This field has been deprecated and replaced by the name field.',
      jsonSchemaDeprecated: true,
    }),
  ),
  management: Schema.optionalKey(
    NodeManagementSchema.annotate({
      description: 'Required. NodeManagement configuration for the node pool.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name (project, location, cluster, node pool id) of the node pool to set management properties. Specified in the format `projects/*/locations/*/clusters/*/nodePools/*`.',
    }),
  ),
  nodePoolId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Deprecated. The name of the node pool to update. This field has been deprecated and replaced by the name field.',
      jsonSchemaDeprecated: true,
    }),
  ),
  projectId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
      jsonSchemaDeprecated: true,
    }),
  ),
  zone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
      jsonSchemaDeprecated: true,
    }),
  ),
}).annotate({
  description: 'SetNodePoolManagementRequest sets the node management properties of a node pool.',
})

export type SetNodePoolManagementRequest = Schema.Schema.Type<
  typeof SetNodePoolManagementRequestSchema
>

export const SetNodePoolSizeRequestSchema = Schema.Struct({
  clusterId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Deprecated. The name of the cluster to update. This field has been deprecated and replaced by the name field.',
      jsonSchemaDeprecated: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name (project, location, cluster, node pool id) of the node pool to set size. Specified in the format `projects/*/locations/*/clusters/*/nodePools/*`.',
    }),
  ),
  nodeCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Required. The desired node count for the pool.',
    }),
  ),
  nodePoolId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Deprecated. The name of the node pool to update. This field has been deprecated and replaced by the name field.',
      jsonSchemaDeprecated: true,
    }),
  ),
  projectId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
      jsonSchemaDeprecated: true,
    }),
  ),
  zone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
      jsonSchemaDeprecated: true,
    }),
  ),
}).annotate({ description: 'SetNodePoolSizeRequest sets the size of a node pool.' })

export type SetNodePoolSizeRequest = Schema.Schema.Type<typeof SetNodePoolSizeRequestSchema>

export const StartIPRotationRequestSchema = Schema.Struct({
  clusterId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Deprecated. The name of the cluster. This field has been deprecated and replaced by the name field.',
      jsonSchemaDeprecated: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name (project, location, cluster name) of the cluster to start IP rotation. Specified in the format `projects/*/locations/*/clusters/*`.',
    }),
  ),
  projectId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
      jsonSchemaDeprecated: true,
    }),
  ),
  rotateCredentials: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether to rotate credentials during IP rotation.' }),
  ),
  zone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
      jsonSchemaDeprecated: true,
    }),
  ),
}).annotate({
  description:
    'StartIPRotationRequest creates a new IP for the cluster and then performs a node upgrade on each node pool to point to the new IP.',
})

export type StartIPRotationRequest = Schema.Schema.Type<typeof StartIPRotationRequestSchema>

export const UpdateClusterRequestSchema = Schema.Struct({
  clusterId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Deprecated. The name of the cluster to upgrade. This field has been deprecated and replaced by the name field.',
      jsonSchemaDeprecated: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name (project, location, cluster) of the cluster to update. Specified in the format `projects/*/locations/*/clusters/*`.',
    }),
  ),
  projectId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
      jsonSchemaDeprecated: true,
    }),
  ),
  update: Schema.optionalKey(
    ClusterUpdateSchema.annotate({ description: 'Required. A description of the update.' }),
  ),
  zone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
      jsonSchemaDeprecated: true,
    }),
  ),
}).annotate({ description: 'UpdateClusterRequest updates the settings of a cluster.' })

export type UpdateClusterRequest = Schema.Schema.Type<typeof UpdateClusterRequestSchema>

export const UpdateMasterRequestSchema = Schema.Struct({
  clusterId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Deprecated. The name of the cluster to upgrade. This field has been deprecated and replaced by the name field.',
      jsonSchemaDeprecated: true,
    }),
  ),
  masterVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The Kubernetes version to change the master to. Users may specify either explicit versions offered by Kubernetes Engine or version aliases, which have the following behavior: - "latest": picks the highest valid Kubernetes version - "1.X": picks the highest valid patch+gke.N patch in the 1.X version - "1.X.Y": picks the highest valid gke.N patch in the 1.X.Y version - "1.X.Y-gke.N": picks an explicit Kubernetes version - "-": picks the default Kubernetes version',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name (project, location, cluster) of the cluster to update. Specified in the format `projects/*/locations/*/clusters/*`.',
    }),
  ),
  projectId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
      jsonSchemaDeprecated: true,
    }),
  ),
  zone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
      jsonSchemaDeprecated: true,
    }),
  ),
}).annotate({ description: 'UpdateMasterRequest updates the master of the cluster.' })

export type UpdateMasterRequest = Schema.Schema.Type<typeof UpdateMasterRequestSchema>

export const UpdateNodePoolRequestSchema = Schema.Struct({
  clusterId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Deprecated. The name of the cluster to upgrade. This field has been deprecated and replaced by the name field.',
      jsonSchemaDeprecated: true,
    }),
  ),
  confidentialNodes: Schema.optionalKey(
    ConfidentialNodesSchema.annotate({
      description:
        'Confidential nodes config. All the nodes in the node pool will be Confidential VM once enabled.',
    }),
  ),
  diskSizeGb: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The desired disk size for nodes in the node pool. Initiates an upgrade operation that migrates the nodes in the node pool to the specified disk size.',
    }),
  ),
  diskType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The desired disk type for nodes in the node pool. Initiates an upgrade operation that migrates the nodes in the node pool to the specified disk type.',
    }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The current etag of the node pool. If an etag is provided and does not match the current etag of the node pool, update will be blocked and an ABORTED error will be returned.',
    }),
  ),
  fastSocket: Schema.optionalKey(
    FastSocketSchema.annotate({
      description: 'Enable or disable NCCL fast socket for the node pool.',
    }),
  ),
  gcfsConfig: Schema.optionalKey(GcfsConfigSchema.annotate({ description: 'GCFS config.' })),
  gvnic: Schema.optionalKey(
    VirtualNICSchema.annotate({ description: 'Enable or disable gvnic on the node pool.' }),
  ),
  imageType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The desired image type for the node pool. Please see https://cloud.google.com/kubernetes-engine/docs/concepts/node-images for available image types.',
    }),
  ),
  kubeletConfig: Schema.optionalKey(
    NodeKubeletConfigSchema.annotate({ description: 'Node kubelet configs.' }),
  ),
  labels: Schema.optionalKey(
    NodeLabelsSchema.annotate({
      description:
        'The desired node labels to be applied to all nodes in the node pool. If this field is not present, the labels will not be changed. Otherwise, the existing node labels will be *replaced* with the provided labels.',
    }),
  ),
  linuxNodeConfig: Schema.optionalKey(
    LinuxNodeConfigSchema.annotate({
      description: 'Parameters that can be configured on Linux nodes.',
    }),
  ),
  locations: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "The desired list of Google Compute Engine [zones](https://cloud.google.com/compute/docs/zones#available) in which the node pool's nodes should be located. Changing the locations for a node pool will result in nodes being either created or removed from the node pool, depending on whether locations are being added or removed.",
    }),
  ),
  loggingConfig: Schema.optionalKey(
    NodePoolLoggingConfigSchema.annotate({ description: 'Logging configuration.' }),
  ),
  machineType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The desired machine type for nodes in the node pool. Initiates an upgrade operation that migrates the nodes in the node pool to the specified machine type.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name (project, location, cluster, node pool) of the node pool to update. Specified in the format `projects/*/locations/*/clusters/*/nodePools/*`.',
    }),
  ),
  nodeNetworkConfig: Schema.optionalKey(
    NodeNetworkConfigSchema.annotate({ description: 'Node network config.' }),
  ),
  nodePoolId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Deprecated. The name of the node pool to upgrade. This field has been deprecated and replaced by the name field.',
      jsonSchemaDeprecated: true,
    }),
  ),
  nodeVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The Kubernetes version to change the nodes to (typically an upgrade). Users may specify either explicit versions offered by Kubernetes Engine or version aliases, which have the following behavior: - "latest": picks the highest valid Kubernetes version - "1.X": picks the highest valid patch+gke.N patch in the 1.X version - "1.X.Y": picks the highest valid gke.N patch in the 1.X.Y version - "1.X.Y-gke.N": picks an explicit Kubernetes version - "-": picks the Kubernetes master version',
    }),
  ),
  projectId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
      jsonSchemaDeprecated: true,
    }),
  ),
  queuedProvisioning: Schema.optionalKey(
    QueuedProvisioningSchema.annotate({
      description: 'Specifies the configuration of queued provisioning.',
    }),
  ),
  resourceLabels: Schema.optionalKey(
    ResourceLabelsSchema.annotate({
      description:
        'The resource labels for the node pool to use to annotate any related Google Compute Engine resources.',
    }),
  ),
  resourceManagerTags: Schema.optionalKey(
    ResourceManagerTagsSchema.annotate({
      description:
        'Desired resource manager tag keys and values to be attached to the nodes for managing Compute Engine firewalls using Network Firewall Policies. Existing tags will be replaced with new values.',
    }),
  ),
  tags: Schema.optionalKey(
    NetworkTagsSchema.annotate({
      description:
        'The desired network tags to be applied to all nodes in the node pool. If this field is not present, the tags will not be changed. Otherwise, the existing network tags will be *replaced* with the provided tags.',
    }),
  ),
  taints: Schema.optionalKey(
    NodeTaintsSchema.annotate({
      description:
        'The desired node taints to be applied to all nodes in the node pool. If this field is not present, the taints will not be changed. Otherwise, the existing node taints will be *replaced* with the provided taints.',
    }),
  ),
  upgradeSettings: Schema.optionalKey(
    UpgradeSettingsSchema.annotate({
      description: 'Upgrade settings control disruption and speed of the upgrade.',
    }),
  ),
  windowsNodeConfig: Schema.optionalKey(
    WindowsNodeConfigSchema.annotate({
      description: 'Parameters that can be configured on Windows nodes.',
    }),
  ),
  workloadMetadataConfig: Schema.optionalKey(
    WorkloadMetadataConfigSchema.annotate({
      description: 'The desired workload metadata config for the node pool.',
    }),
  ),
  zone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
      jsonSchemaDeprecated: true,
    }),
  ),
}).annotate({ description: 'SetNodePoolVersionRequest updates the version of a node pool.' })

export type UpdateNodePoolRequest = Schema.Schema.Type<typeof UpdateNodePoolRequestSchema>

export const UpgradeAvailableEventSchema = Schema.Struct({
  releaseChannel: Schema.optionalKey(
    ReleaseChannelSchema.annotate({
      description: 'The release channel of the version. If empty, it means a non-channel release.',
    }),
  ),
  resource: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional relative path to the resource. For example, the relative path of the node pool.',
    }),
  ),
  resourceType: Schema.optionalKey(
    Schema.Literals(['UPGRADE_RESOURCE_TYPE_UNSPECIFIED', 'MASTER', 'NODE_POOL']).annotate({
      description: 'The resource type of the release version.',
    }),
  ),
  version: Schema.optionalKey(
    Schema.String.annotate({ description: 'The release version available for upgrade.' }),
  ),
  windowsVersions: Schema.optionalKey(
    WindowsVersionsSchema.annotate({ description: 'Windows node versions info.' }),
  ),
}).annotate({
  description:
    'UpgradeAvailableEvent is a notification sent to customers when a new available version is released.',
})

export type UpgradeAvailableEvent = Schema.Schema.Type<typeof UpgradeAvailableEventSchema>

export const UpgradeEventSchema = Schema.Struct({
  currentVersion: Schema.optionalKey(
    Schema.String.annotate({ description: 'The current version before the upgrade.' }),
  ),
  operation: Schema.optionalKey(
    Schema.String.annotate({ description: 'The operation associated with this upgrade.' }),
  ),
  operationStartTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time when the operation was started.' }),
  ),
  resource: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional relative path to the resource. For example in node pool upgrades, the relative path of the node pool.',
    }),
  ),
  resourceType: Schema.optionalKey(
    Schema.Literals(['UPGRADE_RESOURCE_TYPE_UNSPECIFIED', 'MASTER', 'NODE_POOL']).annotate({
      description: 'The resource type that is upgrading.',
    }),
  ),
  targetVersion: Schema.optionalKey(
    Schema.String.annotate({ description: 'The target version for the upgrade.' }),
  ),
}).annotate({
  description:
    'UpgradeEvent is a notification sent to customers by the cluster server when a resource is upgrading.',
})

export type UpgradeEvent = Schema.Schema.Type<typeof UpgradeEventSchema>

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

export const getV1beta1ProjectsProjectIdZonesZoneClustersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, zone: Schema.String }),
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
      parent: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListClustersResponseSchema),
})

export const postV1beta1ProjectsProjectIdZonesZoneClustersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, zone: Schema.String }),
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
  json: Schema.toStandardSchemaV1(CreateClusterRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1beta1ProjectsProjectIdZonesZoneClustersClusterIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, zone: Schema.String, clusterId: Schema.String }),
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
      name: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ClusterSchema),
})

export const putV1beta1ProjectsProjectIdZonesZoneClustersClusterIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, zone: Schema.String, clusterId: Schema.String }),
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
  json: Schema.toStandardSchemaV1(UpdateClusterRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const deleteV1beta1ProjectsProjectIdZonesZoneClustersClusterIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, zone: Schema.String, clusterId: Schema.String }),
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
      name: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdAddonsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, zone: Schema.String, clusterId: Schema.String }),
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
  json: Schema.toStandardSchemaV1(SetAddonsConfigRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdLegacyAbacHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ projectId: Schema.String, zone: Schema.String, clusterId: Schema.String }),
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
    json: Schema.toStandardSchemaV1(SetLegacyAbacRequestSchema),
    response: Schema.toStandardSchemaV1(OperationSchema),
  })

export const postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdLocationsHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ projectId: Schema.String, zone: Schema.String, clusterId: Schema.String }),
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
    json: Schema.toStandardSchemaV1(SetLocationsRequestSchema),
    response: Schema.toStandardSchemaV1(OperationSchema),
  },
)

export const postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdLoggingHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, zone: Schema.String, clusterId: Schema.String }),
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
  json: Schema.toStandardSchemaV1(SetLoggingServiceRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdMasterHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, zone: Schema.String, clusterId: Schema.String }),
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
  json: Schema.toStandardSchemaV1(UpdateMasterRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdMonitoringHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ projectId: Schema.String, zone: Schema.String, clusterId: Schema.String }),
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
    json: Schema.toStandardSchemaV1(SetMonitoringServiceRequestSchema),
    response: Schema.toStandardSchemaV1(OperationSchema),
  })

export const getV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, zone: Schema.String, clusterId: Schema.String }),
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
      parent: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListNodePoolsResponseSchema),
})

export const postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ projectId: Schema.String, zone: Schema.String, clusterId: Schema.String }),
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
    json: Schema.toStandardSchemaV1(CreateNodePoolRequestSchema),
    response: Schema.toStandardSchemaV1(OperationSchema),
  },
)

export const getV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        projectId: Schema.String,
        zone: Schema.String,
        clusterId: Schema.String,
        nodePoolId: Schema.String,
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
        name: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(NodePoolSchema),
  })

export const deleteV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        projectId: Schema.String,
        zone: Schema.String,
        clusterId: Schema.String,
        nodePoolId: Schema.String,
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
        name: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(OperationSchema),
  })

export const postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdAutoscalingHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        projectId: Schema.String,
        zone: Schema.String,
        clusterId: Schema.String,
        nodePoolId: Schema.String,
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
    json: Schema.toStandardSchemaV1(SetNodePoolAutoscalingRequestSchema),
    response: Schema.toStandardSchemaV1(OperationSchema),
  })

export const postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdSetManagementHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        projectId: Schema.String,
        zone: Schema.String,
        clusterId: Schema.String,
        nodePoolId: Schema.String,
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
    json: Schema.toStandardSchemaV1(SetNodePoolManagementRequestSchema),
    response: Schema.toStandardSchemaV1(OperationSchema),
  })

export const postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdSetSizeHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        projectId: Schema.String,
        zone: Schema.String,
        clusterId: Schema.String,
        nodePoolId: Schema.String,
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
    json: Schema.toStandardSchemaV1(SetNodePoolSizeRequestSchema),
    response: Schema.toStandardSchemaV1(OperationSchema),
  })

export const postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdUpdateHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        projectId: Schema.String,
        zone: Schema.String,
        clusterId: Schema.String,
        nodePoolId: Schema.String,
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
    json: Schema.toStandardSchemaV1(UpdateNodePoolRequestSchema),
    response: Schema.toStandardSchemaV1(OperationSchema),
  })

export const postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdRollbackHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        projectId: Schema.String,
        zone: Schema.String,
        clusterId: Schema.String,
        nodePoolId: Schema.String,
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
    json: Schema.toStandardSchemaV1(RollbackNodePoolUpgradeRequestSchema),
    response: Schema.toStandardSchemaV1(OperationSchema),
  })

export const postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdResourceLabelsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ projectId: Schema.String, zone: Schema.String, clusterId: Schema.String }),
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
    json: Schema.toStandardSchemaV1(SetLabelsRequestSchema),
    response: Schema.toStandardSchemaV1(OperationSchema),
  })

export const postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdCompleteIpRotationHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ projectId: Schema.String, zone: Schema.String, clusterId: Schema.String }),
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
    json: Schema.toStandardSchemaV1(CompleteIPRotationRequestSchema),
    response: Schema.toStandardSchemaV1(OperationSchema),
  })

export const postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdSetMaintenancePolicyHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ projectId: Schema.String, zone: Schema.String, clusterId: Schema.String }),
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
    json: Schema.toStandardSchemaV1(SetMaintenancePolicyRequestSchema),
    response: Schema.toStandardSchemaV1(OperationSchema),
  })

export const postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdSetMasterAuthHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ projectId: Schema.String, zone: Schema.String, clusterId: Schema.String }),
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
    json: Schema.toStandardSchemaV1(SetMasterAuthRequestSchema),
    response: Schema.toStandardSchemaV1(OperationSchema),
  })

export const postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdSetNetworkPolicyHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ projectId: Schema.String, zone: Schema.String, clusterId: Schema.String }),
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
    json: Schema.toStandardSchemaV1(SetNetworkPolicyRequestSchema),
    response: Schema.toStandardSchemaV1(OperationSchema),
  })

export const postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdStartIpRotationHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ projectId: Schema.String, zone: Schema.String, clusterId: Schema.String }),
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
    json: Schema.toStandardSchemaV1(StartIPRotationRequestSchema),
    response: Schema.toStandardSchemaV1(OperationSchema),
  })

export const getV1beta1ProjectsProjectIdZonesZoneOperationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, zone: Schema.String }),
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
      parent: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListOperationsResponseSchema),
})

export const getV1beta1ProjectsProjectIdZonesZoneOperationsOperationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, zone: Schema.String, operationId: Schema.String }),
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
      name: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV1beta1ProjectsProjectIdZonesZoneOperationsOperationIdCancelHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ projectId: Schema.String, zone: Schema.String, operationId: Schema.String }),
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
    json: Schema.toStandardSchemaV1(CancelOperationRequestSchema),
    response: Schema.toStandardSchemaV1(EmptySchema),
  })

export const getV1beta1ProjectsProjectIdZonesZoneServerconfigHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, zone: Schema.String }),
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
      name: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ServerConfigSchema),
})

export const getV1beta1NameHandler = defineHandler({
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
      operationId: Schema.optionalKey(Schema.String),
      projectId: Schema.optionalKey(Schema.String),
      zone: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const putV1beta1NameHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(UpdateNodePoolRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const deleteV1beta1NameHandler = defineHandler({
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
      clusterId: Schema.optionalKey(Schema.String),
      nodePoolId: Schema.optionalKey(Schema.String),
      projectId: Schema.optionalKey(Schema.String),
      zone: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1beta1NameServerConfigHandler = defineHandler({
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
      projectId: Schema.optionalKey(Schema.String),
      zone: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ServerConfigSchema),
})

export const postV1beta1NameCancelHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(CancelOperationRequestSchema),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const getV1beta1NameCheckAutopilotCompatibilityHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(CheckAutopilotCompatibilityResponseSchema),
})

export const postV1beta1NameCompleteIpRotationHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(CompleteIPRotationRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV1beta1NameCompleteUpgradeHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(CompleteNodePoolUpgradeRequestSchema),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const postV1beta1NameRollbackHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(RollbackNodePoolUpgradeRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV1beta1NameSetAddonsHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(SetAddonsConfigRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV1beta1NameSetAutoscalingHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(SetNodePoolAutoscalingRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV1beta1NameSetLegacyAbacHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(SetLegacyAbacRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV1beta1NameSetLocationsHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(SetLocationsRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV1beta1NameSetLoggingHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(SetLoggingServiceRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV1beta1NameSetMaintenancePolicyHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(SetMaintenancePolicyRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV1beta1NameSetManagementHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(SetNodePoolManagementRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV1beta1NameSetMasterAuthHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(SetMasterAuthRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV1beta1NameSetMonitoringHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(SetMonitoringServiceRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV1beta1NameSetNetworkPolicyHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(SetNetworkPolicyRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV1beta1NameSetResourceLabelsHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(SetLabelsRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV1beta1NameSetSizeHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(SetNodePoolSizeRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV1beta1NameStartIpRotationHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(StartIPRotationRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV1beta1NameUpdateMasterHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(UpdateMasterRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1beta1ParentWellKnownOpenidConfigurationHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(GetOpenIDConfigResponseSchema),
})

export const getV1beta1ParentAggregatedUsableSubnetworksHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(ListUsableSubnetworksResponseSchema),
})

export const getV1beta1ParentClustersHandler = defineHandler({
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
      projectId: Schema.optionalKey(Schema.String),
      zone: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListClustersResponseSchema),
})

export const postV1beta1ParentClustersHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(CreateClusterRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1beta1ParentJwksHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(GetJSONWebKeysResponseSchema),
})

export const getV1beta1ParentLocationsHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(ListLocationsResponseSchema),
})

export const getV1beta1ParentNodePoolsHandler = defineHandler({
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
      clusterId: Schema.optionalKey(Schema.String),
      projectId: Schema.optionalKey(Schema.String),
      zone: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListNodePoolsResponseSchema),
})

export const postV1beta1ParentNodePoolsHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(CreateNodePoolRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1beta1ParentOperationsHandler = defineHandler({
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
      projectId: Schema.optionalKey(Schema.String),
      zone: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListOperationsResponseSchema),
})
