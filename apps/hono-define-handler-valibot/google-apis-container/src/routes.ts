import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const GPUDriverInstallationConfigSchema = v.pipe(
  v.partial(
    v.object({
      gpuDriverVersion: v.pipe(
        v.picklist([
          'GPU_DRIVER_VERSION_UNSPECIFIED',
          'INSTALLATION_DISABLED',
          'DEFAULT',
          'LATEST',
        ]),
        v.description('Mode for how the GPU driver is installed.'),
      ),
    }),
  ),
  v.description(
    'GPUDriverInstallationConfig specifies the version of GPU driver to be auto installed.',
  ),
)

export type GPUDriverInstallationConfig = v.InferOutput<typeof GPUDriverInstallationConfigSchema>

export const GPUSharingConfigSchema = v.pipe(
  v.partial(
    v.object({
      gpuSharingStrategy: v.pipe(
        v.picklist(['GPU_SHARING_STRATEGY_UNSPECIFIED', 'TIME_SHARING']),
        v.description('The type of GPU sharing strategy to enable on the GPU node.'),
      ),
      maxSharedClientsPerGpu: v.pipe(
        v.string(),
        v.description('The max number of containers that can share a physical GPU.'),
      ),
    }),
  ),
  v.description(
    'GPUSharingConfig represents the GPU sharing configuration for Hardware Accelerators.',
  ),
)

export type GPUSharingConfig = v.InferOutput<typeof GPUSharingConfigSchema>

export const AcceleratorConfigSchema = v.pipe(
  v.partial(
    v.object({
      acceleratorCount: v.pipe(
        v.string(),
        v.description('The number of the accelerator cards exposed to an instance.'),
      ),
      acceleratorType: v.pipe(
        v.string(),
        v.description(
          'The accelerator type resource name. List of supported accelerators [here](https://cloud.google.com/compute/docs/gpus)',
        ),
      ),
      gpuDriverInstallationConfig: v.pipe(
        GPUDriverInstallationConfigSchema,
        v.description('The configuration for auto installation of GPU driver.'),
      ),
      gpuPartitionSize: v.pipe(
        v.string(),
        v.description(
          'Size of partitions to create on the GPU. Valid values are described in the NVIDIA [mig user guide](https://docs.nvidia.com/datacenter/tesla/mig-user-guide/#partitioning).',
        ),
      ),
      gpuSharingConfig: v.pipe(
        GPUSharingConfigSchema,
        v.description('The configuration for GPU sharing options.'),
      ),
      maxTimeSharedClientsPerGpu: v.pipe(
        v.string(),
        v.description('The number of time-shared GPU resources to expose for each physical GPU.'),
        v.metadata({ deprecated: true }),
      ),
    }),
  ),
  v.description('AcceleratorConfig represents a Hardware Accelerator request.'),
)

export type AcceleratorConfig = v.InferOutput<typeof AcceleratorConfigSchema>

export const AdditionalNodeNetworkConfigSchema = v.pipe(
  v.partial(
    v.object({
      network: v.pipe(
        v.string(),
        v.description('Name of the VPC where the additional interface belongs'),
      ),
      subnetwork: v.pipe(
        v.string(),
        v.description('Name of the subnetwork where the additional interface belongs'),
      ),
    }),
  ),
  v.description(
    'AdditionalNodeNetworkConfig is the configuration for additional node networks within the NodeNetworkConfig message',
  ),
)

export type AdditionalNodeNetworkConfig = v.InferOutput<typeof AdditionalNodeNetworkConfigSchema>

export const MaxPodsConstraintSchema = v.pipe(
  v.partial(
    v.object({
      maxPodsPerNode: v.pipe(
        v.string(),
        v.description('Constraint enforced on the max num of pods per node.'),
      ),
    }),
  ),
  v.description('Constraints applied to pods.'),
)

export type MaxPodsConstraint = v.InferOutput<typeof MaxPodsConstraintSchema>

export const AdditionalPodNetworkConfigSchema = v.pipe(
  v.partial(
    v.object({
      maxPodsPerNode: v.pipe(
        MaxPodsConstraintSchema,
        v.description('The maximum number of pods per node which use this pod network'),
      ),
      secondaryPodRange: v.pipe(
        v.string(),
        v.description(
          'The name of the secondary range on the subnet which provides IP address for this pod range',
        ),
      ),
      subnetwork: v.pipe(
        v.string(),
        v.description('Name of the subnetwork where the additional pod network belongs'),
      ),
    }),
  ),
  v.description(
    'AdditionalPodNetworkConfig is the configuration for additional pod networks within the NodeNetworkConfig message',
  ),
)

export type AdditionalPodNetworkConfig = v.InferOutput<typeof AdditionalPodNetworkConfigSchema>

export const RangeInfoSchema = v.pipe(
  v.partial(
    v.object({
      rangeName: v.pipe(
        v.string(),
        v.description('Output only. [Output only] Name of a range.'),
        v.metadata({ readOnly: true }),
      ),
      utilization: v.pipe(
        v.number(),
        v.description('Output only. [Output only] The utilization of the range.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('RangeInfo contains the range name and the range utilization by this cluster.'),
)

export type RangeInfo = v.InferOutput<typeof RangeInfoSchema>

export const AdditionalPodRangesConfigSchema = v.pipe(
  v.partial(
    v.object({
      podRangeInfo: v.pipe(
        v.array(RangeInfoSchema),
        v.description('Output only. [Output only] Information for additional pod range.'),
        v.metadata({ readOnly: true }),
      ),
      podRangeNames: v.pipe(
        v.array(v.string()),
        v.description(
          'Name for pod secondary ipv4 range which has the actual range defined ahead.',
        ),
      ),
    }),
  ),
  v.description(
    'AdditionalPodRangesConfig is the configuration for additional pod secondary ranges supporting the ClusterUpdate message.',
  ),
)

export type AdditionalPodRangesConfig = v.InferOutput<typeof AdditionalPodRangesConfigSchema>

export const CloudRunConfigSchema = v.pipe(
  v.partial(
    v.object({
      disabled: v.pipe(
        v.boolean(),
        v.description('Whether Cloud Run addon is enabled for this cluster.'),
      ),
      loadBalancerType: v.pipe(
        v.picklist([
          'LOAD_BALANCER_TYPE_UNSPECIFIED',
          'LOAD_BALANCER_TYPE_EXTERNAL',
          'LOAD_BALANCER_TYPE_INTERNAL',
        ]),
        v.description('Which load balancer type is installed for Cloud Run.'),
      ),
    }),
  ),
  v.description('Configuration options for the Cloud Run feature.'),
)

export type CloudRunConfig = v.InferOutput<typeof CloudRunConfigSchema>

export const ConfigConnectorConfigSchema = v.pipe(
  v.partial(
    v.object({
      enabled: v.pipe(
        v.boolean(),
        v.description('Whether Cloud Connector is enabled for this cluster.'),
      ),
    }),
  ),
  v.description('Configuration options for the Config Connector add-on.'),
)

export type ConfigConnectorConfig = v.InferOutput<typeof ConfigConnectorConfigSchema>

export const DnsCacheConfigSchema = v.pipe(
  v.partial(
    v.object({
      enabled: v.pipe(
        v.boolean(),
        v.description('Whether NodeLocal DNSCache is enabled for this cluster.'),
      ),
    }),
  ),
  v.description('Configuration for NodeLocal DNSCache'),
)

export type DnsCacheConfig = v.InferOutput<typeof DnsCacheConfigSchema>

export const GcePersistentDiskCsiDriverConfigSchema = v.pipe(
  v.partial(
    v.object({
      enabled: v.pipe(
        v.boolean(),
        v.description('Whether the Compute Engine PD CSI driver is enabled for this cluster.'),
      ),
    }),
  ),
  v.description('Configuration for the Compute Engine PD CSI driver.'),
)

export type GcePersistentDiskCsiDriverConfig = v.InferOutput<
  typeof GcePersistentDiskCsiDriverConfigSchema
>

export const GcpFilestoreCsiDriverConfigSchema = v.pipe(
  v.partial(
    v.object({
      enabled: v.pipe(
        v.boolean(),
        v.description('Whether the GCP Filestore CSI driver is enabled for this cluster.'),
      ),
    }),
  ),
  v.description('Configuration for the GCP Filestore CSI driver.'),
)

export type GcpFilestoreCsiDriverConfig = v.InferOutput<typeof GcpFilestoreCsiDriverConfigSchema>

export const GcsFuseCsiDriverConfigSchema = v.pipe(
  v.partial(
    v.object({
      enabled: v.pipe(
        v.boolean(),
        v.description('Whether the Cloud Storage Fuse CSI driver is enabled for this cluster.'),
      ),
    }),
  ),
  v.description('Configuration for the Cloud Storage Fuse CSI driver.'),
)

export type GcsFuseCsiDriverConfig = v.InferOutput<typeof GcsFuseCsiDriverConfigSchema>

export const GkeBackupAgentConfigSchema = v.pipe(
  v.partial(
    v.object({
      enabled: v.pipe(
        v.boolean(),
        v.description('Whether the Backup for GKE agent is enabled for this cluster.'),
      ),
    }),
  ),
  v.description('Configuration for the Backup for GKE Agent.'),
)

export type GkeBackupAgentConfig = v.InferOutput<typeof GkeBackupAgentConfigSchema>

export const HorizontalPodAutoscalingSchema = v.pipe(
  v.partial(
    v.object({
      disabled: v.pipe(
        v.boolean(),
        v.description(
          'Whether the Horizontal Pod Autoscaling feature is enabled in the cluster. When enabled, it ensures that metrics are collected into Stackdriver Monitoring.',
        ),
      ),
    }),
  ),
  v.description(
    'Configuration options for the horizontal pod autoscaling feature, which increases or decreases the number of replica pods a replication controller has based on the resource usage of the existing pods.',
  ),
)

export type HorizontalPodAutoscaling = v.InferOutput<typeof HorizontalPodAutoscalingSchema>

export const HttpLoadBalancingSchema = v.pipe(
  v.partial(
    v.object({
      disabled: v.pipe(
        v.boolean(),
        v.description(
          'Whether the HTTP Load Balancing controller is enabled in the cluster. When enabled, it runs a small pod in the cluster that manages the load balancers.',
        ),
      ),
    }),
  ),
  v.description(
    'Configuration options for the HTTP (L7) load balancing controller addon, which makes it easy to set up HTTP load balancers for services in a cluster.',
  ),
)

export type HttpLoadBalancing = v.InferOutput<typeof HttpLoadBalancingSchema>

export const IstioConfigSchema = v.pipe(
  v.partial(
    v.object({
      auth: v.pipe(
        v.picklist(['AUTH_NONE', 'AUTH_MUTUAL_TLS']),
        v.description('The specified Istio auth mode, either none, or mutual TLS.'),
        v.metadata({ deprecated: true }),
      ),
      disabled: v.pipe(
        v.boolean(),
        v.description('Whether Istio is enabled for this cluster.'),
        v.metadata({ deprecated: true }),
      ),
    }),
  ),
  v.description('Configuration options for Istio addon.'),
)

export type IstioConfig = v.InferOutput<typeof IstioConfigSchema>

export const KalmConfigSchema = v.pipe(
  v.partial(
    v.object({
      enabled: v.pipe(
        v.boolean(),
        v.description('Whether KALM is enabled for this cluster.'),
        v.metadata({ deprecated: true }),
      ),
    }),
  ),
  v.description('Configuration options for the KALM addon.'),
)

export type KalmConfig = v.InferOutput<typeof KalmConfigSchema>

export const KubernetesDashboardSchema = v.pipe(
  v.partial(
    v.object({
      disabled: v.pipe(
        v.boolean(),
        v.description('Whether the Kubernetes Dashboard is enabled for this cluster.'),
      ),
    }),
  ),
  v.description('Configuration for the Kubernetes Dashboard.'),
)

export type KubernetesDashboard = v.InferOutput<typeof KubernetesDashboardSchema>

export const NetworkPolicyConfigSchema = v.pipe(
  v.partial(
    v.object({
      disabled: v.pipe(
        v.boolean(),
        v.description('Whether NetworkPolicy is enabled for this cluster.'),
      ),
    }),
  ),
  v.description(
    'Configuration for NetworkPolicy. This only tracks whether the addon is enabled or not on the Master, it does not track whether network policy is enabled for the nodes.',
  ),
)

export type NetworkPolicyConfig = v.InferOutput<typeof NetworkPolicyConfigSchema>

export const StatefulHAConfigSchema = v.pipe(
  v.partial(
    v.object({
      enabled: v.pipe(
        v.boolean(),
        v.description('Whether the Stateful HA add-on is enabled for this cluster.'),
      ),
    }),
  ),
  v.description('Configuration for the Stateful HA add-on.'),
)

export type StatefulHAConfig = v.InferOutput<typeof StatefulHAConfigSchema>

export const AddonsConfigSchema = v.pipe(
  v.partial(
    v.object({
      cloudRunConfig: v.pipe(
        CloudRunConfigSchema,
        v.description(
          'Configuration for the Cloud Run addon. The `IstioConfig` addon must be enabled in order to enable Cloud Run addon. This option can only be enabled at cluster creation time.',
        ),
      ),
      configConnectorConfig: v.pipe(
        ConfigConnectorConfigSchema,
        v.description(
          'Configuration for the ConfigConnector add-on, a Kubernetes extension to manage hosted GCP services through the Kubernetes API',
        ),
      ),
      dnsCacheConfig: v.pipe(
        DnsCacheConfigSchema,
        v.description('Configuration for NodeLocalDNS, a dns cache running on cluster nodes'),
      ),
      gcePersistentDiskCsiDriverConfig: v.pipe(
        GcePersistentDiskCsiDriverConfigSchema,
        v.description('Configuration for the Compute Engine Persistent Disk CSI driver.'),
      ),
      gcpFilestoreCsiDriverConfig: v.pipe(
        GcpFilestoreCsiDriverConfigSchema,
        v.description('Configuration for the GCP Filestore CSI driver.'),
      ),
      gcsFuseCsiDriverConfig: v.pipe(
        GcsFuseCsiDriverConfigSchema,
        v.description('Configuration for the Cloud Storage Fuse CSI driver.'),
      ),
      gkeBackupAgentConfig: v.pipe(
        GkeBackupAgentConfigSchema,
        v.description('Configuration for the Backup for GKE agent addon.'),
      ),
      horizontalPodAutoscaling: v.pipe(
        HorizontalPodAutoscalingSchema,
        v.description(
          'Configuration for the horizontal pod autoscaling feature, which increases or decreases the number of replica pods a replication controller has based on the resource usage of the existing pods.',
        ),
      ),
      httpLoadBalancing: v.pipe(
        HttpLoadBalancingSchema,
        v.description(
          'Configuration for the HTTP (L7) load balancing controller addon, which makes it easy to set up HTTP load balancers for services in a cluster.',
        ),
      ),
      istioConfig: v.pipe(
        IstioConfigSchema,
        v.description(
          'Configuration for Istio, an open platform to connect, manage, and secure microservices.',
        ),
        v.metadata({ deprecated: true }),
      ),
      kalmConfig: v.pipe(
        KalmConfigSchema,
        v.description(
          'Configuration for the KALM addon, which manages the lifecycle of k8s applications.',
        ),
        v.metadata({ deprecated: true }),
      ),
      kubernetesDashboard: v.pipe(
        KubernetesDashboardSchema,
        v.description(
          'Configuration for the Kubernetes Dashboard. This addon is deprecated, and will be disabled in 1.15. It is recommended to use the Cloud Console to manage and monitor your Kubernetes clusters, workloads and applications. For more information, see: https://cloud.google.com/kubernetes-engine/docs/concepts/dashboards',
        ),
        v.metadata({ deprecated: true }),
      ),
      networkPolicyConfig: v.pipe(
        NetworkPolicyConfigSchema,
        v.description(
          'Configuration for NetworkPolicy. This only tracks whether the addon is enabled or not on the Master, it does not track whether network policy is enabled for the nodes.',
        ),
      ),
      statefulHaConfig: v.pipe(
        StatefulHAConfigSchema,
        v.description('Optional. Configuration for the StatefulHA add-on.'),
      ),
    }),
  ),
  v.description(
    'Configuration for the addons that can be automatically spun up in the cluster, enabling additional functionality.',
  ),
)

export type AddonsConfig = v.InferOutput<typeof AddonsConfigSchema>

export const AdvancedDatapathObservabilityConfigSchema = v.pipe(
  v.partial(
    v.object({
      enableMetrics: v.pipe(v.boolean(), v.description('Expose flow metrics on nodes')),
      enableRelay: v.pipe(v.boolean(), v.description('Enable Relay component')),
      relayMode: v.pipe(
        v.picklist(['RELAY_MODE_UNSPECIFIED', 'DISABLED', 'INTERNAL_VPC_LB', 'EXTERNAL_LB']),
        v.description('Method used to make Relay available'),
      ),
    }),
  ),
  v.description(
    'AdvancedDatapathObservabilityConfig specifies configuration of observability features of advanced datapath.',
  ),
)

export type AdvancedDatapathObservabilityConfig = v.InferOutput<
  typeof AdvancedDatapathObservabilityConfigSchema
>

export const AdvancedMachineFeaturesSchema = v.pipe(
  v.partial(
    v.object({
      threadsPerCore: v.pipe(
        v.string(),
        v.description(
          'The number of threads per physical core. To disable simultaneous multithreading (SMT) set this to 1. If unset, the maximum number of threads supported per core by the underlying processor is assumed.',
        ),
      ),
    }),
  ),
  v.description('Specifies options for controlling advanced machine features.'),
)

export type AdvancedMachineFeatures = v.InferOutput<typeof AdvancedMachineFeaturesSchema>

export const AuthenticatorGroupsConfigSchema = v.pipe(
  v.partial(
    v.object({
      enabled: v.pipe(
        v.boolean(),
        v.description(
          'Whether this cluster should return group membership lookups during authentication using a group of security groups.',
        ),
      ),
      securityGroup: v.pipe(
        v.string(),
        v.description(
          'The name of the security group-of-groups to be used. Only relevant if enabled = true.',
        ),
      ),
    }),
  ),
  v.description('Configuration for returning group information from authenticators.'),
)

export type AuthenticatorGroupsConfig = v.InferOutput<typeof AuthenticatorGroupsConfigSchema>

export const AutoUpgradeOptionsSchema = v.pipe(
  v.partial(
    v.object({
      autoUpgradeStartTime: v.pipe(
        v.string(),
        v.description(
          '[Output only] This field is set when upgrades are about to commence with the approximate start time for the upgrades, in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.',
        ),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          '[Output only] This field is set when upgrades are about to commence with the description of the upgrade.',
        ),
      ),
    }),
  ),
  v.description(
    'AutoUpgradeOptions defines the set of options for the user to control how the Auto Upgrades will proceed.',
  ),
)

export type AutoUpgradeOptions = v.InferOutput<typeof AutoUpgradeOptionsSchema>

export const AutopilotConversionStatusSchema = v.pipe(
  v.partial(
    v.object({
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'DONE']),
        v.description('Output only. The current state of the conversion.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('AutopilotConversionStatus represents conversion status.'),
)

export type AutopilotConversionStatus = v.InferOutput<typeof AutopilotConversionStatusSchema>

export const WorkloadPolicyConfigSchema = v.pipe(
  v.partial(
    v.object({
      allowNetAdmin: v.pipe(
        v.boolean(),
        v.description('If true, workloads can use NET_ADMIN capability.'),
      ),
    }),
  ),
  v.description(
    'WorkloadPolicyConfig is the configuration of workload policy for autopilot clusters.',
  ),
)

export type WorkloadPolicyConfig = v.InferOutput<typeof WorkloadPolicyConfigSchema>

export const AutopilotSchema = v.pipe(
  v.partial(
    v.object({
      conversionStatus: v.pipe(
        AutopilotConversionStatusSchema,
        v.description('Output only. ConversionStatus shows conversion status.'),
        v.metadata({ readOnly: true }),
      ),
      enabled: v.pipe(v.boolean(), v.description('Enable Autopilot')),
      workloadPolicyConfig: v.pipe(
        WorkloadPolicyConfigSchema,
        v.description('Workload policy configuration for Autopilot.'),
      ),
    }),
  ),
  v.description('Autopilot is the configuration for Autopilot settings on the cluster.'),
)

export type Autopilot = v.InferOutput<typeof AutopilotSchema>

export const AutopilotCompatibilityIssueSchema = v.pipe(
  v.partial(
    v.object({
      constraintType: v.pipe(v.string(), v.description('The constraint type of the issue.')),
      description: v.pipe(v.string(), v.description('The description of the issue.')),
      documentationUrl: v.pipe(
        v.string(),
        v.description('A URL to a public documnetation, which addresses resolving this issue.'),
      ),
      incompatibilityType: v.pipe(
        v.picklist([
          'UNSPECIFIED',
          'INCOMPATIBILITY',
          'ADDITIONAL_CONFIG_REQUIRED',
          'PASSED_WITH_OPTIONAL_CONFIG',
        ]),
        v.description('The incompatibility type of this issue.'),
      ),
      lastObservation: v.pipe(
        v.string(),
        v.description('The last time when this issue was observed.'),
      ),
      subjects: v.pipe(
        v.array(v.string()),
        v.description('The name of the resources which are subject to this issue.'),
      ),
    }),
  ),
  v.description(
    'AutopilotCompatibilityIssue contains information about a specific compatibility issue with Autopilot mode.',
  ),
)

export type AutopilotCompatibilityIssue = v.InferOutput<typeof AutopilotCompatibilityIssueSchema>

export const NodeManagementSchema = v.pipe(
  v.partial(
    v.object({
      autoRepair: v.pipe(
        v.boolean(),
        v.description('Whether the nodes will be automatically repaired.'),
      ),
      autoUpgrade: v.pipe(
        v.boolean(),
        v.description('Whether the nodes will be automatically upgraded.'),
      ),
      upgradeOptions: v.pipe(
        AutoUpgradeOptionsSchema,
        v.description('Specifies the Auto Upgrade knobs for the node pool.'),
      ),
    }),
  ),
  v.description(
    'NodeManagement defines the set of node management services turned on for the node pool.',
  ),
)

export type NodeManagement = v.InferOutput<typeof NodeManagementSchema>

export const ShieldedInstanceConfigSchema = v.pipe(
  v.partial(
    v.object({
      enableIntegrityMonitoring: v.pipe(
        v.boolean(),
        v.description(
          'Defines whether the instance has integrity monitoring enabled. Enables monitoring and attestation of the boot integrity of the instance. The attestation is performed against the integrity policy baseline. This baseline is initially derived from the implicitly trusted boot image when the instance is created.',
        ),
      ),
      enableSecureBoot: v.pipe(
        v.boolean(),
        v.description(
          'Defines whether the instance has Secure Boot enabled. Secure Boot helps ensure that the system only runs authentic software by verifying the digital signature of all boot components, and halting the boot process if signature verification fails.',
        ),
      ),
    }),
  ),
  v.description('A set of Shielded Instance options.'),
)

export type ShieldedInstanceConfig = v.InferOutput<typeof ShieldedInstanceConfigSchema>

export const AutoscaledRolloutPolicySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Autoscaled rollout policy uses cluster autoscaler during blue-green upgrades to scale both the green and blue pools.',
  ),
)

export type AutoscaledRolloutPolicy = v.InferOutput<typeof AutoscaledRolloutPolicySchema>

export const StandardRolloutPolicySchema = v.pipe(
  v.partial(
    v.object({
      batchNodeCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Number of blue nodes to drain in a batch.'),
      ),
      batchPercentage: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description(
          'Percentage of the blue pool nodes to drain in a batch. The range of this field should be (0.0, 1.0].',
        ),
      ),
      batchSoakDuration: v.pipe(
        v.string(),
        v.description('Soak time after each batch gets drained. Default to zero.'),
      ),
    }),
  ),
  v.description('Standard rollout policy is the default policy for blue-green.'),
)

export type StandardRolloutPolicy = v.InferOutput<typeof StandardRolloutPolicySchema>

export const BlueGreenSettingsSchema = v.pipe(
  v.partial(
    v.object({
      autoscaledRolloutPolicy: v.pipe(
        AutoscaledRolloutPolicySchema,
        v.description('Autoscaled policy for cluster autoscaler enabled blue-green upgrade.'),
      ),
      nodePoolSoakDuration: v.pipe(
        v.string(),
        v.description(
          'Time needed after draining entire blue pool. After this period, blue pool will be cleaned up.',
        ),
      ),
      standardRolloutPolicy: v.pipe(
        StandardRolloutPolicySchema,
        v.description('Standard policy for the blue-green upgrade.'),
      ),
    }),
  ),
  v.description('Settings for blue-green upgrade.'),
)

export type BlueGreenSettings = v.InferOutput<typeof BlueGreenSettingsSchema>

export const UpgradeSettingsSchema = v.pipe(
  v.partial(
    v.object({
      blueGreenSettings: v.pipe(
        BlueGreenSettingsSchema,
        v.description('Settings for blue-green upgrade strategy.'),
      ),
      maxSurge: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The maximum number of nodes that can be created beyond the current size of the node pool during the upgrade process.',
        ),
      ),
      maxUnavailable: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The maximum number of nodes that can be simultaneously unavailable during the upgrade process. A node is considered available if its status is Ready.',
        ),
      ),
      strategy: v.pipe(
        v.picklist(['NODE_POOL_UPDATE_STRATEGY_UNSPECIFIED', 'BLUE_GREEN', 'SURGE']),
        v.description('Update strategy of the node pool.'),
      ),
    }),
  ),
  v.description(
    'These upgrade settings control the level of parallelism and the level of disruption caused by an upgrade. maxUnavailable controls the number of nodes that can be simultaneously unavailable. maxSurge controls the number of additional nodes that can be added to the node pool temporarily for the time of the upgrade to increase the number of available nodes. (maxUnavailable + maxSurge) determines the level of parallelism (how many nodes are being upgraded at the same time). Note: upgrades inevitably introduce some disruption since workloads need to be moved from old nodes to new, upgraded ones. Even if maxUnavailable=0, this holds true. (Disruption stays within the limits of PodDisruptionBudget, if it is configured.) Consider a hypothetical node pool with 5 nodes having maxSurge=2, maxUnavailable=1. This means the upgrade process upgrades 3 nodes simultaneously. It creates 2 additional (upgraded) nodes, then it brings down 3 old (not yet upgraded) nodes at the same time. This ensures that there are always at least 4 nodes available. These upgrade settings configure the upgrade strategy for the node pool. Use strategy to switch between the strategies applied to the node pool. If the strategy is SURGE, use max_surge and max_unavailable to control the level of parallelism and the level of disruption caused by upgrade. 1. maxSurge controls the number of additional nodes that can be added to the node pool temporarily for the time of the upgrade to increase the number of available nodes. 2. maxUnavailable controls the number of nodes that can be simultaneously unavailable. 3. (maxUnavailable + maxSurge) determines the level of parallelism (how many nodes are being upgraded at the same time). If the strategy is BLUE_GREEN, use blue_green_settings to configure the blue-green upgrade related settings. 1. standard_rollout_policy is the default policy. The policy is used to control the way blue pool gets drained. The draining is executed in the batch mode. The batch size could be specified as either percentage of the node pool size or the number of nodes. batch_soak_duration is the soak time after each batch gets drained. 2. node_pool_soak_duration is the soak time after all blue nodes are drained. After this period, the blue pool nodes will be deleted.',
  ),
)

export type UpgradeSettings = v.InferOutput<typeof UpgradeSettingsSchema>

export const AutoprovisioningNodePoolDefaultsSchema = v.pipe(
  v.partial(
    v.object({
      bootDiskKmsKey: v.pipe(
        v.string(),
        v.description(
          ' The Customer Managed Encryption Key used to encrypt the boot disk attached to each node in the node pool. This should be of the form projects/[KEY_PROJECT_ID]/locations/[LOCATION]/keyRings/[RING_NAME]/cryptoKeys/[KEY_NAME]. For more information about protecting resources with Cloud KMS Keys please see: https://cloud.google.com/compute/docs/disks/customer-managed-encryption',
        ),
      ),
      diskSizeGb: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Size of the disk attached to each node, specified in GB. The smallest allowed disk size is 10GB. If unspecified, the default disk size is 100GB.',
        ),
      ),
      diskType: v.pipe(
        v.string(),
        v.description(
          "Type of the disk attached to each node (e.g. 'pd-standard', 'pd-ssd' or 'pd-balanced') If unspecified, the default disk type is 'pd-standard'",
        ),
      ),
      imageType: v.pipe(
        v.string(),
        v.description(
          'The image type to use for NAP created node. Please see https://cloud.google.com/kubernetes-engine/docs/concepts/node-images for available image types.',
        ),
      ),
      insecureKubeletReadonlyPortEnabled: v.pipe(
        v.boolean(),
        v.description('Enable or disable Kubelet read only port.'),
      ),
      management: v.pipe(
        NodeManagementSchema,
        v.description('NodeManagement configuration for this NodePool.'),
      ),
      minCpuPlatform: v.pipe(
        v.string(),
        v.description(
          'Deprecated. Minimum CPU platform to be used for NAP created node pools. The instance may be scheduled on the specified or newer CPU platform. Applicable values are the friendly names of CPU platforms, such as minCpuPlatform: Intel Haswell or minCpuPlatform: Intel Sandy Bridge. For more information, read [how to specify min CPU platform](https://cloud.google.com/compute/docs/instances/specify-min-cpu-platform). This field is deprecated, min_cpu_platform should be specified using `cloud.google.com/requested-min-cpu-platform` label selector on the pod. To unset the min cpu platform field pass "automatic" as field value.',
        ),
        v.metadata({ deprecated: true }),
      ),
      oauthScopes: v.pipe(
        v.array(v.string()),
        v.description(
          'The set of Google API scopes to be made available on all of the node VMs under the "default" service account. The following scopes are recommended, but not required, and by default are not included: * `https://www.googleapis.com/auth/compute` is required for mounting persistent storage on your nodes. * `https://www.googleapis.com/auth/devstorage.read_only` is required for communicating with **gcr.io** (the [Google Container Registry](https://cloud.google.com/container-registry/)). If unspecified, no scopes are added, unless Cloud Logging or Cloud Monitoring are enabled, in which case their required scopes will be added.',
        ),
      ),
      serviceAccount: v.pipe(
        v.string(),
        v.description(
          'The Google Cloud Platform Service Account to be used by the node VMs. Specify the email address of the Service Account; otherwise, if no Service Account is specified, the "default" service account is used.',
        ),
      ),
      shieldedInstanceConfig: v.pipe(
        ShieldedInstanceConfigSchema,
        v.description('Shielded Instance options.'),
      ),
      upgradeSettings: v.pipe(
        UpgradeSettingsSchema,
        v.description('Upgrade settings control disruption and speed of the upgrade.'),
      ),
    }),
  ),
  v.description(
    'AutoprovisioningNodePoolDefaults contains defaults for a node pool created by NAP.',
  ),
)

export type AutoprovisioningNodePoolDefaults = v.InferOutput<
  typeof AutoprovisioningNodePoolDefaultsSchema
>

export const AvailableVersionSchema = v.pipe(
  v.partial(
    v.object({
      reason: v.pipe(v.string(), v.description('Reason for availability.')),
      version: v.pipe(v.string(), v.description('Kubernetes version.')),
    }),
  ),
  v.description('Deprecated.'),
  v.metadata({ deprecated: true }),
)

export type AvailableVersion = v.InferOutput<typeof AvailableVersionSchema>

export const BestEffortProvisioningSchema = v.pipe(
  v.partial(
    v.object({
      enabled: v.pipe(
        v.boolean(),
        v.description(
          'When this is enabled, cluster/node pool creations will ignore non-fatal errors like stockout to best provision as many nodes as possible right now and eventually bring up all target number of nodes',
        ),
      ),
      minProvisionNodes: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Minimum number of nodes to be provisioned to be considered as succeeded, and the rest of nodes will be provisioned gradually and eventually when stockout issue has been resolved.',
        ),
      ),
    }),
  ),
  v.description('Best effort provisioning.'),
)

export type BestEffortProvisioning = v.InferOutput<typeof BestEffortProvisioningSchema>

export const BigQueryDestinationSchema = v.pipe(
  v.partial(
    v.object({ datasetId: v.pipe(v.string(), v.description('The ID of a BigQuery Dataset.')) }),
  ),
  v.description('Parameters for using BigQuery as the destination of resource usage export.'),
)

export type BigQueryDestination = v.InferOutput<typeof BigQueryDestinationSchema>

export const PolicyBindingSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description(
          'The relative resource name of the binauthz platform policy to audit. GKE platform policies have the following format: `projects/{project_number}/platforms/gke/policies/{policy_id}`.',
        ),
      ),
    }),
  ),
  v.description('Binauthz policy that applies to this cluster.'),
)

export type PolicyBinding = v.InferOutput<typeof PolicyBindingSchema>

export const BinaryAuthorizationSchema = v.pipe(
  v.partial(
    v.object({
      enabled: v.pipe(
        v.boolean(),
        v.description(
          'This field is deprecated. Leave this unset and instead configure BinaryAuthorization using evaluation_mode. If evaluation_mode is set to anything other than EVALUATION_MODE_UNSPECIFIED, this field is ignored.',
        ),
        v.metadata({ deprecated: true }),
      ),
      evaluationMode: v.pipe(
        v.picklist([
          'EVALUATION_MODE_UNSPECIFIED',
          'DISABLED',
          'PROJECT_SINGLETON_POLICY_ENFORCE',
          'POLICY_BINDINGS',
          'POLICY_BINDINGS_AND_PROJECT_SINGLETON_POLICY_ENFORCE',
        ]),
        v.description(
          'Mode of operation for binauthz policy evaluation. If unspecified, defaults to DISABLED.',
        ),
      ),
      policyBindings: v.pipe(
        v.array(PolicyBindingSchema),
        v.description('Optional. Binauthz policies that apply to this cluster.'),
      ),
    }),
  ),
  v.description('Configuration for Binary Authorization.'),
)

export type BinaryAuthorization = v.InferOutput<typeof BinaryAuthorizationSchema>

export const BlueGreenInfoSchema = v.pipe(
  v.partial(
    v.object({
      blueInstanceGroupUrls: v.pipe(
        v.array(v.string()),
        v.description(
          'The resource URLs of the [managed instance groups] (/compute/docs/instance-groups/creating-groups-of-managed-instances) associated with blue pool.',
        ),
      ),
      bluePoolDeletionStartTime: v.pipe(
        v.string(),
        v.description(
          'Time to start deleting blue pool to complete blue-green upgrade, in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.',
        ),
      ),
      greenInstanceGroupUrls: v.pipe(
        v.array(v.string()),
        v.description(
          'The resource URLs of the [managed instance groups] (/compute/docs/instance-groups/creating-groups-of-managed-instances) associated with green pool.',
        ),
      ),
      greenPoolVersion: v.pipe(v.string(), v.description('Version of green pool.')),
      phase: v.pipe(
        v.picklist([
          'PHASE_UNSPECIFIED',
          'UPDATE_STARTED',
          'CREATING_GREEN_POOL',
          'CORDONING_BLUE_POOL',
          'WAITING_TO_DRAIN_BLUE_POOL',
          'DRAINING_BLUE_POOL',
          'NODE_POOL_SOAKING',
          'DELETING_BLUE_POOL',
          'ROLLBACK_STARTED',
        ]),
        v.description('Current blue-green upgrade phase.'),
      ),
    }),
  ),
  v.description('Information relevant to blue-green upgrade.'),
)

export type BlueGreenInfo = v.InferOutput<typeof BlueGreenInfoSchema>

export const CancelOperationRequestSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description(
          'The name (project, location, operation id) of the operation to cancel. Specified in the format `projects/*/locations/*/operations/*`.',
        ),
      ),
      operationId: v.pipe(
        v.string(),
        v.description(
          'Required. Deprecated. The server-assigned `name` of the operation. This field has been deprecated and replaced by the name field.',
        ),
        v.metadata({ deprecated: true }),
      ),
      projectId: v.pipe(
        v.string(),
        v.description(
          'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
        ),
        v.metadata({ deprecated: true }),
      ),
      zone: v.pipe(
        v.string(),
        v.description(
          'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the operation resides. This field has been deprecated and replaced by the name field.',
        ),
        v.metadata({ deprecated: true }),
      ),
    }),
  ),
  v.description('CancelOperationRequest cancels a single operation.'),
)

export type CancelOperationRequest = v.InferOutput<typeof CancelOperationRequestSchema>

export const CheckAutopilotCompatibilityResponseSchema = v.pipe(
  v.partial(
    v.object({
      issues: v.pipe(
        v.array(AutopilotCompatibilityIssueSchema),
        v.description('The list of issues for the given operation.'),
      ),
      summary: v.pipe(
        v.string(),
        v.description('The summary of the autopilot compatibility response.'),
      ),
    }),
  ),
  v.description('CheckAutopilotCompatibilityResponse has a list of compatibility issues.'),
)

export type CheckAutopilotCompatibilityResponse = v.InferOutput<
  typeof CheckAutopilotCompatibilityResponseSchema
>

export const CidrBlockSchema = v.pipe(
  v.partial(
    v.object({
      cidrBlock: v.pipe(
        v.string(),
        v.description('cidr_block must be specified in CIDR notation.'),
      ),
      displayName: v.pipe(
        v.string(),
        v.description('display_name is an optional field for users to identify CIDR blocks.'),
      ),
    }),
  ),
  v.description('CidrBlock contains an optional name and one CIDR block.'),
)

export type CidrBlock = v.InferOutput<typeof CidrBlockSchema>

export const ClientCertificateConfigSchema = v.pipe(
  v.partial(
    v.object({
      issueClientCertificate: v.pipe(v.boolean(), v.description('Issue a client certificate.')),
    }),
  ),
  v.description('Configuration for client certificates on the cluster.'),
)

export type ClientCertificateConfig = v.InferOutput<typeof ClientCertificateConfigSchema>

export const ResourceLimitSchema = v.pipe(
  v.partial(
    v.object({
      maximum: v.pipe(v.string(), v.description('Maximum amount of the resource in the cluster.')),
      minimum: v.pipe(v.string(), v.description('Minimum amount of the resource in the cluster.')),
      resourceType: v.pipe(
        v.string(),
        v.description('Resource name "cpu", "memory" or gpu-specific string.'),
      ),
    }),
  ),
  v.description(
    'Contains information about amount of some resource in the cluster. For memory, value should be in GB.',
  ),
)

export type ResourceLimit = v.InferOutput<typeof ResourceLimitSchema>

export const ClusterAutoscalingSchema = v.pipe(
  v.partial(
    v.object({
      autoprovisioningLocations: v.pipe(
        v.array(v.string()),
        v.description(
          "The list of Google Compute Engine [zones](https://cloud.google.com/compute/docs/zones#available) in which the NodePool's nodes can be created by NAP.",
        ),
      ),
      autoprovisioningNodePoolDefaults: v.pipe(
        AutoprovisioningNodePoolDefaultsSchema,
        v.description(
          'AutoprovisioningNodePoolDefaults contains defaults for a node pool created by NAP.',
        ),
      ),
      autoscalingProfile: v.pipe(
        v.picklist(['PROFILE_UNSPECIFIED', 'OPTIMIZE_UTILIZATION', 'BALANCED']),
        v.description('Defines autoscaling behaviour.'),
      ),
      enableNodeAutoprovisioning: v.pipe(
        v.boolean(),
        v.description('Enables automatic node pool creation and deletion.'),
      ),
      resourceLimits: v.pipe(
        v.array(ResourceLimitSchema),
        v.description(
          'Contains global constraints regarding minimum and maximum amount of resources in the cluster.',
        ),
      ),
    }),
  ),
  v.description(
    'ClusterAutoscaling contains global, per-cluster information required by Cluster Autoscaler to automatically adjust the size of the cluster and create/delete node pools based on the current needs.',
  ),
)

export type ClusterAutoscaling = v.InferOutput<typeof ClusterAutoscalingSchema>

export const ClusterTelemetrySchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.picklist(['UNSPECIFIED', 'DISABLED', 'ENABLED', 'SYSTEM_ONLY']),
        v.description('Type of the integration.'),
      ),
    }),
  ),
  v.description('Telemetry integration for the cluster.'),
)

export type ClusterTelemetry = v.InferOutput<typeof ClusterTelemetrySchema>

export const StatusConditionSchema = v.pipe(
  v.partial(
    v.object({
      canonicalCode: v.pipe(
        v.picklist([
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
        ]),
        v.description('Canonical code of the condition.'),
      ),
      code: v.pipe(
        v.picklist([
          'UNKNOWN',
          'GCE_STOCKOUT',
          'GKE_SERVICE_ACCOUNT_DELETED',
          'GCE_QUOTA_EXCEEDED',
          'SET_BY_OPERATOR',
          'CLOUD_KMS_KEY_ERROR',
          'CA_EXPIRING',
        ]),
        v.description(
          'Machine-friendly representation of the condition Deprecated. Use canonical_code instead.',
        ),
        v.metadata({ deprecated: true }),
      ),
      message: v.pipe(v.string(), v.description('Human-friendly representation of the condition')),
    }),
  ),
  v.description(
    'StatusCondition describes why a cluster or a node pool has a certain status (e.g., ERROR or DEGRADED).',
  ),
)

export type StatusCondition = v.InferOutput<typeof StatusConditionSchema>

export const ConfidentialNodesSchema = v.pipe(
  v.partial(
    v.object({
      enabled: v.pipe(v.boolean(), v.description('Whether Confidential Nodes feature is enabled.')),
    }),
  ),
  v.description(
    'ConfidentialNodes is configuration for the confidential nodes feature, which makes nodes run on confidential VMs.',
  ),
)

export type ConfidentialNodes = v.InferOutput<typeof ConfidentialNodesSchema>

export const CostManagementConfigSchema = v.pipe(
  v.partial(
    v.object({
      enabled: v.pipe(v.boolean(), v.description('Whether the feature is enabled or not.')),
    }),
  ),
  v.description('Configuration for fine-grained cost management feature.'),
)

export type CostManagementConfig = v.InferOutput<typeof CostManagementConfigSchema>

export const DatabaseEncryptionSchema = v.pipe(
  v.partial(
    v.object({
      keyName: v.pipe(
        v.string(),
        v.description(
          'Name of CloudKMS key to use for the encryption of secrets in etcd. Ex. projects/my-project/locations/global/keyRings/my-ring/cryptoKeys/my-key',
        ),
      ),
      state: v.pipe(
        v.picklist(['UNKNOWN', 'ENCRYPTED', 'DECRYPTED']),
        v.description('The desired state of etcd encryption.'),
      ),
    }),
  ),
  v.description('Configuration of etcd encryption.'),
)

export type DatabaseEncryption = v.InferOutput<typeof DatabaseEncryptionSchema>

export const K8sBetaAPIConfigSchema = v.pipe(
  v.partial(
    v.object({
      enabledApis: v.pipe(
        v.array(v.string()),
        v.description('api name, e.g. storage.k8s.io/v1beta1/csistoragecapacities.'),
      ),
    }),
  ),
  v.description('Kubernetes open source beta apis enabled on the cluster.'),
)

export type K8sBetaAPIConfig = v.InferOutput<typeof K8sBetaAPIConfigSchema>

export const EnterpriseConfigSchema = v.pipe(
  v.partial(
    v.object({
      clusterTier: v.pipe(
        v.picklist(['CLUSTER_TIER_UNSPECIFIED', 'STANDARD', 'ENTERPRISE']),
        v.description(
          'Output only. [Output only] cluster_tier specifies the premium tier of the cluster.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('EnterpriseConfig is the cluster enterprise configuration.'),
)

export type EnterpriseConfig = v.InferOutput<typeof EnterpriseConfigSchema>

export const FleetSchema = v.pipe(
  v.partial(
    v.object({
      membership: v.pipe(
        v.string(),
        v.description(
          '[Output only] The full resource name of the registered fleet membership of the cluster, in the format `//gkehub.googleapis.com/projects/*/locations/*/memberships/*`.',
        ),
      ),
      preRegistered: v.pipe(
        v.boolean(),
        v.description(
          '[Output only] Whether the cluster has been registered through the fleet API.',
        ),
      ),
      project: v.pipe(
        v.string(),
        v.description(
          'The Fleet host project(project ID or project number) where this cluster will be registered to. This field cannot be changed after the cluster has been registered.',
        ),
      ),
    }),
  ),
  v.description('Fleet is the fleet configuration for the cluster.'),
)

export type Fleet = v.InferOutput<typeof FleetSchema>

export const IdentityServiceConfigSchema = v.pipe(
  v.partial(
    v.object({
      enabled: v.pipe(
        v.boolean(),
        v.description('Whether to enable the Identity Service component'),
      ),
    }),
  ),
  v.description(
    'IdentityServiceConfig is configuration for Identity Service which allows customers to use external identity providers with the K8S API',
  ),
)

export type IdentityServiceConfig = v.InferOutput<typeof IdentityServiceConfigSchema>

export const PodCIDROverprovisionConfigSchema = v.pipe(
  v.partial(
    v.object({
      disable: v.pipe(
        v.boolean(),
        v.description(
          'Whether Pod CIDR overprovisioning is disabled. Note: Pod CIDR overprovisioning is enabled by default.',
        ),
      ),
    }),
  ),
  v.description('[PRIVATE FIELD] Config for pod CIDR size overprovisioning.'),
)

export type PodCIDROverprovisionConfig = v.InferOutput<typeof PodCIDROverprovisionConfigSchema>

export const IPAllocationPolicySchema = v.pipe(
  v.partial(
    v.object({
      additionalPodRangesConfig: v.pipe(
        AdditionalPodRangesConfigSchema,
        v.description(
          'Output only. [Output only] The additional pod ranges that are added to the cluster. These pod ranges can be used by new node pools to allocate pod IPs automatically. Once the range is removed it will not show up in IPAllocationPolicy.',
        ),
        v.metadata({ readOnly: true }),
      ),
      allowRouteOverlap: v.pipe(
        v.boolean(),
        v.description(
          'If true, allow allocation of cluster CIDR ranges that overlap with certain kinds of network routes. By default we do not allow cluster CIDR ranges to intersect with any user declared routes. With allow_route_overlap == true, we allow overlapping with CIDR ranges that are larger than the cluster CIDR range. If this field is set to true, then cluster and services CIDRs must be fully-specified (e.g. `10.96.0.0/14`, but not `/14`), which means: 1) When `use_ip_aliases` is true, `cluster_ipv4_cidr_block` and `services_ipv4_cidr_block` must be fully-specified. 2) When `use_ip_aliases` is false, `cluster.cluster_ipv4_cidr` muse be fully-specified.',
        ),
      ),
      clusterIpv4Cidr: v.pipe(
        v.string(),
        v.description('This field is deprecated, use cluster_ipv4_cidr_block.'),
        v.metadata({ deprecated: true }),
      ),
      clusterIpv4CidrBlock: v.pipe(
        v.string(),
        v.description(
          'The IP address range for the cluster pod IPs. If this field is set, then `cluster.cluster_ipv4_cidr` must be left blank. This field is only applicable when `use_ip_aliases` is true. Set to blank to have a range chosen with the default size. Set to /netmask (e.g. `/14`) to have a range chosen with a specific netmask. Set to a [CIDR](http://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing) notation (e.g. `10.96.0.0/14`) from the RFC-1918 private networks (e.g. `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`) to pick a specific range to use.',
        ),
      ),
      clusterSecondaryRangeName: v.pipe(
        v.string(),
        v.description(
          'The name of the secondary range to be used for the cluster CIDR block. The secondary range will be used for pod IP addresses. This must be an existing secondary range associated with the cluster subnetwork. This field is only applicable with use_ip_aliases and create_subnetwork is false.',
        ),
      ),
      createSubnetwork: v.pipe(
        v.boolean(),
        v.description(
          'Whether a new subnetwork will be created automatically for the cluster. This field is only applicable when `use_ip_aliases` is true.',
        ),
      ),
      defaultPodIpv4RangeUtilization: v.pipe(
        v.number(),
        v.description(
          'Output only. [Output only] The utilization of the cluster default IPv4 range for the pod. The ratio is Usage/[Total number of IPs in the secondary range], Usage=numNodes*numZones*podIPsPerNode.',
        ),
        v.metadata({ readOnly: true }),
      ),
      ipv6AccessType: v.pipe(
        v.picklist(['IPV6_ACCESS_TYPE_UNSPECIFIED', 'INTERNAL', 'EXTERNAL']),
        v.description('The ipv6 access type (internal or external) when create_subnetwork is true'),
      ),
      nodeIpv4Cidr: v.pipe(
        v.string(),
        v.description('This field is deprecated, use node_ipv4_cidr_block.'),
        v.metadata({ deprecated: true }),
      ),
      nodeIpv4CidrBlock: v.pipe(
        v.string(),
        v.description(
          'The IP address range of the instance IPs in this cluster. This is applicable only if `create_subnetwork` is true. Set to blank to have a range chosen with the default size. Set to /netmask (e.g. `/14`) to have a range chosen with a specific netmask. Set to a [CIDR](http://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing) notation (e.g. `10.96.0.0/14`) from the RFC-1918 private networks (e.g. `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`) to pick a specific range to use.',
        ),
      ),
      podCidrOverprovisionConfig: v.pipe(
        PodCIDROverprovisionConfigSchema,
        v.description(
          '[PRIVATE FIELD] Pod CIDR size overprovisioning config for the cluster. Pod CIDR size per node depends on max_pods_per_node. By default, the value of max_pods_per_node is doubled and then rounded off to next power of 2 to get the size of pod CIDR block per node. Example: max_pods_per_node of 30 would result in 64 IPs (/26). This config can disable the doubling of IPs (we still round off to next power of 2) Example: max_pods_per_node of 30 will result in 32 IPs (/27) when overprovisioning is disabled.',
        ),
      ),
      servicesIpv4Cidr: v.pipe(
        v.string(),
        v.description('This field is deprecated, use services_ipv4_cidr_block.'),
        v.metadata({ deprecated: true }),
      ),
      servicesIpv4CidrBlock: v.pipe(
        v.string(),
        v.description(
          'The IP address range of the services IPs in this cluster. If blank, a range will be automatically chosen with the default size. This field is only applicable when `use_ip_aliases` is true. Set to blank to have a range chosen with the default size. Set to /netmask (e.g. `/14`) to have a range chosen with a specific netmask. Set to a [CIDR](http://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing) notation (e.g. `10.96.0.0/14`) from the RFC-1918 private networks (e.g. `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`) to pick a specific range to use.',
        ),
      ),
      servicesIpv6CidrBlock: v.pipe(
        v.string(),
        v.description('Output only. [Output only] The services IPv6 CIDR block for the cluster.'),
        v.metadata({ readOnly: true }),
      ),
      servicesSecondaryRangeName: v.pipe(
        v.string(),
        v.description(
          'The name of the secondary range to be used as for the services CIDR block. The secondary range will be used for service ClusterIPs. This must be an existing secondary range associated with the cluster subnetwork. This field is only applicable with use_ip_aliases and create_subnetwork is false.',
        ),
      ),
      stackType: v.pipe(
        v.picklist(['STACK_TYPE_UNSPECIFIED', 'IPV4', 'IPV4_IPV6']),
        v.description('IP stack type'),
      ),
      subnetIpv6CidrBlock: v.pipe(
        v.string(),
        v.description(
          "Output only. [Output only] The subnet's IPv6 CIDR block used by nodes and pods.",
        ),
        v.metadata({ readOnly: true }),
      ),
      subnetworkName: v.pipe(
        v.string(),
        v.description(
          'A custom subnetwork name to be used if `create_subnetwork` is true. If this field is empty, then an automatic name will be chosen for the new subnetwork.',
        ),
      ),
      tpuIpv4CidrBlock: v.pipe(
        v.string(),
        v.description(
          'The IP address range of the Cloud TPUs in this cluster. If unspecified, a range will be automatically chosen with the default size. This field is only applicable when `use_ip_aliases` is true. If unspecified, the range will use the default size. Set to /netmask (e.g. `/14`) to have a range chosen with a specific netmask. Set to a [CIDR](http://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing) notation (e.g. `10.96.0.0/14`) from the RFC-1918 private networks (e.g. `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`) to pick a specific range to use. This field is deprecated, use cluster.tpu_config.ipv4_cidr_block instead.',
        ),
      ),
      useIpAliases: v.pipe(
        v.boolean(),
        v.description(
          'Whether alias IPs will be used for pod IPs in the cluster. This is used in conjunction with use_routes. It cannot be true if use_routes is true. If both use_ip_aliases and use_routes are false, then the server picks the default IP allocation mode',
        ),
      ),
      useRoutes: v.pipe(
        v.boolean(),
        v.description(
          'Whether routes will be used for pod IPs in the cluster. This is used in conjunction with use_ip_aliases. It cannot be true if use_ip_aliases is true. If both use_ip_aliases and use_routes are false, then the server picks the default IP allocation mode',
        ),
      ),
    }),
  ),
  v.description('Configuration for controlling how IPs are allocated in the cluster.'),
)

export type IPAllocationPolicy = v.InferOutput<typeof IPAllocationPolicySchema>

export const LegacyAbacSchema = v.pipe(
  v.partial(
    v.object({
      enabled: v.pipe(
        v.boolean(),
        v.description(
          'Whether the ABAC authorizer is enabled for this cluster. When enabled, identities in the system, including service accounts, nodes, and controllers, will have statically granted permissions beyond those provided by the RBAC configuration or IAM.',
        ),
      ),
    }),
  ),
  v.description('Configuration for the legacy Attribute Based Access Control authorization mode.'),
)

export type LegacyAbac = v.InferOutput<typeof LegacyAbacSchema>

export const LoggingComponentConfigSchema = v.pipe(
  v.partial(
    v.object({
      enableComponents: v.pipe(
        v.array(
          v.picklist([
            'COMPONENT_UNSPECIFIED',
            'SYSTEM_COMPONENTS',
            'WORKLOADS',
            'APISERVER',
            'SCHEDULER',
            'CONTROLLER_MANAGER',
          ]),
        ),
        v.description('Select components to collect logs. An empty set would disable all logging.'),
      ),
    }),
  ),
  v.description('LoggingComponentConfig is cluster logging component configuration.'),
)

export type LoggingComponentConfig = v.InferOutput<typeof LoggingComponentConfigSchema>

export const LoggingConfigSchema = v.pipe(
  v.partial(
    v.object({
      componentConfig: v.pipe(
        LoggingComponentConfigSchema,
        v.description('Logging components configuration'),
      ),
    }),
  ),
  v.description('LoggingConfig is cluster logging configuration.'),
)

export type LoggingConfig = v.InferOutput<typeof LoggingConfigSchema>

export const DailyMaintenanceWindowSchema = v.pipe(
  v.partial(
    v.object({
      duration: v.pipe(
        v.string(),
        v.description(
          '[Output only] Duration of the time window, automatically chosen to be smallest possible in the given scenario.',
        ),
      ),
      startTime: v.pipe(
        v.string(),
        v.description(
          'Time within the maintenance window to start the maintenance operations. It must be in format "HH:MM", where HH : [00-23] and MM : [00-59] GMT.',
        ),
      ),
    }),
  ),
  v.description('Time window specified for daily maintenance operations.'),
)

export type DailyMaintenanceWindow = v.InferOutput<typeof DailyMaintenanceWindowSchema>

export const MaintenanceExclusionOptionsSchema = v.pipe(
  v.partial(
    v.object({
      scope: v.pipe(
        v.picklist(['NO_UPGRADES', 'NO_MINOR_UPGRADES', 'NO_MINOR_OR_NODE_UPGRADES']),
        v.description(
          'Scope specifies the upgrade scope which upgrades are blocked by the exclusion.',
        ),
      ),
    }),
  ),
  v.description('Represents the Maintenance exclusion option.'),
)

export type MaintenanceExclusionOptions = v.InferOutput<typeof MaintenanceExclusionOptionsSchema>

export const TimeWindowSchema = v.pipe(
  v.partial(
    v.object({
      endTime: v.pipe(
        v.string(),
        v.description(
          'The time that the window ends. The end time should take place after the start time.',
        ),
      ),
      maintenanceExclusionOptions: v.pipe(
        MaintenanceExclusionOptionsSchema,
        v.description(
          'MaintenanceExclusionOptions provides maintenance exclusion related options.',
        ),
      ),
      startTime: v.pipe(v.string(), v.description('The time that the window first starts.')),
    }),
  ),
  v.description('Represents an arbitrary window of time.'),
)

export type TimeWindow = v.InferOutput<typeof TimeWindowSchema>

export const RecurringTimeWindowSchema = v.pipe(
  v.partial(
    v.object({
      recurrence: v.pipe(
        v.string(),
        v.description(
          "An RRULE (https://tools.ietf.org/html/rfc5545#section-3.8.5.3) for how this window reccurs. They go on for the span of time between the start and end time. For example, to have something repeat every weekday, you'd use: `FREQ=WEEKLY;BYDAY=MO,TU,WE,TH,FR` To repeat some window daily (equivalent to the DailyMaintenanceWindow): `FREQ=DAILY` For the first weekend of every month: `FREQ=MONTHLY;BYSETPOS=1;BYDAY=SA,SU` This specifies how frequently the window starts. Eg, if you wanted to have a 9-5 UTC-4 window every weekday, you'd use something like: ``` start time = 2019-01-01T09:00:00-0400 end time = 2019-01-01T17:00:00-0400 recurrence = FREQ=WEEKLY;BYDAY=MO,TU,WE,TH,FR ``` Windows can span multiple days. Eg, to make the window encompass every weekend from midnight Saturday till the last minute of Sunday UTC: ``` start time = 2019-01-05T00:00:00Z end time = 2019-01-07T23:59:00Z recurrence = FREQ=WEEKLY;BYDAY=SA ``` Note the start and end time's specific dates are largely arbitrary except to specify duration of the window and when it first starts. The FREQ values of HOURLY, MINUTELY, and SECONDLY are not supported.",
        ),
      ),
      window: v.pipe(TimeWindowSchema, v.description('The window of the first recurrence.')),
    }),
  ),
  v.description('Represents an arbitrary window of time that recurs.'),
)

export type RecurringTimeWindow = v.InferOutput<typeof RecurringTimeWindowSchema>

export const MaintenanceWindowSchema = v.pipe(
  v.partial(
    v.object({
      dailyMaintenanceWindow: v.pipe(
        DailyMaintenanceWindowSchema,
        v.description('DailyMaintenanceWindow specifies a daily maintenance operation window.'),
      ),
      maintenanceExclusions: v.pipe(
        v.record(v.string(), TimeWindowSchema),
        v.description(
          'Exceptions to maintenance window. Non-emergency maintenance should not occur in these windows.',
        ),
      ),
      recurringWindow: v.pipe(
        RecurringTimeWindowSchema,
        v.description(
          'RecurringWindow specifies some number of recurring time periods for maintenance to occur. The time windows may be overlapping. If no maintenance windows are set, maintenance can occur at any time.',
        ),
      ),
    }),
  ),
  v.description('MaintenanceWindow defines the maintenance window to be used for the cluster.'),
)

export type MaintenanceWindow = v.InferOutput<typeof MaintenanceWindowSchema>

export const MaintenancePolicySchema = v.pipe(
  v.partial(
    v.object({
      resourceVersion: v.pipe(
        v.string(),
        v.description(
          "A hash identifying the version of this policy, so that updates to fields of the policy won't accidentally undo intermediate changes (and so that users of the API unaware of some fields won't accidentally remove other fields). Make a `get()` request to the cluster to get the current resource version and include it with requests to set the policy.",
        ),
      ),
      window: v.pipe(
        MaintenanceWindowSchema,
        v.description('Specifies the maintenance window in which maintenance may be performed.'),
      ),
    }),
  ),
  v.description('MaintenancePolicy defines the maintenance policy to be used for the cluster.'),
)

export type MaintenancePolicy = v.InferOutput<typeof MaintenancePolicySchema>

export const MasterSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Master is the configuration for components on master.'),
)

export type Master = v.InferOutput<typeof MasterSchema>

export const MasterAuthSchema = v.pipe(
  v.partial(
    v.object({
      clientCertificate: v.pipe(
        v.string(),
        v.description(
          '[Output only] Base64-encoded public certificate used by clients to authenticate to the cluster endpoint.',
        ),
      ),
      clientCertificateConfig: v.pipe(
        ClientCertificateConfigSchema,
        v.description(
          'Configuration for client certificate authentication on the cluster. For clusters before v1.12, if no configuration is specified, a client certificate is issued.',
        ),
      ),
      clientKey: v.pipe(
        v.string(),
        v.description(
          '[Output only] Base64-encoded private key used by clients to authenticate to the cluster endpoint.',
        ),
      ),
      clusterCaCertificate: v.string(),
      password: v.pipe(
        v.string(),
        v.description(
          'The password to use for HTTP basic authentication to the master endpoint. Because the master endpoint is open to the Internet, you should create a strong password. If a password is provided for cluster creation, username must be non-empty. Warning: basic authentication is deprecated, and will be removed in GKE control plane versions 1.19 and newer. For a list of recommended authentication methods, see: https://cloud.google.com/kubernetes-engine/docs/how-to/api-server-authentication',
        ),
        v.metadata({ deprecated: true }),
      ),
      username: v.pipe(
        v.string(),
        v.description(
          'The username to use for HTTP basic authentication to the master endpoint. For clusters v1.6.0 and later, basic authentication can be disabled by leaving username unspecified (or setting it to the empty string). Warning: basic authentication is deprecated, and will be removed in GKE control plane versions 1.19 and newer. For a list of recommended authentication methods, see: https://cloud.google.com/kubernetes-engine/docs/how-to/api-server-authentication',
        ),
        v.metadata({ deprecated: true }),
      ),
    }),
  ),
  v.description(
    'The authentication information for accessing the master endpoint. Authentication can be done using HTTP basic auth or using client certificates.',
  ),
)

export type MasterAuth = v.InferOutput<typeof MasterAuthSchema>

export const MasterAuthorizedNetworksConfigSchema = v.pipe(
  v.partial(
    v.object({
      cidrBlocks: v.pipe(
        v.array(CidrBlockSchema),
        v.description(
          'cidr_blocks define up to 10 external networks that could access Kubernetes master through HTTPS.',
        ),
      ),
      enabled: v.pipe(
        v.boolean(),
        v.description('Whether or not master authorized networks is enabled.'),
      ),
      gcpPublicCidrsAccessEnabled: v.pipe(
        v.boolean(),
        v.description(
          'Whether master is accessbile via Google Compute Engine Public IP addresses.',
        ),
      ),
    }),
  ),
  v.description(
    'Configuration options for the master authorized networks feature. Enabled master authorized networks will disallow all external traffic to access Kubernetes master through HTTPS except traffic from the given CIDR blocks, Google Compute Engine Public IPs and Google Prod IPs.',
  ),
)

export type MasterAuthorizedNetworksConfig = v.InferOutput<
  typeof MasterAuthorizedNetworksConfigSchema
>

export const MeshCertificatesSchema = v.pipe(
  v.partial(
    v.object({
      enableCertificates: v.pipe(
        v.boolean(),
        v.description(
          'enable_certificates controls issuance of workload mTLS certificates. If set, the GKE Workload Identity Certificates controller and node agent will be deployed in the cluster, which can then be configured by creating a WorkloadCertificateConfig Custom Resource. Requires Workload Identity (workload_pool must be non-empty).',
        ),
      ),
    }),
  ),
  v.description('Configuration for issuance of mTLS keys and certificates to Kubernetes pods.'),
)

export type MeshCertificates = v.InferOutput<typeof MeshCertificatesSchema>

export const MonitoringComponentConfigSchema = v.pipe(
  v.partial(
    v.object({
      enableComponents: v.pipe(
        v.array(
          v.picklist([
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
        ),
        v.description(
          'Select components to collect metrics. An empty set would disable all monitoring.',
        ),
      ),
    }),
  ),
  v.description('MonitoringComponentConfig is cluster monitoring component configuration.'),
)

export type MonitoringComponentConfig = v.InferOutput<typeof MonitoringComponentConfigSchema>

export const ManagedPrometheusConfigSchema = v.pipe(
  v.partial(
    v.object({ enabled: v.pipe(v.boolean(), v.description('Enable Managed Collection.')) }),
  ),
  v.description(
    'ManagedPrometheusConfig defines the configuration for Google Cloud Managed Service for Prometheus.',
  ),
)

export type ManagedPrometheusConfig = v.InferOutput<typeof ManagedPrometheusConfigSchema>

export const MonitoringConfigSchema = v.pipe(
  v.partial(
    v.object({
      advancedDatapathObservabilityConfig: v.pipe(
        AdvancedDatapathObservabilityConfigSchema,
        v.description('Configuration of Advanced Datapath Observability features.'),
      ),
      componentConfig: v.pipe(
        MonitoringComponentConfigSchema,
        v.description('Monitoring components configuration'),
      ),
      managedPrometheusConfig: v.pipe(
        ManagedPrometheusConfigSchema,
        v.description('Enable Google Cloud Managed Service for Prometheus in the cluster.'),
      ),
    }),
  ),
  v.description('MonitoringConfig is cluster monitoring configuration.'),
)

export type MonitoringConfig = v.InferOutput<typeof MonitoringConfigSchema>

export const DefaultSnatStatusSchema = v.pipe(
  v.partial(
    v.object({
      disabled: v.pipe(v.boolean(), v.description('Disables cluster default sNAT rules.')),
    }),
  ),
  v.description(
    'DefaultSnatStatus contains the desired state of whether default sNAT should be disabled on the cluster.',
  ),
)

export type DefaultSnatStatus = v.InferOutput<typeof DefaultSnatStatusSchema>

export const DNSConfigSchema = v.pipe(
  v.partial(
    v.object({
      clusterDns: v.pipe(
        v.picklist(['PROVIDER_UNSPECIFIED', 'PLATFORM_DEFAULT', 'CLOUD_DNS', 'KUBE_DNS']),
        v.description('cluster_dns indicates which in-cluster DNS provider should be used.'),
      ),
      clusterDnsDomain: v.pipe(
        v.string(),
        v.description('cluster_dns_domain is the suffix used for all cluster service records.'),
      ),
      clusterDnsScope: v.pipe(
        v.picklist(['DNS_SCOPE_UNSPECIFIED', 'CLUSTER_SCOPE', 'VPC_SCOPE']),
        v.description('cluster_dns_scope indicates the scope of access to cluster DNS records.'),
      ),
    }),
  ),
  v.description('DNSConfig contains the desired set of options for configuring clusterDNS.'),
)

export type DNSConfig = v.InferOutput<typeof DNSConfigSchema>

export const GatewayAPIConfigSchema = v.pipe(
  v.partial(
    v.object({
      channel: v.pipe(
        v.picklist([
          'CHANNEL_UNSPECIFIED',
          'CHANNEL_DISABLED',
          'CHANNEL_EXPERIMENTAL',
          'CHANNEL_STANDARD',
        ]),
        v.description('The Gateway API release channel to use for Gateway API.'),
      ),
    }),
  ),
  v.description('GatewayAPIConfig contains the desired config of Gateway API on this cluster.'),
)

export type GatewayAPIConfig = v.InferOutput<typeof GatewayAPIConfigSchema>

export const ClusterNetworkPerformanceConfigSchema = v.pipe(
  v.partial(
    v.object({
      totalEgressBandwidthTier: v.pipe(
        v.picklist(['TIER_UNSPECIFIED', 'TIER_1']),
        v.description('Specifies the total network bandwidth tier for the NodePool.'),
      ),
    }),
  ),
  v.description('Configuration of all network bandwidth tiers'),
)

export type ClusterNetworkPerformanceConfig = v.InferOutput<
  typeof ClusterNetworkPerformanceConfigSchema
>

export const ServiceExternalIPsConfigSchema = v.pipe(
  v.partial(
    v.object({
      enabled: v.pipe(
        v.boolean(),
        v.description('Whether Services with ExternalIPs field are allowed or not.'),
      ),
    }),
  ),
  v.description('Config to block services with externalIPs field.'),
)

export type ServiceExternalIPsConfig = v.InferOutput<typeof ServiceExternalIPsConfigSchema>

export const NetworkConfigSchema = v.pipe(
  v.partial(
    v.object({
      datapathProvider: v.pipe(
        v.picklist(['DATAPATH_PROVIDER_UNSPECIFIED', 'LEGACY_DATAPATH', 'ADVANCED_DATAPATH']),
        v.description(
          'The desired datapath provider for this cluster. By default, uses the IPTables-based kube-proxy implementation.',
        ),
      ),
      defaultSnatStatus: v.pipe(
        DefaultSnatStatusSchema,
        v.description(
          'Whether the cluster disables default in-node sNAT rules. In-node sNAT rules will be disabled when default_snat_status is disabled. When disabled is set to false, default IP masquerade rules will be applied to the nodes to prevent sNAT on cluster internal traffic.',
        ),
      ),
      dnsConfig: v.pipe(
        DNSConfigSchema,
        v.description('DNSConfig contains clusterDNS config for this cluster.'),
      ),
      enableFqdnNetworkPolicy: v.pipe(
        v.boolean(),
        v.description('Whether FQDN Network Policy is enabled on this cluster.'),
      ),
      enableIntraNodeVisibility: v.pipe(
        v.boolean(),
        v.description(
          'Whether Intra-node visibility is enabled for this cluster. This makes same node pod to pod traffic visible for VPC network.',
        ),
      ),
      enableL4ilbSubsetting: v.pipe(
        v.boolean(),
        v.description('Whether L4ILB Subsetting is enabled for this cluster.'),
      ),
      enableMultiNetworking: v.pipe(
        v.boolean(),
        v.description('Whether multi-networking is enabled for this cluster.'),
      ),
      gatewayApiConfig: v.pipe(
        GatewayAPIConfigSchema,
        v.description(
          'GatewayAPIConfig contains the desired config of Gateway API on this cluster.',
        ),
      ),
      inTransitEncryptionConfig: v.pipe(
        v.picklist([
          'IN_TRANSIT_ENCRYPTION_CONFIG_UNSPECIFIED',
          'IN_TRANSIT_ENCRYPTION_DISABLED',
          'IN_TRANSIT_ENCRYPTION_INTER_NODE_TRANSPARENT',
        ]),
        v.description('Specify the details of in-transit encryption.'),
      ),
      network: v.pipe(
        v.string(),
        v.description(
          'Output only. The relative name of the Google Compute Engine network(https://cloud.google.com/compute/docs/networks-and-firewalls#networks) to which the cluster is connected. Example: projects/my-project/global/networks/my-network',
        ),
      ),
      networkPerformanceConfig: v.pipe(
        ClusterNetworkPerformanceConfigSchema,
        v.description('Network bandwidth tier configuration.'),
      ),
      privateIpv6GoogleAccess: v.pipe(
        v.picklist([
          'PRIVATE_IPV6_GOOGLE_ACCESS_UNSPECIFIED',
          'PRIVATE_IPV6_GOOGLE_ACCESS_DISABLED',
          'PRIVATE_IPV6_GOOGLE_ACCESS_TO_GOOGLE',
          'PRIVATE_IPV6_GOOGLE_ACCESS_BIDIRECTIONAL',
        ]),
        v.description(
          'The desired state of IPv6 connectivity to Google Services. By default, no private IPv6 access to or from Google Services (all access will be via IPv4)',
        ),
      ),
      serviceExternalIpsConfig: v.pipe(
        ServiceExternalIPsConfigSchema,
        v.description(
          'ServiceExternalIPsConfig specifies if services with externalIPs field are blocked or not.',
        ),
      ),
      subnetwork: v.pipe(
        v.string(),
        v.description(
          'Output only. The relative name of the Google Compute Engine [subnetwork](https://cloud.google.com/compute/docs/vpc) to which the cluster is connected. Example: projects/my-project/regions/us-central1/subnetworks/my-subnet',
        ),
      ),
    }),
  ),
  v.description('NetworkConfig reports the relative names of network & subnetwork.'),
)

export type NetworkConfig = v.InferOutput<typeof NetworkConfigSchema>

export const NetworkPolicySchema = v.pipe(
  v.partial(
    v.object({
      enabled: v.pipe(
        v.boolean(),
        v.description('Whether network policy is enabled on the cluster.'),
      ),
      provider: v.pipe(
        v.picklist(['PROVIDER_UNSPECIFIED', 'CALICO']),
        v.description('The selected network policy provider.'),
      ),
    }),
  ),
  v.description(
    'Configuration options for the NetworkPolicy feature. https://kubernetes.io/docs/concepts/services-networking/networkpolicies/',
  ),
)

export type NetworkPolicy = v.InferOutput<typeof NetworkPolicySchema>

export const EphemeralStorageConfigSchema = v.pipe(
  v.partial(
    v.object({
      localSsdCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          "Number of local SSDs to use to back ephemeral storage. Uses NVMe interfaces. The limit for this value is dependent upon the maximum number of disk available on a machine per zone. See: https://cloud.google.com/compute/docs/disks/local-ssd for more information. A zero (or unset) value has different meanings depending on machine type being used: 1. For pre-Gen3 machines, which support flexible numbers of local ssds, zero (or unset) means to disable using local SSDs as ephemeral storage. 2. For Gen3 machines which dictate a specific number of local ssds, zero (or unset) means to use the default number of local ssds that goes with that machine type. For example, for a c3-standard-8-lssd machine, 2 local ssds would be provisioned. For c3-standard-8 (which doesn't support local ssds), 0 will be provisioned. See https://cloud.google.com/compute/docs/disks/local-ssd#choose_number_local_ssds for more info.",
        ),
      ),
    }),
  ),
  v.description(
    'EphemeralStorageConfig contains configuration for the ephemeral storage filesystem.',
  ),
)

export type EphemeralStorageConfig = v.InferOutput<typeof EphemeralStorageConfigSchema>

export const EphemeralStorageLocalSsdConfigSchema = v.pipe(
  v.partial(
    v.object({
      localSsdCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          "Number of local SSDs to use to back ephemeral storage. Uses NVMe interfaces. A zero (or unset) value has different meanings depending on machine type being used: 1. For pre-Gen3 machines, which support flexible numbers of local ssds, zero (or unset) means to disable using local SSDs as ephemeral storage. The limit for this value is dependent upon the maximum number of disk available on a machine per zone. See: https://cloud.google.com/compute/docs/disks/local-ssd for more information. 2. For Gen3 machines which dictate a specific number of local ssds, zero (or unset) means to use the default number of local ssds that goes with that machine type. For example, for a c3-standard-8-lssd machine, 2 local ssds would be provisioned. For c3-standard-8 (which doesn't support local ssds), 0 will be provisioned. See https://cloud.google.com/compute/docs/disks/local-ssd#choose_number_local_ssds for more info.",
        ),
      ),
    }),
  ),
  v.description(
    'EphemeralStorageLocalSsdConfig contains configuration for the node ephemeral storage using Local SSDs.',
  ),
)

export type EphemeralStorageLocalSsdConfig = v.InferOutput<
  typeof EphemeralStorageLocalSsdConfigSchema
>

export const FastSocketSchema = v.pipe(
  v.partial(
    v.object({
      enabled: v.pipe(
        v.boolean(),
        v.description('Whether Fast Socket features are enabled in the node pool.'),
      ),
    }),
  ),
  v.description('Configuration of Fast Socket feature.'),
)

export type FastSocket = v.InferOutput<typeof FastSocketSchema>

export const GcfsConfigSchema = v.pipe(
  v.partial(v.object({ enabled: v.pipe(v.boolean(), v.description('Whether to use GCFS.')) })),
  v.description('GcfsConfig contains configurations of Google Container File System.'),
)

export type GcfsConfig = v.InferOutput<typeof GcfsConfigSchema>

export const VirtualNICSchema = v.pipe(
  v.partial(
    v.object({
      enabled: v.pipe(
        v.boolean(),
        v.description('Whether gVNIC features are enabled in the node pool.'),
      ),
    }),
  ),
  v.description('Configuration of gVNIC feature.'),
)

export type VirtualNIC = v.InferOutput<typeof VirtualNICSchema>

export const OpportunisticMaintenanceStrategySchema = v.pipe(
  v.partial(
    v.object({
      maintenanceAvailabilityWindow: v.pipe(
        v.string(),
        v.description(
          'The window of time that opportunistic maintenance can run. Example: A setting of 14 days implies that opportunistic maintenance can only be ran in the 2 weeks leading up to the scheduled maintenance date. Setting 28 days allows opportunistic maintenance to run at any time in the scheduled maintenance window (all `PERIODIC` maintenance is set 28 days in advance).',
        ),
      ),
      minNodesPerPool: v.pipe(
        v.string(),
        v.description(
          'The minimum nodes required to be available in a pool. Blocks maintenance if it would cause the number of running nodes to dip below this value.',
        ),
      ),
      nodeIdleTimeWindow: v.pipe(
        v.string(),
        v.description(
          'The amount of time that a node can remain idle (no customer owned workloads running), before triggering maintenance.',
        ),
      ),
    }),
  ),
  v.description('Strategy that will trigger maintenance on behalf of the customer.'),
)

export type OpportunisticMaintenanceStrategy = v.InferOutput<
  typeof OpportunisticMaintenanceStrategySchema
>

export const HostMaintenancePolicySchema = v.pipe(
  v.partial(
    v.object({
      maintenanceInterval: v.pipe(
        v.picklist(['MAINTENANCE_INTERVAL_UNSPECIFIED', 'AS_NEEDED', 'PERIODIC']),
        v.description('Specifies the frequency of planned maintenance events.'),
      ),
      opportunisticMaintenanceStrategy: v.pipe(
        OpportunisticMaintenanceStrategySchema,
        v.description('Strategy that will trigger maintenance on behalf of the customer.'),
      ),
    }),
  ),
  v.description(
    'HostMaintenancePolicy contains the maintenance policy for the hosts on which the GKE VMs run on.',
  ),
)

export type HostMaintenancePolicy = v.InferOutput<typeof HostMaintenancePolicySchema>

export const NodeKubeletConfigSchema = v.pipe(
  v.partial(
    v.object({
      cpuCfsQuota: v.pipe(
        v.boolean(),
        v.description(
          "Enable CPU CFS quota enforcement for containers that specify CPU limits. This option is enabled by default which makes kubelet use CFS quota (https://www.kernel.org/doc/Documentation/scheduler/sched-bwc.txt) to enforce container CPU limits. Otherwise, CPU limits will not be enforced at all. Disable this option to mitigate CPU throttling problems while still having your pods to be in Guaranteed QoS class by specifying the CPU limits. The default value is 'true' if unspecified.",
        ),
      ),
      cpuCfsQuotaPeriod: v.pipe(
        v.string(),
        v.description(
          'Set the CPU CFS quota period value \'cpu.cfs_period_us\'. The string must be a sequence of decimal numbers, each with optional fraction and a unit suffix, such as "300ms". Valid time units are "ns", "us" (or "µs"), "ms", "s", "m", "h". The value must be a positive duration.',
        ),
      ),
      cpuManagerPolicy: v.pipe(
        v.string(),
        v.description(
          'Control the CPU management policy on the node. See https://kubernetes.io/docs/tasks/administer-cluster/cpu-management-policies/ The following values are allowed. * "none": the default, which represents the existing scheduling behavior. * "static": allows pods with certain resource characteristics to be granted increased CPU affinity and exclusivity on the node. The default value is \'none\' if unspecified.',
        ),
      ),
      insecureKubeletReadonlyPortEnabled: v.pipe(
        v.boolean(),
        v.description('Enable or disable Kubelet read only port.'),
      ),
      podPidsLimit: v.pipe(
        v.string(),
        v.description(
          'Set the Pod PID limits. See https://kubernetes.io/docs/concepts/policy/pid-limiting/#pod-pid-limits Controls the maximum number of processes allowed to run in a pod. The value must be greater than or equal to 1024 and less than 4194304.',
        ),
      ),
    }),
  ),
  v.description('Node kubelet configs.'),
)

export type NodeKubeletConfig = v.InferOutput<typeof NodeKubeletConfigSchema>

export const LinuxNodeConfigSchema = v.pipe(
  v.partial(
    v.object({
      cgroupMode: v.pipe(
        v.picklist(['CGROUP_MODE_UNSPECIFIED', 'CGROUP_MODE_V1', 'CGROUP_MODE_V2']),
        v.description('cgroup_mode specifies the cgroup mode to be used on the node.'),
      ),
      sysctls: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'The Linux kernel parameters to be applied to the nodes and all pods running on the nodes. The following parameters are supported. net.core.busy_poll net.core.busy_read net.core.netdev_max_backlog net.core.rmem_max net.core.wmem_default net.core.wmem_max net.core.optmem_max net.core.somaxconn net.ipv4.tcp_rmem net.ipv4.tcp_wmem net.ipv4.tcp_tw_reuse',
        ),
      ),
    }),
  ),
  v.description('Parameters that can be configured on Linux nodes.'),
)

export type LinuxNodeConfig = v.InferOutput<typeof LinuxNodeConfigSchema>

export const LocalNvmeSsdBlockConfigSchema = v.pipe(
  v.partial(
    v.object({
      localSsdCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          "Number of local NVMe SSDs to use. The limit for this value is dependent upon the maximum number of disk available on a machine per zone. See: https://cloud.google.com/compute/docs/disks/local-ssd for more information. A zero (or unset) value has different meanings depending on machine type being used: 1. For pre-Gen3 machines, which support flexible numbers of local ssds, zero (or unset) means to disable using local SSDs as ephemeral storage. 2. For Gen3 machines which dictate a specific number of local ssds, zero (or unset) means to use the default number of local ssds that goes with that machine type. For example, for a c3-standard-8-lssd machine, 2 local ssds would be provisioned. For c3-standard-8 (which doesn't support local ssds), 0 will be provisioned. See https://cloud.google.com/compute/docs/disks/local-ssd#choose_number_local_ssds for more info.",
        ),
      ),
    }),
  ),
  v.description(
    'LocalNvmeSsdBlockConfig contains configuration for using raw-block local NVMe SSDs',
  ),
)

export type LocalNvmeSsdBlockConfig = v.InferOutput<typeof LocalNvmeSsdBlockConfigSchema>

export const LoggingVariantConfigSchema = v.pipe(
  v.partial(
    v.object({
      variant: v.pipe(
        v.picklist(['VARIANT_UNSPECIFIED', 'DEFAULT', 'MAX_THROUGHPUT']),
        v.description('Logging variant deployed on nodes.'),
      ),
    }),
  ),
  v.description('LoggingVariantConfig specifies the behaviour of the logging component.'),
)

export type LoggingVariantConfig = v.InferOutput<typeof LoggingVariantConfigSchema>

export const NodePoolLoggingConfigSchema = v.pipe(
  v.partial(
    v.object({
      variantConfig: v.pipe(
        LoggingVariantConfigSchema,
        v.description('Logging variant configuration.'),
      ),
    }),
  ),
  v.description('NodePoolLoggingConfig specifies logging configuration for nodepools.'),
)

export type NodePoolLoggingConfig = v.InferOutput<typeof NodePoolLoggingConfigSchema>

export const ReservationAffinitySchema = v.pipe(
  v.partial(
    v.object({
      consumeReservationType: v.pipe(
        v.picklist(['UNSPECIFIED', 'NO_RESERVATION', 'ANY_RESERVATION', 'SPECIFIC_RESERVATION']),
        v.description('Corresponds to the type of reservation consumption.'),
      ),
      key: v.pipe(
        v.string(),
        v.description(
          'Corresponds to the label key of a reservation resource. To target a SPECIFIC_RESERVATION by name, specify "compute.googleapis.com/reservation-name" as the key and specify the name of your reservation as its value.',
        ),
      ),
      values: v.pipe(
        v.array(v.string()),
        v.description('Corresponds to the label value(s) of reservation resource(s).'),
      ),
    }),
  ),
  v.description(
    '[ReservationAffinity](https://cloud.google.com/compute/docs/instances/reserving-zonal-resources) is the configuration of desired reservation which instances could take capacity from.',
  ),
)

export type ReservationAffinity = v.InferOutput<typeof ReservationAffinitySchema>

export const ResourceManagerTagsSchema = v.pipe(
  v.partial(
    v.object({
      tags: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Tags must be in one of the following formats ([KEY]=[VALUE]) 1. `tagKeys/{tag_key_id}=tagValues/{tag_value_id}` 2. `{org_id}/{tag_key_name}={tag_value_name}` 3. `{project_id}/{tag_key_name}={tag_value_name}`',
        ),
      ),
    }),
  ),
  v.description(
    'A map of resource manager tag keys and values to be attached to the nodes for managing Compute Engine firewalls using Network Firewall Policies. Tags must be according to specifications in https://cloud.google.com/vpc/docs/tags-firewalls-overview#specifications. A maximum of 5 tag key-value pairs can be specified. Existing tags will be replaced with new values.',
  ),
)

export type ResourceManagerTags = v.InferOutput<typeof ResourceManagerTagsSchema>

export const SandboxConfigSchema = v.pipe(
  v.partial(
    v.object({
      sandboxType: v.pipe(
        v.string(),
        v.description("Type of the sandbox to use for the node (e.g. 'gvisor')"),
        v.metadata({ deprecated: true }),
      ),
      type: v.pipe(
        v.picklist(['UNSPECIFIED', 'GVISOR']),
        v.description('Type of the sandbox to use for the node.'),
      ),
    }),
  ),
  v.description('SandboxConfig contains configurations of the sandbox to use for the node.'),
)

export type SandboxConfig = v.InferOutput<typeof SandboxConfigSchema>

export const SecondaryBootDiskSchema = v.pipe(
  v.partial(
    v.object({
      diskImage: v.pipe(
        v.string(),
        v.description('Fully-qualified resource ID for an existing disk image.'),
      ),
      mode: v.pipe(
        v.picklist(['MODE_UNSPECIFIED', 'CONTAINER_IMAGE_CACHE']),
        v.description('Disk mode (container image cache, etc.)'),
      ),
    }),
  ),
  v.description(
    'SecondaryBootDisk represents a persistent disk attached to a node with special configurations based on its mode.',
  ),
)

export type SecondaryBootDisk = v.InferOutput<typeof SecondaryBootDiskSchema>

export const NodeAffinitySchema = v.pipe(
  v.partial(
    v.object({
      key: v.pipe(v.string(), v.description('Key for NodeAffinity.')),
      operator: v.pipe(
        v.picklist(['OPERATOR_UNSPECIFIED', 'IN', 'NOT_IN']),
        v.description('Operator for NodeAffinity.'),
      ),
      values: v.pipe(v.array(v.string()), v.description('Values for NodeAffinity.')),
    }),
  ),
  v.description(
    'Specifies the NodeAffinity key, values, and affinity operator according to [shared sole tenant node group affinities](https://cloud.google.com/compute/docs/nodes/sole-tenant-nodes#node_affinity_and_anti-affinity).',
  ),
)

export type NodeAffinity = v.InferOutput<typeof NodeAffinitySchema>

export const SoleTenantConfigSchema = v.pipe(
  v.partial(
    v.object({
      nodeAffinities: v.pipe(
        v.array(NodeAffinitySchema),
        v.description('NodeAffinities used to match to a shared sole tenant node group.'),
      ),
    }),
  ),
  v.description(
    'SoleTenantConfig contains the NodeAffinities to specify what shared sole tenant node groups should back the node pool.',
  ),
)

export type SoleTenantConfig = v.InferOutput<typeof SoleTenantConfigSchema>

export const NodeTaintSchema = v.pipe(
  v.partial(
    v.object({
      effect: v.pipe(
        v.picklist(['EFFECT_UNSPECIFIED', 'NO_SCHEDULE', 'PREFER_NO_SCHEDULE', 'NO_EXECUTE']),
        v.description('Effect for taint.'),
      ),
      key: v.pipe(v.string(), v.description('Key for taint.')),
      value: v.pipe(v.string(), v.description('Value for taint.')),
    }),
  ),
  v.description(
    'Kubernetes taint is composed of three fields: key, value, and effect. Effect can only be one of three types: NoSchedule, PreferNoSchedule or NoExecute. See [here](https://kubernetes.io/docs/concepts/configuration/taint-and-toleration) for more information, including usage and the valid values.',
  ),
)

export type NodeTaint = v.InferOutput<typeof NodeTaintSchema>

export const WindowsNodeConfigSchema = v.pipe(
  v.partial(
    v.object({
      osVersion: v.pipe(
        v.picklist(['OS_VERSION_UNSPECIFIED', 'OS_VERSION_LTSC2019', 'OS_VERSION_LTSC2022']),
        v.description('OSVersion specifies the Windows node config to be used on the node'),
      ),
    }),
  ),
  v.description(
    'Parameters that can be configured on Windows nodes. Windows Node Config that define the parameters that will be used to configure the Windows node pool settings',
  ),
)

export type WindowsNodeConfig = v.InferOutput<typeof WindowsNodeConfigSchema>

export const WorkloadMetadataConfigSchema = v.pipe(
  v.partial(
    v.object({
      mode: v.pipe(
        v.picklist(['MODE_UNSPECIFIED', 'GCE_METADATA', 'GKE_METADATA']),
        v.description(
          'Mode is the configuration for how to expose metadata to workloads running on the node pool.',
        ),
      ),
      nodeMetadata: v.pipe(
        v.picklist(['UNSPECIFIED', 'SECURE', 'EXPOSE', 'GKE_METADATA_SERVER']),
        v.description(
          'NodeMetadata is the configuration for how to expose metadata to the workloads running on the node.',
        ),
        v.metadata({ deprecated: true }),
      ),
    }),
  ),
  v.description(
    'WorkloadMetadataConfig defines the metadata configuration to expose to workloads on the node pool.',
  ),
)

export type WorkloadMetadataConfig = v.InferOutput<typeof WorkloadMetadataConfigSchema>

export const NodeConfigSchema = v.pipe(
  v.partial(
    v.object({
      accelerators: v.pipe(
        v.array(AcceleratorConfigSchema),
        v.description(
          'A list of hardware accelerators to be attached to each node. See https://cloud.google.com/compute/docs/gpus for more information about support for GPUs.',
        ),
      ),
      advancedMachineFeatures: v.pipe(
        AdvancedMachineFeaturesSchema,
        v.description('Advanced features for the Compute Engine VM.'),
      ),
      bootDiskKmsKey: v.pipe(
        v.string(),
        v.description(
          ' The Customer Managed Encryption Key used to encrypt the boot disk attached to each node in the node pool. This should be of the form projects/[KEY_PROJECT_ID]/locations/[LOCATION]/keyRings/[RING_NAME]/cryptoKeys/[KEY_NAME]. For more information about protecting resources with Cloud KMS Keys please see: https://cloud.google.com/compute/docs/disks/customer-managed-encryption',
        ),
      ),
      confidentialNodes: v.pipe(
        ConfidentialNodesSchema,
        v.description(
          'Confidential nodes config. All the nodes in the node pool will be Confidential VM once enabled.',
        ),
      ),
      diskSizeGb: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Size of the disk attached to each node, specified in GB. The smallest allowed disk size is 10GB. If unspecified, the default disk size is 100GB.',
        ),
      ),
      diskType: v.pipe(
        v.string(),
        v.description(
          "Type of the disk attached to each node (e.g. 'pd-standard', 'pd-ssd' or 'pd-balanced') If unspecified, the default disk type is 'pd-standard'",
        ),
      ),
      enableConfidentialStorage: v.pipe(
        v.boolean(),
        v.description('Optional. Reserved for future use.'),
      ),
      ephemeralStorageConfig: v.pipe(
        EphemeralStorageConfigSchema,
        v.description(
          'Parameters for the ephemeral storage filesystem. If unspecified, ephemeral storage is backed by the boot disk.',
        ),
      ),
      ephemeralStorageLocalSsdConfig: v.pipe(
        EphemeralStorageLocalSsdConfigSchema,
        v.description(
          'Parameters for the node ephemeral storage using Local SSDs. If unspecified, ephemeral storage is backed by the boot disk. This field is functionally equivalent to the ephemeral_storage_config',
        ),
      ),
      fastSocket: v.pipe(
        FastSocketSchema,
        v.description('Enable or disable NCCL fast socket for the node pool.'),
      ),
      gcfsConfig: v.pipe(
        GcfsConfigSchema,
        v.description('GCFS (Google Container File System) configs.'),
      ),
      gvnic: v.pipe(VirtualNICSchema, v.description('Enable or disable gvnic on the node pool.')),
      hostMaintenancePolicy: v.pipe(
        HostMaintenancePolicySchema,
        v.description(
          'HostMaintenancePolicy contains the desired maintenance policy for the Google Compute Engine hosts.',
        ),
      ),
      imageType: v.pipe(
        v.string(),
        v.description(
          'The image type to use for this node. Note that for a given image type, the latest version of it will be used. Please see https://cloud.google.com/kubernetes-engine/docs/concepts/node-images for available image types.',
        ),
      ),
      kubeletConfig: v.pipe(NodeKubeletConfigSchema, v.description('Node kubelet configs.')),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          "The map of Kubernetes labels (key/value pairs) to be applied to each node. These will added in addition to any default label(s) that Kubernetes may apply to the node. In case of conflict in label keys, the applied set may differ depending on the Kubernetes version -- it's best to assume the behavior is undefined and conflicts should be avoided. For more information, including usage and the valid values, see: https://kubernetes.io/docs/concepts/overview/working-with-objects/labels/",
        ),
      ),
      linuxNodeConfig: v.pipe(
        LinuxNodeConfigSchema,
        v.description('Parameters that can be configured on Linux nodes.'),
      ),
      localNvmeSsdBlockConfig: v.pipe(
        LocalNvmeSsdBlockConfigSchema,
        v.description('Parameters for using raw-block Local NVMe SSDs.'),
      ),
      localSsdCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The number of local SSD disks to be attached to the node. The limit for this value is dependent upon the maximum number of disks available on a machine per zone. See: https://cloud.google.com/compute/docs/disks/local-ssd for more information.',
        ),
      ),
      loggingConfig: v.pipe(NodePoolLoggingConfigSchema, v.description('Logging configuration.')),
      machineType: v.pipe(
        v.string(),
        v.description(
          'The name of a Google Compute Engine [machine type](https://cloud.google.com/compute/docs/machine-types). If unspecified, the default machine type is `e2-medium`.',
        ),
      ),
      metadata: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'The metadata key/value pairs assigned to instances in the cluster. Keys must conform to the regexp `[a-zA-Z0-9-_]+` and be less than 128 bytes in length. These are reflected as part of a URL in the metadata server. Additionally, to avoid ambiguity, keys must not conflict with any other metadata keys for the project or be one of the reserved keys: - "cluster-location" - "cluster-name" - "cluster-uid" - "configure-sh" - "containerd-configure-sh" - "enable-oslogin" - "gci-ensure-gke-docker" - "gci-metrics-enabled" - "gci-update-strategy" - "instance-template" - "kube-env" - "startup-script" - "user-data" - "disable-address-manager" - "windows-startup-script-ps1" - "common-psm1" - "k8s-node-setup-psm1" - "install-ssh-psm1" - "user-profile-psm1" Values are free-form strings, and only have meaning as interpreted by the image running in the instance. The only restriction placed on them is that each value\'s size must be less than or equal to 32 KB. The total size of all keys and values must be less than 512 KB.',
        ),
      ),
      minCpuPlatform: v.pipe(
        v.string(),
        v.description(
          'Minimum CPU platform to be used by this instance. The instance may be scheduled on the specified or newer CPU platform. Applicable values are the friendly names of CPU platforms, such as `minCpuPlatform: "Intel Haswell"` or `minCpuPlatform: "Intel Sandy Bridge"`. For more information, read [how to specify min CPU platform](https://cloud.google.com/compute/docs/instances/specify-min-cpu-platform).',
        ),
      ),
      nodeGroup: v.pipe(
        v.string(),
        v.description(
          'Setting this field will assign instances of this pool to run on the specified node group. This is useful for running workloads on [sole tenant nodes](https://cloud.google.com/compute/docs/nodes/sole-tenant-nodes).',
        ),
      ),
      oauthScopes: v.pipe(
        v.array(v.string()),
        v.description(
          'The set of Google API scopes to be made available on all of the node VMs under the "default" service account. The following scopes are recommended, but not required, and by default are not included: * `https://www.googleapis.com/auth/compute` is required for mounting persistent storage on your nodes. * `https://www.googleapis.com/auth/devstorage.read_only` is required for communicating with **gcr.io** (the [Google Container Registry](https://cloud.google.com/container-registry/)). If unspecified, no scopes are added, unless Cloud Logging or Cloud Monitoring are enabled, in which case their required scopes will be added.',
        ),
      ),
      preemptible: v.pipe(
        v.boolean(),
        v.description(
          'Whether the nodes are created as preemptible VM instances. See: https://cloud.google.com/compute/docs/instances/preemptible for more information about preemptible VM instances.',
        ),
      ),
      reservationAffinity: v.pipe(
        ReservationAffinitySchema,
        v.description(
          'The optional reservation affinity. Setting this field will apply the specified [Zonal Compute Reservation](https://cloud.google.com/compute/docs/instances/reserving-zonal-resources) to this node pool.',
        ),
      ),
      resourceLabels: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'The resource labels for the node pool to use to annotate any related Google Compute Engine resources.',
        ),
      ),
      resourceManagerTags: v.pipe(
        ResourceManagerTagsSchema,
        v.description('A map of resource manager tag keys and values to be attached to the nodes.'),
      ),
      sandboxConfig: v.pipe(
        SandboxConfigSchema,
        v.description('Sandbox configuration for this node.'),
      ),
      secondaryBootDisks: v.pipe(
        v.array(SecondaryBootDiskSchema),
        v.description('List of secondary boot disks attached to the nodes.'),
      ),
      serviceAccount: v.pipe(
        v.string(),
        v.description(
          'The Google Cloud Platform Service Account to be used by the node VMs. Specify the email address of the Service Account; otherwise, if no Service Account is specified, the "default" service account is used.',
        ),
      ),
      shieldedInstanceConfig: v.pipe(
        ShieldedInstanceConfigSchema,
        v.description('Shielded Instance options.'),
      ),
      soleTenantConfig: v.pipe(
        SoleTenantConfigSchema,
        v.description('Parameters for node pools to be backed by shared sole tenant node groups.'),
      ),
      spot: v.pipe(
        v.boolean(),
        v.description(
          'Spot flag for enabling Spot VM, which is a rebrand of the existing preemptible flag.',
        ),
      ),
      tags: v.pipe(
        v.array(v.string()),
        v.description(
          'The list of instance tags applied to all nodes. Tags are used to identify valid sources or targets for network firewalls and are specified by the client during cluster or node pool creation. Each tag within the list must comply with RFC1035.',
        ),
      ),
      taints: v.pipe(
        v.array(NodeTaintSchema),
        v.description(
          'List of kubernetes taints to be applied to each node. For more information, including usage and the valid values, see: https://kubernetes.io/docs/concepts/configuration/taint-and-toleration/',
        ),
      ),
      windowsNodeConfig: v.pipe(
        WindowsNodeConfigSchema,
        v.description('Parameters that can be configured on Windows nodes.'),
      ),
      workloadMetadataConfig: v.pipe(
        WorkloadMetadataConfigSchema,
        v.description('The workload metadata configuration for this node.'),
      ),
    }),
  ),
  v.description(
    'Parameters that describe the nodes in a cluster. GKE Autopilot clusters do not recognize parameters in `NodeConfig`. Use AutoprovisioningNodePoolDefaults instead.',
  ),
)

export type NodeConfig = v.InferOutput<typeof NodeConfigSchema>

export const NetworkTagsSchema = v.pipe(
  v.partial(
    v.object({ tags: v.pipe(v.array(v.string()), v.description('List of network tags.')) }),
  ),
  v.description(
    "Collection of Compute Engine network tags that can be applied to a node's underlying VM instance. (See `tags` field in [`NodeConfig`](/kubernetes-engine/docs/reference/rest/v1/NodeConfig)).",
  ),
)

export type NetworkTags = v.InferOutput<typeof NetworkTagsSchema>

export const NodePoolAutoConfigSchema = v.pipe(
  v.partial(
    v.object({
      networkTags: v.pipe(
        NetworkTagsSchema,
        v.description(
          'The list of instance tags applied to all nodes. Tags are used to identify valid sources or targets for network firewalls and are specified by the client during cluster creation. Each tag within the list must comply with RFC1035.',
        ),
      ),
      resourceManagerTags: v.pipe(
        ResourceManagerTagsSchema,
        v.description(
          'Resource manager tag keys and values to be attached to the nodes for managing Compute Engine firewalls using Network Firewall Policies.',
        ),
      ),
    }),
  ),
  v.description(
    'node pool configs that apply to all auto-provisioned node pools in autopilot clusters and node auto-provisioning enabled clusters',
  ),
)

export type NodePoolAutoConfig = v.InferOutput<typeof NodePoolAutoConfigSchema>

export const NodeConfigDefaultsSchema = v.pipe(
  v.partial(
    v.object({
      gcfsConfig: v.pipe(
        GcfsConfigSchema,
        v.description('GCFS (Google Container File System, also known as Riptide) options.'),
      ),
      hostMaintenancePolicy: v.pipe(
        HostMaintenancePolicySchema,
        v.description(
          'HostMaintenancePolicy contains the desired maintenance policy for the Google Compute Engine hosts.',
        ),
      ),
      loggingConfig: v.pipe(
        NodePoolLoggingConfigSchema,
        v.description('Logging configuration for node pools.'),
      ),
    }),
  ),
  v.description('Subset of NodeConfig message that has defaults.'),
)

export type NodeConfigDefaults = v.InferOutput<typeof NodeConfigDefaultsSchema>

export const NodePoolDefaultsSchema = v.pipe(
  v.partial(
    v.object({
      nodeConfigDefaults: v.pipe(
        NodeConfigDefaultsSchema,
        v.description('Subset of NodeConfig message that has defaults.'),
      ),
    }),
  ),
  v.description('Subset of Nodepool message that has defaults.'),
)

export type NodePoolDefaults = v.InferOutput<typeof NodePoolDefaultsSchema>

export const NodePoolAutoscalingSchema = v.pipe(
  v.partial(
    v.object({
      autoprovisioned: v.pipe(
        v.boolean(),
        v.description('Can this node pool be deleted automatically.'),
      ),
      enabled: v.pipe(v.boolean(), v.description('Is autoscaling enabled for this node pool.')),
      locationPolicy: v.pipe(
        v.picklist(['LOCATION_POLICY_UNSPECIFIED', 'BALANCED', 'ANY']),
        v.description('Location policy used when scaling up a nodepool.'),
      ),
      maxNodeCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Maximum number of nodes for one location in the NodePool. Must be >= min_node_count. There has to be enough quota to scale up the cluster.',
        ),
      ),
      minNodeCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Minimum number of nodes for one location in the NodePool. Must be >= 1 and <= max_node_count.',
        ),
      ),
      totalMaxNodeCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Maximum number of nodes in the node pool. Must be greater than total_min_node_count. There has to be enough quota to scale up the cluster. The total_*_node_count fields are mutually exclusive with the *_node_count fields.',
        ),
      ),
      totalMinNodeCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Minimum number of nodes in the node pool. Must be greater than 1 less than total_max_node_count. The total_*_node_count fields are mutually exclusive with the *_node_count fields.',
        ),
      ),
    }),
  ),
  v.description(
    'NodePoolAutoscaling contains information required by cluster autoscaler to adjust the size of the node pool to the current cluster usage.',
  ),
)

export type NodePoolAutoscaling = v.InferOutput<typeof NodePoolAutoscalingSchema>

export const NetworkPerformanceConfigSchema = v.pipe(
  v.partial(
    v.object({
      externalIpEgressBandwidthTier: v.pipe(
        v.picklist(['TIER_UNSPECIFIED', 'TIER_1']),
        v.description(
          'Specifies the network bandwidth tier for the NodePool for traffic to external/public IP addresses.',
        ),
      ),
      totalEgressBandwidthTier: v.pipe(
        v.picklist(['TIER_UNSPECIFIED', 'TIER_1']),
        v.description('Specifies the total network bandwidth tier for the NodePool.'),
      ),
    }),
  ),
  v.description('Configuration of all network bandwidth tiers'),
)

export type NetworkPerformanceConfig = v.InferOutput<typeof NetworkPerformanceConfigSchema>

export const NodeNetworkConfigSchema = v.pipe(
  v.partial(
    v.object({
      additionalNodeNetworkConfigs: v.pipe(
        v.array(AdditionalNodeNetworkConfigSchema),
        v.description(
          'We specify the additional node networks for this node pool using this list. Each node network corresponds to an additional interface',
        ),
      ),
      additionalPodNetworkConfigs: v.pipe(
        v.array(AdditionalPodNetworkConfigSchema),
        v.description(
          'We specify the additional pod networks for this node pool using this list. Each pod network corresponds to an additional alias IP range for the node',
        ),
      ),
      createPodRange: v.pipe(
        v.boolean(),
        v.description(
          'Input only. Whether to create a new range for pod IPs in this node pool. Defaults are provided for `pod_range` and `pod_ipv4_cidr_block` if they are not specified. If neither `create_pod_range` or `pod_range` are specified, the cluster-level default (`ip_allocation_policy.cluster_ipv4_cidr_block`) is used. Only applicable if `ip_allocation_policy.use_ip_aliases` is true. This field cannot be changed after the node pool has been created.',
        ),
      ),
      enablePrivateNodes: v.pipe(
        v.boolean(),
        v.description(
          'Whether nodes have internal IP addresses only. If enable_private_nodes is not specified, then the value is derived from cluster.privateClusterConfig.enablePrivateNodes',
        ),
      ),
      networkPerformanceConfig: v.pipe(
        NetworkPerformanceConfigSchema,
        v.description('Network bandwidth tier configuration.'),
      ),
      podCidrOverprovisionConfig: v.pipe(
        PodCIDROverprovisionConfigSchema,
        v.description(
          '[PRIVATE FIELD] Pod CIDR size overprovisioning config for the nodepool. Pod CIDR size per node depends on max_pods_per_node. By default, the value of max_pods_per_node is rounded off to next power of 2 and we then double that to get the size of pod CIDR block per node. Example: max_pods_per_node of 30 would result in 64 IPs (/26). This config can disable the doubling of IPs (we still round off to next power of 2) Example: max_pods_per_node of 30 will result in 32 IPs (/27) when overprovisioning is disabled.',
        ),
      ),
      podIpv4CidrBlock: v.pipe(
        v.string(),
        v.description(
          'The IP address range for pod IPs in this node pool. Only applicable if `create_pod_range` is true. Set to blank to have a range chosen with the default size. Set to /netmask (e.g. `/14`) to have a range chosen with a specific netmask. Set to a [CIDR](https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing) notation (e.g. `10.96.0.0/14`) to pick a specific range to use. Only applicable if `ip_allocation_policy.use_ip_aliases` is true. This field cannot be changed after the node pool has been created.',
        ),
      ),
      podIpv4RangeUtilization: v.pipe(
        v.number(),
        v.description(
          'Output only. [Output only] The utilization of the IPv4 range for the pod. The ratio is Usage/[Total number of IPs in the secondary range], Usage=numNodes*numZones*podIPsPerNode.',
        ),
        v.metadata({ readOnly: true }),
      ),
      podRange: v.pipe(
        v.string(),
        v.description(
          'The ID of the secondary range for pod IPs. If `create_pod_range` is true, this ID is used for the new range. If `create_pod_range` is false, uses an existing secondary range with this ID. Only applicable if `ip_allocation_policy.use_ip_aliases` is true. This field cannot be changed after the node pool has been created.',
        ),
      ),
    }),
  ),
  v.description('Parameters for node pool-level network config.'),
)

export type NodeNetworkConfig = v.InferOutput<typeof NodeNetworkConfigSchema>

export const PlacementPolicySchema = v.pipe(
  v.partial(
    v.object({
      policyName: v.pipe(
        v.string(),
        v.description(
          'If set, refers to the name of a custom resource policy supplied by the user. The resource policy must be in the same project and region as the node pool. If not found, InvalidArgument error is returned.',
        ),
      ),
      tpuTopology: v.pipe(
        v.string(),
        v.description(
          'TPU placement topology for pod slice node pool. https://cloud.google.com/tpu/docs/types-topologies#tpu_topologies',
        ),
      ),
      type: v.pipe(
        v.picklist(['TYPE_UNSPECIFIED', 'COMPACT']),
        v.description('The type of placement.'),
      ),
    }),
  ),
  v.description('PlacementPolicy defines the placement policy used by the node pool.'),
)

export type PlacementPolicy = v.InferOutput<typeof PlacementPolicySchema>

export const QueuedProvisioningSchema = v.pipe(
  v.partial(
    v.object({
      enabled: v.pipe(
        v.boolean(),
        v.description(
          'Denotes that this nodepool is QRM specific, meaning nodes can be only obtained through queuing via the Cluster Autoscaler ProvisioningRequest API.',
        ),
      ),
    }),
  ),
  v.description('QueuedProvisioning defines the queued provisioning used by the node pool.'),
)

export type QueuedProvisioning = v.InferOutput<typeof QueuedProvisioningSchema>

export const UpdateInfoSchema = v.pipe(
  v.partial(
    v.object({
      blueGreenInfo: v.pipe(
        BlueGreenInfoSchema,
        v.description('Information of a blue-green upgrade.'),
      ),
    }),
  ),
  v.description(
    'UpdateInfo contains resource (instance groups, etc), status and other intermediate information relevant to a node pool upgrade.',
  ),
)

export type UpdateInfo = v.InferOutput<typeof UpdateInfoSchema>

export const NodePoolSchema = v.pipe(
  v.partial(
    v.object({
      autoscaling: v.pipe(
        NodePoolAutoscalingSchema,
        v.description(
          'Autoscaler configuration for this NodePool. Autoscaler is enabled only if a valid configuration is present.',
        ),
      ),
      bestEffortProvisioning: v.pipe(
        BestEffortProvisioningSchema,
        v.description('Enable best effort provisioning for nodes'),
      ),
      conditions: v.pipe(
        v.array(StatusConditionSchema),
        v.description('Which conditions caused the current node pool state.'),
      ),
      config: v.pipe(NodeConfigSchema, v.description('The node configuration of the pool.')),
      etag: v.pipe(
        v.string(),
        v.description(
          'This checksum is computed by the server based on the value of node pool fields, and may be sent on update requests to ensure the client has an up-to-date value before proceeding.',
        ),
      ),
      initialNodeCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The initial node count for the pool. You must ensure that your Compute Engine [resource quota](https://cloud.google.com/compute/quotas) is sufficient for this number of instances. You must also have available firewall and routes quota.',
        ),
      ),
      instanceGroupUrls: v.pipe(
        v.array(v.string()),
        v.description(
          '[Output only] The resource URLs of the [managed instance groups](https://cloud.google.com/compute/docs/instance-groups/creating-groups-of-managed-instances) associated with this node pool. During the node pool blue-green upgrade operation, the URLs contain both blue and green resources.',
        ),
      ),
      locations: v.pipe(
        v.array(v.string()),
        v.description(
          "The list of Google Compute Engine [zones](https://cloud.google.com/compute/docs/zones#available) in which the NodePool's nodes should be located. If this value is unspecified during node pool creation, the [Cluster.Locations](https://cloud.google.com/kubernetes-engine/docs/reference/rest/v1/projects.locations.clusters#Cluster.FIELDS.locations) value will be used, instead. Warning: changing node pool locations will result in nodes being added and/or removed.",
        ),
      ),
      management: v.pipe(
        NodeManagementSchema,
        v.description('NodeManagement configuration for this NodePool.'),
      ),
      maxPodsConstraint: v.pipe(
        MaxPodsConstraintSchema,
        v.description(
          'The constraint on the maximum number of pods that can be run simultaneously on a node in the node pool.',
        ),
      ),
      name: v.pipe(v.string(), v.description('The name of the node pool.')),
      networkConfig: v.pipe(
        NodeNetworkConfigSchema,
        v.description(
          'Networking configuration for this NodePool. If specified, it overrides the cluster-level defaults.',
        ),
      ),
      placementPolicy: v.pipe(
        PlacementPolicySchema,
        v.description('Specifies the node placement policy.'),
      ),
      podIpv4CidrSize: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('[Output only] The pod CIDR block size per node in this node pool.'),
      ),
      queuedProvisioning: v.pipe(
        QueuedProvisioningSchema,
        v.description('Specifies the configuration of queued provisioning.'),
      ),
      selfLink: v.pipe(
        v.string(),
        v.description('[Output only] Server-defined URL for the resource.'),
      ),
      status: v.pipe(
        v.picklist([
          'STATUS_UNSPECIFIED',
          'PROVISIONING',
          'RUNNING',
          'RUNNING_WITH_ERROR',
          'RECONCILING',
          'STOPPING',
          'ERROR',
        ]),
        v.description('[Output only] The status of the nodes in this pool instance.'),
      ),
      statusMessage: v.pipe(
        v.string(),
        v.description(
          '[Output only] Deprecated. Use conditions instead. Additional information about the current status of this node pool instance, if available.',
        ),
        v.metadata({ deprecated: true }),
      ),
      updateInfo: v.pipe(
        UpdateInfoSchema,
        v.description(
          'Output only. [Output only] Update info contains relevant information during a node pool update.',
        ),
        v.metadata({ readOnly: true }),
      ),
      upgradeSettings: v.pipe(
        UpgradeSettingsSchema,
        v.description('Upgrade settings control disruption and speed of the upgrade.'),
      ),
      version: v.pipe(
        v.string(),
        v.description(
          "The version of Kubernetes running on this NodePool's nodes. If unspecified, it defaults as described [here](https://cloud.google.com/kubernetes-engine/versioning#specifying_node_version).",
        ),
      ),
    }),
  ),
  v.description(
    "NodePool contains the name and configuration for a cluster's node pool. Node pools are a set of nodes (i.e. VM's), with a common configuration and specification, under the control of the cluster master. They may have a set of Kubernetes labels applied to them, which may be used to reference them during pod scheduling. They may also be resized up or down, to accommodate the workload.",
  ),
)

export type NodePool = v.InferOutput<typeof NodePoolSchema>

export const FilterSchema = v.pipe(
  v.partial(
    v.object({
      eventType: v.pipe(
        v.array(
          v.picklist([
            'EVENT_TYPE_UNSPECIFIED',
            'UPGRADE_AVAILABLE_EVENT',
            'UPGRADE_EVENT',
            'SECURITY_BULLETIN_EVENT',
          ]),
        ),
        v.description('Event types to allowlist.'),
      ),
    }),
  ),
  v.description(
    'Allows filtering to one or more specific event types. If event types are present, those and only those event types will be transmitted to the cluster. Other types will be skipped. If no filter is specified, or no event types are present, all event types will be sent',
  ),
)

export type Filter = v.InferOutput<typeof FilterSchema>

export const PubSubSchema = v.pipe(
  v.partial(
    v.object({
      enabled: v.pipe(v.boolean(), v.description('Enable notifications for Pub/Sub.')),
      filter: v.pipe(
        FilterSchema,
        v.description(
          'Allows filtering to one or more specific event types. If no filter is specified, or if a filter is specified with no event types, all event types will be sent',
        ),
      ),
      topic: v.pipe(
        v.string(),
        v.description(
          'The desired Pub/Sub topic to which notifications will be sent by GKE. Format is `projects/{project}/topics/{topic}`.',
        ),
      ),
    }),
  ),
  v.description('Pub/Sub specific notification config.'),
)

export type PubSub = v.InferOutput<typeof PubSubSchema>

export const NotificationConfigSchema = v.pipe(
  v.partial(
    v.object({ pubsub: v.pipe(PubSubSchema, v.description('Notification config for Pub/Sub.')) }),
  ),
  v.description('NotificationConfig is the configuration of notifications.'),
)

export type NotificationConfig = v.InferOutput<typeof NotificationConfigSchema>

export const ParentProductConfigSchema = v.pipe(
  v.partial(
    v.object({
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description('Labels contain the configuration of the parent product.'),
      ),
      productName: v.pipe(
        v.string(),
        v.description('Name of the parent product associated with the cluster.'),
      ),
    }),
  ),
  v.description(
    'ParentProductConfig is the configuration of the parent product of the cluster. This field is used by Google internal products that are built on top of a GKE cluster and take the ownership of the cluster.',
  ),
)

export type ParentProductConfig = v.InferOutput<typeof ParentProductConfigSchema>

export const PodSecurityPolicyConfigSchema = v.pipe(
  v.partial(
    v.object({
      enabled: v.pipe(
        v.boolean(),
        v.description(
          'Enable the PodSecurityPolicy controller for this cluster. If enabled, pods must be valid under a PodSecurityPolicy to be created.',
        ),
      ),
    }),
  ),
  v.description('Configuration for the PodSecurityPolicy feature.'),
)

export type PodSecurityPolicyConfig = v.InferOutput<typeof PodSecurityPolicyConfigSchema>

export const PrivateClusterMasterGlobalAccessConfigSchema = v.pipe(
  v.partial(
    v.object({
      enabled: v.pipe(v.boolean(), v.description('Whenever master is accessible globally or not.')),
    }),
  ),
  v.description('Configuration for controlling master global access settings.'),
)

export type PrivateClusterMasterGlobalAccessConfig = v.InferOutput<
  typeof PrivateClusterMasterGlobalAccessConfigSchema
>

export const PrivateClusterConfigSchema = v.pipe(
  v.partial(
    v.object({
      enablePrivateEndpoint: v.pipe(
        v.boolean(),
        v.description("Whether the master's internal IP address is used as the cluster endpoint."),
      ),
      enablePrivateNodes: v.pipe(
        v.boolean(),
        v.description(
          'Whether nodes have internal IP addresses only. If enabled, all nodes are given only RFC 1918 private addresses and communicate with the master via private networking.',
        ),
      ),
      masterGlobalAccessConfig: v.pipe(
        PrivateClusterMasterGlobalAccessConfigSchema,
        v.description('Controls master global access settings.'),
      ),
      masterIpv4CidrBlock: v.pipe(
        v.string(),
        v.description(
          "The IP range in CIDR notation to use for the hosted master network. This range will be used for assigning internal IP addresses to the master or set of masters, as well as the ILB VIP. This range must not overlap with any other ranges in use within the cluster's network.",
        ),
      ),
      peeringName: v.pipe(
        v.string(),
        v.description('Output only. The peering name in the customer VPC used by this cluster.'),
      ),
      privateEndpoint: v.pipe(
        v.string(),
        v.description("Output only. The internal IP address of this cluster's master endpoint."),
      ),
      privateEndpointSubnetwork: v.pipe(
        v.string(),
        v.description(
          "Subnet to provision the master's private endpoint during cluster creation. Specified in projects/*/regions/*/subnetworks/* format.",
        ),
      ),
      publicEndpoint: v.pipe(
        v.string(),
        v.description("Output only. The external IP address of this cluster's master endpoint."),
      ),
    }),
  ),
  v.description('Configuration options for private clusters.'),
)

export type PrivateClusterConfig = v.InferOutput<typeof PrivateClusterConfigSchema>

export const WorkloadConfigSchema = v.pipe(
  v.partial(
    v.object({
      auditMode: v.pipe(
        v.picklist(['MODE_UNSPECIFIED', 'DISABLED', 'BASIC', 'BASELINE', 'RESTRICTED']),
        v.description("Sets which mode of auditing should be used for the cluster's workloads."),
      ),
    }),
  ),
  v.description(
    'WorkloadConfig defines the flags to enable or disable the workload configurations for the cluster.',
  ),
)

export type WorkloadConfig = v.InferOutput<typeof WorkloadConfigSchema>

export const ProtectConfigSchema = v.pipe(
  v.partial(
    v.object({
      workloadConfig: v.pipe(
        WorkloadConfigSchema,
        v.description(
          "WorkloadConfig defines which actions are enabled for a cluster's workload configurations.",
        ),
      ),
      workloadVulnerabilityMode: v.pipe(
        v.picklist(['WORKLOAD_VULNERABILITY_MODE_UNSPECIFIED', 'DISABLED', 'BASIC']),
        v.description(
          'Sets which mode to use for Protect workload vulnerability scanning feature.',
        ),
      ),
    }),
  ),
  v.description(
    'ProtectConfig defines the flags needed to enable/disable features for the Protect API.',
  ),
)

export type ProtectConfig = v.InferOutput<typeof ProtectConfigSchema>

export const ReleaseChannelSchema = v.pipe(
  v.partial(
    v.object({
      channel: v.pipe(
        v.picklist(['UNSPECIFIED', 'RAPID', 'REGULAR', 'STABLE']),
        v.description('channel specifies which release channel the cluster is subscribed to.'),
      ),
    }),
  ),
  v.description(
    'ReleaseChannel indicates which release channel a cluster is subscribed to. Release channels are arranged in order of risk. When a cluster is subscribed to a release channel, Google maintains both the master version and the node version. Node auto-upgrade defaults to true and cannot be disabled.',
  ),
)

export type ReleaseChannel = v.InferOutput<typeof ReleaseChannelSchema>

export const ConsumptionMeteringConfigSchema = v.pipe(
  v.partial(
    v.object({
      enabled: v.pipe(
        v.boolean(),
        v.description(
          'Whether to enable consumption metering for this cluster. If enabled, a second BigQuery table will be created to hold resource consumption records.',
        ),
      ),
    }),
  ),
  v.description('Parameters for controlling consumption metering.'),
)

export type ConsumptionMeteringConfig = v.InferOutput<typeof ConsumptionMeteringConfigSchema>

export const ResourceUsageExportConfigSchema = v.pipe(
  v.partial(
    v.object({
      bigqueryDestination: v.pipe(
        BigQueryDestinationSchema,
        v.description('Configuration to use BigQuery as usage export destination.'),
      ),
      consumptionMeteringConfig: v.pipe(
        ConsumptionMeteringConfigSchema,
        v.description('Configuration to enable resource consumption metering.'),
      ),
      enableNetworkEgressMetering: v.pipe(
        v.boolean(),
        v.description(
          'Whether to enable network egress metering for this cluster. If enabled, a daemonset will be created in the cluster to meter network egress traffic.',
        ),
      ),
    }),
  ),
  v.description('Configuration for exporting cluster resource usages.'),
)

export type ResourceUsageExportConfig = v.InferOutput<typeof ResourceUsageExportConfigSchema>

export const SecurityPostureConfigSchema = v.pipe(
  v.partial(
    v.object({
      mode: v.pipe(
        v.picklist(['MODE_UNSPECIFIED', 'DISABLED', 'BASIC']),
        v.description('Sets which mode to use for Security Posture features.'),
      ),
      vulnerabilityMode: v.pipe(
        v.picklist([
          'VULNERABILITY_MODE_UNSPECIFIED',
          'VULNERABILITY_DISABLED',
          'VULNERABILITY_BASIC',
          'VULNERABILITY_ENTERPRISE',
        ]),
        v.description('Sets which mode to use for vulnerability scanning.'),
      ),
    }),
  ),
  v.description(
    'SecurityPostureConfig defines the flags needed to enable/disable features for the Security Posture API.',
  ),
)

export type SecurityPostureConfig = v.InferOutput<typeof SecurityPostureConfigSchema>

export const ShieldedNodesSchema = v.pipe(
  v.partial(
    v.object({
      enabled: v.pipe(
        v.boolean(),
        v.description('Whether Shielded Nodes features are enabled on all nodes in this cluster.'),
      ),
    }),
  ),
  v.description('Configuration of Shielded Nodes feature.'),
)

export type ShieldedNodes = v.InferOutput<typeof ShieldedNodesSchema>

export const TpuConfigSchema = v.pipe(
  v.partial(
    v.object({
      enabled: v.pipe(
        v.boolean(),
        v.description('Whether Cloud TPU integration is enabled or not.'),
      ),
      ipv4CidrBlock: v.pipe(
        v.string(),
        v.description('IPv4 CIDR block reserved for Cloud TPU in the VPC.'),
      ),
      useServiceNetworking: v.pipe(
        v.boolean(),
        v.description('Whether to use service networking for Cloud TPU or not.'),
      ),
    }),
  ),
  v.description('Configuration for Cloud TPU.'),
)

export type TpuConfig = v.InferOutput<typeof TpuConfigSchema>

export const VerticalPodAutoscalingSchema = v.pipe(
  v.partial(
    v.object({ enabled: v.pipe(v.boolean(), v.description('Enables vertical pod autoscaling.')) }),
  ),
  v.description(
    'VerticalPodAutoscaling contains global, per-cluster information required by Vertical Pod Autoscaler to automatically adjust the resources of pods controlled by it.',
  ),
)

export type VerticalPodAutoscaling = v.InferOutput<typeof VerticalPodAutoscalingSchema>

export const WorkloadALTSConfigSchema = v.pipe(
  v.partial(
    v.object({
      enableAlts: v.pipe(
        v.boolean(),
        v.description(
          'enable_alts controls whether the alts handshaker should be enabled or not for direct-path. Requires Workload Identity (workload_pool must be non-empty).',
        ),
      ),
    }),
  ),
  v.description('Configuration for direct-path (via ALTS) with workload identity.'),
)

export type WorkloadALTSConfig = v.InferOutput<typeof WorkloadALTSConfigSchema>

export const WorkloadCertificatesSchema = v.pipe(
  v.partial(
    v.object({
      enableCertificates: v.pipe(
        v.boolean(),
        v.description(
          'enable_certificates controls issuance of workload mTLS certificates. If set, the GKE Workload Identity Certificates controller and node agent will be deployed in the cluster, which can then be configured by creating a WorkloadCertificateConfig Custom Resource. Requires Workload Identity (workload_pool must be non-empty).',
        ),
      ),
    }),
  ),
  v.description('Configuration for issuance of mTLS keys and certificates to Kubernetes pods.'),
)

export type WorkloadCertificates = v.InferOutput<typeof WorkloadCertificatesSchema>

export const WorkloadIdentityConfigSchema = v.pipe(
  v.partial(
    v.object({
      identityNamespace: v.pipe(
        v.string(),
        v.description('IAM Identity Namespace to attach all Kubernetes Service Accounts to.'),
        v.metadata({ deprecated: true }),
      ),
      identityProvider: v.pipe(
        v.string(),
        v.description('identity provider is the third party identity provider.'),
      ),
      workloadPool: v.pipe(
        v.string(),
        v.description('The workload pool to attach all Kubernetes service accounts to.'),
      ),
    }),
  ),
  v.description('Configuration for the use of Kubernetes Service Accounts in GCP IAM policies.'),
)

export type WorkloadIdentityConfig = v.InferOutput<typeof WorkloadIdentityConfigSchema>

export const ClusterSchema = v.pipe(
  v.partial(
    v.object({
      addonsConfig: v.pipe(
        AddonsConfigSchema,
        v.description('Configurations for the various addons available to run in the cluster.'),
      ),
      authenticatorGroupsConfig: v.pipe(
        AuthenticatorGroupsConfigSchema,
        v.description('Configuration controlling RBAC group membership information.'),
      ),
      autopilot: v.pipe(AutopilotSchema, v.description('Autopilot configuration for the cluster.')),
      autoscaling: v.pipe(
        ClusterAutoscalingSchema,
        v.description('Cluster-level autoscaling configuration.'),
      ),
      binaryAuthorization: v.pipe(
        BinaryAuthorizationSchema,
        v.description('Configuration for Binary Authorization.'),
      ),
      clusterIpv4Cidr: v.pipe(
        v.string(),
        v.description(
          'The IP address range of the container pods in this cluster, in [CIDR](http://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing) notation (e.g. `10.96.0.0/14`). Leave blank to have one automatically chosen or specify a `/14` block in `10.0.0.0/8`.',
        ),
      ),
      clusterTelemetry: v.pipe(
        ClusterTelemetrySchema,
        v.description('Telemetry integration for the cluster.'),
      ),
      conditions: v.pipe(
        v.array(StatusConditionSchema),
        v.description('Which conditions caused the current cluster state.'),
      ),
      confidentialNodes: v.pipe(
        ConfidentialNodesSchema,
        v.description(
          'Configuration of Confidential Nodes. All the nodes in the cluster will be Confidential VM once enabled.',
        ),
      ),
      costManagementConfig: v.pipe(
        CostManagementConfigSchema,
        v.description('Configuration for the fine-grained cost management feature.'),
      ),
      createTime: v.pipe(
        v.string(),
        v.description(
          '[Output only] The time the cluster was created, in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.',
        ),
      ),
      currentMasterVersion: v.pipe(
        v.string(),
        v.description('[Output only] The current software version of the master endpoint.'),
      ),
      currentNodeCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          '[Output only] The number of nodes currently in the cluster. Deprecated. Call Kubernetes API directly to retrieve node information.',
        ),
        v.metadata({ deprecated: true }),
      ),
      currentNodeVersion: v.pipe(
        v.string(),
        v.description(
          "[Output only] Deprecated, use [NodePool.version](https://cloud.google.com/kubernetes-engine/docs/reference/rest/v1beta1/projects.locations.clusters.nodePools) instead. The current version of the node software components. If they are currently at multiple versions because they're in the process of being upgraded, this reflects the minimum version of all nodes.",
        ),
        v.metadata({ deprecated: true }),
      ),
      databaseEncryption: v.pipe(
        DatabaseEncryptionSchema,
        v.description('Configuration of etcd encryption.'),
      ),
      defaultMaxPodsConstraint: v.pipe(
        MaxPodsConstraintSchema,
        v.description(
          'The default constraint on the maximum number of pods that can be run simultaneously on a node in the node pool of this cluster. Only honored if cluster created with IP Alias support.',
        ),
      ),
      description: v.pipe(v.string(), v.description('An optional description of this cluster.')),
      enableK8sBetaApis: v.pipe(
        K8sBetaAPIConfigSchema,
        v.description('Kubernetes open source beta apis enabled on the cluster. Only beta apis.'),
      ),
      enableKubernetesAlpha: v.pipe(
        v.boolean(),
        v.description(
          'Kubernetes alpha features are enabled on this cluster. This includes alpha API groups (e.g. v1beta1) and features that may not be production ready in the kubernetes version of the master and nodes. The cluster has no SLA for uptime and master/node upgrades are disabled. Alpha enabled clusters are automatically deleted thirty days after creation.',
        ),
      ),
      enableTpu: v.pipe(
        v.boolean(),
        v.description(
          'Enable the ability to use Cloud TPUs in this cluster. This field is deprecated, use tpu_config.enabled instead.',
        ),
      ),
      endpoint: v.pipe(
        v.string(),
        v.description(
          "[Output only] The IP address of this cluster's master endpoint. The endpoint can be accessed from the internet at `https://username:password@endpoint/`. See the `masterAuth` property of this resource for username and password information.",
        ),
      ),
      enterpriseConfig: v.pipe(
        EnterpriseConfigSchema,
        v.description('GKE Enterprise Configuration.'),
      ),
      etag: v.pipe(
        v.string(),
        v.description(
          'This checksum is computed by the server based on the value of cluster fields, and may be sent on update requests to ensure the client has an up-to-date value before proceeding.',
        ),
      ),
      expireTime: v.pipe(
        v.string(),
        v.description(
          '[Output only] The time the cluster will be automatically deleted in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.',
        ),
      ),
      fleet: v.pipe(FleetSchema, v.description('Fleet information for the cluster.')),
      id: v.pipe(
        v.string(),
        v.description('Output only. Unique id for the cluster.'),
        v.metadata({ readOnly: true }),
      ),
      identityServiceConfig: v.pipe(
        IdentityServiceConfigSchema,
        v.description('Configuration for Identity Service component.'),
      ),
      initialClusterVersion: v.pipe(
        v.string(),
        v.description(
          'The initial Kubernetes version for this cluster. Valid versions are those found in validMasterVersions returned by getServerConfig. The version can be upgraded over time; such upgrades are reflected in currentMasterVersion and currentNodeVersion. Users may specify either explicit versions offered by Kubernetes Engine or version aliases, which have the following behavior: - "latest": picks the highest valid Kubernetes version - "1.X": picks the highest valid patch+gke.N patch in the 1.X version - "1.X.Y": picks the highest valid gke.N patch in the 1.X.Y version - "1.X.Y-gke.N": picks an explicit Kubernetes version - "","-": picks the default Kubernetes version',
        ),
      ),
      initialNodeCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The number of nodes to create in this cluster. You must ensure that your Compute Engine [resource quota](https://cloud.google.com/compute/quotas) is sufficient for this number of instances. You must also have available firewall and routes quota. For requests, this field should only be used in lieu of a "node_pool" object, since this configuration (along with the "node_config") will be used to create a "NodePool" object with an auto-generated name. Do not use this and a node_pool at the same time. This field is deprecated, use node_pool.initial_node_count instead.',
        ),
        v.metadata({ deprecated: true }),
      ),
      instanceGroupUrls: v.pipe(
        v.array(v.string()),
        v.description('Deprecated. Use node_pools.instance_group_urls.'),
        v.metadata({ deprecated: true }),
      ),
      ipAllocationPolicy: v.pipe(
        IPAllocationPolicySchema,
        v.description('Configuration for cluster IP allocation.'),
      ),
      labelFingerprint: v.pipe(
        v.string(),
        v.description('The fingerprint of the set of labels for this cluster.'),
      ),
      legacyAbac: v.pipe(
        LegacyAbacSchema,
        v.description('Configuration for the legacy ABAC authorization mode.'),
      ),
      location: v.pipe(
        v.string(),
        v.description(
          '[Output only] The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/regions-zones/regions-zones#available) or [region](https://cloud.google.com/compute/docs/regions-zones/regions-zones#available) in which the cluster resides.',
        ),
      ),
      locations: v.pipe(
        v.array(v.string()),
        v.description(
          "The list of Google Compute Engine [zones](https://cloud.google.com/compute/docs/zones#available) in which the cluster's nodes should be located. This field provides a default value if [NodePool.Locations](https://cloud.google.com/kubernetes-engine/docs/reference/rest/v1/projects.locations.clusters.nodePools#NodePool.FIELDS.locations) are not specified during node pool creation. Warning: changing cluster locations will update the [NodePool.Locations](https://cloud.google.com/kubernetes-engine/docs/reference/rest/v1/projects.locations.clusters.nodePools#NodePool.FIELDS.locations) of all node pools and will result in nodes being added and/or removed.",
        ),
      ),
      loggingConfig: v.pipe(
        LoggingConfigSchema,
        v.description('Logging configuration for the cluster.'),
      ),
      loggingService: v.pipe(
        v.string(),
        v.description(
          'The logging service the cluster should use to write logs. Currently available options: * `logging.googleapis.com/kubernetes` - The Cloud Logging service with a Kubernetes-native resource model * `logging.googleapis.com` - The legacy Cloud Logging service (no longer available as of GKE 1.15). * `none` - no logs will be exported from the cluster. If left as an empty string,`logging.googleapis.com/kubernetes` will be used for GKE 1.14+ or `logging.googleapis.com` for earlier versions.',
        ),
      ),
      maintenancePolicy: v.pipe(
        MaintenancePolicySchema,
        v.description('Configure the maintenance policy for this cluster.'),
      ),
      master: v.pipe(MasterSchema, v.description('Configuration for master components.')),
      masterAuth: v.pipe(
        MasterAuthSchema,
        v.description(
          'The authentication information for accessing the master endpoint. If unspecified, the defaults are used: For clusters before v1.12, if master_auth is unspecified, `username` will be set to "admin", a random password will be generated, and a client certificate will be issued.',
        ),
      ),
      masterAuthorizedNetworksConfig: v.pipe(
        MasterAuthorizedNetworksConfigSchema,
        v.description('The configuration options for master authorized networks feature.'),
      ),
      masterIpv4CidrBlock: v.pipe(
        v.string(),
        v.description(
          'The IP prefix in CIDR notation to use for the hosted master network. This prefix will be used for assigning private IP addresses to the master or set of masters, as well as the ILB VIP. This field is deprecated, use private_cluster_config.master_ipv4_cidr_block instead.',
        ),
        v.metadata({ deprecated: true }),
      ),
      meshCertificates: v.pipe(
        MeshCertificatesSchema,
        v.description(
          'Configuration for issuance of mTLS keys and certificates to Kubernetes pods.',
        ),
      ),
      monitoringConfig: v.pipe(
        MonitoringConfigSchema,
        v.description('Monitoring configuration for the cluster.'),
      ),
      monitoringService: v.pipe(
        v.string(),
        v.description(
          'The monitoring service the cluster should use to write metrics. Currently available options: * "monitoring.googleapis.com/kubernetes" - The Cloud Monitoring service with a Kubernetes-native resource model * `monitoring.googleapis.com` - The legacy Cloud Monitoring service (no longer available as of GKE 1.15). * `none` - No metrics will be exported from the cluster. If left as an empty string,`monitoring.googleapis.com/kubernetes` will be used for GKE 1.14+ or `monitoring.googleapis.com` for earlier versions.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The name of this cluster. The name must be unique within this project and location (e.g. zone or region), and can be up to 40 characters with the following restrictions: * Lowercase letters, numbers, and hyphens only. * Must start with a letter. * Must end with a number or a letter.',
        ),
      ),
      network: v.pipe(
        v.string(),
        v.description(
          'The name of the Google Compute Engine [network](https://cloud.google.com/compute/docs/networks-and-firewalls#networks) to which the cluster is connected. If left unspecified, the `default` network will be used. On output this shows the network ID instead of the name.',
        ),
      ),
      networkConfig: v.pipe(
        NetworkConfigSchema,
        v.description('Configuration for cluster networking.'),
      ),
      networkPolicy: v.pipe(
        NetworkPolicySchema,
        v.description('Configuration options for the NetworkPolicy feature.'),
      ),
      nodeConfig: v.pipe(
        NodeConfigSchema,
        v.description(
          'Parameters used in creating the cluster\'s nodes. For requests, this field should only be used in lieu of a "node_pool" object, since this configuration (along with the "initial_node_count") will be used to create a "NodePool" object with an auto-generated name. Do not use this and a node_pool at the same time. For responses, this field will be populated with the node configuration of the first node pool. (For configuration of each node pool, see `node_pool.config`) If unspecified, the defaults are used. This field is deprecated, use node_pool.config instead.',
        ),
        v.metadata({ deprecated: true }),
      ),
      nodeIpv4CidrSize: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          '[Output only] The size of the address space on each node for hosting containers. This is provisioned from within the `container_ipv4_cidr` range. This field will only be set when cluster is in route-based network mode.',
        ),
      ),
      nodePoolAutoConfig: v.pipe(
        NodePoolAutoConfigSchema,
        v.description(
          'Node pool configs that apply to all auto-provisioned node pools in autopilot clusters and node auto-provisioning enabled clusters.',
        ),
      ),
      nodePoolDefaults: v.pipe(
        NodePoolDefaultsSchema,
        v.description(
          'Default NodePool settings for the entire cluster. These settings are overridden if specified on the specific NodePool object.',
        ),
      ),
      nodePools: v.pipe(
        v.array(NodePoolSchema),
        v.description(
          'The node pools associated with this cluster. This field should not be set if "node_config" or "initial_node_count" are specified.',
        ),
      ),
      notificationConfig: v.pipe(
        NotificationConfigSchema,
        v.description('Notification configuration of the cluster.'),
      ),
      parentProductConfig: v.pipe(
        ParentProductConfigSchema,
        v.description(
          'The configuration of the parent product of the cluster. This field is used by Google internal products that are built on top of the GKE cluster and take the ownership of the cluster.',
        ),
      ),
      podSecurityPolicyConfig: v.pipe(
        PodSecurityPolicyConfigSchema,
        v.description('Configuration for the PodSecurityPolicy feature.'),
      ),
      privateCluster: v.pipe(
        v.boolean(),
        v.description(
          'If this is a private cluster setup. Private clusters are clusters that, by default have no external IP addresses on the nodes and where nodes and the master communicate over private IP addresses. This field is deprecated, use private_cluster_config.enable_private_nodes instead.',
        ),
        v.metadata({ deprecated: true }),
      ),
      privateClusterConfig: v.pipe(
        PrivateClusterConfigSchema,
        v.description('Configuration for private cluster.'),
      ),
      protectConfig: v.pipe(
        ProtectConfigSchema,
        v.description(
          'Deprecated: Use SecurityPostureConfig instead. Enable/Disable Protect API features for the cluster.',
        ),
        v.metadata({ deprecated: true }),
      ),
      releaseChannel: v.pipe(
        ReleaseChannelSchema,
        v.description(
          'Release channel configuration. If left unspecified on cluster creation and a version is specified, the cluster is enrolled in the most mature release channel where the version is available (first checking STABLE, then REGULAR, and finally RAPID). Otherwise, if no release channel configuration and no version is specified, the cluster is enrolled in the REGULAR channel with its default version.',
        ),
      ),
      resourceLabels: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'The resource labels for the cluster to use to annotate any related Google Compute Engine resources.',
        ),
      ),
      resourceUsageExportConfig: v.pipe(
        ResourceUsageExportConfigSchema,
        v.description(
          'Configuration for exporting resource usages. Resource usage export is disabled when this config unspecified.',
        ),
      ),
      securityPostureConfig: v.pipe(
        SecurityPostureConfigSchema,
        v.description('Enable/Disable Security Posture API features for the cluster.'),
      ),
      selfLink: v.pipe(
        v.string(),
        v.description('[Output only] Server-defined URL for the resource.'),
      ),
      servicesIpv4Cidr: v.pipe(
        v.string(),
        v.description(
          '[Output only] The IP address range of the Kubernetes services in this cluster, in [CIDR](http://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing) notation (e.g. `1.2.3.4/29`). Service addresses are typically put in the last `/16` from the container CIDR.',
        ),
      ),
      shieldedNodes: v.pipe(ShieldedNodesSchema, v.description('Shielded Nodes configuration.')),
      status: v.pipe(
        v.picklist([
          'STATUS_UNSPECIFIED',
          'PROVISIONING',
          'RUNNING',
          'RECONCILING',
          'STOPPING',
          'ERROR',
          'DEGRADED',
        ]),
        v.description('[Output only] The current status of this cluster.'),
      ),
      statusMessage: v.pipe(
        v.string(),
        v.description(
          '[Output only] Deprecated. Use conditions instead. Additional information about the current status of this cluster, if available.',
        ),
        v.metadata({ deprecated: true }),
      ),
      subnetwork: v.pipe(
        v.string(),
        v.description(
          'The name of the Google Compute Engine [subnetwork](https://cloud.google.com/compute/docs/subnetworks) to which the cluster is connected. On output this shows the subnetwork ID instead of the name.',
        ),
      ),
      tpuConfig: v.pipe(TpuConfigSchema, v.description('Configuration for Cloud TPU support;')),
      tpuIpv4CidrBlock: v.pipe(
        v.string(),
        v.description(
          '[Output only] The IP address range of the Cloud TPUs in this cluster, in [CIDR](http://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing) notation (e.g. `1.2.3.4/29`).',
        ),
      ),
      verticalPodAutoscaling: v.pipe(
        VerticalPodAutoscalingSchema,
        v.description('Cluster-level Vertical Pod Autoscaling configuration.'),
      ),
      workloadAltsConfig: v.pipe(
        WorkloadALTSConfigSchema,
        v.description('Configuration for direct-path (via ALTS) with workload identity.'),
      ),
      workloadCertificates: v.pipe(
        WorkloadCertificatesSchema,
        v.description(
          'Configuration for issuance of mTLS keys and certificates to Kubernetes pods.',
        ),
      ),
      workloadIdentityConfig: v.pipe(
        WorkloadIdentityConfigSchema,
        v.description(
          'Configuration for the use of Kubernetes Service Accounts in GCP IAM policies.',
        ),
      ),
      zone: v.pipe(
        v.string(),
        v.description(
          '[Output only] The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field is deprecated, use location instead.',
        ),
        v.metadata({ deprecated: true }),
      ),
    }),
  ),
  v.description('A Google Kubernetes Engine cluster.'),
)

export type Cluster = v.InferOutput<typeof ClusterSchema>

export const IntraNodeVisibilityConfigSchema = v.pipe(
  v.partial(
    v.object({
      enabled: v.pipe(
        v.boolean(),
        v.description('Enables intra node visibility for this cluster.'),
      ),
    }),
  ),
  v.description(
    'IntraNodeVisibilityConfig contains the desired config of the intra-node visibility on this cluster.',
  ),
)

export type IntraNodeVisibilityConfig = v.InferOutput<typeof IntraNodeVisibilityConfigSchema>

export const ILBSubsettingConfigSchema = v.pipe(
  v.partial(
    v.object({
      enabled: v.pipe(v.boolean(), v.description('Enables l4 ILB subsetting for this cluster')),
    }),
  ),
  v.description(
    'ILBSubsettingConfig contains the desired config of L4 Internal LoadBalancer subsetting on this cluster.',
  ),
)

export type ILBSubsettingConfig = v.InferOutput<typeof ILBSubsettingConfigSchema>

export const ClusterUpdateSchema = v.pipe(
  v.partial(
    v.object({
      additionalPodRangesConfig: v.pipe(
        AdditionalPodRangesConfigSchema,
        v.description(
          'The additional pod ranges to be added to the cluster. These pod ranges can be used by node pools to allocate pod IPs.',
        ),
      ),
      desiredAddonsConfig: v.pipe(
        AddonsConfigSchema,
        v.description('Configurations for the various addons available to run in the cluster.'),
      ),
      desiredAuthenticatorGroupsConfig: v.pipe(
        AuthenticatorGroupsConfigSchema,
        v.description(
          'AuthenticatorGroupsConfig specifies the config for the cluster security groups settings.',
        ),
      ),
      desiredAutopilotWorkloadPolicyConfig: v.pipe(
        WorkloadPolicyConfigSchema,
        v.description('The desired workload policy configuration for the autopilot cluster.'),
      ),
      desiredBinaryAuthorization: v.pipe(
        BinaryAuthorizationSchema,
        v.description('The desired configuration options for the Binary Authorization feature.'),
      ),
      desiredClusterAutoscaling: v.pipe(
        ClusterAutoscalingSchema,
        v.description('Cluster-level autoscaling configuration.'),
      ),
      desiredClusterTelemetry: v.pipe(
        ClusterTelemetrySchema,
        v.description('The desired telemetry integration for the cluster.'),
      ),
      desiredCostManagementConfig: v.pipe(
        CostManagementConfigSchema,
        v.description('The desired configuration for the fine-grained cost management feature.'),
      ),
      desiredDatabaseEncryption: v.pipe(
        DatabaseEncryptionSchema,
        v.description('Configuration of etcd encryption.'),
      ),
      desiredDatapathProvider: v.pipe(
        v.picklist(['DATAPATH_PROVIDER_UNSPECIFIED', 'LEGACY_DATAPATH', 'ADVANCED_DATAPATH']),
        v.description('The desired datapath provider for the cluster.'),
      ),
      desiredDefaultSnatStatus: v.pipe(
        DefaultSnatStatusSchema,
        v.description('The desired status of whether to disable default sNAT for this cluster.'),
      ),
      desiredDnsConfig: v.pipe(
        DNSConfigSchema,
        v.description('DNSConfig contains clusterDNS config for this cluster.'),
      ),
      desiredEnableFqdnNetworkPolicy: v.pipe(
        v.boolean(),
        v.description('Enable/Disable FQDN Network Policy for the cluster.'),
      ),
      desiredEnablePrivateEndpoint: v.pipe(
        v.boolean(),
        v.description("Enable/Disable private endpoint for the cluster's master."),
      ),
      desiredFleet: v.pipe(
        FleetSchema,
        v.description('The desired fleet configuration for the cluster.'),
      ),
      desiredGatewayApiConfig: v.pipe(
        GatewayAPIConfigSchema,
        v.description('The desired config of Gateway API on this cluster.'),
      ),
      desiredGcfsConfig: v.pipe(
        GcfsConfigSchema,
        v.description('The desired GCFS config for the cluster.'),
      ),
      desiredHostMaintenancePolicy: v.pipe(
        HostMaintenancePolicySchema,
        v.description(
          'HostMaintenancePolicy contains the desired maintenance policy for the Google Compute Engine hosts.',
        ),
      ),
      desiredIdentityServiceConfig: v.pipe(
        IdentityServiceConfigSchema,
        v.description('The desired Identity Service component configuration.'),
      ),
      desiredImageType: v.pipe(
        v.string(),
        v.description(
          'The desired image type for the node pool. NOTE: Set the "desired_node_pool" field as well.',
        ),
      ),
      desiredInTransitEncryptionConfig: v.pipe(
        v.picklist([
          'IN_TRANSIT_ENCRYPTION_CONFIG_UNSPECIFIED',
          'IN_TRANSIT_ENCRYPTION_DISABLED',
          'IN_TRANSIT_ENCRYPTION_INTER_NODE_TRANSPARENT',
        ]),
        v.description('Specify the details of in-transit encryption.'),
      ),
      desiredIntraNodeVisibilityConfig: v.pipe(
        IntraNodeVisibilityConfigSchema,
        v.description('The desired config of Intra-node visibility.'),
      ),
      desiredK8sBetaApis: v.pipe(
        K8sBetaAPIConfigSchema,
        v.description('Beta APIs enabled for cluster.'),
      ),
      desiredL4ilbSubsettingConfig: v.pipe(
        ILBSubsettingConfigSchema,
        v.description('The desired L4 Internal Load Balancer Subsetting configuration.'),
      ),
      desiredLocations: v.pipe(
        v.array(v.string()),
        v.description(
          "The desired list of Google Compute Engine [zones](https://cloud.google.com/compute/docs/zones#available) in which the cluster's nodes should be located. This list must always include the cluster's primary zone. Warning: changing cluster locations will update the locations of all node pools and will result in nodes being added and/or removed.",
        ),
      ),
      desiredLoggingConfig: v.pipe(
        LoggingConfigSchema,
        v.description('The desired logging configuration.'),
      ),
      desiredLoggingService: v.pipe(
        v.string(),
        v.description(
          'The logging service the cluster should use to write logs. Currently available options: * `logging.googleapis.com/kubernetes` - The Cloud Logging service with a Kubernetes-native resource model * `logging.googleapis.com` - The legacy Cloud Logging service (no longer available as of GKE 1.15). * `none` - no logs will be exported from the cluster. If left as an empty string,`logging.googleapis.com/kubernetes` will be used for GKE 1.14+ or `logging.googleapis.com` for earlier versions.',
        ),
      ),
      desiredMaster: v.pipe(MasterSchema, v.description('Configuration for master components.')),
      desiredMasterAuthorizedNetworksConfig: v.pipe(
        MasterAuthorizedNetworksConfigSchema,
        v.description('The desired configuration options for master authorized networks feature.'),
      ),
      desiredMasterVersion: v.pipe(
        v.string(),
        v.description(
          'The Kubernetes version to change the master to. The only valid value is the latest supported version. Users may specify either explicit versions offered by Kubernetes Engine or version aliases, which have the following behavior: - "latest": picks the highest valid Kubernetes version - "1.X": picks the highest valid patch+gke.N patch in the 1.X version - "1.X.Y": picks the highest valid gke.N patch in the 1.X.Y version - "1.X.Y-gke.N": picks an explicit Kubernetes version - "-": picks the default Kubernetes version',
        ),
      ),
      desiredMeshCertificates: v.pipe(
        MeshCertificatesSchema,
        v.description(
          'Configuration for issuance of mTLS keys and certificates to Kubernetes pods.',
        ),
      ),
      desiredMonitoringConfig: v.pipe(
        MonitoringConfigSchema,
        v.description('The desired monitoring configuration.'),
      ),
      desiredMonitoringService: v.pipe(
        v.string(),
        v.description(
          'The monitoring service the cluster should use to write metrics. Currently available options: * "monitoring.googleapis.com/kubernetes" - The Cloud Monitoring service with a Kubernetes-native resource model * `monitoring.googleapis.com` - The legacy Cloud Monitoring service (no longer available as of GKE 1.15). * `none` - No metrics will be exported from the cluster. If left as an empty string,`monitoring.googleapis.com/kubernetes` will be used for GKE 1.14+ or `monitoring.googleapis.com` for earlier versions.',
        ),
      ),
      desiredNetworkPerformanceConfig: v.pipe(
        ClusterNetworkPerformanceConfigSchema,
        v.description('The desired network performance config.'),
      ),
      desiredNodePoolAutoConfigNetworkTags: v.pipe(
        NetworkTagsSchema,
        v.description(
          'The desired network tags that apply to all auto-provisioned node pools in autopilot clusters and node auto-provisioning enabled clusters.',
        ),
      ),
      desiredNodePoolAutoConfigResourceManagerTags: v.pipe(
        ResourceManagerTagsSchema,
        v.description(
          'The desired resource manager tags that apply to all auto-provisioned node pools in autopilot clusters and node auto-provisioning enabled clusters.',
        ),
      ),
      desiredNodePoolAutoscaling: v.pipe(
        NodePoolAutoscalingSchema,
        v.description(
          'Autoscaler configuration for the node pool specified in desired_node_pool_id. If there is only one pool in the cluster and desired_node_pool_id is not provided then the change applies to that single node pool.',
        ),
      ),
      desiredNodePoolId: v.pipe(
        v.string(),
        v.description(
          'The node pool to be upgraded. This field is mandatory if "desired_node_version", "desired_image_family", "desired_node_pool_autoscaling", or "desired_workload_metadata_config" is specified and there is more than one node pool on the cluster.',
        ),
      ),
      desiredNodePoolLoggingConfig: v.pipe(
        NodePoolLoggingConfigSchema,
        v.description('The desired node pool logging configuration defaults for the cluster.'),
      ),
      desiredNodeVersion: v.pipe(
        v.string(),
        v.description(
          'The Kubernetes version to change the nodes to (typically an upgrade). Users may specify either explicit versions offered by Kubernetes Engine or version aliases, which have the following behavior: - "latest": picks the highest valid Kubernetes version - "1.X": picks the highest valid patch+gke.N patch in the 1.X version - "1.X.Y": picks the highest valid gke.N patch in the 1.X.Y version - "1.X.Y-gke.N": picks an explicit Kubernetes version - "-": picks the Kubernetes master version',
        ),
      ),
      desiredNotificationConfig: v.pipe(
        NotificationConfigSchema,
        v.description('The desired notification configuration.'),
      ),
      desiredParentProductConfig: v.pipe(
        ParentProductConfigSchema,
        v.description('The desired parent product config for the cluster.'),
      ),
      desiredPodSecurityPolicyConfig: v.pipe(
        PodSecurityPolicyConfigSchema,
        v.description('The desired configuration options for the PodSecurityPolicy feature.'),
      ),
      desiredPrivateClusterConfig: v.pipe(
        PrivateClusterConfigSchema,
        v.description('The desired private cluster configuration.'),
      ),
      desiredPrivateIpv6GoogleAccess: v.pipe(
        v.picklist([
          'PRIVATE_IPV6_GOOGLE_ACCESS_UNSPECIFIED',
          'PRIVATE_IPV6_GOOGLE_ACCESS_DISABLED',
          'PRIVATE_IPV6_GOOGLE_ACCESS_TO_GOOGLE',
          'PRIVATE_IPV6_GOOGLE_ACCESS_BIDIRECTIONAL',
        ]),
        v.description('The desired state of IPv6 connectivity to Google Services.'),
      ),
      desiredProtectConfig: v.pipe(
        ProtectConfigSchema,
        v.description(
          'Deprecated: Use DesiredSecurityPostureConfig instead. Enable/Disable Protect API features for the cluster.',
        ),
        v.metadata({ deprecated: true }),
      ),
      desiredReleaseChannel: v.pipe(
        ReleaseChannelSchema,
        v.description('The desired release channel configuration.'),
      ),
      desiredResourceUsageExportConfig: v.pipe(
        ResourceUsageExportConfigSchema,
        v.description('The desired configuration for exporting resource usage.'),
      ),
      desiredSecurityPostureConfig: v.pipe(
        SecurityPostureConfigSchema,
        v.description('Enable/Disable Security Posture API features for the cluster.'),
      ),
      desiredServiceExternalIpsConfig: v.pipe(
        ServiceExternalIPsConfigSchema,
        v.description(
          'ServiceExternalIPsConfig specifies the config for the use of Services with ExternalIPs field.',
        ),
      ),
      desiredShieldedNodes: v.pipe(
        ShieldedNodesSchema,
        v.description('Configuration for Shielded Nodes.'),
      ),
      desiredStackType: v.pipe(
        v.picklist(['STACK_TYPE_UNSPECIFIED', 'IPV4', 'IPV4_IPV6']),
        v.description(
          'The desired stack type of the cluster. If a stack type is provided and does not match the current stack type of the cluster, update will attempt to change the stack type to the new type.',
        ),
      ),
      desiredTpuConfig: v.pipe(
        TpuConfigSchema,
        v.description('The desired Cloud TPU configuration.'),
      ),
      desiredVerticalPodAutoscaling: v.pipe(
        VerticalPodAutoscalingSchema,
        v.description('Cluster-level Vertical Pod Autoscaling configuration.'),
      ),
      desiredWorkloadAltsConfig: v.pipe(
        WorkloadALTSConfigSchema,
        v.description('Configuration for direct-path (via ALTS) with workload identity.'),
      ),
      desiredWorkloadCertificates: v.pipe(
        WorkloadCertificatesSchema,
        v.description(
          'Configuration for issuance of mTLS keys and certificates to Kubernetes pods.',
        ),
      ),
      desiredWorkloadIdentityConfig: v.pipe(
        WorkloadIdentityConfigSchema,
        v.description('Configuration for Workload Identity.'),
      ),
      enableK8sBetaApis: v.pipe(
        K8sBetaAPIConfigSchema,
        v.description('Kubernetes open source beta apis enabled on the cluster. Only beta apis'),
      ),
      etag: v.pipe(
        v.string(),
        v.description(
          'The current etag of the cluster. If an etag is provided and does not match the current etag of the cluster, update will be blocked and an ABORTED error will be returned.',
        ),
      ),
      removedAdditionalPodRangesConfig: v.pipe(
        AdditionalPodRangesConfigSchema,
        v.description(
          "The additional pod ranges that are to be removed from the cluster. The pod ranges specified here must have been specified earlier in the 'additional_pod_ranges_config' argument.",
        ),
      ),
    }),
  ),
  v.description(
    'ClusterUpdate describes an update to the cluster. Exactly one update can be applied to a cluster with each request, so at most one field can be provided.',
  ),
)

export type ClusterUpdate = v.InferOutput<typeof ClusterUpdateSchema>

export const CompleteIPRotationRequestSchema = v.pipe(
  v.partial(
    v.object({
      clusterId: v.pipe(
        v.string(),
        v.description(
          'Required. Deprecated. The name of the cluster. This field has been deprecated and replaced by the name field.',
        ),
        v.metadata({ deprecated: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The name (project, location, cluster name) of the cluster to complete IP rotation. Specified in the format `projects/*/locations/*/clusters/*`.',
        ),
      ),
      projectId: v.pipe(
        v.string(),
        v.description(
          'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
        ),
        v.metadata({ deprecated: true }),
      ),
      zone: v.pipe(
        v.string(),
        v.description(
          'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
        ),
        v.metadata({ deprecated: true }),
      ),
    }),
  ),
  v.description('CompleteIPRotationRequest moves the cluster master back into single-IP mode.'),
)

export type CompleteIPRotationRequest = v.InferOutput<typeof CompleteIPRotationRequestSchema>

export const CompleteNodePoolUpgradeRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'CompleteNodePoolUpgradeRequest sets the name of target node pool to complete upgrade.',
  ),
)

export type CompleteNodePoolUpgradeRequest = v.InferOutput<
  typeof CompleteNodePoolUpgradeRequestSchema
>

export const CreateClusterRequestSchema = v.pipe(
  v.partial(
    v.object({
      cluster: v.pipe(
        ClusterSchema,
        v.description(
          'Required. A [cluster resource](https://cloud.google.com/container-engine/reference/rest/v1beta1/projects.locations.clusters)',
        ),
      ),
      parent: v.pipe(
        v.string(),
        v.description(
          'The parent (project and location) where the cluster will be created. Specified in the format `projects/*/locations/*`.',
        ),
      ),
      projectId: v.pipe(
        v.string(),
        v.description(
          'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the parent field.',
        ),
        v.metadata({ deprecated: true }),
      ),
      zone: v.pipe(
        v.string(),
        v.description(
          'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the parent field.',
        ),
        v.metadata({ deprecated: true }),
      ),
    }),
  ),
  v.description('CreateClusterRequest creates a cluster.'),
)

export type CreateClusterRequest = v.InferOutput<typeof CreateClusterRequestSchema>

export const CreateNodePoolRequestSchema = v.pipe(
  v.partial(
    v.object({
      clusterId: v.pipe(
        v.string(),
        v.description(
          'Required. Deprecated. The name of the cluster. This field has been deprecated and replaced by the parent field.',
        ),
        v.metadata({ deprecated: true }),
      ),
      nodePool: v.pipe(NodePoolSchema, v.description('Required. The node pool to create.')),
      parent: v.pipe(
        v.string(),
        v.description(
          'The parent (project, location, cluster name) where the node pool will be created. Specified in the format `projects/*/locations/*/clusters/*`.',
        ),
      ),
      projectId: v.pipe(
        v.string(),
        v.description(
          'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the parent field.',
        ),
        v.metadata({ deprecated: true }),
      ),
      zone: v.pipe(
        v.string(),
        v.description(
          'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the parent field.',
        ),
        v.metadata({ deprecated: true }),
      ),
    }),
  ),
  v.description('CreateNodePoolRequest creates a node pool for a cluster.'),
)

export type CreateNodePoolRequest = v.InferOutput<typeof CreateNodePoolRequestSchema>

export const DateSchema = v.pipe(
  v.partial(
    v.object({
      day: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
        ),
      ),
      month: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
        ),
      ),
      year: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
  ),
)

export type Date = v.InferOutput<typeof DateSchema>

export const EmptySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  ),
)

export type Empty = v.InferOutput<typeof EmptySchema>

export const HttpCacheControlResponseHeaderSchema = v.pipe(
  v.partial(
    v.object({
      age: v.pipe(
        v.string(),
        v.description('14.6 response cache age, in seconds since the response is generated'),
      ),
      directive: v.pipe(v.string(), v.description('14.9 request and response directives')),
      expires: v.pipe(
        v.string(),
        v.description('14.21 response cache expires, in RFC 1123 date format'),
      ),
    }),
  ),
  v.description('RFC-2616: cache control support'),
)

export type HttpCacheControlResponseHeader = v.InferOutput<
  typeof HttpCacheControlResponseHeaderSchema
>

export const JwkSchema = v.pipe(
  v.partial(
    v.object({
      alg: v.pipe(v.string(), v.description('Algorithm.')),
      crv: v.pipe(v.string(), v.description('Used for ECDSA keys.')),
      e: v.pipe(v.string(), v.description('Used for RSA keys.')),
      kid: v.pipe(v.string(), v.description('Key ID.')),
      kty: v.pipe(v.string(), v.description('Key Type.')),
      n: v.pipe(v.string(), v.description('Used for RSA keys.')),
      use: v.pipe(v.string(), v.description('Permitted uses for the public keys.')),
      x: v.pipe(v.string(), v.description('Used for ECDSA keys.')),
      y: v.pipe(v.string(), v.description('Used for ECDSA keys.')),
    }),
  ),
  v.description('Jwk is a JSON Web Key as specified in RFC 7517'),
)

export type Jwk = v.InferOutput<typeof JwkSchema>

export const GetJSONWebKeysResponseSchema = v.pipe(
  v.partial(
    v.object({
      cacheHeader: v.pipe(
        HttpCacheControlResponseHeaderSchema,
        v.description(
          'OnePlatform automatically extracts this field and uses it to set the HTTP Cache-Control header.',
        ),
      ),
      keys: v.pipe(
        v.array(JwkSchema),
        v.description(
          'The public component of the keys used by the cluster to sign token requests.',
        ),
      ),
    }),
  ),
  v.description('GetJSONWebKeysResponse is a valid JSON Web Key Set as specififed in rfc 7517'),
)

export type GetJSONWebKeysResponse = v.InferOutput<typeof GetJSONWebKeysResponseSchema>

export const GetOpenIDConfigResponseSchema = v.pipe(
  v.partial(
    v.object({
      cacheHeader: v.pipe(
        HttpCacheControlResponseHeaderSchema,
        v.description(
          'OnePlatform automatically extracts this field and uses it to set the HTTP Cache-Control header.',
        ),
      ),
      claims_supported: v.pipe(v.array(v.string()), v.description('Supported claims.')),
      grant_types: v.pipe(v.array(v.string()), v.description('Supported grant types.')),
      id_token_signing_alg_values_supported: v.pipe(
        v.array(v.string()),
        v.description('supported ID Token signing Algorithms.'),
      ),
      issuer: v.pipe(v.string(), v.description('OIDC Issuer.')),
      jwks_uri: v.pipe(v.string(), v.description('JSON Web Key uri.')),
      response_types_supported: v.pipe(
        v.array(v.string()),
        v.description('Supported response types.'),
      ),
      subject_types_supported: v.pipe(
        v.array(v.string()),
        v.description('Supported subject types.'),
      ),
    }),
  ),
  v.description(
    'GetOpenIDConfigResponse is an OIDC discovery document for the cluster. See the OpenID Connect Discovery 1.0 specification for details.',
  ),
)

export type GetOpenIDConfigResponse = v.InferOutput<typeof GetOpenIDConfigResponseSchema>

export const ListClustersResponseSchema = v.pipe(
  v.partial(
    v.object({
      clusters: v.pipe(
        v.array(ClusterSchema),
        v.description(
          'A list of clusters in the project in the specified zone, or across all ones.',
        ),
      ),
      missingZones: v.pipe(
        v.array(v.string()),
        v.description(
          'If any zones are listed here, the list of clusters returned may be missing those zones.',
        ),
      ),
    }),
  ),
  v.description('ListClustersResponse is the result of ListClustersRequest.'),
)

export type ListClustersResponse = v.InferOutput<typeof ListClustersResponseSchema>

export const LocationSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description(
          'Contains the name of the resource requested. Specified in the format `projects/*/locations/*`.',
        ),
      ),
      recommended: v.pipe(
        v.boolean(),
        v.description('Whether the location is recommended for GKE cluster scheduling.'),
      ),
      type: v.pipe(
        v.picklist(['LOCATION_TYPE_UNSPECIFIED', 'ZONE', 'REGION']),
        v.description('Contains the type of location this Location is for. Regional or Zonal.'),
      ),
    }),
  ),
  v.description(
    'Location returns the location name, and if the location is recommended for GKE cluster scheduling.',
  ),
)

export type Location = v.InferOutput<typeof LocationSchema>

export const ListLocationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      locations: v.pipe(v.array(LocationSchema), v.description('A full list of GKE locations.')),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Only return ListLocationsResponse that occur after the page_token. This value should be populated from the ListLocationsResponse.next_page_token if that response token was set (which happens when listing more Locations than fit in a single ListLocationsResponse).',
        ),
      ),
    }),
  ),
  v.description(
    'ListLocationsResponse returns the list of all GKE locations and their recommendation state.',
  ),
)

export type ListLocationsResponse = v.InferOutput<typeof ListLocationsResponseSchema>

export const ListNodePoolsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nodePools: v.pipe(
        v.array(NodePoolSchema),
        v.description('A list of node pools for a cluster.'),
      ),
    }),
  ),
  v.description('ListNodePoolsResponse is the result of ListNodePoolsRequest.'),
)

export type ListNodePoolsResponse = v.InferOutput<typeof ListNodePoolsResponseSchema>

export const StatusSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The status code, which should be an enum value of google.rpc.Code.'),
      ),
      details: v.pipe(
        v.array(
          v.record(
            v.string(),
            v.pipe(
              v.any(),
              v.description('Properties of the object. Contains field @type with type URL.'),
            ),
          ),
        ),
        v.description(
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
        ),
      ),
      message: v.pipe(
        v.string(),
        v.description(
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
        ),
      ),
    }),
  ),
  v.description(
    'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  ),
)

export type Status = v.InferOutput<typeof StatusSchema>

export const MetricSchema = v.pipe(
  v.partial(
    v.object({
      doubleValue: v.pipe(v.number(), v.description('For metrics with floating point value.')),
      intValue: v.pipe(v.string(), v.description('For metrics with integer value.')),
      name: v.pipe(
        v.string(),
        v.description('Required. Metric name, e.g., "nodes total", "percent done".'),
      ),
      stringValue: v.pipe(
        v.string(),
        v.description('For metrics with custom values (ratios, visual progress, etc.).'),
      ),
    }),
  ),
  v.description('Progress metric is (string, int|float|string) pair.'),
)

export type Metric = v.InferOutput<typeof MetricSchema>

type OperationProgressType = {
  metrics?: v.InferOutput<typeof MetricSchema>[] | undefined
  name?: string | undefined
  stages?: OperationProgressType[] | undefined
  status?: 'STATUS_UNSPECIFIED' | 'PENDING' | 'RUNNING' | 'DONE' | 'ABORTING' | undefined
}

export const OperationProgressSchema: v.GenericSchema<OperationProgressType> = v.pipe(
  v.partial(
    v.object({
      metrics: v.pipe(
        v.array(MetricSchema),
        v.description(
          'Progress metric bundle, for example: metrics: [{name: "nodes done", int_value: 15}, {name: "nodes total", int_value: 32}] or metrics: [{name: "progress", double_value: 0.56}, {name: "progress scale", double_value: 1.0}]',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'A non-parameterized string describing an operation stage. Unset for single-stage operations.',
        ),
      ),
      stages: v.pipe(
        v.array(v.lazy(() => OperationProgressSchema)),
        v.description('Substages of an operation or a stage.'),
      ),
      status: v.pipe(
        v.picklist(['STATUS_UNSPECIFIED', 'PENDING', 'RUNNING', 'DONE', 'ABORTING']),
        v.description('Status of an operation stage. Unset for single-stage operations.'),
      ),
    }),
  ),
  v.description('Information about operation (or operation stage) progress.'),
)

export type OperationProgress = v.InferOutput<typeof OperationProgressSchema>

export const OperationSchema = v.pipe(
  v.partial(
    v.object({
      clusterConditions: v.pipe(
        v.array(StatusConditionSchema),
        v.description(
          'Which conditions caused the current cluster state. Deprecated. Use field error instead.',
        ),
        v.metadata({ deprecated: true }),
      ),
      detail: v.pipe(v.string(), v.description('Detailed operation progress, if available.')),
      endTime: v.pipe(
        v.string(),
        v.description(
          '[Output only] The time the operation completed, in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.',
        ),
      ),
      error: v.pipe(
        StatusSchema,
        v.description('The error result of the operation in case of failure.'),
      ),
      location: v.pipe(
        v.string(),
        v.description(
          '[Output only] The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/regions-zones/regions-zones#available) or [region](https://cloud.google.com/compute/docs/regions-zones/regions-zones#available) in which the cluster resides.',
        ),
      ),
      name: v.pipe(v.string(), v.description('The server-assigned ID for the operation.')),
      nodepoolConditions: v.pipe(
        v.array(StatusConditionSchema),
        v.description(
          'Which conditions caused the current node pool state. Deprecated. Use field error instead.',
        ),
        v.metadata({ deprecated: true }),
      ),
      operationType: v.pipe(
        v.picklist([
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
        ]),
        v.description('The operation type.'),
      ),
      progress: v.pipe(
        OperationProgressSchema,
        v.description('Output only. [Output only] Progress information for an operation.'),
        v.metadata({ readOnly: true }),
      ),
      selfLink: v.pipe(
        v.string(),
        v.description(
          'Server-defined URI for the operation. Example: `https://container.googleapis.com/v1alpha1/projects/123/locations/us-central1/operations/operation-123`.',
        ),
      ),
      startTime: v.pipe(
        v.string(),
        v.description(
          '[Output only] The time the operation started, in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.',
        ),
      ),
      status: v.pipe(
        v.picklist(['STATUS_UNSPECIFIED', 'PENDING', 'RUNNING', 'DONE', 'ABORTING']),
        v.description('The current status of the operation.'),
      ),
      statusMessage: v.pipe(
        v.string(),
        v.description(
          'Output only. If an error has occurred, a textual description of the error. Deprecated. Use field error instead.',
        ),
        v.metadata({ deprecated: true, readOnly: true }),
      ),
      targetLink: v.pipe(
        v.string(),
        v.description(
          'Server-defined URI for the target of the operation. The format of this is a URI to the resource being modified (such as a cluster, node pool, or node). For node pool repairs, there may be multiple nodes being repaired, but only one will be the target. Examples: - ## `https://container.googleapis.com/v1/projects/123/locations/us-central1/clusters/my-cluster` ## `https://container.googleapis.com/v1/projects/123/zones/us-central1-c/clusters/my-cluster/nodePools/my-np` `https://container.googleapis.com/v1/projects/123/zones/us-central1-c/clusters/my-cluster/nodePools/my-np/node/my-node`',
        ),
      ),
      zone: v.pipe(
        v.string(),
        v.description(
          'The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the operation is taking place. This field is deprecated, use location instead.',
        ),
        v.metadata({ deprecated: true }),
      ),
    }),
  ),
  v.description(
    'This operation resource represents operations that may have happened or are happening on the cluster. All fields are output only.',
  ),
)

export type Operation = v.InferOutput<typeof OperationSchema>

export const ListOperationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      missingZones: v.pipe(
        v.array(v.string()),
        v.description(
          'If any zones are listed here, the list of operations returned may be missing the operations from those zones.',
        ),
      ),
      operations: v.pipe(
        v.array(OperationSchema),
        v.description('A list of operations in the project in the specified zone.'),
      ),
    }),
  ),
  v.description('ListOperationsResponse is the result of ListOperationsRequest.'),
)

export type ListOperationsResponse = v.InferOutput<typeof ListOperationsResponseSchema>

export const UsableSubnetworkSecondaryRangeSchema = v.pipe(
  v.partial(
    v.object({
      ipCidrRange: v.pipe(
        v.string(),
        v.description('The range of IP addresses belonging to this subnetwork secondary range.'),
      ),
      rangeName: v.pipe(
        v.string(),
        v.description(
          'The name associated with this subnetwork secondary range, used when adding an alias IP range to a VM instance.',
        ),
      ),
      status: v.pipe(
        v.picklist([
          'UNKNOWN',
          'UNUSED',
          'IN_USE_SERVICE',
          'IN_USE_SHAREABLE_POD',
          'IN_USE_MANAGED_POD',
        ]),
        v.description('This field is to determine the status of the secondary range programmably.'),
      ),
    }),
  ),
  v.description('Secondary IP range of a usable subnetwork.'),
)

export type UsableSubnetworkSecondaryRange = v.InferOutput<
  typeof UsableSubnetworkSecondaryRangeSchema
>

export const UsableSubnetworkSchema = v.pipe(
  v.partial(
    v.object({
      ipCidrRange: v.pipe(
        v.string(),
        v.description('The range of internal addresses that are owned by this subnetwork.'),
      ),
      network: v.pipe(
        v.string(),
        v.description('Network Name. Example: projects/my-project/global/networks/my-network'),
      ),
      secondaryIpRanges: v.pipe(
        v.array(UsableSubnetworkSecondaryRangeSchema),
        v.description('Secondary IP ranges.'),
      ),
      statusMessage: v.pipe(
        v.string(),
        v.description(
          'A human readable status message representing the reasons for cases where the caller cannot use the secondary ranges under the subnet. For example if the secondary_ip_ranges is empty due to a permission issue, an insufficient permission message will be given by status_message.',
        ),
      ),
      subnetwork: v.pipe(
        v.string(),
        v.description(
          'Subnetwork Name. Example: projects/my-project/regions/us-central1/subnetworks/my-subnet',
        ),
      ),
    }),
  ),
  v.description(
    'UsableSubnetwork resource returns the subnetwork name, its associated network and the primary CIDR range.',
  ),
)

export type UsableSubnetwork = v.InferOutput<typeof UsableSubnetworkSchema>

export const ListUsableSubnetworksResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'This token allows you to get the next page of results for list requests. If the number of results is larger than `page_size`, use the `next_page_token` as a value for the query parameter `page_token` in the next request. The value will become empty when there are no more pages.',
        ),
      ),
      subnetworks: v.pipe(
        v.array(UsableSubnetworkSchema),
        v.description('A list of usable subnetworks in the specified network project.'),
      ),
    }),
  ),
  v.description('ListUsableSubnetworksResponse is the response of ListUsableSubnetworksRequest.'),
)

export type ListUsableSubnetworksResponse = v.InferOutput<
  typeof ListUsableSubnetworksResponseSchema
>

export const NodeLabelsSchema = v.pipe(
  v.partial(
    v.object({
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description('Map of node label keys and node label values.'),
      ),
    }),
  ),
  v.description(
    'Collection of node-level [Kubernetes labels](https://kubernetes.io/docs/concepts/overview/working-with-objects/labels).',
  ),
)

export type NodeLabels = v.InferOutput<typeof NodeLabelsSchema>

export const NodeTaintsSchema = v.pipe(
  v.partial(
    v.object({ taints: v.pipe(v.array(NodeTaintSchema), v.description('List of node taints.')) }),
  ),
  v.description(
    'Collection of Kubernetes [node taints](https://kubernetes.io/docs/concepts/configuration/taint-and-toleration).',
  ),
)

export type NodeTaints = v.InferOutput<typeof NodeTaintsSchema>

export const ReleaseChannelConfigSchema = v.pipe(
  v.partial(
    v.object({
      availableVersions: v.pipe(
        v.array(AvailableVersionSchema),
        v.description(
          'Deprecated. This field has been deprecated and replaced with the valid_versions field.',
        ),
        v.metadata({ deprecated: true }),
      ),
      channel: v.pipe(
        v.picklist(['UNSPECIFIED', 'RAPID', 'REGULAR', 'STABLE']),
        v.description('The release channel this configuration applies to.'),
      ),
      defaultVersion: v.pipe(
        v.string(),
        v.description('The default version for newly created clusters on the channel.'),
      ),
      validVersions: v.pipe(
        v.array(v.string()),
        v.description('List of valid versions for the channel.'),
      ),
    }),
  ),
  v.description('ReleaseChannelConfig exposes configuration for a release channel.'),
)

export type ReleaseChannelConfig = v.InferOutput<typeof ReleaseChannelConfigSchema>

export const ResourceLabelsSchema = v.pipe(
  v.partial(
    v.object({
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description('Map of node label keys and node label values.'),
      ),
    }),
  ),
  v.description(
    'Collection of [GCP labels](https://cloud.google.com/resource-manager/docs/creating-managing-labels).',
  ),
)

export type ResourceLabels = v.InferOutput<typeof ResourceLabelsSchema>

export const RollbackNodePoolUpgradeRequestSchema = v.pipe(
  v.partial(
    v.object({
      clusterId: v.pipe(
        v.string(),
        v.description(
          'Required. Deprecated. The name of the cluster to rollback. This field has been deprecated and replaced by the name field.',
        ),
        v.metadata({ deprecated: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The name (project, location, cluster, node pool id) of the node poll to rollback upgrade. Specified in the format `projects/*/locations/*/clusters/*/nodePools/*`.',
        ),
      ),
      nodePoolId: v.pipe(
        v.string(),
        v.description(
          'Required. Deprecated. The name of the node pool to rollback. This field has been deprecated and replaced by the name field.',
        ),
        v.metadata({ deprecated: true }),
      ),
      projectId: v.pipe(
        v.string(),
        v.description(
          'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
        ),
        v.metadata({ deprecated: true }),
      ),
      respectPdb: v.pipe(
        v.boolean(),
        v.description(
          'Option for rollback to ignore the PodDisruptionBudget. Default value is false.',
        ),
      ),
      zone: v.pipe(
        v.string(),
        v.description(
          'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
        ),
        v.metadata({ deprecated: true }),
      ),
    }),
  ),
  v.description(
    'RollbackNodePoolUpgradeRequest rollbacks the previously Aborted or Failed NodePool upgrade. This will be an no-op if the last upgrade successfully completed.',
  ),
)

export type RollbackNodePoolUpgradeRequest = v.InferOutput<
  typeof RollbackNodePoolUpgradeRequestSchema
>

export const SecurityBulletinEventSchema = v.pipe(
  v.partial(
    v.object({
      affectedSupportedMinors: v.pipe(
        v.array(v.string()),
        v.description('The GKE minor versions affected by this vulnerability.'),
      ),
      briefDescription: v.pipe(
        v.string(),
        v.description(
          'A brief description of the bulletin. See the bulletin pointed to by the bulletin_uri field for an expanded description.',
        ),
      ),
      bulletinId: v.pipe(
        v.string(),
        v.description('The ID of the bulletin corresponding to the vulnerability.'),
      ),
      bulletinUri: v.pipe(
        v.string(),
        v.description('The URI link to the bulletin on the website for more information.'),
      ),
      cveIds: v.pipe(v.array(v.string()), v.description('The CVEs associated with this bulletin.')),
      manualStepsRequired: v.pipe(
        v.boolean(),
        v.description(
          'If this field is specified, it means there are manual steps that the user must take to make their clusters safe.',
        ),
      ),
      patchedVersions: v.pipe(
        v.array(v.string()),
        v.description('The GKE versions where this vulnerability is patched.'),
      ),
      resourceTypeAffected: v.pipe(
        v.string(),
        v.description(
          'The resource type (node/control plane) that has the vulnerability. Multiple notifications (1 notification per resource type) will be sent for a vulnerability that affects > 1 resource type.',
        ),
      ),
      severity: v.pipe(
        v.string(),
        v.description('The severity of this bulletin as it relates to GKE.'),
      ),
      suggestedUpgradeTarget: v.pipe(
        v.string(),
        v.description(
          "This represents a version selected from the patched_versions field that the cluster receiving this notification should most likely want to upgrade to based on its current version. Note that if this notification is being received by a given cluster, it means that this version is currently available as an upgrade target in that cluster's location.",
        ),
      ),
    }),
  ),
  v.description(
    'SecurityBulletinEvent is a notification sent to customers when a security bulletin has been posted that they are vulnerable to.',
  ),
)

export type SecurityBulletinEvent = v.InferOutput<typeof SecurityBulletinEventSchema>

export const WindowsVersionSchema = v.pipe(
  v.partial(
    v.object({
      imageType: v.pipe(v.string(), v.description('Windows server image type')),
      osVersion: v.pipe(v.string(), v.description('Windows server build number')),
      supportEndDate: v.pipe(DateSchema, v.description('Mainstream support end date')),
    }),
  ),
  v.description('Windows server version.'),
)

export type WindowsVersion = v.InferOutput<typeof WindowsVersionSchema>

export const WindowsVersionsSchema = v.pipe(
  v.partial(
    v.object({
      windowsVersions: v.pipe(
        v.array(WindowsVersionSchema),
        v.description('List of Windows server versions.'),
      ),
    }),
  ),
  v.description('Windows server versions.'),
)

export type WindowsVersions = v.InferOutput<typeof WindowsVersionsSchema>

export const ServerConfigSchema = v.pipe(
  v.partial(
    v.object({
      channels: v.pipe(
        v.array(ReleaseChannelConfigSchema),
        v.description('List of release channel configurations.'),
      ),
      defaultClusterVersion: v.pipe(
        v.string(),
        v.description('Version of Kubernetes the service deploys by default.'),
      ),
      defaultImageType: v.pipe(v.string(), v.description('Default image type.')),
      validImageTypes: v.pipe(v.array(v.string()), v.description('List of valid image types.')),
      validMasterVersions: v.pipe(
        v.array(v.string()),
        v.description('List of valid master versions, in descending order.'),
      ),
      validNodeVersions: v.pipe(
        v.array(v.string()),
        v.description('List of valid node upgrade target versions, in descending order.'),
      ),
      windowsVersionMaps: v.pipe(
        v.record(v.string(), WindowsVersionsSchema),
        v.description('Maps of Kubernetes version and supported Windows server versions.'),
      ),
    }),
  ),
  v.description('Kubernetes Engine service configuration.'),
)

export type ServerConfig = v.InferOutput<typeof ServerConfigSchema>

export const SetAddonsConfigRequestSchema = v.pipe(
  v.partial(
    v.object({
      addonsConfig: v.pipe(
        AddonsConfigSchema,
        v.description(
          'Required. The desired configurations for the various addons available to run in the cluster.',
        ),
      ),
      clusterId: v.pipe(
        v.string(),
        v.description(
          'Required. Deprecated. The name of the cluster to upgrade. This field has been deprecated and replaced by the name field.',
        ),
        v.metadata({ deprecated: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The name (project, location, cluster) of the cluster to set addons. Specified in the format `projects/*/locations/*/clusters/*`.',
        ),
      ),
      projectId: v.pipe(
        v.string(),
        v.description(
          'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
        ),
        v.metadata({ deprecated: true }),
      ),
      zone: v.pipe(
        v.string(),
        v.description(
          'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
        ),
        v.metadata({ deprecated: true }),
      ),
    }),
  ),
  v.description('SetAddonsRequest sets the addons associated with the cluster.'),
)

export type SetAddonsConfigRequest = v.InferOutput<typeof SetAddonsConfigRequestSchema>

export const SetLabelsRequestSchema = v.pipe(
  v.partial(
    v.object({
      clusterId: v.pipe(
        v.string(),
        v.description(
          'Required. Deprecated. The name of the cluster. This field has been deprecated and replaced by the name field.',
        ),
        v.metadata({ deprecated: true }),
      ),
      labelFingerprint: v.pipe(
        v.string(),
        v.description(
          'Required. The fingerprint of the previous set of labels for this resource, used to detect conflicts. The fingerprint is initially generated by Kubernetes Engine and changes after every request to modify or update labels. You must always provide an up-to-date fingerprint hash when updating or changing labels. Make a `get()` request to the resource to get the latest fingerprint.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The name (project, location, cluster name) of the cluster to set labels. Specified in the format `projects/*/locations/*/clusters/*`.',
        ),
      ),
      projectId: v.pipe(
        v.string(),
        v.description(
          'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
        ),
        v.metadata({ deprecated: true }),
      ),
      resourceLabels: v.pipe(
        v.record(v.string(), v.string()),
        v.description('Required. The labels to set for that cluster.'),
      ),
      zone: v.pipe(
        v.string(),
        v.description(
          'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
        ),
        v.metadata({ deprecated: true }),
      ),
    }),
  ),
  v.description(
    'SetLabelsRequest sets the Google Cloud Platform labels on a Google Container Engine cluster, which will in turn set them for Google Compute Engine resources used by that cluster',
  ),
)

export type SetLabelsRequest = v.InferOutput<typeof SetLabelsRequestSchema>

export const SetLegacyAbacRequestSchema = v.pipe(
  v.partial(
    v.object({
      clusterId: v.pipe(
        v.string(),
        v.description(
          'Required. Deprecated. The name of the cluster to update. This field has been deprecated and replaced by the name field.',
        ),
        v.metadata({ deprecated: true }),
      ),
      enabled: v.pipe(
        v.boolean(),
        v.description('Required. Whether ABAC authorization will be enabled in the cluster.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The name (project, location, cluster name) of the cluster to set legacy abac. Specified in the format `projects/*/locations/*/clusters/*`.',
        ),
      ),
      projectId: v.pipe(
        v.string(),
        v.description(
          'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
        ),
        v.metadata({ deprecated: true }),
      ),
      zone: v.pipe(
        v.string(),
        v.description(
          'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
        ),
        v.metadata({ deprecated: true }),
      ),
    }),
  ),
  v.description(
    'SetLegacyAbacRequest enables or disables the ABAC authorization mechanism for a cluster.',
  ),
)

export type SetLegacyAbacRequest = v.InferOutput<typeof SetLegacyAbacRequestSchema>

export const SetLocationsRequestSchema = v.pipe(
  v.partial(
    v.object({
      clusterId: v.pipe(
        v.string(),
        v.description(
          'Required. Deprecated. The name of the cluster to upgrade. This field has been deprecated and replaced by the name field.',
        ),
        v.metadata({ deprecated: true }),
      ),
      locations: v.pipe(
        v.array(v.string()),
        v.description(
          "Required. The desired list of Google Compute Engine [zones](https://cloud.google.com/compute/docs/zones#available) in which the cluster's nodes should be located. Changing the locations a cluster is in will result in nodes being either created or removed from the cluster, depending on whether locations are being added or removed. This list must always include the cluster's primary zone.",
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The name (project, location, cluster) of the cluster to set locations. Specified in the format `projects/*/locations/*/clusters/*`.',
        ),
      ),
      projectId: v.pipe(
        v.string(),
        v.description(
          'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
        ),
        v.metadata({ deprecated: true }),
      ),
      zone: v.pipe(
        v.string(),
        v.description(
          'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
        ),
        v.metadata({ deprecated: true }),
      ),
    }),
  ),
  v.description('SetLocationsRequest sets the locations of the cluster.'),
)

export type SetLocationsRequest = v.InferOutput<typeof SetLocationsRequestSchema>

export const SetLoggingServiceRequestSchema = v.pipe(
  v.partial(
    v.object({
      clusterId: v.pipe(
        v.string(),
        v.description(
          'Required. Deprecated. The name of the cluster to upgrade. This field has been deprecated and replaced by the name field.',
        ),
        v.metadata({ deprecated: true }),
      ),
      loggingService: v.pipe(
        v.string(),
        v.description(
          'Required. The logging service the cluster should use to write logs. Currently available options: * `logging.googleapis.com/kubernetes` - The Cloud Logging service with a Kubernetes-native resource model * `logging.googleapis.com` - The legacy Cloud Logging service (no longer available as of GKE 1.15). * `none` - no logs will be exported from the cluster. If left as an empty string,`logging.googleapis.com/kubernetes` will be used for GKE 1.14+ or `logging.googleapis.com` for earlier versions.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The name (project, location, cluster) of the cluster to set logging. Specified in the format `projects/*/locations/*/clusters/*`.',
        ),
      ),
      projectId: v.pipe(
        v.string(),
        v.description(
          'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
        ),
        v.metadata({ deprecated: true }),
      ),
      zone: v.pipe(
        v.string(),
        v.description(
          'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
        ),
        v.metadata({ deprecated: true }),
      ),
    }),
  ),
  v.description('SetLoggingServiceRequest sets the logging service of a cluster.'),
)

export type SetLoggingServiceRequest = v.InferOutput<typeof SetLoggingServiceRequestSchema>

export const SetMaintenancePolicyRequestSchema = v.pipe(
  v.partial(
    v.object({
      clusterId: v.pipe(v.string(), v.description('Required. The name of the cluster to update.')),
      maintenancePolicy: v.pipe(
        MaintenancePolicySchema,
        v.description(
          'Required. The maintenance policy to be set for the cluster. An empty field clears the existing maintenance policy.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The name (project, location, cluster name) of the cluster to set maintenance policy. Specified in the format `projects/*/locations/*/clusters/*`.',
        ),
      ),
      projectId: v.pipe(
        v.string(),
        v.description(
          'Required. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects).',
        ),
      ),
      zone: v.pipe(
        v.string(),
        v.description(
          'Required. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides.',
        ),
      ),
    }),
  ),
  v.description('SetMaintenancePolicyRequest sets the maintenance policy for a cluster.'),
)

export type SetMaintenancePolicyRequest = v.InferOutput<typeof SetMaintenancePolicyRequestSchema>

export const SetMasterAuthRequestSchema = v.pipe(
  v.partial(
    v.object({
      action: v.pipe(
        v.picklist(['UNKNOWN', 'SET_PASSWORD', 'GENERATE_PASSWORD', 'SET_USERNAME']),
        v.description('Required. The exact form of action to be taken on the master auth.'),
      ),
      clusterId: v.pipe(
        v.string(),
        v.description(
          'Required. Deprecated. The name of the cluster to upgrade. This field has been deprecated and replaced by the name field.',
        ),
        v.metadata({ deprecated: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The name (project, location, cluster) of the cluster to set auth. Specified in the format `projects/*/locations/*/clusters/*`.',
        ),
      ),
      projectId: v.pipe(
        v.string(),
        v.description(
          'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
        ),
        v.metadata({ deprecated: true }),
      ),
      update: v.pipe(MasterAuthSchema, v.description('Required. A description of the update.')),
      zone: v.pipe(
        v.string(),
        v.description(
          'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
        ),
        v.metadata({ deprecated: true }),
      ),
    }),
  ),
  v.description('SetMasterAuthRequest updates the admin password of a cluster.'),
)

export type SetMasterAuthRequest = v.InferOutput<typeof SetMasterAuthRequestSchema>

export const SetMonitoringServiceRequestSchema = v.pipe(
  v.partial(
    v.object({
      clusterId: v.pipe(
        v.string(),
        v.description(
          'Required. Deprecated. The name of the cluster to upgrade. This field has been deprecated and replaced by the name field.',
        ),
        v.metadata({ deprecated: true }),
      ),
      monitoringService: v.pipe(
        v.string(),
        v.description(
          'Required. The monitoring service the cluster should use to write metrics. Currently available options: * "monitoring.googleapis.com/kubernetes" - The Cloud Monitoring service with a Kubernetes-native resource model * `monitoring.googleapis.com` - The legacy Cloud Monitoring service (no longer available as of GKE 1.15). * `none` - No metrics will be exported from the cluster. If left as an empty string,`monitoring.googleapis.com/kubernetes` will be used for GKE 1.14+ or `monitoring.googleapis.com` for earlier versions.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The name (project, location, cluster) of the cluster to set monitoring. Specified in the format `projects/*/locations/*/clusters/*`.',
        ),
      ),
      projectId: v.pipe(
        v.string(),
        v.description(
          'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
        ),
        v.metadata({ deprecated: true }),
      ),
      zone: v.pipe(
        v.string(),
        v.description(
          'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
        ),
        v.metadata({ deprecated: true }),
      ),
    }),
  ),
  v.description('SetMonitoringServiceRequest sets the monitoring service of a cluster.'),
)

export type SetMonitoringServiceRequest = v.InferOutput<typeof SetMonitoringServiceRequestSchema>

export const SetNetworkPolicyRequestSchema = v.pipe(
  v.partial(
    v.object({
      clusterId: v.pipe(
        v.string(),
        v.description(
          'Required. Deprecated. The name of the cluster. This field has been deprecated and replaced by the name field.',
        ),
        v.metadata({ deprecated: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The name (project, location, cluster name) of the cluster to set networking policy. Specified in the format `projects/*/locations/*/clusters/*`.',
        ),
      ),
      networkPolicy: v.pipe(
        NetworkPolicySchema,
        v.description('Required. Configuration options for the NetworkPolicy feature.'),
      ),
      projectId: v.pipe(
        v.string(),
        v.description(
          'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
        ),
        v.metadata({ deprecated: true }),
      ),
      zone: v.pipe(
        v.string(),
        v.description(
          'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
        ),
        v.metadata({ deprecated: true }),
      ),
    }),
  ),
  v.description('SetNetworkPolicyRequest enables/disables network policy for a cluster.'),
)

export type SetNetworkPolicyRequest = v.InferOutput<typeof SetNetworkPolicyRequestSchema>

export const SetNodePoolAutoscalingRequestSchema = v.pipe(
  v.partial(
    v.object({
      autoscaling: v.pipe(
        NodePoolAutoscalingSchema,
        v.description('Required. Autoscaling configuration for the node pool.'),
      ),
      clusterId: v.pipe(
        v.string(),
        v.description(
          'Required. Deprecated. The name of the cluster to upgrade. This field has been deprecated and replaced by the name field.',
        ),
        v.metadata({ deprecated: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The name (project, location, cluster, node pool) of the node pool to set autoscaler settings. Specified in the format `projects/*/locations/*/clusters/*/nodePools/*`.',
        ),
      ),
      nodePoolId: v.pipe(
        v.string(),
        v.description(
          'Required. Deprecated. The name of the node pool to upgrade. This field has been deprecated and replaced by the name field.',
        ),
        v.metadata({ deprecated: true }),
      ),
      projectId: v.pipe(
        v.string(),
        v.description(
          'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
        ),
        v.metadata({ deprecated: true }),
      ),
      zone: v.pipe(
        v.string(),
        v.description(
          'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
        ),
        v.metadata({ deprecated: true }),
      ),
    }),
  ),
  v.description('SetNodePoolAutoscalingRequest sets the autoscaler settings of a node pool.'),
)

export type SetNodePoolAutoscalingRequest = v.InferOutput<
  typeof SetNodePoolAutoscalingRequestSchema
>

export const SetNodePoolManagementRequestSchema = v.pipe(
  v.partial(
    v.object({
      clusterId: v.pipe(
        v.string(),
        v.description(
          'Required. Deprecated. The name of the cluster to update. This field has been deprecated and replaced by the name field.',
        ),
        v.metadata({ deprecated: true }),
      ),
      management: v.pipe(
        NodeManagementSchema,
        v.description('Required. NodeManagement configuration for the node pool.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The name (project, location, cluster, node pool id) of the node pool to set management properties. Specified in the format `projects/*/locations/*/clusters/*/nodePools/*`.',
        ),
      ),
      nodePoolId: v.pipe(
        v.string(),
        v.description(
          'Required. Deprecated. The name of the node pool to update. This field has been deprecated and replaced by the name field.',
        ),
        v.metadata({ deprecated: true }),
      ),
      projectId: v.pipe(
        v.string(),
        v.description(
          'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
        ),
        v.metadata({ deprecated: true }),
      ),
      zone: v.pipe(
        v.string(),
        v.description(
          'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
        ),
        v.metadata({ deprecated: true }),
      ),
    }),
  ),
  v.description('SetNodePoolManagementRequest sets the node management properties of a node pool.'),
)

export type SetNodePoolManagementRequest = v.InferOutput<typeof SetNodePoolManagementRequestSchema>

export const SetNodePoolSizeRequestSchema = v.pipe(
  v.partial(
    v.object({
      clusterId: v.pipe(
        v.string(),
        v.description(
          'Required. Deprecated. The name of the cluster to update. This field has been deprecated and replaced by the name field.',
        ),
        v.metadata({ deprecated: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The name (project, location, cluster, node pool id) of the node pool to set size. Specified in the format `projects/*/locations/*/clusters/*/nodePools/*`.',
        ),
      ),
      nodeCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Required. The desired node count for the pool.'),
      ),
      nodePoolId: v.pipe(
        v.string(),
        v.description(
          'Required. Deprecated. The name of the node pool to update. This field has been deprecated and replaced by the name field.',
        ),
        v.metadata({ deprecated: true }),
      ),
      projectId: v.pipe(
        v.string(),
        v.description(
          'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
        ),
        v.metadata({ deprecated: true }),
      ),
      zone: v.pipe(
        v.string(),
        v.description(
          'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
        ),
        v.metadata({ deprecated: true }),
      ),
    }),
  ),
  v.description('SetNodePoolSizeRequest sets the size of a node pool.'),
)

export type SetNodePoolSizeRequest = v.InferOutput<typeof SetNodePoolSizeRequestSchema>

export const StartIPRotationRequestSchema = v.pipe(
  v.partial(
    v.object({
      clusterId: v.pipe(
        v.string(),
        v.description(
          'Required. Deprecated. The name of the cluster. This field has been deprecated and replaced by the name field.',
        ),
        v.metadata({ deprecated: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The name (project, location, cluster name) of the cluster to start IP rotation. Specified in the format `projects/*/locations/*/clusters/*`.',
        ),
      ),
      projectId: v.pipe(
        v.string(),
        v.description(
          'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
        ),
        v.metadata({ deprecated: true }),
      ),
      rotateCredentials: v.pipe(
        v.boolean(),
        v.description('Whether to rotate credentials during IP rotation.'),
      ),
      zone: v.pipe(
        v.string(),
        v.description(
          'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
        ),
        v.metadata({ deprecated: true }),
      ),
    }),
  ),
  v.description(
    'StartIPRotationRequest creates a new IP for the cluster and then performs a node upgrade on each node pool to point to the new IP.',
  ),
)

export type StartIPRotationRequest = v.InferOutput<typeof StartIPRotationRequestSchema>

export const UpdateClusterRequestSchema = v.pipe(
  v.partial(
    v.object({
      clusterId: v.pipe(
        v.string(),
        v.description(
          'Required. Deprecated. The name of the cluster to upgrade. This field has been deprecated and replaced by the name field.',
        ),
        v.metadata({ deprecated: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The name (project, location, cluster) of the cluster to update. Specified in the format `projects/*/locations/*/clusters/*`.',
        ),
      ),
      projectId: v.pipe(
        v.string(),
        v.description(
          'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
        ),
        v.metadata({ deprecated: true }),
      ),
      update: v.pipe(ClusterUpdateSchema, v.description('Required. A description of the update.')),
      zone: v.pipe(
        v.string(),
        v.description(
          'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
        ),
        v.metadata({ deprecated: true }),
      ),
    }),
  ),
  v.description('UpdateClusterRequest updates the settings of a cluster.'),
)

export type UpdateClusterRequest = v.InferOutput<typeof UpdateClusterRequestSchema>

export const UpdateMasterRequestSchema = v.pipe(
  v.partial(
    v.object({
      clusterId: v.pipe(
        v.string(),
        v.description(
          'Required. Deprecated. The name of the cluster to upgrade. This field has been deprecated and replaced by the name field.',
        ),
        v.metadata({ deprecated: true }),
      ),
      masterVersion: v.pipe(
        v.string(),
        v.description(
          'Required. The Kubernetes version to change the master to. Users may specify either explicit versions offered by Kubernetes Engine or version aliases, which have the following behavior: - "latest": picks the highest valid Kubernetes version - "1.X": picks the highest valid patch+gke.N patch in the 1.X version - "1.X.Y": picks the highest valid gke.N patch in the 1.X.Y version - "1.X.Y-gke.N": picks an explicit Kubernetes version - "-": picks the default Kubernetes version',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The name (project, location, cluster) of the cluster to update. Specified in the format `projects/*/locations/*/clusters/*`.',
        ),
      ),
      projectId: v.pipe(
        v.string(),
        v.description(
          'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
        ),
        v.metadata({ deprecated: true }),
      ),
      zone: v.pipe(
        v.string(),
        v.description(
          'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
        ),
        v.metadata({ deprecated: true }),
      ),
    }),
  ),
  v.description('UpdateMasterRequest updates the master of the cluster.'),
)

export type UpdateMasterRequest = v.InferOutput<typeof UpdateMasterRequestSchema>

export const UpdateNodePoolRequestSchema = v.pipe(
  v.partial(
    v.object({
      clusterId: v.pipe(
        v.string(),
        v.description(
          'Required. Deprecated. The name of the cluster to upgrade. This field has been deprecated and replaced by the name field.',
        ),
        v.metadata({ deprecated: true }),
      ),
      confidentialNodes: v.pipe(
        ConfidentialNodesSchema,
        v.description(
          'Confidential nodes config. All the nodes in the node pool will be Confidential VM once enabled.',
        ),
      ),
      diskSizeGb: v.pipe(
        v.string(),
        v.description(
          'Optional. The desired disk size for nodes in the node pool. Initiates an upgrade operation that migrates the nodes in the node pool to the specified disk size.',
        ),
      ),
      diskType: v.pipe(
        v.string(),
        v.description(
          'Optional. The desired disk type for nodes in the node pool. Initiates an upgrade operation that migrates the nodes in the node pool to the specified disk type.',
        ),
      ),
      etag: v.pipe(
        v.string(),
        v.description(
          'The current etag of the node pool. If an etag is provided and does not match the current etag of the node pool, update will be blocked and an ABORTED error will be returned.',
        ),
      ),
      fastSocket: v.pipe(
        FastSocketSchema,
        v.description('Enable or disable NCCL fast socket for the node pool.'),
      ),
      gcfsConfig: v.pipe(GcfsConfigSchema, v.description('GCFS config.')),
      gvnic: v.pipe(VirtualNICSchema, v.description('Enable or disable gvnic on the node pool.')),
      imageType: v.pipe(
        v.string(),
        v.description(
          'Required. The desired image type for the node pool. Please see https://cloud.google.com/kubernetes-engine/docs/concepts/node-images for available image types.',
        ),
      ),
      kubeletConfig: v.pipe(NodeKubeletConfigSchema, v.description('Node kubelet configs.')),
      labels: v.pipe(
        NodeLabelsSchema,
        v.description(
          'The desired node labels to be applied to all nodes in the node pool. If this field is not present, the labels will not be changed. Otherwise, the existing node labels will be *replaced* with the provided labels.',
        ),
      ),
      linuxNodeConfig: v.pipe(
        LinuxNodeConfigSchema,
        v.description('Parameters that can be configured on Linux nodes.'),
      ),
      locations: v.pipe(
        v.array(v.string()),
        v.description(
          "The desired list of Google Compute Engine [zones](https://cloud.google.com/compute/docs/zones#available) in which the node pool's nodes should be located. Changing the locations for a node pool will result in nodes being either created or removed from the node pool, depending on whether locations are being added or removed.",
        ),
      ),
      loggingConfig: v.pipe(NodePoolLoggingConfigSchema, v.description('Logging configuration.')),
      machineType: v.pipe(
        v.string(),
        v.description(
          'Optional. The desired machine type for nodes in the node pool. Initiates an upgrade operation that migrates the nodes in the node pool to the specified machine type.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The name (project, location, cluster, node pool) of the node pool to update. Specified in the format `projects/*/locations/*/clusters/*/nodePools/*`.',
        ),
      ),
      nodeNetworkConfig: v.pipe(NodeNetworkConfigSchema, v.description('Node network config.')),
      nodePoolId: v.pipe(
        v.string(),
        v.description(
          'Required. Deprecated. The name of the node pool to upgrade. This field has been deprecated and replaced by the name field.',
        ),
        v.metadata({ deprecated: true }),
      ),
      nodeVersion: v.pipe(
        v.string(),
        v.description(
          'Required. The Kubernetes version to change the nodes to (typically an upgrade). Users may specify either explicit versions offered by Kubernetes Engine or version aliases, which have the following behavior: - "latest": picks the highest valid Kubernetes version - "1.X": picks the highest valid patch+gke.N patch in the 1.X version - "1.X.Y": picks the highest valid gke.N patch in the 1.X.Y version - "1.X.Y-gke.N": picks an explicit Kubernetes version - "-": picks the Kubernetes master version',
        ),
      ),
      projectId: v.pipe(
        v.string(),
        v.description(
          'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
        ),
        v.metadata({ deprecated: true }),
      ),
      queuedProvisioning: v.pipe(
        QueuedProvisioningSchema,
        v.description('Specifies the configuration of queued provisioning.'),
      ),
      resourceLabels: v.pipe(
        ResourceLabelsSchema,
        v.description(
          'The resource labels for the node pool to use to annotate any related Google Compute Engine resources.',
        ),
      ),
      resourceManagerTags: v.pipe(
        ResourceManagerTagsSchema,
        v.description(
          'Desired resource manager tag keys and values to be attached to the nodes for managing Compute Engine firewalls using Network Firewall Policies. Existing tags will be replaced with new values.',
        ),
      ),
      tags: v.pipe(
        NetworkTagsSchema,
        v.description(
          'The desired network tags to be applied to all nodes in the node pool. If this field is not present, the tags will not be changed. Otherwise, the existing network tags will be *replaced* with the provided tags.',
        ),
      ),
      taints: v.pipe(
        NodeTaintsSchema,
        v.description(
          'The desired node taints to be applied to all nodes in the node pool. If this field is not present, the taints will not be changed. Otherwise, the existing node taints will be *replaced* with the provided taints.',
        ),
      ),
      upgradeSettings: v.pipe(
        UpgradeSettingsSchema,
        v.description('Upgrade settings control disruption and speed of the upgrade.'),
      ),
      windowsNodeConfig: v.pipe(
        WindowsNodeConfigSchema,
        v.description('Parameters that can be configured on Windows nodes.'),
      ),
      workloadMetadataConfig: v.pipe(
        WorkloadMetadataConfigSchema,
        v.description('The desired workload metadata config for the node pool.'),
      ),
      zone: v.pipe(
        v.string(),
        v.description(
          'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
        ),
        v.metadata({ deprecated: true }),
      ),
    }),
  ),
  v.description('SetNodePoolVersionRequest updates the version of a node pool.'),
)

export type UpdateNodePoolRequest = v.InferOutput<typeof UpdateNodePoolRequestSchema>

export const UpgradeAvailableEventSchema = v.pipe(
  v.partial(
    v.object({
      releaseChannel: v.pipe(
        ReleaseChannelSchema,
        v.description(
          'The release channel of the version. If empty, it means a non-channel release.',
        ),
      ),
      resource: v.pipe(
        v.string(),
        v.description(
          'Optional relative path to the resource. For example, the relative path of the node pool.',
        ),
      ),
      resourceType: v.pipe(
        v.picklist(['UPGRADE_RESOURCE_TYPE_UNSPECIFIED', 'MASTER', 'NODE_POOL']),
        v.description('The resource type of the release version.'),
      ),
      version: v.pipe(v.string(), v.description('The release version available for upgrade.')),
      windowsVersions: v.pipe(WindowsVersionsSchema, v.description('Windows node versions info.')),
    }),
  ),
  v.description(
    'UpgradeAvailableEvent is a notification sent to customers when a new available version is released.',
  ),
)

export type UpgradeAvailableEvent = v.InferOutput<typeof UpgradeAvailableEventSchema>

export const UpgradeEventSchema = v.pipe(
  v.partial(
    v.object({
      currentVersion: v.pipe(v.string(), v.description('The current version before the upgrade.')),
      operation: v.pipe(v.string(), v.description('The operation associated with this upgrade.')),
      operationStartTime: v.pipe(
        v.string(),
        v.description('The time when the operation was started.'),
      ),
      resource: v.pipe(
        v.string(),
        v.description(
          'Optional relative path to the resource. For example in node pool upgrades, the relative path of the node pool.',
        ),
      ),
      resourceType: v.pipe(
        v.picklist(['UPGRADE_RESOURCE_TYPE_UNSPECIFIED', 'MASTER', 'NODE_POOL']),
        v.description('The resource type that is upgrading.'),
      ),
      targetVersion: v.pipe(v.string(), v.description('The target version for the upgrade.')),
    }),
  ),
  v.description(
    'UpgradeEvent is a notification sent to customers by the cluster server when a resource is upgrading.',
  ),
)

export type UpgradeEvent = v.InferOutput<typeof UpgradeEventSchema>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.picklist(['json', 'media', 'proto'])
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UploadProtocolParamsSchema = v.string()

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
  param: v.object({ projectId: v.string(), zone: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      parent: v.string(),
    }),
  ),
  response: ListClustersResponseSchema,
})

export const postV1beta1ProjectsProjectIdZonesZoneClustersHandler = defineHandler({
  param: v.object({ projectId: v.string(), zone: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: CreateClusterRequestSchema,
  response: OperationSchema,
})

export const getV1beta1ProjectsProjectIdZonesZoneClustersClusterIdHandler = defineHandler({
  param: v.object({ projectId: v.string(), zone: v.string(), clusterId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      name: v.string(),
    }),
  ),
  response: ClusterSchema,
})

export const putV1beta1ProjectsProjectIdZonesZoneClustersClusterIdHandler = defineHandler({
  param: v.object({ projectId: v.string(), zone: v.string(), clusterId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: UpdateClusterRequestSchema,
  response: OperationSchema,
})

export const deleteV1beta1ProjectsProjectIdZonesZoneClustersClusterIdHandler = defineHandler({
  param: v.object({ projectId: v.string(), zone: v.string(), clusterId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      name: v.string(),
    }),
  ),
  response: OperationSchema,
})

export const postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdAddonsHandler = defineHandler({
  param: v.object({ projectId: v.string(), zone: v.string(), clusterId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: SetAddonsConfigRequestSchema,
  response: OperationSchema,
})

export const postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdLegacyAbacHandler =
  defineHandler({
    param: v.object({ projectId: v.string(), zone: v.string(), clusterId: v.string() }),
    query: v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
      }),
    ),
    json: SetLegacyAbacRequestSchema,
    response: OperationSchema,
  })

export const postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdLocationsHandler = defineHandler(
  {
    param: v.object({ projectId: v.string(), zone: v.string(), clusterId: v.string() }),
    query: v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
      }),
    ),
    json: SetLocationsRequestSchema,
    response: OperationSchema,
  },
)

export const postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdLoggingHandler = defineHandler({
  param: v.object({ projectId: v.string(), zone: v.string(), clusterId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: SetLoggingServiceRequestSchema,
  response: OperationSchema,
})

export const postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdMasterHandler = defineHandler({
  param: v.object({ projectId: v.string(), zone: v.string(), clusterId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: UpdateMasterRequestSchema,
  response: OperationSchema,
})

export const postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdMonitoringHandler =
  defineHandler({
    param: v.object({ projectId: v.string(), zone: v.string(), clusterId: v.string() }),
    query: v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
      }),
    ),
    json: SetMonitoringServiceRequestSchema,
    response: OperationSchema,
  })

export const getV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsHandler = defineHandler({
  param: v.object({ projectId: v.string(), zone: v.string(), clusterId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      parent: v.string(),
    }),
  ),
  response: ListNodePoolsResponseSchema,
})

export const postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsHandler = defineHandler(
  {
    param: v.object({ projectId: v.string(), zone: v.string(), clusterId: v.string() }),
    query: v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
      }),
    ),
    json: CreateNodePoolRequestSchema,
    response: OperationSchema,
  },
)

export const getV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdHandler =
  defineHandler({
    param: v.object({
      projectId: v.string(),
      zone: v.string(),
      clusterId: v.string(),
      nodePoolId: v.string(),
    }),
    query: v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
        name: v.string(),
      }),
    ),
    response: NodePoolSchema,
  })

export const deleteV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdHandler =
  defineHandler({
    param: v.object({
      projectId: v.string(),
      zone: v.string(),
      clusterId: v.string(),
      nodePoolId: v.string(),
    }),
    query: v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
        name: v.string(),
      }),
    ),
    response: OperationSchema,
  })

export const postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdAutoscalingHandler =
  defineHandler({
    param: v.object({
      projectId: v.string(),
      zone: v.string(),
      clusterId: v.string(),
      nodePoolId: v.string(),
    }),
    query: v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
      }),
    ),
    json: SetNodePoolAutoscalingRequestSchema,
    response: OperationSchema,
  })

export const postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdSetManagementHandler =
  defineHandler({
    param: v.object({
      projectId: v.string(),
      zone: v.string(),
      clusterId: v.string(),
      nodePoolId: v.string(),
    }),
    query: v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
      }),
    ),
    json: SetNodePoolManagementRequestSchema,
    response: OperationSchema,
  })

export const postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdSetSizeHandler =
  defineHandler({
    param: v.object({
      projectId: v.string(),
      zone: v.string(),
      clusterId: v.string(),
      nodePoolId: v.string(),
    }),
    query: v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
      }),
    ),
    json: SetNodePoolSizeRequestSchema,
    response: OperationSchema,
  })

export const postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdUpdateHandler =
  defineHandler({
    param: v.object({
      projectId: v.string(),
      zone: v.string(),
      clusterId: v.string(),
      nodePoolId: v.string(),
    }),
    query: v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
      }),
    ),
    json: UpdateNodePoolRequestSchema,
    response: OperationSchema,
  })

export const postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdRollbackHandler =
  defineHandler({
    param: v.object({
      projectId: v.string(),
      zone: v.string(),
      clusterId: v.string(),
      nodePoolId: v.string(),
    }),
    query: v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
      }),
    ),
    json: RollbackNodePoolUpgradeRequestSchema,
    response: OperationSchema,
  })

export const postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdResourceLabelsHandler =
  defineHandler({
    param: v.object({ projectId: v.string(), zone: v.string(), clusterId: v.string() }),
    query: v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
      }),
    ),
    json: SetLabelsRequestSchema,
    response: OperationSchema,
  })

export const postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdCompleteIpRotationHandler =
  defineHandler({
    param: v.object({ projectId: v.string(), zone: v.string(), clusterId: v.string() }),
    query: v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
      }),
    ),
    json: CompleteIPRotationRequestSchema,
    response: OperationSchema,
  })

export const postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdSetMaintenancePolicyHandler =
  defineHandler({
    param: v.object({ projectId: v.string(), zone: v.string(), clusterId: v.string() }),
    query: v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
      }),
    ),
    json: SetMaintenancePolicyRequestSchema,
    response: OperationSchema,
  })

export const postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdSetMasterAuthHandler =
  defineHandler({
    param: v.object({ projectId: v.string(), zone: v.string(), clusterId: v.string() }),
    query: v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
      }),
    ),
    json: SetMasterAuthRequestSchema,
    response: OperationSchema,
  })

export const postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdSetNetworkPolicyHandler =
  defineHandler({
    param: v.object({ projectId: v.string(), zone: v.string(), clusterId: v.string() }),
    query: v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
      }),
    ),
    json: SetNetworkPolicyRequestSchema,
    response: OperationSchema,
  })

export const postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdStartIpRotationHandler =
  defineHandler({
    param: v.object({ projectId: v.string(), zone: v.string(), clusterId: v.string() }),
    query: v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
      }),
    ),
    json: StartIPRotationRequestSchema,
    response: OperationSchema,
  })

export const getV1beta1ProjectsProjectIdZonesZoneOperationsHandler = defineHandler({
  param: v.object({ projectId: v.string(), zone: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      parent: v.string(),
    }),
  ),
  response: ListOperationsResponseSchema,
})

export const getV1beta1ProjectsProjectIdZonesZoneOperationsOperationIdHandler = defineHandler({
  param: v.object({ projectId: v.string(), zone: v.string(), operationId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      name: v.string(),
    }),
  ),
  response: OperationSchema,
})

export const postV1beta1ProjectsProjectIdZonesZoneOperationsOperationIdCancelHandler =
  defineHandler({
    param: v.object({ projectId: v.string(), zone: v.string(), operationId: v.string() }),
    query: v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
      }),
    ),
    json: CancelOperationRequestSchema,
    response: EmptySchema,
  })

export const getV1beta1ProjectsProjectIdZonesZoneServerconfigHandler = defineHandler({
  param: v.object({ projectId: v.string(), zone: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      name: v.string(),
    }),
  ),
  response: ServerConfigSchema,
})

export const getV1beta1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      operationId: v.string(),
      projectId: v.string(),
      zone: v.string(),
    }),
  ),
  response: OperationSchema,
})

export const putV1beta1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: UpdateNodePoolRequestSchema,
  response: OperationSchema,
})

export const deleteV1beta1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      clusterId: v.string(),
      nodePoolId: v.string(),
      projectId: v.string(),
      zone: v.string(),
    }),
  ),
  response: OperationSchema,
})

export const getV1beta1NameServerConfigHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      projectId: v.string(),
      zone: v.string(),
    }),
  ),
  response: ServerConfigSchema,
})

export const postV1beta1NameCancelHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: CancelOperationRequestSchema,
  response: EmptySchema,
})

export const getV1beta1NameCheckAutopilotCompatibilityHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: CheckAutopilotCompatibilityResponseSchema,
})

export const postV1beta1NameCompleteIpRotationHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: CompleteIPRotationRequestSchema,
  response: OperationSchema,
})

export const postV1beta1NameCompleteUpgradeHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: CompleteNodePoolUpgradeRequestSchema,
  response: EmptySchema,
})

export const postV1beta1NameRollbackHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: RollbackNodePoolUpgradeRequestSchema,
  response: OperationSchema,
})

export const postV1beta1NameSetAddonsHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: SetAddonsConfigRequestSchema,
  response: OperationSchema,
})

export const postV1beta1NameSetAutoscalingHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: SetNodePoolAutoscalingRequestSchema,
  response: OperationSchema,
})

export const postV1beta1NameSetLegacyAbacHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: SetLegacyAbacRequestSchema,
  response: OperationSchema,
})

export const postV1beta1NameSetLocationsHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: SetLocationsRequestSchema,
  response: OperationSchema,
})

export const postV1beta1NameSetLoggingHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: SetLoggingServiceRequestSchema,
  response: OperationSchema,
})

export const postV1beta1NameSetMaintenancePolicyHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: SetMaintenancePolicyRequestSchema,
  response: OperationSchema,
})

export const postV1beta1NameSetManagementHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: SetNodePoolManagementRequestSchema,
  response: OperationSchema,
})

export const postV1beta1NameSetMasterAuthHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: SetMasterAuthRequestSchema,
  response: OperationSchema,
})

export const postV1beta1NameSetMonitoringHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: SetMonitoringServiceRequestSchema,
  response: OperationSchema,
})

export const postV1beta1NameSetNetworkPolicyHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: SetNetworkPolicyRequestSchema,
  response: OperationSchema,
})

export const postV1beta1NameSetResourceLabelsHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: SetLabelsRequestSchema,
  response: OperationSchema,
})

export const postV1beta1NameSetSizeHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: SetNodePoolSizeRequestSchema,
  response: OperationSchema,
})

export const postV1beta1NameStartIpRotationHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: StartIPRotationRequestSchema,
  response: OperationSchema,
})

export const postV1beta1NameUpdateMasterHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: UpdateMasterRequestSchema,
  response: OperationSchema,
})

export const getV1beta1ParentWellKnownOpenidConfigurationHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: GetOpenIDConfigResponseSchema,
})

export const getV1beta1ParentAggregatedUsableSubnetworksHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListUsableSubnetworksResponseSchema,
})

export const getV1beta1ParentClustersHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      projectId: v.string(),
      zone: v.string(),
    }),
  ),
  response: ListClustersResponseSchema,
})

export const postV1beta1ParentClustersHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: CreateClusterRequestSchema,
  response: OperationSchema,
})

export const getV1beta1ParentJwksHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: GetJSONWebKeysResponseSchema,
})

export const getV1beta1ParentLocationsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: ListLocationsResponseSchema,
})

export const getV1beta1ParentNodePoolsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      clusterId: v.string(),
      projectId: v.string(),
      zone: v.string(),
    }),
  ),
  response: ListNodePoolsResponseSchema,
})

export const postV1beta1ParentNodePoolsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: CreateNodePoolRequestSchema,
  response: OperationSchema,
})

export const getV1beta1ParentOperationsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      projectId: v.string(),
      zone: v.string(),
    }),
  ),
  response: ListOperationsResponseSchema,
})
