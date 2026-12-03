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

export const GPUDriverInstallationConfigSchema = Type.Object(
  {
    gpuDriverVersion: Type.Optional(
      Type.Union(
        [
          Type.Literal('GPU_DRIVER_VERSION_UNSPECIFIED'),
          Type.Literal('INSTALLATION_DISABLED'),
          Type.Literal('DEFAULT'),
          Type.Literal('LATEST'),
        ],
        { description: 'Mode for how the GPU driver is installed.' },
      ),
    ),
  },
  {
    ref: 'GPUDriverInstallationConfig',
    description:
      'GPUDriverInstallationConfig specifies the version of GPU driver to be auto installed.',
  },
)

export type GPUDriverInstallationConfig = Static<typeof GPUDriverInstallationConfigSchema>

export const GPUSharingConfigSchema = Type.Object(
  {
    gpuSharingStrategy: Type.Optional(
      Type.Union([Type.Literal('GPU_SHARING_STRATEGY_UNSPECIFIED'), Type.Literal('TIME_SHARING')], {
        description: 'The type of GPU sharing strategy to enable on the GPU node.',
      }),
    ),
    maxSharedClientsPerGpu: Type.Optional(
      Type.String({ description: 'The max number of containers that can share a physical GPU.' }),
    ),
  },
  {
    ref: 'GPUSharingConfig',
    description:
      'GPUSharingConfig represents the GPU sharing configuration for Hardware Accelerators.',
  },
)

export type GPUSharingConfig = Static<typeof GPUSharingConfigSchema>

export const AcceleratorConfigSchema = Type.Object(
  {
    acceleratorCount: Type.Optional(
      Type.String({ description: 'The number of the accelerator cards exposed to an instance.' }),
    ),
    acceleratorType: Type.Optional(
      Type.String({
        description:
          'The accelerator type resource name. List of supported accelerators [here](https://cloud.google.com/compute/docs/gpus)',
      }),
    ),
    gpuDriverInstallationConfig: Type.Optional(GPUDriverInstallationConfigSchema),
    gpuPartitionSize: Type.Optional(
      Type.String({
        description:
          'Size of partitions to create on the GPU. Valid values are described in the NVIDIA [mig user guide](https://docs.nvidia.com/datacenter/tesla/mig-user-guide/#partitioning).',
      }),
    ),
    gpuSharingConfig: Type.Optional(GPUSharingConfigSchema),
    maxTimeSharedClientsPerGpu: Type.Optional(
      Type.String({
        description: 'The number of time-shared GPU resources to expose for each physical GPU.',
        deprecated: true,
      }),
    ),
  },
  {
    ref: 'AcceleratorConfig',
    description: 'AcceleratorConfig represents a Hardware Accelerator request.',
  },
)

export type AcceleratorConfig = Static<typeof AcceleratorConfigSchema>

export const AdditionalNodeNetworkConfigSchema = Type.Object(
  {
    network: Type.Optional(
      Type.String({ description: 'Name of the VPC where the additional interface belongs' }),
    ),
    subnetwork: Type.Optional(
      Type.String({ description: 'Name of the subnetwork where the additional interface belongs' }),
    ),
  },
  {
    ref: 'AdditionalNodeNetworkConfig',
    description:
      'AdditionalNodeNetworkConfig is the configuration for additional node networks within the NodeNetworkConfig message',
  },
)

export type AdditionalNodeNetworkConfig = Static<typeof AdditionalNodeNetworkConfigSchema>

export const MaxPodsConstraintSchema = Type.Object(
  {
    maxPodsPerNode: Type.Optional(
      Type.String({ description: 'Constraint enforced on the max num of pods per node.' }),
    ),
  },
  { ref: 'MaxPodsConstraint', description: 'Constraints applied to pods.' },
)

export type MaxPodsConstraint = Static<typeof MaxPodsConstraintSchema>

export const AdditionalPodNetworkConfigSchema = Type.Object(
  {
    maxPodsPerNode: Type.Optional(MaxPodsConstraintSchema),
    secondaryPodRange: Type.Optional(
      Type.String({
        description:
          'The name of the secondary range on the subnet which provides IP address for this pod range',
      }),
    ),
    subnetwork: Type.Optional(
      Type.String({
        description: 'Name of the subnetwork where the additional pod network belongs',
      }),
    ),
  },
  {
    ref: 'AdditionalPodNetworkConfig',
    description:
      'AdditionalPodNetworkConfig is the configuration for additional pod networks within the NodeNetworkConfig message',
  },
)

export type AdditionalPodNetworkConfig = Static<typeof AdditionalPodNetworkConfigSchema>

export const RangeInfoSchema = Type.Object(
  {
    rangeName: Type.Optional(
      Type.String({ description: 'Output only. [Output only] Name of a range.', readOnly: true }),
    ),
    utilization: Type.Optional(
      Type.Number({
        description: 'Output only. [Output only] The utilization of the range.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'RangeInfo',
    description: 'RangeInfo contains the range name and the range utilization by this cluster.',
  },
)

export type RangeInfo = Static<typeof RangeInfoSchema>

export const AdditionalPodRangesConfigSchema = Type.Object(
  {
    podRangeInfo: Type.Optional(
      Type.Array(RangeInfoSchema, {
        description: 'Output only. [Output only] Information for additional pod range.',
        readOnly: true,
      }),
    ),
    podRangeNames: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Name for pod secondary ipv4 range which has the actual range defined ahead.',
      }),
    ),
  },
  {
    ref: 'AdditionalPodRangesConfig',
    description:
      'AdditionalPodRangesConfig is the configuration for additional pod secondary ranges supporting the ClusterUpdate message.',
  },
)

export type AdditionalPodRangesConfig = Static<typeof AdditionalPodRangesConfigSchema>

export const CloudRunConfigSchema = Type.Object(
  {
    disabled: Type.Optional(
      Type.Boolean({ description: 'Whether Cloud Run addon is enabled for this cluster.' }),
    ),
    loadBalancerType: Type.Optional(
      Type.Union(
        [
          Type.Literal('LOAD_BALANCER_TYPE_UNSPECIFIED'),
          Type.Literal('LOAD_BALANCER_TYPE_EXTERNAL'),
          Type.Literal('LOAD_BALANCER_TYPE_INTERNAL'),
        ],
        { description: 'Which load balancer type is installed for Cloud Run.' },
      ),
    ),
  },
  { ref: 'CloudRunConfig', description: 'Configuration options for the Cloud Run feature.' },
)

export type CloudRunConfig = Static<typeof CloudRunConfigSchema>

export const ConfigConnectorConfigSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Boolean({ description: 'Whether Cloud Connector is enabled for this cluster.' }),
    ),
  },
  {
    ref: 'ConfigConnectorConfig',
    description: 'Configuration options for the Config Connector add-on.',
  },
)

export type ConfigConnectorConfig = Static<typeof ConfigConnectorConfigSchema>

export const DnsCacheConfigSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Boolean({ description: 'Whether NodeLocal DNSCache is enabled for this cluster.' }),
    ),
  },
  { ref: 'DnsCacheConfig', description: 'Configuration for NodeLocal DNSCache' },
)

export type DnsCacheConfig = Static<typeof DnsCacheConfigSchema>

export const GcePersistentDiskCsiDriverConfigSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Boolean({
        description: 'Whether the Compute Engine PD CSI driver is enabled for this cluster.',
      }),
    ),
  },
  {
    ref: 'GcePersistentDiskCsiDriverConfig',
    description: 'Configuration for the Compute Engine PD CSI driver.',
  },
)

export type GcePersistentDiskCsiDriverConfig = Static<typeof GcePersistentDiskCsiDriverConfigSchema>

export const GcpFilestoreCsiDriverConfigSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Boolean({
        description: 'Whether the GCP Filestore CSI driver is enabled for this cluster.',
      }),
    ),
  },
  {
    ref: 'GcpFilestoreCsiDriverConfig',
    description: 'Configuration for the GCP Filestore CSI driver.',
  },
)

export type GcpFilestoreCsiDriverConfig = Static<typeof GcpFilestoreCsiDriverConfigSchema>

export const GcsFuseCsiDriverConfigSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Boolean({
        description: 'Whether the Cloud Storage Fuse CSI driver is enabled for this cluster.',
      }),
    ),
  },
  {
    ref: 'GcsFuseCsiDriverConfig',
    description: 'Configuration for the Cloud Storage Fuse CSI driver.',
  },
)

export type GcsFuseCsiDriverConfig = Static<typeof GcsFuseCsiDriverConfigSchema>

export const GkeBackupAgentConfigSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Boolean({
        description: 'Whether the Backup for GKE agent is enabled for this cluster.',
      }),
    ),
  },
  { ref: 'GkeBackupAgentConfig', description: 'Configuration for the Backup for GKE Agent.' },
)

export type GkeBackupAgentConfig = Static<typeof GkeBackupAgentConfigSchema>

export const HorizontalPodAutoscalingSchema = Type.Object(
  {
    disabled: Type.Optional(
      Type.Boolean({
        description:
          'Whether the Horizontal Pod Autoscaling feature is enabled in the cluster. When enabled, it ensures that metrics are collected into Stackdriver Monitoring.',
      }),
    ),
  },
  {
    ref: 'HorizontalPodAutoscaling',
    description:
      'Configuration options for the horizontal pod autoscaling feature, which increases or decreases the number of replica pods a replication controller has based on the resource usage of the existing pods.',
  },
)

export type HorizontalPodAutoscaling = Static<typeof HorizontalPodAutoscalingSchema>

export const HttpLoadBalancingSchema = Type.Object(
  {
    disabled: Type.Optional(
      Type.Boolean({
        description:
          'Whether the HTTP Load Balancing controller is enabled in the cluster. When enabled, it runs a small pod in the cluster that manages the load balancers.',
      }),
    ),
  },
  {
    ref: 'HttpLoadBalancing',
    description:
      'Configuration options for the HTTP (L7) load balancing controller addon, which makes it easy to set up HTTP load balancers for services in a cluster.',
  },
)

export type HttpLoadBalancing = Static<typeof HttpLoadBalancingSchema>

export const IstioConfigSchema = Type.Object(
  {
    auth: Type.Optional(
      Type.Union([Type.Literal('AUTH_NONE'), Type.Literal('AUTH_MUTUAL_TLS')], {
        description: 'The specified Istio auth mode, either none, or mutual TLS.',
        deprecated: true,
      }),
    ),
    disabled: Type.Optional(
      Type.Boolean({ description: 'Whether Istio is enabled for this cluster.', deprecated: true }),
    ),
  },
  { ref: 'IstioConfig', description: 'Configuration options for Istio addon.' },
)

export type IstioConfig = Static<typeof IstioConfigSchema>

export const KalmConfigSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Boolean({ description: 'Whether KALM is enabled for this cluster.', deprecated: true }),
    ),
  },
  { ref: 'KalmConfig', description: 'Configuration options for the KALM addon.' },
)

export type KalmConfig = Static<typeof KalmConfigSchema>

export const KubernetesDashboardSchema = Type.Object(
  {
    disabled: Type.Optional(
      Type.Boolean({
        description: 'Whether the Kubernetes Dashboard is enabled for this cluster.',
      }),
    ),
  },
  { ref: 'KubernetesDashboard', description: 'Configuration for the Kubernetes Dashboard.' },
)

export type KubernetesDashboard = Static<typeof KubernetesDashboardSchema>

export const NetworkPolicyConfigSchema = Type.Object(
  {
    disabled: Type.Optional(
      Type.Boolean({ description: 'Whether NetworkPolicy is enabled for this cluster.' }),
    ),
  },
  {
    ref: 'NetworkPolicyConfig',
    description:
      'Configuration for NetworkPolicy. This only tracks whether the addon is enabled or not on the Master, it does not track whether network policy is enabled for the nodes.',
  },
)

export type NetworkPolicyConfig = Static<typeof NetworkPolicyConfigSchema>

export const StatefulHAConfigSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Boolean({ description: 'Whether the Stateful HA add-on is enabled for this cluster.' }),
    ),
  },
  { ref: 'StatefulHAConfig', description: 'Configuration for the Stateful HA add-on.' },
)

export type StatefulHAConfig = Static<typeof StatefulHAConfigSchema>

export const AddonsConfigSchema = Type.Object(
  {
    cloudRunConfig: Type.Optional(CloudRunConfigSchema),
    configConnectorConfig: Type.Optional(ConfigConnectorConfigSchema),
    dnsCacheConfig: Type.Optional(DnsCacheConfigSchema),
    gcePersistentDiskCsiDriverConfig: Type.Optional(GcePersistentDiskCsiDriverConfigSchema),
    gcpFilestoreCsiDriverConfig: Type.Optional(GcpFilestoreCsiDriverConfigSchema),
    gcsFuseCsiDriverConfig: Type.Optional(GcsFuseCsiDriverConfigSchema),
    gkeBackupAgentConfig: Type.Optional(GkeBackupAgentConfigSchema),
    horizontalPodAutoscaling: Type.Optional(HorizontalPodAutoscalingSchema),
    httpLoadBalancing: Type.Optional(HttpLoadBalancingSchema),
    istioConfig: Type.Optional(IstioConfigSchema),
    kalmConfig: Type.Optional(KalmConfigSchema),
    kubernetesDashboard: Type.Optional(KubernetesDashboardSchema),
    networkPolicyConfig: Type.Optional(NetworkPolicyConfigSchema),
    statefulHaConfig: Type.Optional(StatefulHAConfigSchema),
  },
  {
    ref: 'AddonsConfig',
    description:
      'Configuration for the addons that can be automatically spun up in the cluster, enabling additional functionality.',
  },
)

export type AddonsConfig = Static<typeof AddonsConfigSchema>

export const AdvancedDatapathObservabilityConfigSchema = Type.Object(
  {
    enableMetrics: Type.Optional(Type.Boolean({ description: 'Expose flow metrics on nodes' })),
    enableRelay: Type.Optional(Type.Boolean({ description: 'Enable Relay component' })),
    relayMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('RELAY_MODE_UNSPECIFIED'),
          Type.Literal('DISABLED'),
          Type.Literal('INTERNAL_VPC_LB'),
          Type.Literal('EXTERNAL_LB'),
        ],
        { description: 'Method used to make Relay available' },
      ),
    ),
  },
  {
    ref: 'AdvancedDatapathObservabilityConfig',
    description:
      'AdvancedDatapathObservabilityConfig specifies configuration of observability features of advanced datapath.',
  },
)

export type AdvancedDatapathObservabilityConfig = Static<
  typeof AdvancedDatapathObservabilityConfigSchema
>

export const AdvancedMachineFeaturesSchema = Type.Object(
  {
    threadsPerCore: Type.Optional(
      Type.String({
        description:
          'The number of threads per physical core. To disable simultaneous multithreading (SMT) set this to 1. If unset, the maximum number of threads supported per core by the underlying processor is assumed.',
      }),
    ),
  },
  {
    ref: 'AdvancedMachineFeatures',
    description: 'Specifies options for controlling advanced machine features.',
  },
)

export type AdvancedMachineFeatures = Static<typeof AdvancedMachineFeaturesSchema>

export const AuthenticatorGroupsConfigSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Boolean({
        description:
          'Whether this cluster should return group membership lookups during authentication using a group of security groups.',
      }),
    ),
    securityGroup: Type.Optional(
      Type.String({
        description:
          'The name of the security group-of-groups to be used. Only relevant if enabled = true.',
      }),
    ),
  },
  {
    ref: 'AuthenticatorGroupsConfig',
    description: 'Configuration for returning group information from authenticators.',
  },
)

export type AuthenticatorGroupsConfig = Static<typeof AuthenticatorGroupsConfigSchema>

export const AutoUpgradeOptionsSchema = Type.Object(
  {
    autoUpgradeStartTime: Type.Optional(
      Type.String({
        description:
          '[Output only] This field is set when upgrades are about to commence with the approximate start time for the upgrades, in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.',
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          '[Output only] This field is set when upgrades are about to commence with the description of the upgrade.',
      }),
    ),
  },
  {
    ref: 'AutoUpgradeOptions',
    description:
      'AutoUpgradeOptions defines the set of options for the user to control how the Auto Upgrades will proceed.',
  },
)

export type AutoUpgradeOptions = Static<typeof AutoUpgradeOptionsSchema>

export const AutopilotConversionStatusSchema = Type.Object(
  {
    state: Type.Optional(
      Type.Union([Type.Literal('STATE_UNSPECIFIED'), Type.Literal('DONE')], {
        description: 'Output only. The current state of the conversion.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'AutopilotConversionStatus',
    description: 'AutopilotConversionStatus represents conversion status.',
  },
)

export type AutopilotConversionStatus = Static<typeof AutopilotConversionStatusSchema>

export const WorkloadPolicyConfigSchema = Type.Object(
  {
    allowNetAdmin: Type.Optional(
      Type.Boolean({ description: 'If true, workloads can use NET_ADMIN capability.' }),
    ),
  },
  {
    ref: 'WorkloadPolicyConfig',
    description:
      'WorkloadPolicyConfig is the configuration of workload policy for autopilot clusters.',
  },
)

export type WorkloadPolicyConfig = Static<typeof WorkloadPolicyConfigSchema>

export const AutopilotSchema = Type.Object(
  {
    conversionStatus: Type.Optional(AutopilotConversionStatusSchema),
    enabled: Type.Optional(Type.Boolean({ description: 'Enable Autopilot' })),
    workloadPolicyConfig: Type.Optional(WorkloadPolicyConfigSchema),
  },
  {
    ref: 'Autopilot',
    description: 'Autopilot is the configuration for Autopilot settings on the cluster.',
  },
)

export type Autopilot = Static<typeof AutopilotSchema>

export const AutopilotCompatibilityIssueSchema = Type.Object(
  {
    constraintType: Type.Optional(
      Type.String({ description: 'The constraint type of the issue.' }),
    ),
    description: Type.Optional(Type.String({ description: 'The description of the issue.' })),
    documentationUrl: Type.Optional(
      Type.String({
        description: 'A URL to a public documnetation, which addresses resolving this issue.',
      }),
    ),
    incompatibilityType: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('INCOMPATIBILITY'),
          Type.Literal('ADDITIONAL_CONFIG_REQUIRED'),
          Type.Literal('PASSED_WITH_OPTIONAL_CONFIG'),
        ],
        { description: 'The incompatibility type of this issue.' },
      ),
    ),
    lastObservation: Type.Optional(
      Type.String({ description: 'The last time when this issue was observed.' }),
    ),
    subjects: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The name of the resources which are subject to this issue.',
      }),
    ),
  },
  {
    ref: 'AutopilotCompatibilityIssue',
    description:
      'AutopilotCompatibilityIssue contains information about a specific compatibility issue with Autopilot mode.',
  },
)

export type AutopilotCompatibilityIssue = Static<typeof AutopilotCompatibilityIssueSchema>

export const NodeManagementSchema = Type.Object(
  {
    autoRepair: Type.Optional(
      Type.Boolean({ description: 'Whether the nodes will be automatically repaired.' }),
    ),
    autoUpgrade: Type.Optional(
      Type.Boolean({ description: 'Whether the nodes will be automatically upgraded.' }),
    ),
    upgradeOptions: Type.Optional(AutoUpgradeOptionsSchema),
  },
  {
    ref: 'NodeManagement',
    description:
      'NodeManagement defines the set of node management services turned on for the node pool.',
  },
)

export type NodeManagement = Static<typeof NodeManagementSchema>

export const ShieldedInstanceConfigSchema = Type.Object(
  {
    enableIntegrityMonitoring: Type.Optional(
      Type.Boolean({
        description:
          'Defines whether the instance has integrity monitoring enabled. Enables monitoring and attestation of the boot integrity of the instance. The attestation is performed against the integrity policy baseline. This baseline is initially derived from the implicitly trusted boot image when the instance is created.',
      }),
    ),
    enableSecureBoot: Type.Optional(
      Type.Boolean({
        description:
          'Defines whether the instance has Secure Boot enabled. Secure Boot helps ensure that the system only runs authentic software by verifying the digital signature of all boot components, and halting the boot process if signature verification fails.',
      }),
    ),
  },
  { ref: 'ShieldedInstanceConfig', description: 'A set of Shielded Instance options.' },
)

export type ShieldedInstanceConfig = Static<typeof ShieldedInstanceConfigSchema>

export const AutoscaledRolloutPolicySchema = Type.Object(
  {},
  {
    ref: 'AutoscaledRolloutPolicy',
    description:
      'Autoscaled rollout policy uses cluster autoscaler during blue-green upgrades to scale both the green and blue pools.',
  },
)

export type AutoscaledRolloutPolicy = Static<typeof AutoscaledRolloutPolicySchema>

export const StandardRolloutPolicySchema = Type.Object(
  {
    batchNodeCount: Type.Optional(
      Type.Integer({ description: 'Number of blue nodes to drain in a batch.' }),
    ),
    batchPercentage: Type.Optional(
      Type.Number({
        description:
          'Percentage of the blue pool nodes to drain in a batch. The range of this field should be (0.0, 1.0].',
      }),
    ),
    batchSoakDuration: Type.Optional(
      Type.String({ description: 'Soak time after each batch gets drained. Default to zero.' }),
    ),
  },
  {
    ref: 'StandardRolloutPolicy',
    description: 'Standard rollout policy is the default policy for blue-green.',
  },
)

export type StandardRolloutPolicy = Static<typeof StandardRolloutPolicySchema>

export const BlueGreenSettingsSchema = Type.Object(
  {
    autoscaledRolloutPolicy: Type.Optional(AutoscaledRolloutPolicySchema),
    nodePoolSoakDuration: Type.Optional(
      Type.String({
        description:
          'Time needed after draining entire blue pool. After this period, blue pool will be cleaned up.',
      }),
    ),
    standardRolloutPolicy: Type.Optional(StandardRolloutPolicySchema),
  },
  { ref: 'BlueGreenSettings', description: 'Settings for blue-green upgrade.' },
)

export type BlueGreenSettings = Static<typeof BlueGreenSettingsSchema>

export const UpgradeSettingsSchema = Type.Object(
  {
    blueGreenSettings: Type.Optional(BlueGreenSettingsSchema),
    maxSurge: Type.Optional(
      Type.Integer({
        description:
          'The maximum number of nodes that can be created beyond the current size of the node pool during the upgrade process.',
      }),
    ),
    maxUnavailable: Type.Optional(
      Type.Integer({
        description:
          'The maximum number of nodes that can be simultaneously unavailable during the upgrade process. A node is considered available if its status is Ready.',
      }),
    ),
    strategy: Type.Optional(
      Type.Union(
        [
          Type.Literal('NODE_POOL_UPDATE_STRATEGY_UNSPECIFIED'),
          Type.Literal('BLUE_GREEN'),
          Type.Literal('SURGE'),
        ],
        { description: 'Update strategy of the node pool.' },
      ),
    ),
  },
  {
    ref: 'UpgradeSettings',
    description:
      'These upgrade settings control the level of parallelism and the level of disruption caused by an upgrade. maxUnavailable controls the number of nodes that can be simultaneously unavailable. maxSurge controls the number of additional nodes that can be added to the node pool temporarily for the time of the upgrade to increase the number of available nodes. (maxUnavailable + maxSurge) determines the level of parallelism (how many nodes are being upgraded at the same time). Note: upgrades inevitably introduce some disruption since workloads need to be moved from old nodes to new, upgraded ones. Even if maxUnavailable=0, this holds true. (Disruption stays within the limits of PodDisruptionBudget, if it is configured.) Consider a hypothetical node pool with 5 nodes having maxSurge=2, maxUnavailable=1. This means the upgrade process upgrades 3 nodes simultaneously. It creates 2 additional (upgraded) nodes, then it brings down 3 old (not yet upgraded) nodes at the same time. This ensures that there are always at least 4 nodes available. These upgrade settings configure the upgrade strategy for the node pool. Use strategy to switch between the strategies applied to the node pool. If the strategy is SURGE, use max_surge and max_unavailable to control the level of parallelism and the level of disruption caused by upgrade. 1. maxSurge controls the number of additional nodes that can be added to the node pool temporarily for the time of the upgrade to increase the number of available nodes. 2. maxUnavailable controls the number of nodes that can be simultaneously unavailable. 3. (maxUnavailable + maxSurge) determines the level of parallelism (how many nodes are being upgraded at the same time). If the strategy is BLUE_GREEN, use blue_green_settings to configure the blue-green upgrade related settings. 1. standard_rollout_policy is the default policy. The policy is used to control the way blue pool gets drained. The draining is executed in the batch mode. The batch size could be specified as either percentage of the node pool size or the number of nodes. batch_soak_duration is the soak time after each batch gets drained. 2. node_pool_soak_duration is the soak time after all blue nodes are drained. After this period, the blue pool nodes will be deleted.',
  },
)

export type UpgradeSettings = Static<typeof UpgradeSettingsSchema>

export const AutoprovisioningNodePoolDefaultsSchema = Type.Object(
  {
    bootDiskKmsKey: Type.Optional(
      Type.String({
        description:
          ' The Customer Managed Encryption Key used to encrypt the boot disk attached to each node in the node pool. This should be of the form projects/[KEY_PROJECT_ID]/locations/[LOCATION]/keyRings/[RING_NAME]/cryptoKeys/[KEY_NAME]. For more information about protecting resources with Cloud KMS Keys please see: https://cloud.google.com/compute/docs/disks/customer-managed-encryption',
      }),
    ),
    diskSizeGb: Type.Optional(
      Type.Integer({
        description:
          'Size of the disk attached to each node, specified in GB. The smallest allowed disk size is 10GB. If unspecified, the default disk size is 100GB.',
      }),
    ),
    diskType: Type.Optional(
      Type.String({
        description:
          "Type of the disk attached to each node (e.g. 'pd-standard', 'pd-ssd' or 'pd-balanced') If unspecified, the default disk type is 'pd-standard'",
      }),
    ),
    imageType: Type.Optional(
      Type.String({
        description:
          'The image type to use for NAP created node. Please see https://cloud.google.com/kubernetes-engine/docs/concepts/node-images for available image types.',
      }),
    ),
    insecureKubeletReadonlyPortEnabled: Type.Optional(
      Type.Boolean({ description: 'Enable or disable Kubelet read only port.' }),
    ),
    management: Type.Optional(NodeManagementSchema),
    minCpuPlatform: Type.Optional(
      Type.String({
        description:
          'Deprecated. Minimum CPU platform to be used for NAP created node pools. The instance may be scheduled on the specified or newer CPU platform. Applicable values are the friendly names of CPU platforms, such as minCpuPlatform: Intel Haswell or minCpuPlatform: Intel Sandy Bridge. For more information, read [how to specify min CPU platform](https://cloud.google.com/compute/docs/instances/specify-min-cpu-platform). This field is deprecated, min_cpu_platform should be specified using `cloud.google.com/requested-min-cpu-platform` label selector on the pod. To unset the min cpu platform field pass "automatic" as field value.',
        deprecated: true,
      }),
    ),
    oauthScopes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The set of Google API scopes to be made available on all of the node VMs under the "default" service account. The following scopes are recommended, but not required, and by default are not included: * `https://www.googleapis.com/auth/compute` is required for mounting persistent storage on your nodes. * `https://www.googleapis.com/auth/devstorage.read_only` is required for communicating with **gcr.io** (the [Google Container Registry](https://cloud.google.com/container-registry/)). If unspecified, no scopes are added, unless Cloud Logging or Cloud Monitoring are enabled, in which case their required scopes will be added.',
      }),
    ),
    serviceAccount: Type.Optional(
      Type.String({
        description:
          'The Google Cloud Platform Service Account to be used by the node VMs. Specify the email address of the Service Account; otherwise, if no Service Account is specified, the "default" service account is used.',
      }),
    ),
    shieldedInstanceConfig: Type.Optional(ShieldedInstanceConfigSchema),
    upgradeSettings: Type.Optional(UpgradeSettingsSchema),
  },
  {
    ref: 'AutoprovisioningNodePoolDefaults',
    description:
      'AutoprovisioningNodePoolDefaults contains defaults for a node pool created by NAP.',
  },
)

export type AutoprovisioningNodePoolDefaults = Static<typeof AutoprovisioningNodePoolDefaultsSchema>

export const AvailableVersionSchema = Type.Object(
  {
    reason: Type.Optional(Type.String({ description: 'Reason for availability.' })),
    version: Type.Optional(Type.String({ description: 'Kubernetes version.' })),
  },
  { ref: 'AvailableVersion', description: 'Deprecated.', deprecated: true },
)

export type AvailableVersion = Static<typeof AvailableVersionSchema>

export const BestEffortProvisioningSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Boolean({
        description:
          'When this is enabled, cluster/node pool creations will ignore non-fatal errors like stockout to best provision as many nodes as possible right now and eventually bring up all target number of nodes',
      }),
    ),
    minProvisionNodes: Type.Optional(
      Type.Integer({
        description:
          'Minimum number of nodes to be provisioned to be considered as succeeded, and the rest of nodes will be provisioned gradually and eventually when stockout issue has been resolved.',
      }),
    ),
  },
  { ref: 'BestEffortProvisioning', description: 'Best effort provisioning.' },
)

export type BestEffortProvisioning = Static<typeof BestEffortProvisioningSchema>

export const BigQueryDestinationSchema = Type.Object(
  { datasetId: Type.Optional(Type.String({ description: 'The ID of a BigQuery Dataset.' })) },
  {
    ref: 'BigQueryDestination',
    description: 'Parameters for using BigQuery as the destination of resource usage export.',
  },
)

export type BigQueryDestination = Static<typeof BigQueryDestinationSchema>

export const PolicyBindingSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'The relative resource name of the binauthz platform policy to audit. GKE platform policies have the following format: `projects/{project_number}/platforms/gke/policies/{policy_id}`.',
      }),
    ),
  },
  { ref: 'PolicyBinding', description: 'Binauthz policy that applies to this cluster.' },
)

export type PolicyBinding = Static<typeof PolicyBindingSchema>

export const BinaryAuthorizationSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Boolean({
        description:
          'This field is deprecated. Leave this unset and instead configure BinaryAuthorization using evaluation_mode. If evaluation_mode is set to anything other than EVALUATION_MODE_UNSPECIFIED, this field is ignored.',
        deprecated: true,
      }),
    ),
    evaluationMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('EVALUATION_MODE_UNSPECIFIED'),
          Type.Literal('DISABLED'),
          Type.Literal('PROJECT_SINGLETON_POLICY_ENFORCE'),
          Type.Literal('POLICY_BINDINGS'),
          Type.Literal('POLICY_BINDINGS_AND_PROJECT_SINGLETON_POLICY_ENFORCE'),
        ],
        {
          description:
            'Mode of operation for binauthz policy evaluation. If unspecified, defaults to DISABLED.',
        },
      ),
    ),
    policyBindings: Type.Optional(
      Type.Array(PolicyBindingSchema, {
        description: 'Optional. Binauthz policies that apply to this cluster.',
      }),
    ),
  },
  { ref: 'BinaryAuthorization', description: 'Configuration for Binary Authorization.' },
)

export type BinaryAuthorization = Static<typeof BinaryAuthorizationSchema>

export const BlueGreenInfoSchema = Type.Object(
  {
    blueInstanceGroupUrls: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The resource URLs of the [managed instance groups] (/compute/docs/instance-groups/creating-groups-of-managed-instances) associated with blue pool.',
      }),
    ),
    bluePoolDeletionStartTime: Type.Optional(
      Type.String({
        description:
          'Time to start deleting blue pool to complete blue-green upgrade, in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.',
      }),
    ),
    greenInstanceGroupUrls: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The resource URLs of the [managed instance groups] (/compute/docs/instance-groups/creating-groups-of-managed-instances) associated with green pool.',
      }),
    ),
    greenPoolVersion: Type.Optional(Type.String({ description: 'Version of green pool.' })),
    phase: Type.Optional(
      Type.Union(
        [
          Type.Literal('PHASE_UNSPECIFIED'),
          Type.Literal('UPDATE_STARTED'),
          Type.Literal('CREATING_GREEN_POOL'),
          Type.Literal('CORDONING_BLUE_POOL'),
          Type.Literal('WAITING_TO_DRAIN_BLUE_POOL'),
          Type.Literal('DRAINING_BLUE_POOL'),
          Type.Literal('NODE_POOL_SOAKING'),
          Type.Literal('DELETING_BLUE_POOL'),
          Type.Literal('ROLLBACK_STARTED'),
        ],
        { description: 'Current blue-green upgrade phase.' },
      ),
    ),
  },
  { ref: 'BlueGreenInfo', description: 'Information relevant to blue-green upgrade.' },
)

export type BlueGreenInfo = Static<typeof BlueGreenInfoSchema>

export const CancelOperationRequestSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'The name (project, location, operation id) of the operation to cancel. Specified in the format `projects/*/locations/*/operations/*`.',
      }),
    ),
    operationId: Type.Optional(
      Type.String({
        description:
          'Required. Deprecated. The server-assigned `name` of the operation. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
    projectId: Type.Optional(
      Type.String({
        description:
          'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
    zone: Type.Optional(
      Type.String({
        description:
          'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the operation resides. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
  },
  {
    ref: 'CancelOperationRequest',
    description: 'CancelOperationRequest cancels a single operation.',
  },
)

export type CancelOperationRequest = Static<typeof CancelOperationRequestSchema>

export const CheckAutopilotCompatibilityResponseSchema = Type.Object(
  {
    issues: Type.Optional(
      Type.Array(AutopilotCompatibilityIssueSchema, {
        description: 'The list of issues for the given operation.',
      }),
    ),
    summary: Type.Optional(
      Type.String({ description: 'The summary of the autopilot compatibility response.' }),
    ),
  },
  {
    ref: 'CheckAutopilotCompatibilityResponse',
    description: 'CheckAutopilotCompatibilityResponse has a list of compatibility issues.',
  },
)

export type CheckAutopilotCompatibilityResponse = Static<
  typeof CheckAutopilotCompatibilityResponseSchema
>

export const CidrBlockSchema = Type.Object(
  {
    cidrBlock: Type.Optional(
      Type.String({ description: 'cidr_block must be specified in CIDR notation.' }),
    ),
    displayName: Type.Optional(
      Type.String({
        description: 'display_name is an optional field for users to identify CIDR blocks.',
      }),
    ),
  },
  { ref: 'CidrBlock', description: 'CidrBlock contains an optional name and one CIDR block.' },
)

export type CidrBlock = Static<typeof CidrBlockSchema>

export const ClientCertificateConfigSchema = Type.Object(
  {
    issueClientCertificate: Type.Optional(
      Type.Boolean({ description: 'Issue a client certificate.' }),
    ),
  },
  {
    ref: 'ClientCertificateConfig',
    description: 'Configuration for client certificates on the cluster.',
  },
)

export type ClientCertificateConfig = Static<typeof ClientCertificateConfigSchema>

export const ResourceLimitSchema = Type.Object(
  {
    maximum: Type.Optional(
      Type.String({ description: 'Maximum amount of the resource in the cluster.' }),
    ),
    minimum: Type.Optional(
      Type.String({ description: 'Minimum amount of the resource in the cluster.' }),
    ),
    resourceType: Type.Optional(
      Type.String({ description: 'Resource name "cpu", "memory" or gpu-specific string.' }),
    ),
  },
  {
    ref: 'ResourceLimit',
    description:
      'Contains information about amount of some resource in the cluster. For memory, value should be in GB.',
  },
)

export type ResourceLimit = Static<typeof ResourceLimitSchema>

export const ClusterAutoscalingSchema = Type.Object(
  {
    autoprovisioningLocations: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "The list of Google Compute Engine [zones](https://cloud.google.com/compute/docs/zones#available) in which the NodePool's nodes can be created by NAP.",
      }),
    ),
    autoprovisioningNodePoolDefaults: Type.Optional(AutoprovisioningNodePoolDefaultsSchema),
    autoscalingProfile: Type.Optional(
      Type.Union(
        [
          Type.Literal('PROFILE_UNSPECIFIED'),
          Type.Literal('OPTIMIZE_UTILIZATION'),
          Type.Literal('BALANCED'),
        ],
        { description: 'Defines autoscaling behaviour.' },
      ),
    ),
    enableNodeAutoprovisioning: Type.Optional(
      Type.Boolean({ description: 'Enables automatic node pool creation and deletion.' }),
    ),
    resourceLimits: Type.Optional(
      Type.Array(ResourceLimitSchema, {
        description:
          'Contains global constraints regarding minimum and maximum amount of resources in the cluster.',
      }),
    ),
  },
  {
    ref: 'ClusterAutoscaling',
    description:
      'ClusterAutoscaling contains global, per-cluster information required by Cluster Autoscaler to automatically adjust the size of the cluster and create/delete node pools based on the current needs.',
  },
)

export type ClusterAutoscaling = Static<typeof ClusterAutoscalingSchema>

export const ClusterTelemetrySchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('DISABLED'),
          Type.Literal('ENABLED'),
          Type.Literal('SYSTEM_ONLY'),
        ],
        { description: 'Type of the integration.' },
      ),
    ),
  },
  { ref: 'ClusterTelemetry', description: 'Telemetry integration for the cluster.' },
)

export type ClusterTelemetry = Static<typeof ClusterTelemetrySchema>

export const StatusConditionSchema = Type.Object(
  {
    canonicalCode: Type.Optional(
      Type.Union(
        [
          Type.Literal('OK'),
          Type.Literal('CANCELLED'),
          Type.Literal('UNKNOWN'),
          Type.Literal('INVALID_ARGUMENT'),
          Type.Literal('DEADLINE_EXCEEDED'),
          Type.Literal('NOT_FOUND'),
          Type.Literal('ALREADY_EXISTS'),
          Type.Literal('PERMISSION_DENIED'),
          Type.Literal('UNAUTHENTICATED'),
          Type.Literal('RESOURCE_EXHAUSTED'),
          Type.Literal('FAILED_PRECONDITION'),
          Type.Literal('ABORTED'),
          Type.Literal('OUT_OF_RANGE'),
          Type.Literal('UNIMPLEMENTED'),
          Type.Literal('INTERNAL'),
          Type.Literal('UNAVAILABLE'),
          Type.Literal('DATA_LOSS'),
        ],
        { description: 'Canonical code of the condition.' },
      ),
    ),
    code: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('GCE_STOCKOUT'),
          Type.Literal('GKE_SERVICE_ACCOUNT_DELETED'),
          Type.Literal('GCE_QUOTA_EXCEEDED'),
          Type.Literal('SET_BY_OPERATOR'),
          Type.Literal('CLOUD_KMS_KEY_ERROR'),
          Type.Literal('CA_EXPIRING'),
        ],
        {
          description:
            'Machine-friendly representation of the condition Deprecated. Use canonical_code instead.',
          deprecated: true,
        },
      ),
    ),
    message: Type.Optional(
      Type.String({ description: 'Human-friendly representation of the condition' }),
    ),
  },
  {
    ref: 'StatusCondition',
    description:
      'StatusCondition describes why a cluster or a node pool has a certain status (e.g., ERROR or DEGRADED).',
  },
)

export type StatusCondition = Static<typeof StatusConditionSchema>

export const ConfidentialNodesSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Boolean({ description: 'Whether Confidential Nodes feature is enabled.' }),
    ),
  },
  {
    ref: 'ConfidentialNodes',
    description:
      'ConfidentialNodes is configuration for the confidential nodes feature, which makes nodes run on confidential VMs.',
  },
)

export type ConfidentialNodes = Static<typeof ConfidentialNodesSchema>

export const CostManagementConfigSchema = Type.Object(
  {
    enabled: Type.Optional(Type.Boolean({ description: 'Whether the feature is enabled or not.' })),
  },
  {
    ref: 'CostManagementConfig',
    description: 'Configuration for fine-grained cost management feature.',
  },
)

export type CostManagementConfig = Static<typeof CostManagementConfigSchema>

export const DatabaseEncryptionSchema = Type.Object(
  {
    keyName: Type.Optional(
      Type.String({
        description:
          'Name of CloudKMS key to use for the encryption of secrets in etcd. Ex. projects/my-project/locations/global/keyRings/my-ring/cryptoKeys/my-key',
      }),
    ),
    state: Type.Optional(
      Type.Union([Type.Literal('UNKNOWN'), Type.Literal('ENCRYPTED'), Type.Literal('DECRYPTED')], {
        description: 'The desired state of etcd encryption.',
      }),
    ),
  },
  { ref: 'DatabaseEncryption', description: 'Configuration of etcd encryption.' },
)

export type DatabaseEncryption = Static<typeof DatabaseEncryptionSchema>

export const K8sBetaAPIConfigSchema = Type.Object(
  {
    enabledApis: Type.Optional(
      Type.Array(Type.String(), {
        description: 'api name, e.g. storage.k8s.io/v1beta1/csistoragecapacities.',
      }),
    ),
  },
  {
    ref: 'K8sBetaAPIConfig',
    description: 'Kubernetes open source beta apis enabled on the cluster.',
  },
)

export type K8sBetaAPIConfig = Static<typeof K8sBetaAPIConfigSchema>

export const EnterpriseConfigSchema = Type.Object(
  {
    clusterTier: Type.Optional(
      Type.Union(
        [
          Type.Literal('CLUSTER_TIER_UNSPECIFIED'),
          Type.Literal('STANDARD'),
          Type.Literal('ENTERPRISE'),
        ],
        {
          description:
            'Output only. [Output only] cluster_tier specifies the premium tier of the cluster.',
          readOnly: true,
        },
      ),
    ),
  },
  {
    ref: 'EnterpriseConfig',
    description: 'EnterpriseConfig is the cluster enterprise configuration.',
  },
)

export type EnterpriseConfig = Static<typeof EnterpriseConfigSchema>

export const FleetSchema = Type.Object(
  {
    membership: Type.Optional(
      Type.String({
        description:
          '[Output only] The full resource name of the registered fleet membership of the cluster, in the format `//gkehub.googleapis.com/projects/*/locations/*/memberships/*`.',
      }),
    ),
    preRegistered: Type.Optional(
      Type.Boolean({
        description: '[Output only] Whether the cluster has been registered through the fleet API.',
      }),
    ),
    project: Type.Optional(
      Type.String({
        description:
          'The Fleet host project(project ID or project number) where this cluster will be registered to. This field cannot be changed after the cluster has been registered.',
      }),
    ),
  },
  { ref: 'Fleet', description: 'Fleet is the fleet configuration for the cluster.' },
)

export type Fleet = Static<typeof FleetSchema>

export const IdentityServiceConfigSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Boolean({ description: 'Whether to enable the Identity Service component' }),
    ),
  },
  {
    ref: 'IdentityServiceConfig',
    description:
      'IdentityServiceConfig is configuration for Identity Service which allows customers to use external identity providers with the K8S API',
  },
)

export type IdentityServiceConfig = Static<typeof IdentityServiceConfigSchema>

export const PodCIDROverprovisionConfigSchema = Type.Object(
  {
    disable: Type.Optional(
      Type.Boolean({
        description:
          'Whether Pod CIDR overprovisioning is disabled. Note: Pod CIDR overprovisioning is enabled by default.',
      }),
    ),
  },
  {
    ref: 'PodCIDROverprovisionConfig',
    description: '[PRIVATE FIELD] Config for pod CIDR size overprovisioning.',
  },
)

export type PodCIDROverprovisionConfig = Static<typeof PodCIDROverprovisionConfigSchema>

export const IPAllocationPolicySchema = Type.Object(
  {
    additionalPodRangesConfig: Type.Optional(AdditionalPodRangesConfigSchema),
    allowRouteOverlap: Type.Optional(
      Type.Boolean({
        description:
          'If true, allow allocation of cluster CIDR ranges that overlap with certain kinds of network routes. By default we do not allow cluster CIDR ranges to intersect with any user declared routes. With allow_route_overlap == true, we allow overlapping with CIDR ranges that are larger than the cluster CIDR range. If this field is set to true, then cluster and services CIDRs must be fully-specified (e.g. `10.96.0.0/14`, but not `/14`), which means: 1) When `use_ip_aliases` is true, `cluster_ipv4_cidr_block` and `services_ipv4_cidr_block` must be fully-specified. 2) When `use_ip_aliases` is false, `cluster.cluster_ipv4_cidr` muse be fully-specified.',
      }),
    ),
    clusterIpv4Cidr: Type.Optional(
      Type.String({
        description: 'This field is deprecated, use cluster_ipv4_cidr_block.',
        deprecated: true,
      }),
    ),
    clusterIpv4CidrBlock: Type.Optional(
      Type.String({
        description:
          'The IP address range for the cluster pod IPs. If this field is set, then `cluster.cluster_ipv4_cidr` must be left blank. This field is only applicable when `use_ip_aliases` is true. Set to blank to have a range chosen with the default size. Set to /netmask (e.g. `/14`) to have a range chosen with a specific netmask. Set to a [CIDR](http://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing) notation (e.g. `10.96.0.0/14`) from the RFC-1918 private networks (e.g. `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`) to pick a specific range to use.',
      }),
    ),
    clusterSecondaryRangeName: Type.Optional(
      Type.String({
        description:
          'The name of the secondary range to be used for the cluster CIDR block. The secondary range will be used for pod IP addresses. This must be an existing secondary range associated with the cluster subnetwork. This field is only applicable with use_ip_aliases and create_subnetwork is false.',
      }),
    ),
    createSubnetwork: Type.Optional(
      Type.Boolean({
        description:
          'Whether a new subnetwork will be created automatically for the cluster. This field is only applicable when `use_ip_aliases` is true.',
      }),
    ),
    defaultPodIpv4RangeUtilization: Type.Optional(
      Type.Number({
        description:
          'Output only. [Output only] The utilization of the cluster default IPv4 range for the pod. The ratio is Usage/[Total number of IPs in the secondary range], Usage=numNodes*numZones*podIPsPerNode.',
        readOnly: true,
      }),
    ),
    ipv6AccessType: Type.Optional(
      Type.Union(
        [
          Type.Literal('IPV6_ACCESS_TYPE_UNSPECIFIED'),
          Type.Literal('INTERNAL'),
          Type.Literal('EXTERNAL'),
        ],
        {
          description: 'The ipv6 access type (internal or external) when create_subnetwork is true',
        },
      ),
    ),
    nodeIpv4Cidr: Type.Optional(
      Type.String({
        description: 'This field is deprecated, use node_ipv4_cidr_block.',
        deprecated: true,
      }),
    ),
    nodeIpv4CidrBlock: Type.Optional(
      Type.String({
        description:
          'The IP address range of the instance IPs in this cluster. This is applicable only if `create_subnetwork` is true. Set to blank to have a range chosen with the default size. Set to /netmask (e.g. `/14`) to have a range chosen with a specific netmask. Set to a [CIDR](http://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing) notation (e.g. `10.96.0.0/14`) from the RFC-1918 private networks (e.g. `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`) to pick a specific range to use.',
      }),
    ),
    podCidrOverprovisionConfig: Type.Optional(PodCIDROverprovisionConfigSchema),
    servicesIpv4Cidr: Type.Optional(
      Type.String({
        description: 'This field is deprecated, use services_ipv4_cidr_block.',
        deprecated: true,
      }),
    ),
    servicesIpv4CidrBlock: Type.Optional(
      Type.String({
        description:
          'The IP address range of the services IPs in this cluster. If blank, a range will be automatically chosen with the default size. This field is only applicable when `use_ip_aliases` is true. Set to blank to have a range chosen with the default size. Set to /netmask (e.g. `/14`) to have a range chosen with a specific netmask. Set to a [CIDR](http://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing) notation (e.g. `10.96.0.0/14`) from the RFC-1918 private networks (e.g. `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`) to pick a specific range to use.',
      }),
    ),
    servicesIpv6CidrBlock: Type.Optional(
      Type.String({
        description: 'Output only. [Output only] The services IPv6 CIDR block for the cluster.',
        readOnly: true,
      }),
    ),
    servicesSecondaryRangeName: Type.Optional(
      Type.String({
        description:
          'The name of the secondary range to be used as for the services CIDR block. The secondary range will be used for service ClusterIPs. This must be an existing secondary range associated with the cluster subnetwork. This field is only applicable with use_ip_aliases and create_subnetwork is false.',
      }),
    ),
    stackType: Type.Optional(
      Type.Union(
        [Type.Literal('STACK_TYPE_UNSPECIFIED'), Type.Literal('IPV4'), Type.Literal('IPV4_IPV6')],
        { description: 'IP stack type' },
      ),
    ),
    subnetIpv6CidrBlock: Type.Optional(
      Type.String({
        description:
          "Output only. [Output only] The subnet's IPv6 CIDR block used by nodes and pods.",
        readOnly: true,
      }),
    ),
    subnetworkName: Type.Optional(
      Type.String({
        description:
          'A custom subnetwork name to be used if `create_subnetwork` is true. If this field is empty, then an automatic name will be chosen for the new subnetwork.',
      }),
    ),
    tpuIpv4CidrBlock: Type.Optional(
      Type.String({
        description:
          'The IP address range of the Cloud TPUs in this cluster. If unspecified, a range will be automatically chosen with the default size. This field is only applicable when `use_ip_aliases` is true. If unspecified, the range will use the default size. Set to /netmask (e.g. `/14`) to have a range chosen with a specific netmask. Set to a [CIDR](http://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing) notation (e.g. `10.96.0.0/14`) from the RFC-1918 private networks (e.g. `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`) to pick a specific range to use. This field is deprecated, use cluster.tpu_config.ipv4_cidr_block instead.',
      }),
    ),
    useIpAliases: Type.Optional(
      Type.Boolean({
        description:
          'Whether alias IPs will be used for pod IPs in the cluster. This is used in conjunction with use_routes. It cannot be true if use_routes is true. If both use_ip_aliases and use_routes are false, then the server picks the default IP allocation mode',
      }),
    ),
    useRoutes: Type.Optional(
      Type.Boolean({
        description:
          'Whether routes will be used for pod IPs in the cluster. This is used in conjunction with use_ip_aliases. It cannot be true if use_ip_aliases is true. If both use_ip_aliases and use_routes are false, then the server picks the default IP allocation mode',
      }),
    ),
  },
  {
    ref: 'IPAllocationPolicy',
    description: 'Configuration for controlling how IPs are allocated in the cluster.',
  },
)

export type IPAllocationPolicy = Static<typeof IPAllocationPolicySchema>

export const LegacyAbacSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Boolean({
        description:
          'Whether the ABAC authorizer is enabled for this cluster. When enabled, identities in the system, including service accounts, nodes, and controllers, will have statically granted permissions beyond those provided by the RBAC configuration or IAM.',
      }),
    ),
  },
  {
    ref: 'LegacyAbac',
    description: 'Configuration for the legacy Attribute Based Access Control authorization mode.',
  },
)

export type LegacyAbac = Static<typeof LegacyAbacSchema>

export const LoggingComponentConfigSchema = Type.Object(
  {
    enableComponents: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('COMPONENT_UNSPECIFIED'),
          Type.Literal('SYSTEM_COMPONENTS'),
          Type.Literal('WORKLOADS'),
          Type.Literal('APISERVER'),
          Type.Literal('SCHEDULER'),
          Type.Literal('CONTROLLER_MANAGER'),
        ]),
        {
          description: 'Select components to collect logs. An empty set would disable all logging.',
        },
      ),
    ),
  },
  {
    ref: 'LoggingComponentConfig',
    description: 'LoggingComponentConfig is cluster logging component configuration.',
  },
)

export type LoggingComponentConfig = Static<typeof LoggingComponentConfigSchema>

export const LoggingConfigSchema = Type.Object(
  { componentConfig: Type.Optional(LoggingComponentConfigSchema) },
  { ref: 'LoggingConfig', description: 'LoggingConfig is cluster logging configuration.' },
)

export type LoggingConfig = Static<typeof LoggingConfigSchema>

export const DailyMaintenanceWindowSchema = Type.Object(
  {
    duration: Type.Optional(
      Type.String({
        description:
          '[Output only] Duration of the time window, automatically chosen to be smallest possible in the given scenario.',
      }),
    ),
    startTime: Type.Optional(
      Type.String({
        description:
          'Time within the maintenance window to start the maintenance operations. It must be in format "HH:MM", where HH : [00-23] and MM : [00-59] GMT.',
      }),
    ),
  },
  {
    ref: 'DailyMaintenanceWindow',
    description: 'Time window specified for daily maintenance operations.',
  },
)

export type DailyMaintenanceWindow = Static<typeof DailyMaintenanceWindowSchema>

export const MaintenanceExclusionOptionsSchema = Type.Object(
  {
    scope: Type.Optional(
      Type.Union(
        [
          Type.Literal('NO_UPGRADES'),
          Type.Literal('NO_MINOR_UPGRADES'),
          Type.Literal('NO_MINOR_OR_NODE_UPGRADES'),
        ],
        {
          description:
            'Scope specifies the upgrade scope which upgrades are blocked by the exclusion.',
        },
      ),
    ),
  },
  {
    ref: 'MaintenanceExclusionOptions',
    description: 'Represents the Maintenance exclusion option.',
  },
)

export type MaintenanceExclusionOptions = Static<typeof MaintenanceExclusionOptionsSchema>

export const TimeWindowSchema = Type.Object(
  {
    endTime: Type.Optional(
      Type.String({
        description:
          'The time that the window ends. The end time should take place after the start time.',
      }),
    ),
    maintenanceExclusionOptions: Type.Optional(MaintenanceExclusionOptionsSchema),
    startTime: Type.Optional(
      Type.String({ description: 'The time that the window first starts.' }),
    ),
  },
  { ref: 'TimeWindow', description: 'Represents an arbitrary window of time.' },
)

export type TimeWindow = Static<typeof TimeWindowSchema>

export const RecurringTimeWindowSchema = Type.Object(
  {
    recurrence: Type.Optional(
      Type.String({
        description:
          "An RRULE (https://tools.ietf.org/html/rfc5545#section-3.8.5.3) for how this window reccurs. They go on for the span of time between the start and end time. For example, to have something repeat every weekday, you'd use: `FREQ=WEEKLY;BYDAY=MO,TU,WE,TH,FR` To repeat some window daily (equivalent to the DailyMaintenanceWindow): `FREQ=DAILY` For the first weekend of every month: `FREQ=MONTHLY;BYSETPOS=1;BYDAY=SA,SU` This specifies how frequently the window starts. Eg, if you wanted to have a 9-5 UTC-4 window every weekday, you'd use something like: ``` start time = 2019-01-01T09:00:00-0400 end time = 2019-01-01T17:00:00-0400 recurrence = FREQ=WEEKLY;BYDAY=MO,TU,WE,TH,FR ``` Windows can span multiple days. Eg, to make the window encompass every weekend from midnight Saturday till the last minute of Sunday UTC: ``` start time = 2019-01-05T00:00:00Z end time = 2019-01-07T23:59:00Z recurrence = FREQ=WEEKLY;BYDAY=SA ``` Note the start and end time's specific dates are largely arbitrary except to specify duration of the window and when it first starts. The FREQ values of HOURLY, MINUTELY, and SECONDLY are not supported.",
      }),
    ),
    window: Type.Optional(TimeWindowSchema),
  },
  {
    ref: 'RecurringTimeWindow',
    description: 'Represents an arbitrary window of time that recurs.',
  },
)

export type RecurringTimeWindow = Static<typeof RecurringTimeWindowSchema>

export const MaintenanceWindowSchema = Type.Object(
  {
    dailyMaintenanceWindow: Type.Optional(DailyMaintenanceWindowSchema),
    maintenanceExclusions: Type.Optional(
      Type.Record(Type.String(), TimeWindowSchema, {
        description:
          'Exceptions to maintenance window. Non-emergency maintenance should not occur in these windows.',
      }),
    ),
    recurringWindow: Type.Optional(RecurringTimeWindowSchema),
  },
  {
    ref: 'MaintenanceWindow',
    description: 'MaintenanceWindow defines the maintenance window to be used for the cluster.',
  },
)

export type MaintenanceWindow = Static<typeof MaintenanceWindowSchema>

export const MaintenancePolicySchema = Type.Object(
  {
    resourceVersion: Type.Optional(
      Type.String({
        description:
          "A hash identifying the version of this policy, so that updates to fields of the policy won't accidentally undo intermediate changes (and so that users of the API unaware of some fields won't accidentally remove other fields). Make a `get()` request to the cluster to get the current resource version and include it with requests to set the policy.",
      }),
    ),
    window: Type.Optional(MaintenanceWindowSchema),
  },
  {
    ref: 'MaintenancePolicy',
    description: 'MaintenancePolicy defines the maintenance policy to be used for the cluster.',
  },
)

export type MaintenancePolicy = Static<typeof MaintenancePolicySchema>

export const MasterSchema = Type.Object(
  {},
  { ref: 'Master', description: 'Master is the configuration for components on master.' },
)

export type Master = Static<typeof MasterSchema>

export const MasterAuthSchema = Type.Object(
  {
    clientCertificate: Type.Optional(
      Type.String({
        description:
          '[Output only] Base64-encoded public certificate used by clients to authenticate to the cluster endpoint.',
      }),
    ),
    clientCertificateConfig: Type.Optional(ClientCertificateConfigSchema),
    clientKey: Type.Optional(
      Type.String({
        description:
          '[Output only] Base64-encoded private key used by clients to authenticate to the cluster endpoint.',
      }),
    ),
    clusterCaCertificate: Type.Optional(Type.String()),
    password: Type.Optional(
      Type.String({
        description:
          'The password to use for HTTP basic authentication to the master endpoint. Because the master endpoint is open to the Internet, you should create a strong password. If a password is provided for cluster creation, username must be non-empty. Warning: basic authentication is deprecated, and will be removed in GKE control plane versions 1.19 and newer. For a list of recommended authentication methods, see: https://cloud.google.com/kubernetes-engine/docs/how-to/api-server-authentication',
        deprecated: true,
      }),
    ),
    username: Type.Optional(
      Type.String({
        description:
          'The username to use for HTTP basic authentication to the master endpoint. For clusters v1.6.0 and later, basic authentication can be disabled by leaving username unspecified (or setting it to the empty string). Warning: basic authentication is deprecated, and will be removed in GKE control plane versions 1.19 and newer. For a list of recommended authentication methods, see: https://cloud.google.com/kubernetes-engine/docs/how-to/api-server-authentication',
        deprecated: true,
      }),
    ),
  },
  {
    ref: 'MasterAuth',
    description:
      'The authentication information for accessing the master endpoint. Authentication can be done using HTTP basic auth or using client certificates.',
  },
)

export type MasterAuth = Static<typeof MasterAuthSchema>

export const MasterAuthorizedNetworksConfigSchema = Type.Object(
  {
    cidrBlocks: Type.Optional(
      Type.Array(CidrBlockSchema, {
        description:
          'cidr_blocks define up to 10 external networks that could access Kubernetes master through HTTPS.',
      }),
    ),
    enabled: Type.Optional(
      Type.Boolean({ description: 'Whether or not master authorized networks is enabled.' }),
    ),
    gcpPublicCidrsAccessEnabled: Type.Optional(
      Type.Boolean({
        description: 'Whether master is accessbile via Google Compute Engine Public IP addresses.',
      }),
    ),
  },
  {
    ref: 'MasterAuthorizedNetworksConfig',
    description:
      'Configuration options for the master authorized networks feature. Enabled master authorized networks will disallow all external traffic to access Kubernetes master through HTTPS except traffic from the given CIDR blocks, Google Compute Engine Public IPs and Google Prod IPs.',
  },
)

export type MasterAuthorizedNetworksConfig = Static<typeof MasterAuthorizedNetworksConfigSchema>

export const MeshCertificatesSchema = Type.Object(
  {
    enableCertificates: Type.Optional(
      Type.Boolean({
        description:
          'enable_certificates controls issuance of workload mTLS certificates. If set, the GKE Workload Identity Certificates controller and node agent will be deployed in the cluster, which can then be configured by creating a WorkloadCertificateConfig Custom Resource. Requires Workload Identity (workload_pool must be non-empty).',
      }),
    ),
  },
  {
    ref: 'MeshCertificates',
    description: 'Configuration for issuance of mTLS keys and certificates to Kubernetes pods.',
  },
)

export type MeshCertificates = Static<typeof MeshCertificatesSchema>

export const MonitoringComponentConfigSchema = Type.Object(
  {
    enableComponents: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('COMPONENT_UNSPECIFIED'),
          Type.Literal('SYSTEM_COMPONENTS'),
          Type.Literal('WORKLOADS'),
          Type.Literal('APISERVER'),
          Type.Literal('SCHEDULER'),
          Type.Literal('CONTROLLER_MANAGER'),
          Type.Literal('STORAGE'),
          Type.Literal('HPA'),
          Type.Literal('POD'),
          Type.Literal('DAEMONSET'),
          Type.Literal('DEPLOYMENT'),
          Type.Literal('STATEFULSET'),
        ]),
        {
          description:
            'Select components to collect metrics. An empty set would disable all monitoring.',
        },
      ),
    ),
  },
  {
    ref: 'MonitoringComponentConfig',
    description: 'MonitoringComponentConfig is cluster monitoring component configuration.',
  },
)

export type MonitoringComponentConfig = Static<typeof MonitoringComponentConfigSchema>

export const ManagedPrometheusConfigSchema = Type.Object(
  { enabled: Type.Optional(Type.Boolean({ description: 'Enable Managed Collection.' })) },
  {
    ref: 'ManagedPrometheusConfig',
    description:
      'ManagedPrometheusConfig defines the configuration for Google Cloud Managed Service for Prometheus.',
  },
)

export type ManagedPrometheusConfig = Static<typeof ManagedPrometheusConfigSchema>

export const MonitoringConfigSchema = Type.Object(
  {
    advancedDatapathObservabilityConfig: Type.Optional(AdvancedDatapathObservabilityConfigSchema),
    componentConfig: Type.Optional(MonitoringComponentConfigSchema),
    managedPrometheusConfig: Type.Optional(ManagedPrometheusConfigSchema),
  },
  { ref: 'MonitoringConfig', description: 'MonitoringConfig is cluster monitoring configuration.' },
)

export type MonitoringConfig = Static<typeof MonitoringConfigSchema>

export const DefaultSnatStatusSchema = Type.Object(
  {
    disabled: Type.Optional(Type.Boolean({ description: 'Disables cluster default sNAT rules.' })),
  },
  {
    ref: 'DefaultSnatStatus',
    description:
      'DefaultSnatStatus contains the desired state of whether default sNAT should be disabled on the cluster.',
  },
)

export type DefaultSnatStatus = Static<typeof DefaultSnatStatusSchema>

export const DNSConfigSchema = Type.Object(
  {
    clusterDns: Type.Optional(
      Type.Union(
        [
          Type.Literal('PROVIDER_UNSPECIFIED'),
          Type.Literal('PLATFORM_DEFAULT'),
          Type.Literal('CLOUD_DNS'),
          Type.Literal('KUBE_DNS'),
        ],
        { description: 'cluster_dns indicates which in-cluster DNS provider should be used.' },
      ),
    ),
    clusterDnsDomain: Type.Optional(
      Type.String({
        description: 'cluster_dns_domain is the suffix used for all cluster service records.',
      }),
    ),
    clusterDnsScope: Type.Optional(
      Type.Union(
        [
          Type.Literal('DNS_SCOPE_UNSPECIFIED'),
          Type.Literal('CLUSTER_SCOPE'),
          Type.Literal('VPC_SCOPE'),
        ],
        { description: 'cluster_dns_scope indicates the scope of access to cluster DNS records.' },
      ),
    ),
  },
  {
    ref: 'DNSConfig',
    description: 'DNSConfig contains the desired set of options for configuring clusterDNS.',
  },
)

export type DNSConfig = Static<typeof DNSConfigSchema>

export const GatewayAPIConfigSchema = Type.Object(
  {
    channel: Type.Optional(
      Type.Union(
        [
          Type.Literal('CHANNEL_UNSPECIFIED'),
          Type.Literal('CHANNEL_DISABLED'),
          Type.Literal('CHANNEL_EXPERIMENTAL'),
          Type.Literal('CHANNEL_STANDARD'),
        ],
        { description: 'The Gateway API release channel to use for Gateway API.' },
      ),
    ),
  },
  {
    ref: 'GatewayAPIConfig',
    description: 'GatewayAPIConfig contains the desired config of Gateway API on this cluster.',
  },
)

export type GatewayAPIConfig = Static<typeof GatewayAPIConfigSchema>

export const ClusterNetworkPerformanceConfigSchema = Type.Object(
  {
    totalEgressBandwidthTier: Type.Optional(
      Type.Union([Type.Literal('TIER_UNSPECIFIED'), Type.Literal('TIER_1')], {
        description: 'Specifies the total network bandwidth tier for the NodePool.',
      }),
    ),
  },
  {
    ref: 'ClusterNetworkPerformanceConfig',
    description: 'Configuration of all network bandwidth tiers',
  },
)

export type ClusterNetworkPerformanceConfig = Static<typeof ClusterNetworkPerformanceConfigSchema>

export const ServiceExternalIPsConfigSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Boolean({ description: 'Whether Services with ExternalIPs field are allowed or not.' }),
    ),
  },
  {
    ref: 'ServiceExternalIPsConfig',
    description: 'Config to block services with externalIPs field.',
  },
)

export type ServiceExternalIPsConfig = Static<typeof ServiceExternalIPsConfigSchema>

export const NetworkConfigSchema = Type.Object(
  {
    datapathProvider: Type.Optional(
      Type.Union(
        [
          Type.Literal('DATAPATH_PROVIDER_UNSPECIFIED'),
          Type.Literal('LEGACY_DATAPATH'),
          Type.Literal('ADVANCED_DATAPATH'),
        ],
        {
          description:
            'The desired datapath provider for this cluster. By default, uses the IPTables-based kube-proxy implementation.',
        },
      ),
    ),
    defaultSnatStatus: Type.Optional(DefaultSnatStatusSchema),
    dnsConfig: Type.Optional(DNSConfigSchema),
    enableFqdnNetworkPolicy: Type.Optional(
      Type.Boolean({ description: 'Whether FQDN Network Policy is enabled on this cluster.' }),
    ),
    enableIntraNodeVisibility: Type.Optional(
      Type.Boolean({
        description:
          'Whether Intra-node visibility is enabled for this cluster. This makes same node pod to pod traffic visible for VPC network.',
      }),
    ),
    enableL4ilbSubsetting: Type.Optional(
      Type.Boolean({ description: 'Whether L4ILB Subsetting is enabled for this cluster.' }),
    ),
    enableMultiNetworking: Type.Optional(
      Type.Boolean({ description: 'Whether multi-networking is enabled for this cluster.' }),
    ),
    gatewayApiConfig: Type.Optional(GatewayAPIConfigSchema),
    inTransitEncryptionConfig: Type.Optional(
      Type.Union(
        [
          Type.Literal('IN_TRANSIT_ENCRYPTION_CONFIG_UNSPECIFIED'),
          Type.Literal('IN_TRANSIT_ENCRYPTION_DISABLED'),
          Type.Literal('IN_TRANSIT_ENCRYPTION_INTER_NODE_TRANSPARENT'),
        ],
        { description: 'Specify the details of in-transit encryption.' },
      ),
    ),
    network: Type.Optional(
      Type.String({
        description:
          'Output only. The relative name of the Google Compute Engine network(https://cloud.google.com/compute/docs/networks-and-firewalls#networks) to which the cluster is connected. Example: projects/my-project/global/networks/my-network',
      }),
    ),
    networkPerformanceConfig: Type.Optional(ClusterNetworkPerformanceConfigSchema),
    privateIpv6GoogleAccess: Type.Optional(
      Type.Union(
        [
          Type.Literal('PRIVATE_IPV6_GOOGLE_ACCESS_UNSPECIFIED'),
          Type.Literal('PRIVATE_IPV6_GOOGLE_ACCESS_DISABLED'),
          Type.Literal('PRIVATE_IPV6_GOOGLE_ACCESS_TO_GOOGLE'),
          Type.Literal('PRIVATE_IPV6_GOOGLE_ACCESS_BIDIRECTIONAL'),
        ],
        {
          description:
            'The desired state of IPv6 connectivity to Google Services. By default, no private IPv6 access to or from Google Services (all access will be via IPv4)',
        },
      ),
    ),
    serviceExternalIpsConfig: Type.Optional(ServiceExternalIPsConfigSchema),
    subnetwork: Type.Optional(
      Type.String({
        description:
          'Output only. The relative name of the Google Compute Engine [subnetwork](https://cloud.google.com/compute/docs/vpc) to which the cluster is connected. Example: projects/my-project/regions/us-central1/subnetworks/my-subnet',
      }),
    ),
  },
  {
    ref: 'NetworkConfig',
    description: 'NetworkConfig reports the relative names of network & subnetwork.',
  },
)

export type NetworkConfig = Static<typeof NetworkConfigSchema>

export const NetworkPolicySchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Boolean({ description: 'Whether network policy is enabled on the cluster.' }),
    ),
    provider: Type.Optional(
      Type.Union([Type.Literal('PROVIDER_UNSPECIFIED'), Type.Literal('CALICO')], {
        description: 'The selected network policy provider.',
      }),
    ),
  },
  {
    ref: 'NetworkPolicy',
    description:
      'Configuration options for the NetworkPolicy feature. https://kubernetes.io/docs/concepts/services-networking/networkpolicies/',
  },
)

export type NetworkPolicy = Static<typeof NetworkPolicySchema>

export const EphemeralStorageConfigSchema = Type.Object(
  {
    localSsdCount: Type.Optional(
      Type.Integer({
        description:
          "Number of local SSDs to use to back ephemeral storage. Uses NVMe interfaces. The limit for this value is dependent upon the maximum number of disk available on a machine per zone. See: https://cloud.google.com/compute/docs/disks/local-ssd for more information. A zero (or unset) value has different meanings depending on machine type being used: 1. For pre-Gen3 machines, which support flexible numbers of local ssds, zero (or unset) means to disable using local SSDs as ephemeral storage. 2. For Gen3 machines which dictate a specific number of local ssds, zero (or unset) means to use the default number of local ssds that goes with that machine type. For example, for a c3-standard-8-lssd machine, 2 local ssds would be provisioned. For c3-standard-8 (which doesn't support local ssds), 0 will be provisioned. See https://cloud.google.com/compute/docs/disks/local-ssd#choose_number_local_ssds for more info.",
      }),
    ),
  },
  {
    ref: 'EphemeralStorageConfig',
    description:
      'EphemeralStorageConfig contains configuration for the ephemeral storage filesystem.',
  },
)

export type EphemeralStorageConfig = Static<typeof EphemeralStorageConfigSchema>

export const EphemeralStorageLocalSsdConfigSchema = Type.Object(
  {
    localSsdCount: Type.Optional(
      Type.Integer({
        description:
          "Number of local SSDs to use to back ephemeral storage. Uses NVMe interfaces. A zero (or unset) value has different meanings depending on machine type being used: 1. For pre-Gen3 machines, which support flexible numbers of local ssds, zero (or unset) means to disable using local SSDs as ephemeral storage. The limit for this value is dependent upon the maximum number of disk available on a machine per zone. See: https://cloud.google.com/compute/docs/disks/local-ssd for more information. 2. For Gen3 machines which dictate a specific number of local ssds, zero (or unset) means to use the default number of local ssds that goes with that machine type. For example, for a c3-standard-8-lssd machine, 2 local ssds would be provisioned. For c3-standard-8 (which doesn't support local ssds), 0 will be provisioned. See https://cloud.google.com/compute/docs/disks/local-ssd#choose_number_local_ssds for more info.",
      }),
    ),
  },
  {
    ref: 'EphemeralStorageLocalSsdConfig',
    description:
      'EphemeralStorageLocalSsdConfig contains configuration for the node ephemeral storage using Local SSDs.',
  },
)

export type EphemeralStorageLocalSsdConfig = Static<typeof EphemeralStorageLocalSsdConfigSchema>

export const FastSocketSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Boolean({ description: 'Whether Fast Socket features are enabled in the node pool.' }),
    ),
  },
  { ref: 'FastSocket', description: 'Configuration of Fast Socket feature.' },
)

export type FastSocket = Static<typeof FastSocketSchema>

export const GcfsConfigSchema = Type.Object(
  { enabled: Type.Optional(Type.Boolean({ description: 'Whether to use GCFS.' })) },
  {
    ref: 'GcfsConfig',
    description: 'GcfsConfig contains configurations of Google Container File System.',
  },
)

export type GcfsConfig = Static<typeof GcfsConfigSchema>

export const VirtualNICSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Boolean({ description: 'Whether gVNIC features are enabled in the node pool.' }),
    ),
  },
  { ref: 'VirtualNIC', description: 'Configuration of gVNIC feature.' },
)

export type VirtualNIC = Static<typeof VirtualNICSchema>

export const OpportunisticMaintenanceStrategySchema = Type.Object(
  {
    maintenanceAvailabilityWindow: Type.Optional(
      Type.String({
        description:
          'The window of time that opportunistic maintenance can run. Example: A setting of 14 days implies that opportunistic maintenance can only be ran in the 2 weeks leading up to the scheduled maintenance date. Setting 28 days allows opportunistic maintenance to run at any time in the scheduled maintenance window (all `PERIODIC` maintenance is set 28 days in advance).',
      }),
    ),
    minNodesPerPool: Type.Optional(
      Type.String({
        description:
          'The minimum nodes required to be available in a pool. Blocks maintenance if it would cause the number of running nodes to dip below this value.',
      }),
    ),
    nodeIdleTimeWindow: Type.Optional(
      Type.String({
        description:
          'The amount of time that a node can remain idle (no customer owned workloads running), before triggering maintenance.',
      }),
    ),
  },
  {
    ref: 'OpportunisticMaintenanceStrategy',
    description: 'Strategy that will trigger maintenance on behalf of the customer.',
  },
)

export type OpportunisticMaintenanceStrategy = Static<typeof OpportunisticMaintenanceStrategySchema>

export const HostMaintenancePolicySchema = Type.Object(
  {
    maintenanceInterval: Type.Optional(
      Type.Union(
        [
          Type.Literal('MAINTENANCE_INTERVAL_UNSPECIFIED'),
          Type.Literal('AS_NEEDED'),
          Type.Literal('PERIODIC'),
        ],
        { description: 'Specifies the frequency of planned maintenance events.' },
      ),
    ),
    opportunisticMaintenanceStrategy: Type.Optional(OpportunisticMaintenanceStrategySchema),
  },
  {
    ref: 'HostMaintenancePolicy',
    description:
      'HostMaintenancePolicy contains the maintenance policy for the hosts on which the GKE VMs run on.',
  },
)

export type HostMaintenancePolicy = Static<typeof HostMaintenancePolicySchema>

export const NodeKubeletConfigSchema = Type.Object(
  {
    cpuCfsQuota: Type.Optional(
      Type.Boolean({
        description:
          "Enable CPU CFS quota enforcement for containers that specify CPU limits. This option is enabled by default which makes kubelet use CFS quota (https://www.kernel.org/doc/Documentation/scheduler/sched-bwc.txt) to enforce container CPU limits. Otherwise, CPU limits will not be enforced at all. Disable this option to mitigate CPU throttling problems while still having your pods to be in Guaranteed QoS class by specifying the CPU limits. The default value is 'true' if unspecified.",
      }),
    ),
    cpuCfsQuotaPeriod: Type.Optional(
      Type.String({
        description:
          'Set the CPU CFS quota period value \'cpu.cfs_period_us\'. The string must be a sequence of decimal numbers, each with optional fraction and a unit suffix, such as "300ms". Valid time units are "ns", "us" (or "µs"), "ms", "s", "m", "h". The value must be a positive duration.',
      }),
    ),
    cpuManagerPolicy: Type.Optional(
      Type.String({
        description:
          'Control the CPU management policy on the node. See https://kubernetes.io/docs/tasks/administer-cluster/cpu-management-policies/ The following values are allowed. * "none": the default, which represents the existing scheduling behavior. * "static": allows pods with certain resource characteristics to be granted increased CPU affinity and exclusivity on the node. The default value is \'none\' if unspecified.',
      }),
    ),
    insecureKubeletReadonlyPortEnabled: Type.Optional(
      Type.Boolean({ description: 'Enable or disable Kubelet read only port.' }),
    ),
    podPidsLimit: Type.Optional(
      Type.String({
        description:
          'Set the Pod PID limits. See https://kubernetes.io/docs/concepts/policy/pid-limiting/#pod-pid-limits Controls the maximum number of processes allowed to run in a pod. The value must be greater than or equal to 1024 and less than 4194304.',
      }),
    ),
  },
  { ref: 'NodeKubeletConfig', description: 'Node kubelet configs.' },
)

export type NodeKubeletConfig = Static<typeof NodeKubeletConfigSchema>

export const LinuxNodeConfigSchema = Type.Object(
  {
    cgroupMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('CGROUP_MODE_UNSPECIFIED'),
          Type.Literal('CGROUP_MODE_V1'),
          Type.Literal('CGROUP_MODE_V2'),
        ],
        { description: 'cgroup_mode specifies the cgroup mode to be used on the node.' },
      ),
    ),
    sysctls: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'The Linux kernel parameters to be applied to the nodes and all pods running on the nodes. The following parameters are supported. net.core.busy_poll net.core.busy_read net.core.netdev_max_backlog net.core.rmem_max net.core.wmem_default net.core.wmem_max net.core.optmem_max net.core.somaxconn net.ipv4.tcp_rmem net.ipv4.tcp_wmem net.ipv4.tcp_tw_reuse',
      }),
    ),
  },
  { ref: 'LinuxNodeConfig', description: 'Parameters that can be configured on Linux nodes.' },
)

export type LinuxNodeConfig = Static<typeof LinuxNodeConfigSchema>

export const LocalNvmeSsdBlockConfigSchema = Type.Object(
  {
    localSsdCount: Type.Optional(
      Type.Integer({
        description:
          "Number of local NVMe SSDs to use. The limit for this value is dependent upon the maximum number of disk available on a machine per zone. See: https://cloud.google.com/compute/docs/disks/local-ssd for more information. A zero (or unset) value has different meanings depending on machine type being used: 1. For pre-Gen3 machines, which support flexible numbers of local ssds, zero (or unset) means to disable using local SSDs as ephemeral storage. 2. For Gen3 machines which dictate a specific number of local ssds, zero (or unset) means to use the default number of local ssds that goes with that machine type. For example, for a c3-standard-8-lssd machine, 2 local ssds would be provisioned. For c3-standard-8 (which doesn't support local ssds), 0 will be provisioned. See https://cloud.google.com/compute/docs/disks/local-ssd#choose_number_local_ssds for more info.",
      }),
    ),
  },
  {
    ref: 'LocalNvmeSsdBlockConfig',
    description:
      'LocalNvmeSsdBlockConfig contains configuration for using raw-block local NVMe SSDs',
  },
)

export type LocalNvmeSsdBlockConfig = Static<typeof LocalNvmeSsdBlockConfigSchema>

export const LoggingVariantConfigSchema = Type.Object(
  {
    variant: Type.Optional(
      Type.Union(
        [
          Type.Literal('VARIANT_UNSPECIFIED'),
          Type.Literal('DEFAULT'),
          Type.Literal('MAX_THROUGHPUT'),
        ],
        { description: 'Logging variant deployed on nodes.' },
      ),
    ),
  },
  {
    ref: 'LoggingVariantConfig',
    description: 'LoggingVariantConfig specifies the behaviour of the logging component.',
  },
)

export type LoggingVariantConfig = Static<typeof LoggingVariantConfigSchema>

export const NodePoolLoggingConfigSchema = Type.Object(
  { variantConfig: Type.Optional(LoggingVariantConfigSchema) },
  {
    ref: 'NodePoolLoggingConfig',
    description: 'NodePoolLoggingConfig specifies logging configuration for nodepools.',
  },
)

export type NodePoolLoggingConfig = Static<typeof NodePoolLoggingConfigSchema>

export const ReservationAffinitySchema = Type.Object(
  {
    consumeReservationType: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('NO_RESERVATION'),
          Type.Literal('ANY_RESERVATION'),
          Type.Literal('SPECIFIC_RESERVATION'),
        ],
        { description: 'Corresponds to the type of reservation consumption.' },
      ),
    ),
    key: Type.Optional(
      Type.String({
        description:
          'Corresponds to the label key of a reservation resource. To target a SPECIFIC_RESERVATION by name, specify "compute.googleapis.com/reservation-name" as the key and specify the name of your reservation as its value.',
      }),
    ),
    values: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Corresponds to the label value(s) of reservation resource(s).',
      }),
    ),
  },
  {
    ref: 'ReservationAffinity',
    description:
      '[ReservationAffinity](https://cloud.google.com/compute/docs/instances/reserving-zonal-resources) is the configuration of desired reservation which instances could take capacity from.',
  },
)

export type ReservationAffinity = Static<typeof ReservationAffinitySchema>

export const ResourceManagerTagsSchema = Type.Object(
  {
    tags: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Tags must be in one of the following formats ([KEY]=[VALUE]) 1. `tagKeys/{tag_key_id}=tagValues/{tag_value_id}` 2. `{org_id}/{tag_key_name}={tag_value_name}` 3. `{project_id}/{tag_key_name}={tag_value_name}`',
      }),
    ),
  },
  {
    ref: 'ResourceManagerTags',
    description:
      'A map of resource manager tag keys and values to be attached to the nodes for managing Compute Engine firewalls using Network Firewall Policies. Tags must be according to specifications in https://cloud.google.com/vpc/docs/tags-firewalls-overview#specifications. A maximum of 5 tag key-value pairs can be specified. Existing tags will be replaced with new values.',
  },
)

export type ResourceManagerTags = Static<typeof ResourceManagerTagsSchema>

export const SandboxConfigSchema = Type.Object(
  {
    sandboxType: Type.Optional(
      Type.String({
        description: "Type of the sandbox to use for the node (e.g. 'gvisor')",
        deprecated: true,
      }),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('UNSPECIFIED'), Type.Literal('GVISOR')], {
        description: 'Type of the sandbox to use for the node.',
      }),
    ),
  },
  {
    ref: 'SandboxConfig',
    description: 'SandboxConfig contains configurations of the sandbox to use for the node.',
  },
)

export type SandboxConfig = Static<typeof SandboxConfigSchema>

export const SecondaryBootDiskSchema = Type.Object(
  {
    diskImage: Type.Optional(
      Type.String({ description: 'Fully-qualified resource ID for an existing disk image.' }),
    ),
    mode: Type.Optional(
      Type.Union([Type.Literal('MODE_UNSPECIFIED'), Type.Literal('CONTAINER_IMAGE_CACHE')], {
        description: 'Disk mode (container image cache, etc.)',
      }),
    ),
  },
  {
    ref: 'SecondaryBootDisk',
    description:
      'SecondaryBootDisk represents a persistent disk attached to a node with special configurations based on its mode.',
  },
)

export type SecondaryBootDisk = Static<typeof SecondaryBootDiskSchema>

export const NodeAffinitySchema = Type.Object(
  {
    key: Type.Optional(Type.String({ description: 'Key for NodeAffinity.' })),
    operator: Type.Optional(
      Type.Union(
        [Type.Literal('OPERATOR_UNSPECIFIED'), Type.Literal('IN'), Type.Literal('NOT_IN')],
        { description: 'Operator for NodeAffinity.' },
      ),
    ),
    values: Type.Optional(Type.Array(Type.String(), { description: 'Values for NodeAffinity.' })),
  },
  {
    ref: 'NodeAffinity',
    description:
      'Specifies the NodeAffinity key, values, and affinity operator according to [shared sole tenant node group affinities](https://cloud.google.com/compute/docs/nodes/sole-tenant-nodes#node_affinity_and_anti-affinity).',
  },
)

export type NodeAffinity = Static<typeof NodeAffinitySchema>

export const SoleTenantConfigSchema = Type.Object(
  {
    nodeAffinities: Type.Optional(
      Type.Array(NodeAffinitySchema, {
        description: 'NodeAffinities used to match to a shared sole tenant node group.',
      }),
    ),
  },
  {
    ref: 'SoleTenantConfig',
    description:
      'SoleTenantConfig contains the NodeAffinities to specify what shared sole tenant node groups should back the node pool.',
  },
)

export type SoleTenantConfig = Static<typeof SoleTenantConfigSchema>

export const NodeTaintSchema = Type.Object(
  {
    effect: Type.Optional(
      Type.Union(
        [
          Type.Literal('EFFECT_UNSPECIFIED'),
          Type.Literal('NO_SCHEDULE'),
          Type.Literal('PREFER_NO_SCHEDULE'),
          Type.Literal('NO_EXECUTE'),
        ],
        { description: 'Effect for taint.' },
      ),
    ),
    key: Type.Optional(Type.String({ description: 'Key for taint.' })),
    value: Type.Optional(Type.String({ description: 'Value for taint.' })),
  },
  {
    ref: 'NodeTaint',
    description:
      'Kubernetes taint is composed of three fields: key, value, and effect. Effect can only be one of three types: NoSchedule, PreferNoSchedule or NoExecute. See [here](https://kubernetes.io/docs/concepts/configuration/taint-and-toleration) for more information, including usage and the valid values.',
  },
)

export type NodeTaint = Static<typeof NodeTaintSchema>

export const WindowsNodeConfigSchema = Type.Object(
  {
    osVersion: Type.Optional(
      Type.Union(
        [
          Type.Literal('OS_VERSION_UNSPECIFIED'),
          Type.Literal('OS_VERSION_LTSC2019'),
          Type.Literal('OS_VERSION_LTSC2022'),
        ],
        { description: 'OSVersion specifies the Windows node config to be used on the node' },
      ),
    ),
  },
  {
    ref: 'WindowsNodeConfig',
    description:
      'Parameters that can be configured on Windows nodes. Windows Node Config that define the parameters that will be used to configure the Windows node pool settings',
  },
)

export type WindowsNodeConfig = Static<typeof WindowsNodeConfigSchema>

export const WorkloadMetadataConfigSchema = Type.Object(
  {
    mode: Type.Optional(
      Type.Union(
        [
          Type.Literal('MODE_UNSPECIFIED'),
          Type.Literal('GCE_METADATA'),
          Type.Literal('GKE_METADATA'),
        ],
        {
          description:
            'Mode is the configuration for how to expose metadata to workloads running on the node pool.',
        },
      ),
    ),
    nodeMetadata: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('SECURE'),
          Type.Literal('EXPOSE'),
          Type.Literal('GKE_METADATA_SERVER'),
        ],
        {
          description:
            'NodeMetadata is the configuration for how to expose metadata to the workloads running on the node.',
          deprecated: true,
        },
      ),
    ),
  },
  {
    ref: 'WorkloadMetadataConfig',
    description:
      'WorkloadMetadataConfig defines the metadata configuration to expose to workloads on the node pool.',
  },
)

export type WorkloadMetadataConfig = Static<typeof WorkloadMetadataConfigSchema>

export const NodeConfigSchema = Type.Object(
  {
    accelerators: Type.Optional(
      Type.Array(AcceleratorConfigSchema, {
        description:
          'A list of hardware accelerators to be attached to each node. See https://cloud.google.com/compute/docs/gpus for more information about support for GPUs.',
      }),
    ),
    advancedMachineFeatures: Type.Optional(AdvancedMachineFeaturesSchema),
    bootDiskKmsKey: Type.Optional(
      Type.String({
        description:
          ' The Customer Managed Encryption Key used to encrypt the boot disk attached to each node in the node pool. This should be of the form projects/[KEY_PROJECT_ID]/locations/[LOCATION]/keyRings/[RING_NAME]/cryptoKeys/[KEY_NAME]. For more information about protecting resources with Cloud KMS Keys please see: https://cloud.google.com/compute/docs/disks/customer-managed-encryption',
      }),
    ),
    confidentialNodes: Type.Optional(ConfidentialNodesSchema),
    diskSizeGb: Type.Optional(
      Type.Integer({
        description:
          'Size of the disk attached to each node, specified in GB. The smallest allowed disk size is 10GB. If unspecified, the default disk size is 100GB.',
      }),
    ),
    diskType: Type.Optional(
      Type.String({
        description:
          "Type of the disk attached to each node (e.g. 'pd-standard', 'pd-ssd' or 'pd-balanced') If unspecified, the default disk type is 'pd-standard'",
      }),
    ),
    enableConfidentialStorage: Type.Optional(
      Type.Boolean({ description: 'Optional. Reserved for future use.' }),
    ),
    ephemeralStorageConfig: Type.Optional(EphemeralStorageConfigSchema),
    ephemeralStorageLocalSsdConfig: Type.Optional(EphemeralStorageLocalSsdConfigSchema),
    fastSocket: Type.Optional(FastSocketSchema),
    gcfsConfig: Type.Optional(GcfsConfigSchema),
    gvnic: Type.Optional(VirtualNICSchema),
    hostMaintenancePolicy: Type.Optional(HostMaintenancePolicySchema),
    imageType: Type.Optional(
      Type.String({
        description:
          'The image type to use for this node. Note that for a given image type, the latest version of it will be used. Please see https://cloud.google.com/kubernetes-engine/docs/concepts/node-images for available image types.',
      }),
    ),
    kubeletConfig: Type.Optional(NodeKubeletConfigSchema),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          "The map of Kubernetes labels (key/value pairs) to be applied to each node. These will added in addition to any default label(s) that Kubernetes may apply to the node. In case of conflict in label keys, the applied set may differ depending on the Kubernetes version -- it's best to assume the behavior is undefined and conflicts should be avoided. For more information, including usage and the valid values, see: https://kubernetes.io/docs/concepts/overview/working-with-objects/labels/",
      }),
    ),
    linuxNodeConfig: Type.Optional(LinuxNodeConfigSchema),
    localNvmeSsdBlockConfig: Type.Optional(LocalNvmeSsdBlockConfigSchema),
    localSsdCount: Type.Optional(
      Type.Integer({
        description:
          'The number of local SSD disks to be attached to the node. The limit for this value is dependent upon the maximum number of disks available on a machine per zone. See: https://cloud.google.com/compute/docs/disks/local-ssd for more information.',
      }),
    ),
    loggingConfig: Type.Optional(NodePoolLoggingConfigSchema),
    machineType: Type.Optional(
      Type.String({
        description:
          'The name of a Google Compute Engine [machine type](https://cloud.google.com/compute/docs/machine-types). If unspecified, the default machine type is `e2-medium`.',
      }),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'The metadata key/value pairs assigned to instances in the cluster. Keys must conform to the regexp `[a-zA-Z0-9-_]+` and be less than 128 bytes in length. These are reflected as part of a URL in the metadata server. Additionally, to avoid ambiguity, keys must not conflict with any other metadata keys for the project or be one of the reserved keys: - "cluster-location" - "cluster-name" - "cluster-uid" - "configure-sh" - "containerd-configure-sh" - "enable-oslogin" - "gci-ensure-gke-docker" - "gci-metrics-enabled" - "gci-update-strategy" - "instance-template" - "kube-env" - "startup-script" - "user-data" - "disable-address-manager" - "windows-startup-script-ps1" - "common-psm1" - "k8s-node-setup-psm1" - "install-ssh-psm1" - "user-profile-psm1" Values are free-form strings, and only have meaning as interpreted by the image running in the instance. The only restriction placed on them is that each value\'s size must be less than or equal to 32 KB. The total size of all keys and values must be less than 512 KB.',
      }),
    ),
    minCpuPlatform: Type.Optional(
      Type.String({
        description:
          'Minimum CPU platform to be used by this instance. The instance may be scheduled on the specified or newer CPU platform. Applicable values are the friendly names of CPU platforms, such as `minCpuPlatform: "Intel Haswell"` or `minCpuPlatform: "Intel Sandy Bridge"`. For more information, read [how to specify min CPU platform](https://cloud.google.com/compute/docs/instances/specify-min-cpu-platform).',
      }),
    ),
    nodeGroup: Type.Optional(
      Type.String({
        description:
          'Setting this field will assign instances of this pool to run on the specified node group. This is useful for running workloads on [sole tenant nodes](https://cloud.google.com/compute/docs/nodes/sole-tenant-nodes).',
      }),
    ),
    oauthScopes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The set of Google API scopes to be made available on all of the node VMs under the "default" service account. The following scopes are recommended, but not required, and by default are not included: * `https://www.googleapis.com/auth/compute` is required for mounting persistent storage on your nodes. * `https://www.googleapis.com/auth/devstorage.read_only` is required for communicating with **gcr.io** (the [Google Container Registry](https://cloud.google.com/container-registry/)). If unspecified, no scopes are added, unless Cloud Logging or Cloud Monitoring are enabled, in which case their required scopes will be added.',
      }),
    ),
    preemptible: Type.Optional(
      Type.Boolean({
        description:
          'Whether the nodes are created as preemptible VM instances. See: https://cloud.google.com/compute/docs/instances/preemptible for more information about preemptible VM instances.',
      }),
    ),
    reservationAffinity: Type.Optional(ReservationAffinitySchema),
    resourceLabels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'The resource labels for the node pool to use to annotate any related Google Compute Engine resources.',
      }),
    ),
    resourceManagerTags: Type.Optional(ResourceManagerTagsSchema),
    sandboxConfig: Type.Optional(SandboxConfigSchema),
    secondaryBootDisks: Type.Optional(
      Type.Array(SecondaryBootDiskSchema, {
        description: 'List of secondary boot disks attached to the nodes.',
      }),
    ),
    serviceAccount: Type.Optional(
      Type.String({
        description:
          'The Google Cloud Platform Service Account to be used by the node VMs. Specify the email address of the Service Account; otherwise, if no Service Account is specified, the "default" service account is used.',
      }),
    ),
    shieldedInstanceConfig: Type.Optional(ShieldedInstanceConfigSchema),
    soleTenantConfig: Type.Optional(SoleTenantConfigSchema),
    spot: Type.Optional(
      Type.Boolean({
        description:
          'Spot flag for enabling Spot VM, which is a rebrand of the existing preemptible flag.',
      }),
    ),
    tags: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The list of instance tags applied to all nodes. Tags are used to identify valid sources or targets for network firewalls and are specified by the client during cluster or node pool creation. Each tag within the list must comply with RFC1035.',
      }),
    ),
    taints: Type.Optional(
      Type.Array(NodeTaintSchema, {
        description:
          'List of kubernetes taints to be applied to each node. For more information, including usage and the valid values, see: https://kubernetes.io/docs/concepts/configuration/taint-and-toleration/',
      }),
    ),
    windowsNodeConfig: Type.Optional(WindowsNodeConfigSchema),
    workloadMetadataConfig: Type.Optional(WorkloadMetadataConfigSchema),
  },
  {
    ref: 'NodeConfig',
    description:
      'Parameters that describe the nodes in a cluster. GKE Autopilot clusters do not recognize parameters in `NodeConfig`. Use AutoprovisioningNodePoolDefaults instead.',
  },
)

export type NodeConfig = Static<typeof NodeConfigSchema>

export const NetworkTagsSchema = Type.Object(
  { tags: Type.Optional(Type.Array(Type.String(), { description: 'List of network tags.' })) },
  {
    ref: 'NetworkTags',
    description:
      "Collection of Compute Engine network tags that can be applied to a node's underlying VM instance. (See `tags` field in [`NodeConfig`](/kubernetes-engine/docs/reference/rest/v1/NodeConfig)).",
  },
)

export type NetworkTags = Static<typeof NetworkTagsSchema>

export const NodePoolAutoConfigSchema = Type.Object(
  {
    networkTags: Type.Optional(NetworkTagsSchema),
    resourceManagerTags: Type.Optional(ResourceManagerTagsSchema),
  },
  {
    ref: 'NodePoolAutoConfig',
    description:
      'node pool configs that apply to all auto-provisioned node pools in autopilot clusters and node auto-provisioning enabled clusters',
  },
)

export type NodePoolAutoConfig = Static<typeof NodePoolAutoConfigSchema>

export const NodeConfigDefaultsSchema = Type.Object(
  {
    gcfsConfig: Type.Optional(GcfsConfigSchema),
    hostMaintenancePolicy: Type.Optional(HostMaintenancePolicySchema),
    loggingConfig: Type.Optional(NodePoolLoggingConfigSchema),
  },
  { ref: 'NodeConfigDefaults', description: 'Subset of NodeConfig message that has defaults.' },
)

export type NodeConfigDefaults = Static<typeof NodeConfigDefaultsSchema>

export const NodePoolDefaultsSchema = Type.Object(
  { nodeConfigDefaults: Type.Optional(NodeConfigDefaultsSchema) },
  { ref: 'NodePoolDefaults', description: 'Subset of Nodepool message that has defaults.' },
)

export type NodePoolDefaults = Static<typeof NodePoolDefaultsSchema>

export const NodePoolAutoscalingSchema = Type.Object(
  {
    autoprovisioned: Type.Optional(
      Type.Boolean({ description: 'Can this node pool be deleted automatically.' }),
    ),
    enabled: Type.Optional(
      Type.Boolean({ description: 'Is autoscaling enabled for this node pool.' }),
    ),
    locationPolicy: Type.Optional(
      Type.Union(
        [
          Type.Literal('LOCATION_POLICY_UNSPECIFIED'),
          Type.Literal('BALANCED'),
          Type.Literal('ANY'),
        ],
        { description: 'Location policy used when scaling up a nodepool.' },
      ),
    ),
    maxNodeCount: Type.Optional(
      Type.Integer({
        description:
          'Maximum number of nodes for one location in the NodePool. Must be >= min_node_count. There has to be enough quota to scale up the cluster.',
      }),
    ),
    minNodeCount: Type.Optional(
      Type.Integer({
        description:
          'Minimum number of nodes for one location in the NodePool. Must be >= 1 and <= max_node_count.',
      }),
    ),
    totalMaxNodeCount: Type.Optional(
      Type.Integer({
        description:
          'Maximum number of nodes in the node pool. Must be greater than total_min_node_count. There has to be enough quota to scale up the cluster. The total_*_node_count fields are mutually exclusive with the *_node_count fields.',
      }),
    ),
    totalMinNodeCount: Type.Optional(
      Type.Integer({
        description:
          'Minimum number of nodes in the node pool. Must be greater than 1 less than total_max_node_count. The total_*_node_count fields are mutually exclusive with the *_node_count fields.',
      }),
    ),
  },
  {
    ref: 'NodePoolAutoscaling',
    description:
      'NodePoolAutoscaling contains information required by cluster autoscaler to adjust the size of the node pool to the current cluster usage.',
  },
)

export type NodePoolAutoscaling = Static<typeof NodePoolAutoscalingSchema>

export const NetworkPerformanceConfigSchema = Type.Object(
  {
    externalIpEgressBandwidthTier: Type.Optional(
      Type.Union([Type.Literal('TIER_UNSPECIFIED'), Type.Literal('TIER_1')], {
        description:
          'Specifies the network bandwidth tier for the NodePool for traffic to external/public IP addresses.',
      }),
    ),
    totalEgressBandwidthTier: Type.Optional(
      Type.Union([Type.Literal('TIER_UNSPECIFIED'), Type.Literal('TIER_1')], {
        description: 'Specifies the total network bandwidth tier for the NodePool.',
      }),
    ),
  },
  { ref: 'NetworkPerformanceConfig', description: 'Configuration of all network bandwidth tiers' },
)

export type NetworkPerformanceConfig = Static<typeof NetworkPerformanceConfigSchema>

export const NodeNetworkConfigSchema = Type.Object(
  {
    additionalNodeNetworkConfigs: Type.Optional(
      Type.Array(AdditionalNodeNetworkConfigSchema, {
        description:
          'We specify the additional node networks for this node pool using this list. Each node network corresponds to an additional interface',
      }),
    ),
    additionalPodNetworkConfigs: Type.Optional(
      Type.Array(AdditionalPodNetworkConfigSchema, {
        description:
          'We specify the additional pod networks for this node pool using this list. Each pod network corresponds to an additional alias IP range for the node',
      }),
    ),
    createPodRange: Type.Optional(
      Type.Boolean({
        description:
          'Input only. Whether to create a new range for pod IPs in this node pool. Defaults are provided for `pod_range` and `pod_ipv4_cidr_block` if they are not specified. If neither `create_pod_range` or `pod_range` are specified, the cluster-level default (`ip_allocation_policy.cluster_ipv4_cidr_block`) is used. Only applicable if `ip_allocation_policy.use_ip_aliases` is true. This field cannot be changed after the node pool has been created.',
      }),
    ),
    enablePrivateNodes: Type.Optional(
      Type.Boolean({
        description:
          'Whether nodes have internal IP addresses only. If enable_private_nodes is not specified, then the value is derived from cluster.privateClusterConfig.enablePrivateNodes',
      }),
    ),
    networkPerformanceConfig: Type.Optional(NetworkPerformanceConfigSchema),
    podCidrOverprovisionConfig: Type.Optional(PodCIDROverprovisionConfigSchema),
    podIpv4CidrBlock: Type.Optional(
      Type.String({
        description:
          'The IP address range for pod IPs in this node pool. Only applicable if `create_pod_range` is true. Set to blank to have a range chosen with the default size. Set to /netmask (e.g. `/14`) to have a range chosen with a specific netmask. Set to a [CIDR](https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing) notation (e.g. `10.96.0.0/14`) to pick a specific range to use. Only applicable if `ip_allocation_policy.use_ip_aliases` is true. This field cannot be changed after the node pool has been created.',
      }),
    ),
    podIpv4RangeUtilization: Type.Optional(
      Type.Number({
        description:
          'Output only. [Output only] The utilization of the IPv4 range for the pod. The ratio is Usage/[Total number of IPs in the secondary range], Usage=numNodes*numZones*podIPsPerNode.',
        readOnly: true,
      }),
    ),
    podRange: Type.Optional(
      Type.String({
        description:
          'The ID of the secondary range for pod IPs. If `create_pod_range` is true, this ID is used for the new range. If `create_pod_range` is false, uses an existing secondary range with this ID. Only applicable if `ip_allocation_policy.use_ip_aliases` is true. This field cannot be changed after the node pool has been created.',
      }),
    ),
  },
  { ref: 'NodeNetworkConfig', description: 'Parameters for node pool-level network config.' },
)

export type NodeNetworkConfig = Static<typeof NodeNetworkConfigSchema>

export const PlacementPolicySchema = Type.Object(
  {
    policyName: Type.Optional(
      Type.String({
        description:
          'If set, refers to the name of a custom resource policy supplied by the user. The resource policy must be in the same project and region as the node pool. If not found, InvalidArgument error is returned.',
      }),
    ),
    tpuTopology: Type.Optional(
      Type.String({
        description:
          'TPU placement topology for pod slice node pool. https://cloud.google.com/tpu/docs/types-topologies#tpu_topologies',
      }),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('TYPE_UNSPECIFIED'), Type.Literal('COMPACT')], {
        description: 'The type of placement.',
      }),
    ),
  },
  {
    ref: 'PlacementPolicy',
    description: 'PlacementPolicy defines the placement policy used by the node pool.',
  },
)

export type PlacementPolicy = Static<typeof PlacementPolicySchema>

export const QueuedProvisioningSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Boolean({
        description:
          'Denotes that this nodepool is QRM specific, meaning nodes can be only obtained through queuing via the Cluster Autoscaler ProvisioningRequest API.',
      }),
    ),
  },
  {
    ref: 'QueuedProvisioning',
    description: 'QueuedProvisioning defines the queued provisioning used by the node pool.',
  },
)

export type QueuedProvisioning = Static<typeof QueuedProvisioningSchema>

export const UpdateInfoSchema = Type.Object(
  { blueGreenInfo: Type.Optional(BlueGreenInfoSchema) },
  {
    ref: 'UpdateInfo',
    description:
      'UpdateInfo contains resource (instance groups, etc), status and other intermediate information relevant to a node pool upgrade.',
  },
)

export type UpdateInfo = Static<typeof UpdateInfoSchema>

export const NodePoolSchema = Type.Object(
  {
    autoscaling: Type.Optional(NodePoolAutoscalingSchema),
    bestEffortProvisioning: Type.Optional(BestEffortProvisioningSchema),
    conditions: Type.Optional(
      Type.Array(StatusConditionSchema, {
        description: 'Which conditions caused the current node pool state.',
      }),
    ),
    config: Type.Optional(NodeConfigSchema),
    etag: Type.Optional(
      Type.String({
        description:
          'This checksum is computed by the server based on the value of node pool fields, and may be sent on update requests to ensure the client has an up-to-date value before proceeding.',
      }),
    ),
    initialNodeCount: Type.Optional(
      Type.Integer({
        description:
          'The initial node count for the pool. You must ensure that your Compute Engine [resource quota](https://cloud.google.com/compute/quotas) is sufficient for this number of instances. You must also have available firewall and routes quota.',
      }),
    ),
    instanceGroupUrls: Type.Optional(
      Type.Array(Type.String(), {
        description:
          '[Output only] The resource URLs of the [managed instance groups](https://cloud.google.com/compute/docs/instance-groups/creating-groups-of-managed-instances) associated with this node pool. During the node pool blue-green upgrade operation, the URLs contain both blue and green resources.',
      }),
    ),
    locations: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "The list of Google Compute Engine [zones](https://cloud.google.com/compute/docs/zones#available) in which the NodePool's nodes should be located. If this value is unspecified during node pool creation, the [Cluster.Locations](https://cloud.google.com/kubernetes-engine/docs/reference/rest/v1/projects.locations.clusters#Cluster.FIELDS.locations) value will be used, instead. Warning: changing node pool locations will result in nodes being added and/or removed.",
      }),
    ),
    management: Type.Optional(NodeManagementSchema),
    maxPodsConstraint: Type.Optional(MaxPodsConstraintSchema),
    name: Type.Optional(Type.String({ description: 'The name of the node pool.' })),
    networkConfig: Type.Optional(NodeNetworkConfigSchema),
    placementPolicy: Type.Optional(PlacementPolicySchema),
    podIpv4CidrSize: Type.Optional(
      Type.Integer({
        description: '[Output only] The pod CIDR block size per node in this node pool.',
      }),
    ),
    queuedProvisioning: Type.Optional(QueuedProvisioningSchema),
    selfLink: Type.Optional(
      Type.String({ description: '[Output only] Server-defined URL for the resource.' }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATUS_UNSPECIFIED'),
          Type.Literal('PROVISIONING'),
          Type.Literal('RUNNING'),
          Type.Literal('RUNNING_WITH_ERROR'),
          Type.Literal('RECONCILING'),
          Type.Literal('STOPPING'),
          Type.Literal('ERROR'),
        ],
        { description: '[Output only] The status of the nodes in this pool instance.' },
      ),
    ),
    statusMessage: Type.Optional(
      Type.String({
        description:
          '[Output only] Deprecated. Use conditions instead. Additional information about the current status of this node pool instance, if available.',
        deprecated: true,
      }),
    ),
    updateInfo: Type.Optional(UpdateInfoSchema),
    upgradeSettings: Type.Optional(UpgradeSettingsSchema),
    version: Type.Optional(
      Type.String({
        description:
          "The version of Kubernetes running on this NodePool's nodes. If unspecified, it defaults as described [here](https://cloud.google.com/kubernetes-engine/versioning#specifying_node_version).",
      }),
    ),
  },
  {
    ref: 'NodePool',
    description:
      "NodePool contains the name and configuration for a cluster's node pool. Node pools are a set of nodes (i.e. VM's), with a common configuration and specification, under the control of the cluster master. They may have a set of Kubernetes labels applied to them, which may be used to reference them during pod scheduling. They may also be resized up or down, to accommodate the workload.",
  },
)

export type NodePool = Static<typeof NodePoolSchema>

export const FilterSchema = Type.Object(
  {
    eventType: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('EVENT_TYPE_UNSPECIFIED'),
          Type.Literal('UPGRADE_AVAILABLE_EVENT'),
          Type.Literal('UPGRADE_EVENT'),
          Type.Literal('SECURITY_BULLETIN_EVENT'),
        ]),
        { description: 'Event types to allowlist.' },
      ),
    ),
  },
  {
    ref: 'Filter',
    description:
      'Allows filtering to one or more specific event types. If event types are present, those and only those event types will be transmitted to the cluster. Other types will be skipped. If no filter is specified, or no event types are present, all event types will be sent',
  },
)

export type Filter = Static<typeof FilterSchema>

export const PubSubSchema = Type.Object(
  {
    enabled: Type.Optional(Type.Boolean({ description: 'Enable notifications for Pub/Sub.' })),
    filter: Type.Optional(FilterSchema),
    topic: Type.Optional(
      Type.String({
        description:
          'The desired Pub/Sub topic to which notifications will be sent by GKE. Format is `projects/{project}/topics/{topic}`.',
      }),
    ),
  },
  { ref: 'PubSub', description: 'Pub/Sub specific notification config.' },
)

export type PubSub = Static<typeof PubSubSchema>

export const NotificationConfigSchema = Type.Object(
  { pubsub: Type.Optional(PubSubSchema) },
  {
    ref: 'NotificationConfig',
    description: 'NotificationConfig is the configuration of notifications.',
  },
)

export type NotificationConfig = Static<typeof NotificationConfigSchema>

export const ParentProductConfigSchema = Type.Object(
  {
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Labels contain the configuration of the parent product.',
      }),
    ),
    productName: Type.Optional(
      Type.String({ description: 'Name of the parent product associated with the cluster.' }),
    ),
  },
  {
    ref: 'ParentProductConfig',
    description:
      'ParentProductConfig is the configuration of the parent product of the cluster. This field is used by Google internal products that are built on top of a GKE cluster and take the ownership of the cluster.',
  },
)

export type ParentProductConfig = Static<typeof ParentProductConfigSchema>

export const PodSecurityPolicyConfigSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Boolean({
        description:
          'Enable the PodSecurityPolicy controller for this cluster. If enabled, pods must be valid under a PodSecurityPolicy to be created.',
      }),
    ),
  },
  {
    ref: 'PodSecurityPolicyConfig',
    description: 'Configuration for the PodSecurityPolicy feature.',
  },
)

export type PodSecurityPolicyConfig = Static<typeof PodSecurityPolicyConfigSchema>

export const PrivateClusterMasterGlobalAccessConfigSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Boolean({ description: 'Whenever master is accessible globally or not.' }),
    ),
  },
  {
    ref: 'PrivateClusterMasterGlobalAccessConfig',
    description: 'Configuration for controlling master global access settings.',
  },
)

export type PrivateClusterMasterGlobalAccessConfig = Static<
  typeof PrivateClusterMasterGlobalAccessConfigSchema
>

export const PrivateClusterConfigSchema = Type.Object(
  {
    enablePrivateEndpoint: Type.Optional(
      Type.Boolean({
        description: "Whether the master's internal IP address is used as the cluster endpoint.",
      }),
    ),
    enablePrivateNodes: Type.Optional(
      Type.Boolean({
        description:
          'Whether nodes have internal IP addresses only. If enabled, all nodes are given only RFC 1918 private addresses and communicate with the master via private networking.',
      }),
    ),
    masterGlobalAccessConfig: Type.Optional(PrivateClusterMasterGlobalAccessConfigSchema),
    masterIpv4CidrBlock: Type.Optional(
      Type.String({
        description:
          "The IP range in CIDR notation to use for the hosted master network. This range will be used for assigning internal IP addresses to the master or set of masters, as well as the ILB VIP. This range must not overlap with any other ranges in use within the cluster's network.",
      }),
    ),
    peeringName: Type.Optional(
      Type.String({
        description: 'Output only. The peering name in the customer VPC used by this cluster.',
      }),
    ),
    privateEndpoint: Type.Optional(
      Type.String({
        description: "Output only. The internal IP address of this cluster's master endpoint.",
      }),
    ),
    privateEndpointSubnetwork: Type.Optional(
      Type.String({
        description:
          "Subnet to provision the master's private endpoint during cluster creation. Specified in projects/*/regions/*/subnetworks/* format.",
      }),
    ),
    publicEndpoint: Type.Optional(
      Type.String({
        description: "Output only. The external IP address of this cluster's master endpoint.",
      }),
    ),
  },
  { ref: 'PrivateClusterConfig', description: 'Configuration options for private clusters.' },
)

export type PrivateClusterConfig = Static<typeof PrivateClusterConfigSchema>

export const WorkloadConfigSchema = Type.Object(
  {
    auditMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('MODE_UNSPECIFIED'),
          Type.Literal('DISABLED'),
          Type.Literal('BASIC'),
          Type.Literal('BASELINE'),
          Type.Literal('RESTRICTED'),
        ],
        { description: "Sets which mode of auditing should be used for the cluster's workloads." },
      ),
    ),
  },
  {
    ref: 'WorkloadConfig',
    description:
      'WorkloadConfig defines the flags to enable or disable the workload configurations for the cluster.',
  },
)

export type WorkloadConfig = Static<typeof WorkloadConfigSchema>

export const ProtectConfigSchema = Type.Object(
  {
    workloadConfig: Type.Optional(WorkloadConfigSchema),
    workloadVulnerabilityMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('WORKLOAD_VULNERABILITY_MODE_UNSPECIFIED'),
          Type.Literal('DISABLED'),
          Type.Literal('BASIC'),
        ],
        {
          description:
            'Sets which mode to use for Protect workload vulnerability scanning feature.',
        },
      ),
    ),
  },
  {
    ref: 'ProtectConfig',
    description:
      'ProtectConfig defines the flags needed to enable/disable features for the Protect API.',
  },
)

export type ProtectConfig = Static<typeof ProtectConfigSchema>

export const ReleaseChannelSchema = Type.Object(
  {
    channel: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('RAPID'),
          Type.Literal('REGULAR'),
          Type.Literal('STABLE'),
        ],
        { description: 'channel specifies which release channel the cluster is subscribed to.' },
      ),
    ),
  },
  {
    ref: 'ReleaseChannel',
    description:
      'ReleaseChannel indicates which release channel a cluster is subscribed to. Release channels are arranged in order of risk. When a cluster is subscribed to a release channel, Google maintains both the master version and the node version. Node auto-upgrade defaults to true and cannot be disabled.',
  },
)

export type ReleaseChannel = Static<typeof ReleaseChannelSchema>

export const ConsumptionMeteringConfigSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Boolean({
        description:
          'Whether to enable consumption metering for this cluster. If enabled, a second BigQuery table will be created to hold resource consumption records.',
      }),
    ),
  },
  {
    ref: 'ConsumptionMeteringConfig',
    description: 'Parameters for controlling consumption metering.',
  },
)

export type ConsumptionMeteringConfig = Static<typeof ConsumptionMeteringConfigSchema>

export const ResourceUsageExportConfigSchema = Type.Object(
  {
    bigqueryDestination: Type.Optional(BigQueryDestinationSchema),
    consumptionMeteringConfig: Type.Optional(ConsumptionMeteringConfigSchema),
    enableNetworkEgressMetering: Type.Optional(
      Type.Boolean({
        description:
          'Whether to enable network egress metering for this cluster. If enabled, a daemonset will be created in the cluster to meter network egress traffic.',
      }),
    ),
  },
  {
    ref: 'ResourceUsageExportConfig',
    description: 'Configuration for exporting cluster resource usages.',
  },
)

export type ResourceUsageExportConfig = Static<typeof ResourceUsageExportConfigSchema>

export const SecurityPostureConfigSchema = Type.Object(
  {
    mode: Type.Optional(
      Type.Union(
        [Type.Literal('MODE_UNSPECIFIED'), Type.Literal('DISABLED'), Type.Literal('BASIC')],
        { description: 'Sets which mode to use for Security Posture features.' },
      ),
    ),
    vulnerabilityMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('VULNERABILITY_MODE_UNSPECIFIED'),
          Type.Literal('VULNERABILITY_DISABLED'),
          Type.Literal('VULNERABILITY_BASIC'),
          Type.Literal('VULNERABILITY_ENTERPRISE'),
        ],
        { description: 'Sets which mode to use for vulnerability scanning.' },
      ),
    ),
  },
  {
    ref: 'SecurityPostureConfig',
    description:
      'SecurityPostureConfig defines the flags needed to enable/disable features for the Security Posture API.',
  },
)

export type SecurityPostureConfig = Static<typeof SecurityPostureConfigSchema>

export const ShieldedNodesSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Boolean({
        description: 'Whether Shielded Nodes features are enabled on all nodes in this cluster.',
      }),
    ),
  },
  { ref: 'ShieldedNodes', description: 'Configuration of Shielded Nodes feature.' },
)

export type ShieldedNodes = Static<typeof ShieldedNodesSchema>

export const TpuConfigSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Boolean({ description: 'Whether Cloud TPU integration is enabled or not.' }),
    ),
    ipv4CidrBlock: Type.Optional(
      Type.String({ description: 'IPv4 CIDR block reserved for Cloud TPU in the VPC.' }),
    ),
    useServiceNetworking: Type.Optional(
      Type.Boolean({ description: 'Whether to use service networking for Cloud TPU or not.' }),
    ),
  },
  { ref: 'TpuConfig', description: 'Configuration for Cloud TPU.' },
)

export type TpuConfig = Static<typeof TpuConfigSchema>

export const VerticalPodAutoscalingSchema = Type.Object(
  { enabled: Type.Optional(Type.Boolean({ description: 'Enables vertical pod autoscaling.' })) },
  {
    ref: 'VerticalPodAutoscaling',
    description:
      'VerticalPodAutoscaling contains global, per-cluster information required by Vertical Pod Autoscaler to automatically adjust the resources of pods controlled by it.',
  },
)

export type VerticalPodAutoscaling = Static<typeof VerticalPodAutoscalingSchema>

export const WorkloadALTSConfigSchema = Type.Object(
  {
    enableAlts: Type.Optional(
      Type.Boolean({
        description:
          'enable_alts controls whether the alts handshaker should be enabled or not for direct-path. Requires Workload Identity (workload_pool must be non-empty).',
      }),
    ),
  },
  {
    ref: 'WorkloadALTSConfig',
    description: 'Configuration for direct-path (via ALTS) with workload identity.',
  },
)

export type WorkloadALTSConfig = Static<typeof WorkloadALTSConfigSchema>

export const WorkloadCertificatesSchema = Type.Object(
  {
    enableCertificates: Type.Optional(
      Type.Boolean({
        description:
          'enable_certificates controls issuance of workload mTLS certificates. If set, the GKE Workload Identity Certificates controller and node agent will be deployed in the cluster, which can then be configured by creating a WorkloadCertificateConfig Custom Resource. Requires Workload Identity (workload_pool must be non-empty).',
      }),
    ),
  },
  {
    ref: 'WorkloadCertificates',
    description: 'Configuration for issuance of mTLS keys and certificates to Kubernetes pods.',
  },
)

export type WorkloadCertificates = Static<typeof WorkloadCertificatesSchema>

export const WorkloadIdentityConfigSchema = Type.Object(
  {
    identityNamespace: Type.Optional(
      Type.String({
        description: 'IAM Identity Namespace to attach all Kubernetes Service Accounts to.',
        deprecated: true,
      }),
    ),
    identityProvider: Type.Optional(
      Type.String({ description: 'identity provider is the third party identity provider.' }),
    ),
    workloadPool: Type.Optional(
      Type.String({
        description: 'The workload pool to attach all Kubernetes service accounts to.',
      }),
    ),
  },
  {
    ref: 'WorkloadIdentityConfig',
    description: 'Configuration for the use of Kubernetes Service Accounts in GCP IAM policies.',
  },
)

export type WorkloadIdentityConfig = Static<typeof WorkloadIdentityConfigSchema>

export const ClusterSchema = Type.Object(
  {
    addonsConfig: Type.Optional(AddonsConfigSchema),
    authenticatorGroupsConfig: Type.Optional(AuthenticatorGroupsConfigSchema),
    autopilot: Type.Optional(AutopilotSchema),
    autoscaling: Type.Optional(ClusterAutoscalingSchema),
    binaryAuthorization: Type.Optional(BinaryAuthorizationSchema),
    clusterIpv4Cidr: Type.Optional(
      Type.String({
        description:
          'The IP address range of the container pods in this cluster, in [CIDR](http://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing) notation (e.g. `10.96.0.0/14`). Leave blank to have one automatically chosen or specify a `/14` block in `10.0.0.0/8`.',
      }),
    ),
    clusterTelemetry: Type.Optional(ClusterTelemetrySchema),
    conditions: Type.Optional(
      Type.Array(StatusConditionSchema, {
        description: 'Which conditions caused the current cluster state.',
      }),
    ),
    confidentialNodes: Type.Optional(ConfidentialNodesSchema),
    costManagementConfig: Type.Optional(CostManagementConfigSchema),
    createTime: Type.Optional(
      Type.String({
        description:
          '[Output only] The time the cluster was created, in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.',
      }),
    ),
    currentMasterVersion: Type.Optional(
      Type.String({
        description: '[Output only] The current software version of the master endpoint.',
      }),
    ),
    currentNodeCount: Type.Optional(
      Type.Integer({
        description:
          '[Output only] The number of nodes currently in the cluster. Deprecated. Call Kubernetes API directly to retrieve node information.',
        deprecated: true,
      }),
    ),
    currentNodeVersion: Type.Optional(
      Type.String({
        description:
          "[Output only] Deprecated, use [NodePool.version](https://cloud.google.com/kubernetes-engine/docs/reference/rest/v1beta1/projects.locations.clusters.nodePools) instead. The current version of the node software components. If they are currently at multiple versions because they're in the process of being upgraded, this reflects the minimum version of all nodes.",
        deprecated: true,
      }),
    ),
    databaseEncryption: Type.Optional(DatabaseEncryptionSchema),
    defaultMaxPodsConstraint: Type.Optional(MaxPodsConstraintSchema),
    description: Type.Optional(
      Type.String({ description: 'An optional description of this cluster.' }),
    ),
    enableK8sBetaApis: Type.Optional(K8sBetaAPIConfigSchema),
    enableKubernetesAlpha: Type.Optional(
      Type.Boolean({
        description:
          'Kubernetes alpha features are enabled on this cluster. This includes alpha API groups (e.g. v1beta1) and features that may not be production ready in the kubernetes version of the master and nodes. The cluster has no SLA for uptime and master/node upgrades are disabled. Alpha enabled clusters are automatically deleted thirty days after creation.',
      }),
    ),
    enableTpu: Type.Optional(
      Type.Boolean({
        description:
          'Enable the ability to use Cloud TPUs in this cluster. This field is deprecated, use tpu_config.enabled instead.',
      }),
    ),
    endpoint: Type.Optional(
      Type.String({
        description:
          "[Output only] The IP address of this cluster's master endpoint. The endpoint can be accessed from the internet at `https://username:password@endpoint/`. See the `masterAuth` property of this resource for username and password information.",
      }),
    ),
    enterpriseConfig: Type.Optional(EnterpriseConfigSchema),
    etag: Type.Optional(
      Type.String({
        description:
          'This checksum is computed by the server based on the value of cluster fields, and may be sent on update requests to ensure the client has an up-to-date value before proceeding.',
      }),
    ),
    expireTime: Type.Optional(
      Type.String({
        description:
          '[Output only] The time the cluster will be automatically deleted in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.',
      }),
    ),
    fleet: Type.Optional(FleetSchema),
    id: Type.Optional(
      Type.String({ description: 'Output only. Unique id for the cluster.', readOnly: true }),
    ),
    identityServiceConfig: Type.Optional(IdentityServiceConfigSchema),
    initialClusterVersion: Type.Optional(
      Type.String({
        description:
          'The initial Kubernetes version for this cluster. Valid versions are those found in validMasterVersions returned by getServerConfig. The version can be upgraded over time; such upgrades are reflected in currentMasterVersion and currentNodeVersion. Users may specify either explicit versions offered by Kubernetes Engine or version aliases, which have the following behavior: - "latest": picks the highest valid Kubernetes version - "1.X": picks the highest valid patch+gke.N patch in the 1.X version - "1.X.Y": picks the highest valid gke.N patch in the 1.X.Y version - "1.X.Y-gke.N": picks an explicit Kubernetes version - "","-": picks the default Kubernetes version',
      }),
    ),
    initialNodeCount: Type.Optional(
      Type.Integer({
        description:
          'The number of nodes to create in this cluster. You must ensure that your Compute Engine [resource quota](https://cloud.google.com/compute/quotas) is sufficient for this number of instances. You must also have available firewall and routes quota. For requests, this field should only be used in lieu of a "node_pool" object, since this configuration (along with the "node_config") will be used to create a "NodePool" object with an auto-generated name. Do not use this and a node_pool at the same time. This field is deprecated, use node_pool.initial_node_count instead.',
        deprecated: true,
      }),
    ),
    instanceGroupUrls: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Deprecated. Use node_pools.instance_group_urls.',
        deprecated: true,
      }),
    ),
    ipAllocationPolicy: Type.Optional(IPAllocationPolicySchema),
    labelFingerprint: Type.Optional(
      Type.String({ description: 'The fingerprint of the set of labels for this cluster.' }),
    ),
    legacyAbac: Type.Optional(LegacyAbacSchema),
    location: Type.Optional(
      Type.String({
        description:
          '[Output only] The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/regions-zones/regions-zones#available) or [region](https://cloud.google.com/compute/docs/regions-zones/regions-zones#available) in which the cluster resides.',
      }),
    ),
    locations: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "The list of Google Compute Engine [zones](https://cloud.google.com/compute/docs/zones#available) in which the cluster's nodes should be located. This field provides a default value if [NodePool.Locations](https://cloud.google.com/kubernetes-engine/docs/reference/rest/v1/projects.locations.clusters.nodePools#NodePool.FIELDS.locations) are not specified during node pool creation. Warning: changing cluster locations will update the [NodePool.Locations](https://cloud.google.com/kubernetes-engine/docs/reference/rest/v1/projects.locations.clusters.nodePools#NodePool.FIELDS.locations) of all node pools and will result in nodes being added and/or removed.",
      }),
    ),
    loggingConfig: Type.Optional(LoggingConfigSchema),
    loggingService: Type.Optional(
      Type.String({
        description:
          'The logging service the cluster should use to write logs. Currently available options: * `logging.googleapis.com/kubernetes` - The Cloud Logging service with a Kubernetes-native resource model * `logging.googleapis.com` - The legacy Cloud Logging service (no longer available as of GKE 1.15). * `none` - no logs will be exported from the cluster. If left as an empty string,`logging.googleapis.com/kubernetes` will be used for GKE 1.14+ or `logging.googleapis.com` for earlier versions.',
      }),
    ),
    maintenancePolicy: Type.Optional(MaintenancePolicySchema),
    master: Type.Optional(MasterSchema),
    masterAuth: Type.Optional(MasterAuthSchema),
    masterAuthorizedNetworksConfig: Type.Optional(MasterAuthorizedNetworksConfigSchema),
    masterIpv4CidrBlock: Type.Optional(
      Type.String({
        description:
          'The IP prefix in CIDR notation to use for the hosted master network. This prefix will be used for assigning private IP addresses to the master or set of masters, as well as the ILB VIP. This field is deprecated, use private_cluster_config.master_ipv4_cidr_block instead.',
        deprecated: true,
      }),
    ),
    meshCertificates: Type.Optional(MeshCertificatesSchema),
    monitoringConfig: Type.Optional(MonitoringConfigSchema),
    monitoringService: Type.Optional(
      Type.String({
        description:
          'The monitoring service the cluster should use to write metrics. Currently available options: * "monitoring.googleapis.com/kubernetes" - The Cloud Monitoring service with a Kubernetes-native resource model * `monitoring.googleapis.com` - The legacy Cloud Monitoring service (no longer available as of GKE 1.15). * `none` - No metrics will be exported from the cluster. If left as an empty string,`monitoring.googleapis.com/kubernetes` will be used for GKE 1.14+ or `monitoring.googleapis.com` for earlier versions.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name of this cluster. The name must be unique within this project and location (e.g. zone or region), and can be up to 40 characters with the following restrictions: * Lowercase letters, numbers, and hyphens only. * Must start with a letter. * Must end with a number or a letter.',
      }),
    ),
    network: Type.Optional(
      Type.String({
        description:
          'The name of the Google Compute Engine [network](https://cloud.google.com/compute/docs/networks-and-firewalls#networks) to which the cluster is connected. If left unspecified, the `default` network will be used. On output this shows the network ID instead of the name.',
      }),
    ),
    networkConfig: Type.Optional(NetworkConfigSchema),
    networkPolicy: Type.Optional(NetworkPolicySchema),
    nodeConfig: Type.Optional(NodeConfigSchema),
    nodeIpv4CidrSize: Type.Optional(
      Type.Integer({
        description:
          '[Output only] The size of the address space on each node for hosting containers. This is provisioned from within the `container_ipv4_cidr` range. This field will only be set when cluster is in route-based network mode.',
      }),
    ),
    nodePoolAutoConfig: Type.Optional(NodePoolAutoConfigSchema),
    nodePoolDefaults: Type.Optional(NodePoolDefaultsSchema),
    nodePools: Type.Optional(
      Type.Array(NodePoolSchema, {
        description:
          'The node pools associated with this cluster. This field should not be set if "node_config" or "initial_node_count" are specified.',
      }),
    ),
    notificationConfig: Type.Optional(NotificationConfigSchema),
    parentProductConfig: Type.Optional(ParentProductConfigSchema),
    podSecurityPolicyConfig: Type.Optional(PodSecurityPolicyConfigSchema),
    privateCluster: Type.Optional(
      Type.Boolean({
        description:
          'If this is a private cluster setup. Private clusters are clusters that, by default have no external IP addresses on the nodes and where nodes and the master communicate over private IP addresses. This field is deprecated, use private_cluster_config.enable_private_nodes instead.',
        deprecated: true,
      }),
    ),
    privateClusterConfig: Type.Optional(PrivateClusterConfigSchema),
    protectConfig: Type.Optional(ProtectConfigSchema),
    releaseChannel: Type.Optional(ReleaseChannelSchema),
    resourceLabels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'The resource labels for the cluster to use to annotate any related Google Compute Engine resources.',
      }),
    ),
    resourceUsageExportConfig: Type.Optional(ResourceUsageExportConfigSchema),
    securityPostureConfig: Type.Optional(SecurityPostureConfigSchema),
    selfLink: Type.Optional(
      Type.String({ description: '[Output only] Server-defined URL for the resource.' }),
    ),
    servicesIpv4Cidr: Type.Optional(
      Type.String({
        description:
          '[Output only] The IP address range of the Kubernetes services in this cluster, in [CIDR](http://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing) notation (e.g. `1.2.3.4/29`). Service addresses are typically put in the last `/16` from the container CIDR.',
      }),
    ),
    shieldedNodes: Type.Optional(ShieldedNodesSchema),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATUS_UNSPECIFIED'),
          Type.Literal('PROVISIONING'),
          Type.Literal('RUNNING'),
          Type.Literal('RECONCILING'),
          Type.Literal('STOPPING'),
          Type.Literal('ERROR'),
          Type.Literal('DEGRADED'),
        ],
        { description: '[Output only] The current status of this cluster.' },
      ),
    ),
    statusMessage: Type.Optional(
      Type.String({
        description:
          '[Output only] Deprecated. Use conditions instead. Additional information about the current status of this cluster, if available.',
        deprecated: true,
      }),
    ),
    subnetwork: Type.Optional(
      Type.String({
        description:
          'The name of the Google Compute Engine [subnetwork](https://cloud.google.com/compute/docs/subnetworks) to which the cluster is connected. On output this shows the subnetwork ID instead of the name.',
      }),
    ),
    tpuConfig: Type.Optional(TpuConfigSchema),
    tpuIpv4CidrBlock: Type.Optional(
      Type.String({
        description:
          '[Output only] The IP address range of the Cloud TPUs in this cluster, in [CIDR](http://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing) notation (e.g. `1.2.3.4/29`).',
      }),
    ),
    verticalPodAutoscaling: Type.Optional(VerticalPodAutoscalingSchema),
    workloadAltsConfig: Type.Optional(WorkloadALTSConfigSchema),
    workloadCertificates: Type.Optional(WorkloadCertificatesSchema),
    workloadIdentityConfig: Type.Optional(WorkloadIdentityConfigSchema),
    zone: Type.Optional(
      Type.String({
        description:
          '[Output only] The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field is deprecated, use location instead.',
        deprecated: true,
      }),
    ),
  },
  { ref: 'Cluster', description: 'A Google Kubernetes Engine cluster.' },
)

export type Cluster = Static<typeof ClusterSchema>

export const IntraNodeVisibilityConfigSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Boolean({ description: 'Enables intra node visibility for this cluster.' }),
    ),
  },
  {
    ref: 'IntraNodeVisibilityConfig',
    description:
      'IntraNodeVisibilityConfig contains the desired config of the intra-node visibility on this cluster.',
  },
)

export type IntraNodeVisibilityConfig = Static<typeof IntraNodeVisibilityConfigSchema>

export const ILBSubsettingConfigSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Boolean({ description: 'Enables l4 ILB subsetting for this cluster' }),
    ),
  },
  {
    ref: 'ILBSubsettingConfig',
    description:
      'ILBSubsettingConfig contains the desired config of L4 Internal LoadBalancer subsetting on this cluster.',
  },
)

export type ILBSubsettingConfig = Static<typeof ILBSubsettingConfigSchema>

export const ClusterUpdateSchema = Type.Object(
  {
    additionalPodRangesConfig: Type.Optional(AdditionalPodRangesConfigSchema),
    desiredAddonsConfig: Type.Optional(AddonsConfigSchema),
    desiredAuthenticatorGroupsConfig: Type.Optional(AuthenticatorGroupsConfigSchema),
    desiredAutopilotWorkloadPolicyConfig: Type.Optional(WorkloadPolicyConfigSchema),
    desiredBinaryAuthorization: Type.Optional(BinaryAuthorizationSchema),
    desiredClusterAutoscaling: Type.Optional(ClusterAutoscalingSchema),
    desiredClusterTelemetry: Type.Optional(ClusterTelemetrySchema),
    desiredCostManagementConfig: Type.Optional(CostManagementConfigSchema),
    desiredDatabaseEncryption: Type.Optional(DatabaseEncryptionSchema),
    desiredDatapathProvider: Type.Optional(
      Type.Union(
        [
          Type.Literal('DATAPATH_PROVIDER_UNSPECIFIED'),
          Type.Literal('LEGACY_DATAPATH'),
          Type.Literal('ADVANCED_DATAPATH'),
        ],
        { description: 'The desired datapath provider for the cluster.' },
      ),
    ),
    desiredDefaultSnatStatus: Type.Optional(DefaultSnatStatusSchema),
    desiredDnsConfig: Type.Optional(DNSConfigSchema),
    desiredEnableFqdnNetworkPolicy: Type.Optional(
      Type.Boolean({ description: 'Enable/Disable FQDN Network Policy for the cluster.' }),
    ),
    desiredEnablePrivateEndpoint: Type.Optional(
      Type.Boolean({ description: "Enable/Disable private endpoint for the cluster's master." }),
    ),
    desiredFleet: Type.Optional(FleetSchema),
    desiredGatewayApiConfig: Type.Optional(GatewayAPIConfigSchema),
    desiredGcfsConfig: Type.Optional(GcfsConfigSchema),
    desiredHostMaintenancePolicy: Type.Optional(HostMaintenancePolicySchema),
    desiredIdentityServiceConfig: Type.Optional(IdentityServiceConfigSchema),
    desiredImageType: Type.Optional(
      Type.String({
        description:
          'The desired image type for the node pool. NOTE: Set the "desired_node_pool" field as well.',
      }),
    ),
    desiredInTransitEncryptionConfig: Type.Optional(
      Type.Union(
        [
          Type.Literal('IN_TRANSIT_ENCRYPTION_CONFIG_UNSPECIFIED'),
          Type.Literal('IN_TRANSIT_ENCRYPTION_DISABLED'),
          Type.Literal('IN_TRANSIT_ENCRYPTION_INTER_NODE_TRANSPARENT'),
        ],
        { description: 'Specify the details of in-transit encryption.' },
      ),
    ),
    desiredIntraNodeVisibilityConfig: Type.Optional(IntraNodeVisibilityConfigSchema),
    desiredK8sBetaApis: Type.Optional(K8sBetaAPIConfigSchema),
    desiredL4ilbSubsettingConfig: Type.Optional(ILBSubsettingConfigSchema),
    desiredLocations: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "The desired list of Google Compute Engine [zones](https://cloud.google.com/compute/docs/zones#available) in which the cluster's nodes should be located. This list must always include the cluster's primary zone. Warning: changing cluster locations will update the locations of all node pools and will result in nodes being added and/or removed.",
      }),
    ),
    desiredLoggingConfig: Type.Optional(LoggingConfigSchema),
    desiredLoggingService: Type.Optional(
      Type.String({
        description:
          'The logging service the cluster should use to write logs. Currently available options: * `logging.googleapis.com/kubernetes` - The Cloud Logging service with a Kubernetes-native resource model * `logging.googleapis.com` - The legacy Cloud Logging service (no longer available as of GKE 1.15). * `none` - no logs will be exported from the cluster. If left as an empty string,`logging.googleapis.com/kubernetes` will be used for GKE 1.14+ or `logging.googleapis.com` for earlier versions.',
      }),
    ),
    desiredMaster: Type.Optional(MasterSchema),
    desiredMasterAuthorizedNetworksConfig: Type.Optional(MasterAuthorizedNetworksConfigSchema),
    desiredMasterVersion: Type.Optional(
      Type.String({
        description:
          'The Kubernetes version to change the master to. The only valid value is the latest supported version. Users may specify either explicit versions offered by Kubernetes Engine or version aliases, which have the following behavior: - "latest": picks the highest valid Kubernetes version - "1.X": picks the highest valid patch+gke.N patch in the 1.X version - "1.X.Y": picks the highest valid gke.N patch in the 1.X.Y version - "1.X.Y-gke.N": picks an explicit Kubernetes version - "-": picks the default Kubernetes version',
      }),
    ),
    desiredMeshCertificates: Type.Optional(MeshCertificatesSchema),
    desiredMonitoringConfig: Type.Optional(MonitoringConfigSchema),
    desiredMonitoringService: Type.Optional(
      Type.String({
        description:
          'The monitoring service the cluster should use to write metrics. Currently available options: * "monitoring.googleapis.com/kubernetes" - The Cloud Monitoring service with a Kubernetes-native resource model * `monitoring.googleapis.com` - The legacy Cloud Monitoring service (no longer available as of GKE 1.15). * `none` - No metrics will be exported from the cluster. If left as an empty string,`monitoring.googleapis.com/kubernetes` will be used for GKE 1.14+ or `monitoring.googleapis.com` for earlier versions.',
      }),
    ),
    desiredNetworkPerformanceConfig: Type.Optional(ClusterNetworkPerformanceConfigSchema),
    desiredNodePoolAutoConfigNetworkTags: Type.Optional(NetworkTagsSchema),
    desiredNodePoolAutoConfigResourceManagerTags: Type.Optional(ResourceManagerTagsSchema),
    desiredNodePoolAutoscaling: Type.Optional(NodePoolAutoscalingSchema),
    desiredNodePoolId: Type.Optional(
      Type.String({
        description:
          'The node pool to be upgraded. This field is mandatory if "desired_node_version", "desired_image_family", "desired_node_pool_autoscaling", or "desired_workload_metadata_config" is specified and there is more than one node pool on the cluster.',
      }),
    ),
    desiredNodePoolLoggingConfig: Type.Optional(NodePoolLoggingConfigSchema),
    desiredNodeVersion: Type.Optional(
      Type.String({
        description:
          'The Kubernetes version to change the nodes to (typically an upgrade). Users may specify either explicit versions offered by Kubernetes Engine or version aliases, which have the following behavior: - "latest": picks the highest valid Kubernetes version - "1.X": picks the highest valid patch+gke.N patch in the 1.X version - "1.X.Y": picks the highest valid gke.N patch in the 1.X.Y version - "1.X.Y-gke.N": picks an explicit Kubernetes version - "-": picks the Kubernetes master version',
      }),
    ),
    desiredNotificationConfig: Type.Optional(NotificationConfigSchema),
    desiredParentProductConfig: Type.Optional(ParentProductConfigSchema),
    desiredPodSecurityPolicyConfig: Type.Optional(PodSecurityPolicyConfigSchema),
    desiredPrivateClusterConfig: Type.Optional(PrivateClusterConfigSchema),
    desiredPrivateIpv6GoogleAccess: Type.Optional(
      Type.Union(
        [
          Type.Literal('PRIVATE_IPV6_GOOGLE_ACCESS_UNSPECIFIED'),
          Type.Literal('PRIVATE_IPV6_GOOGLE_ACCESS_DISABLED'),
          Type.Literal('PRIVATE_IPV6_GOOGLE_ACCESS_TO_GOOGLE'),
          Type.Literal('PRIVATE_IPV6_GOOGLE_ACCESS_BIDIRECTIONAL'),
        ],
        { description: 'The desired state of IPv6 connectivity to Google Services.' },
      ),
    ),
    desiredProtectConfig: Type.Optional(ProtectConfigSchema),
    desiredReleaseChannel: Type.Optional(ReleaseChannelSchema),
    desiredResourceUsageExportConfig: Type.Optional(ResourceUsageExportConfigSchema),
    desiredSecurityPostureConfig: Type.Optional(SecurityPostureConfigSchema),
    desiredServiceExternalIpsConfig: Type.Optional(ServiceExternalIPsConfigSchema),
    desiredShieldedNodes: Type.Optional(ShieldedNodesSchema),
    desiredStackType: Type.Optional(
      Type.Union(
        [Type.Literal('STACK_TYPE_UNSPECIFIED'), Type.Literal('IPV4'), Type.Literal('IPV4_IPV6')],
        {
          description:
            'The desired stack type of the cluster. If a stack type is provided and does not match the current stack type of the cluster, update will attempt to change the stack type to the new type.',
        },
      ),
    ),
    desiredTpuConfig: Type.Optional(TpuConfigSchema),
    desiredVerticalPodAutoscaling: Type.Optional(VerticalPodAutoscalingSchema),
    desiredWorkloadAltsConfig: Type.Optional(WorkloadALTSConfigSchema),
    desiredWorkloadCertificates: Type.Optional(WorkloadCertificatesSchema),
    desiredWorkloadIdentityConfig: Type.Optional(WorkloadIdentityConfigSchema),
    enableK8sBetaApis: Type.Optional(K8sBetaAPIConfigSchema),
    etag: Type.Optional(
      Type.String({
        description:
          'The current etag of the cluster. If an etag is provided and does not match the current etag of the cluster, update will be blocked and an ABORTED error will be returned.',
      }),
    ),
    removedAdditionalPodRangesConfig: Type.Optional(AdditionalPodRangesConfigSchema),
  },
  {
    ref: 'ClusterUpdate',
    description:
      'ClusterUpdate describes an update to the cluster. Exactly one update can be applied to a cluster with each request, so at most one field can be provided.',
  },
)

export type ClusterUpdate = Static<typeof ClusterUpdateSchema>

export const CompleteIPRotationRequestSchema = Type.Object(
  {
    clusterId: Type.Optional(
      Type.String({
        description:
          'Required. Deprecated. The name of the cluster. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name (project, location, cluster name) of the cluster to complete IP rotation. Specified in the format `projects/*/locations/*/clusters/*`.',
      }),
    ),
    projectId: Type.Optional(
      Type.String({
        description:
          'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
    zone: Type.Optional(
      Type.String({
        description:
          'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
  },
  {
    ref: 'CompleteIPRotationRequest',
    description: 'CompleteIPRotationRequest moves the cluster master back into single-IP mode.',
  },
)

export type CompleteIPRotationRequest = Static<typeof CompleteIPRotationRequestSchema>

export const CompleteNodePoolUpgradeRequestSchema = Type.Object(
  {},
  {
    ref: 'CompleteNodePoolUpgradeRequest',
    description:
      'CompleteNodePoolUpgradeRequest sets the name of target node pool to complete upgrade.',
  },
)

export type CompleteNodePoolUpgradeRequest = Static<typeof CompleteNodePoolUpgradeRequestSchema>

export const CreateClusterRequestSchema = Type.Object(
  {
    cluster: Type.Optional(ClusterSchema),
    parent: Type.Optional(
      Type.String({
        description:
          'The parent (project and location) where the cluster will be created. Specified in the format `projects/*/locations/*`.',
      }),
    ),
    projectId: Type.Optional(
      Type.String({
        description:
          'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the parent field.',
        deprecated: true,
      }),
    ),
    zone: Type.Optional(
      Type.String({
        description:
          'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the parent field.',
        deprecated: true,
      }),
    ),
  },
  { ref: 'CreateClusterRequest', description: 'CreateClusterRequest creates a cluster.' },
)

export type CreateClusterRequest = Static<typeof CreateClusterRequestSchema>

export const CreateNodePoolRequestSchema = Type.Object(
  {
    clusterId: Type.Optional(
      Type.String({
        description:
          'Required. Deprecated. The name of the cluster. This field has been deprecated and replaced by the parent field.',
        deprecated: true,
      }),
    ),
    nodePool: Type.Optional(NodePoolSchema),
    parent: Type.Optional(
      Type.String({
        description:
          'The parent (project, location, cluster name) where the node pool will be created. Specified in the format `projects/*/locations/*/clusters/*`.',
      }),
    ),
    projectId: Type.Optional(
      Type.String({
        description:
          'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the parent field.',
        deprecated: true,
      }),
    ),
    zone: Type.Optional(
      Type.String({
        description:
          'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the parent field.',
        deprecated: true,
      }),
    ),
  },
  {
    ref: 'CreateNodePoolRequest',
    description: 'CreateNodePoolRequest creates a node pool for a cluster.',
  },
)

export type CreateNodePoolRequest = Static<typeof CreateNodePoolRequestSchema>

export const DateSchema = Type.Object(
  {
    day: Type.Optional(
      Type.Integer({
        description:
          "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
      }),
    ),
    month: Type.Optional(
      Type.Integer({
        description:
          'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
      }),
    ),
    year: Type.Optional(
      Type.Integer({
        description:
          'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
      }),
    ),
  },
  {
    ref: 'Date',
    description:
      'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
  },
)

export type Date = Static<typeof DateSchema>

export const EmptySchema = Type.Object(
  {},
  {
    ref: 'Empty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type Empty = Static<typeof EmptySchema>

export const HttpCacheControlResponseHeaderSchema = Type.Object(
  {
    age: Type.Optional(
      Type.String({
        description: '14.6 response cache age, in seconds since the response is generated',
      }),
    ),
    directive: Type.Optional(Type.String({ description: '14.9 request and response directives' })),
    expires: Type.Optional(
      Type.String({ description: '14.21 response cache expires, in RFC 1123 date format' }),
    ),
  },
  { ref: 'HttpCacheControlResponseHeader', description: 'RFC-2616: cache control support' },
)

export type HttpCacheControlResponseHeader = Static<typeof HttpCacheControlResponseHeaderSchema>

export const JwkSchema = Type.Object(
  {
    alg: Type.Optional(Type.String({ description: 'Algorithm.' })),
    crv: Type.Optional(Type.String({ description: 'Used for ECDSA keys.' })),
    e: Type.Optional(Type.String({ description: 'Used for RSA keys.' })),
    kid: Type.Optional(Type.String({ description: 'Key ID.' })),
    kty: Type.Optional(Type.String({ description: 'Key Type.' })),
    n: Type.Optional(Type.String({ description: 'Used for RSA keys.' })),
    use: Type.Optional(Type.String({ description: 'Permitted uses for the public keys.' })),
    x: Type.Optional(Type.String({ description: 'Used for ECDSA keys.' })),
    y: Type.Optional(Type.String({ description: 'Used for ECDSA keys.' })),
  },
  { ref: 'Jwk', description: 'Jwk is a JSON Web Key as specified in RFC 7517' },
)

export type Jwk = Static<typeof JwkSchema>

export const GetJSONWebKeysResponseSchema = Type.Object(
  {
    cacheHeader: Type.Optional(HttpCacheControlResponseHeaderSchema),
    keys: Type.Optional(
      Type.Array(JwkSchema, {
        description: 'The public component of the keys used by the cluster to sign token requests.',
      }),
    ),
  },
  {
    ref: 'GetJSONWebKeysResponse',
    description: 'GetJSONWebKeysResponse is a valid JSON Web Key Set as specififed in rfc 7517',
  },
)

export type GetJSONWebKeysResponse = Static<typeof GetJSONWebKeysResponseSchema>

export const GetOpenIDConfigResponseSchema = Type.Object(
  {
    cacheHeader: Type.Optional(HttpCacheControlResponseHeaderSchema),
    claims_supported: Type.Optional(
      Type.Array(Type.String(), { description: 'Supported claims.' }),
    ),
    grant_types: Type.Optional(
      Type.Array(Type.String(), { description: 'Supported grant types.' }),
    ),
    id_token_signing_alg_values_supported: Type.Optional(
      Type.Array(Type.String(), { description: 'supported ID Token signing Algorithms.' }),
    ),
    issuer: Type.Optional(Type.String({ description: 'OIDC Issuer.' })),
    jwks_uri: Type.Optional(Type.String({ description: 'JSON Web Key uri.' })),
    response_types_supported: Type.Optional(
      Type.Array(Type.String(), { description: 'Supported response types.' }),
    ),
    subject_types_supported: Type.Optional(
      Type.Array(Type.String(), { description: 'Supported subject types.' }),
    ),
  },
  {
    ref: 'GetOpenIDConfigResponse',
    description:
      'GetOpenIDConfigResponse is an OIDC discovery document for the cluster. See the OpenID Connect Discovery 1.0 specification for details.',
  },
)

export type GetOpenIDConfigResponse = Static<typeof GetOpenIDConfigResponseSchema>

export const ListClustersResponseSchema = Type.Object(
  {
    clusters: Type.Optional(
      Type.Array(ClusterSchema, {
        description: 'A list of clusters in the project in the specified zone, or across all ones.',
      }),
    ),
    missingZones: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'If any zones are listed here, the list of clusters returned may be missing those zones.',
      }),
    ),
  },
  {
    ref: 'ListClustersResponse',
    description: 'ListClustersResponse is the result of ListClustersRequest.',
  },
)

export type ListClustersResponse = Static<typeof ListClustersResponseSchema>

export const LocationSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'Contains the name of the resource requested. Specified in the format `projects/*/locations/*`.',
      }),
    ),
    recommended: Type.Optional(
      Type.Boolean({
        description: 'Whether the location is recommended for GKE cluster scheduling.',
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [Type.Literal('LOCATION_TYPE_UNSPECIFIED'), Type.Literal('ZONE'), Type.Literal('REGION')],
        { description: 'Contains the type of location this Location is for. Regional or Zonal.' },
      ),
    ),
  },
  {
    ref: 'Location',
    description:
      'Location returns the location name, and if the location is recommended for GKE cluster scheduling.',
  },
)

export type Location = Static<typeof LocationSchema>

export const ListLocationsResponseSchema = Type.Object(
  {
    locations: Type.Optional(
      Type.Array(LocationSchema, { description: 'A full list of GKE locations.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Only return ListLocationsResponse that occur after the page_token. This value should be populated from the ListLocationsResponse.next_page_token if that response token was set (which happens when listing more Locations than fit in a single ListLocationsResponse).',
      }),
    ),
  },
  {
    ref: 'ListLocationsResponse',
    description:
      'ListLocationsResponse returns the list of all GKE locations and their recommendation state.',
  },
)

export type ListLocationsResponse = Static<typeof ListLocationsResponseSchema>

export const ListNodePoolsResponseSchema = Type.Object(
  {
    nodePools: Type.Optional(
      Type.Array(NodePoolSchema, { description: 'A list of node pools for a cluster.' }),
    ),
  },
  {
    ref: 'ListNodePoolsResponse',
    description: 'ListNodePoolsResponse is the result of ListNodePoolsRequest.',
  },
)

export type ListNodePoolsResponse = Static<typeof ListNodePoolsResponseSchema>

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
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export type Status = Static<typeof StatusSchema>

export const MetricSchema = Type.Object(
  {
    doubleValue: Type.Optional(
      Type.Number({ description: 'For metrics with floating point value.' }),
    ),
    intValue: Type.Optional(Type.String({ description: 'For metrics with integer value.' })),
    name: Type.Optional(
      Type.String({ description: 'Required. Metric name, e.g., "nodes total", "percent done".' }),
    ),
    stringValue: Type.Optional(
      Type.String({
        description: 'For metrics with custom values (ratios, visual progress, etc.).',
      }),
    ),
  },
  { ref: 'Metric', description: 'Progress metric is (string, int|float|string) pair.' },
)

export type Metric = Static<typeof MetricSchema>

export const OperationProgressSchema = Type.Cyclic(
  {
    OperationProgressSchema: Type.Object(
      {
        metrics: Type.Optional(
          Type.Array(MetricSchema, {
            description:
              'Progress metric bundle, for example: metrics: [{name: "nodes done", int_value: 15}, {name: "nodes total", int_value: 32}] or metrics: [{name: "progress", double_value: 0.56}, {name: "progress scale", double_value: 1.0}]',
          }),
        ),
        name: Type.Optional(
          Type.String({
            description:
              'A non-parameterized string describing an operation stage. Unset for single-stage operations.',
          }),
        ),
        stages: Type.Optional(
          Type.Array(Type.Ref('OperationProgressSchema'), {
            description: 'Substages of an operation or a stage.',
          }),
        ),
        status: Type.Optional(
          Type.Union(
            [
              Type.Literal('STATUS_UNSPECIFIED'),
              Type.Literal('PENDING'),
              Type.Literal('RUNNING'),
              Type.Literal('DONE'),
              Type.Literal('ABORTING'),
            ],
            { description: 'Status of an operation stage. Unset for single-stage operations.' },
          ),
        ),
      },
      { description: 'Information about operation (or operation stage) progress.' },
    ),
  },
  'OperationProgressSchema',
  { ref: 'OperationProgress' },
)

export type OperationProgress = Static<typeof OperationProgressSchema>

export const OperationSchema = Type.Object(
  {
    clusterConditions: Type.Optional(
      Type.Array(StatusConditionSchema, {
        description:
          'Which conditions caused the current cluster state. Deprecated. Use field error instead.',
        deprecated: true,
      }),
    ),
    detail: Type.Optional(
      Type.String({ description: 'Detailed operation progress, if available.' }),
    ),
    endTime: Type.Optional(
      Type.String({
        description:
          '[Output only] The time the operation completed, in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.',
      }),
    ),
    error: Type.Optional(StatusSchema),
    location: Type.Optional(
      Type.String({
        description:
          '[Output only] The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/regions-zones/regions-zones#available) or [region](https://cloud.google.com/compute/docs/regions-zones/regions-zones#available) in which the cluster resides.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The server-assigned ID for the operation.' })),
    nodepoolConditions: Type.Optional(
      Type.Array(StatusConditionSchema, {
        description:
          'Which conditions caused the current node pool state. Deprecated. Use field error instead.',
        deprecated: true,
      }),
    ),
    operationType: Type.Optional(
      Type.Union(
        [
          Type.Literal('TYPE_UNSPECIFIED'),
          Type.Literal('CREATE_CLUSTER'),
          Type.Literal('DELETE_CLUSTER'),
          Type.Literal('UPGRADE_MASTER'),
          Type.Literal('UPGRADE_NODES'),
          Type.Literal('REPAIR_CLUSTER'),
          Type.Literal('UPDATE_CLUSTER'),
          Type.Literal('CREATE_NODE_POOL'),
          Type.Literal('DELETE_NODE_POOL'),
          Type.Literal('SET_NODE_POOL_MANAGEMENT'),
          Type.Literal('AUTO_REPAIR_NODES'),
          Type.Literal('AUTO_UPGRADE_NODES'),
          Type.Literal('SET_LABELS'),
          Type.Literal('SET_MASTER_AUTH'),
          Type.Literal('SET_NODE_POOL_SIZE'),
          Type.Literal('SET_NETWORK_POLICY'),
          Type.Literal('SET_MAINTENANCE_POLICY'),
          Type.Literal('RESIZE_CLUSTER'),
          Type.Literal('FLEET_FEATURE_UPGRADE'),
        ],
        { description: 'The operation type.' },
      ),
    ),
    progress: Type.Optional(OperationProgressSchema),
    selfLink: Type.Optional(
      Type.String({
        description:
          'Server-defined URI for the operation. Example: `https://container.googleapis.com/v1alpha1/projects/123/locations/us-central1/operations/operation-123`.',
      }),
    ),
    startTime: Type.Optional(
      Type.String({
        description:
          '[Output only] The time the operation started, in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.',
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATUS_UNSPECIFIED'),
          Type.Literal('PENDING'),
          Type.Literal('RUNNING'),
          Type.Literal('DONE'),
          Type.Literal('ABORTING'),
        ],
        { description: 'The current status of the operation.' },
      ),
    ),
    statusMessage: Type.Optional(
      Type.String({
        description:
          'Output only. If an error has occurred, a textual description of the error. Deprecated. Use field error instead.',
        deprecated: true,
        readOnly: true,
      }),
    ),
    targetLink: Type.Optional(
      Type.String({
        description:
          'Server-defined URI for the target of the operation. The format of this is a URI to the resource being modified (such as a cluster, node pool, or node). For node pool repairs, there may be multiple nodes being repaired, but only one will be the target. Examples: - ## `https://container.googleapis.com/v1/projects/123/locations/us-central1/clusters/my-cluster` ## `https://container.googleapis.com/v1/projects/123/zones/us-central1-c/clusters/my-cluster/nodePools/my-np` `https://container.googleapis.com/v1/projects/123/zones/us-central1-c/clusters/my-cluster/nodePools/my-np/node/my-node`',
      }),
    ),
    zone: Type.Optional(
      Type.String({
        description:
          'The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the operation is taking place. This field is deprecated, use location instead.',
        deprecated: true,
      }),
    ),
  },
  {
    ref: 'Operation',
    description:
      'This operation resource represents operations that may have happened or are happening on the cluster. All fields are output only.',
  },
)

export type Operation = Static<typeof OperationSchema>

export const ListOperationsResponseSchema = Type.Object(
  {
    missingZones: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'If any zones are listed here, the list of operations returned may be missing the operations from those zones.',
      }),
    ),
    operations: Type.Optional(
      Type.Array(OperationSchema, {
        description: 'A list of operations in the project in the specified zone.',
      }),
    ),
  },
  {
    ref: 'ListOperationsResponse',
    description: 'ListOperationsResponse is the result of ListOperationsRequest.',
  },
)

export type ListOperationsResponse = Static<typeof ListOperationsResponseSchema>

export const UsableSubnetworkSecondaryRangeSchema = Type.Object(
  {
    ipCidrRange: Type.Optional(
      Type.String({
        description: 'The range of IP addresses belonging to this subnetwork secondary range.',
      }),
    ),
    rangeName: Type.Optional(
      Type.String({
        description:
          'The name associated with this subnetwork secondary range, used when adding an alias IP range to a VM instance.',
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('UNUSED'),
          Type.Literal('IN_USE_SERVICE'),
          Type.Literal('IN_USE_SHAREABLE_POD'),
          Type.Literal('IN_USE_MANAGED_POD'),
        ],
        {
          description: 'This field is to determine the status of the secondary range programmably.',
        },
      ),
    ),
  },
  {
    ref: 'UsableSubnetworkSecondaryRange',
    description: 'Secondary IP range of a usable subnetwork.',
  },
)

export type UsableSubnetworkSecondaryRange = Static<typeof UsableSubnetworkSecondaryRangeSchema>

export const UsableSubnetworkSchema = Type.Object(
  {
    ipCidrRange: Type.Optional(
      Type.String({
        description: 'The range of internal addresses that are owned by this subnetwork.',
      }),
    ),
    network: Type.Optional(
      Type.String({
        description: 'Network Name. Example: projects/my-project/global/networks/my-network',
      }),
    ),
    secondaryIpRanges: Type.Optional(
      Type.Array(UsableSubnetworkSecondaryRangeSchema, { description: 'Secondary IP ranges.' }),
    ),
    statusMessage: Type.Optional(
      Type.String({
        description:
          'A human readable status message representing the reasons for cases where the caller cannot use the secondary ranges under the subnet. For example if the secondary_ip_ranges is empty due to a permission issue, an insufficient permission message will be given by status_message.',
      }),
    ),
    subnetwork: Type.Optional(
      Type.String({
        description:
          'Subnetwork Name. Example: projects/my-project/regions/us-central1/subnetworks/my-subnet',
      }),
    ),
  },
  {
    ref: 'UsableSubnetwork',
    description:
      'UsableSubnetwork resource returns the subnetwork name, its associated network and the primary CIDR range.',
  },
)

export type UsableSubnetwork = Static<typeof UsableSubnetworkSchema>

export const ListUsableSubnetworksResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'This token allows you to get the next page of results for list requests. If the number of results is larger than `page_size`, use the `next_page_token` as a value for the query parameter `page_token` in the next request. The value will become empty when there are no more pages.',
      }),
    ),
    subnetworks: Type.Optional(
      Type.Array(UsableSubnetworkSchema, {
        description: 'A list of usable subnetworks in the specified network project.',
      }),
    ),
  },
  {
    ref: 'ListUsableSubnetworksResponse',
    description: 'ListUsableSubnetworksResponse is the response of ListUsableSubnetworksRequest.',
  },
)

export type ListUsableSubnetworksResponse = Static<typeof ListUsableSubnetworksResponseSchema>

export const NodeLabelsSchema = Type.Object(
  {
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Map of node label keys and node label values.',
      }),
    ),
  },
  {
    ref: 'NodeLabels',
    description:
      'Collection of node-level [Kubernetes labels](https://kubernetes.io/docs/concepts/overview/working-with-objects/labels).',
  },
)

export type NodeLabels = Static<typeof NodeLabelsSchema>

export const NodeTaintsSchema = Type.Object(
  { taints: Type.Optional(Type.Array(NodeTaintSchema, { description: 'List of node taints.' })) },
  {
    ref: 'NodeTaints',
    description:
      'Collection of Kubernetes [node taints](https://kubernetes.io/docs/concepts/configuration/taint-and-toleration).',
  },
)

export type NodeTaints = Static<typeof NodeTaintsSchema>

export const ReleaseChannelConfigSchema = Type.Object(
  {
    availableVersions: Type.Optional(
      Type.Array(AvailableVersionSchema, {
        description:
          'Deprecated. This field has been deprecated and replaced with the valid_versions field.',
        deprecated: true,
      }),
    ),
    channel: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('RAPID'),
          Type.Literal('REGULAR'),
          Type.Literal('STABLE'),
        ],
        { description: 'The release channel this configuration applies to.' },
      ),
    ),
    defaultVersion: Type.Optional(
      Type.String({
        description: 'The default version for newly created clusters on the channel.',
      }),
    ),
    validVersions: Type.Optional(
      Type.Array(Type.String(), { description: 'List of valid versions for the channel.' }),
    ),
  },
  {
    ref: 'ReleaseChannelConfig',
    description: 'ReleaseChannelConfig exposes configuration for a release channel.',
  },
)

export type ReleaseChannelConfig = Static<typeof ReleaseChannelConfigSchema>

export const ResourceLabelsSchema = Type.Object(
  {
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Map of node label keys and node label values.',
      }),
    ),
  },
  {
    ref: 'ResourceLabels',
    description:
      'Collection of [GCP labels](https://cloud.google.com/resource-manager/docs/creating-managing-labels).',
  },
)

export type ResourceLabels = Static<typeof ResourceLabelsSchema>

export const RollbackNodePoolUpgradeRequestSchema = Type.Object(
  {
    clusterId: Type.Optional(
      Type.String({
        description:
          'Required. Deprecated. The name of the cluster to rollback. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name (project, location, cluster, node pool id) of the node poll to rollback upgrade. Specified in the format `projects/*/locations/*/clusters/*/nodePools/*`.',
      }),
    ),
    nodePoolId: Type.Optional(
      Type.String({
        description:
          'Required. Deprecated. The name of the node pool to rollback. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
    projectId: Type.Optional(
      Type.String({
        description:
          'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
    respectPdb: Type.Optional(
      Type.Boolean({
        description:
          'Option for rollback to ignore the PodDisruptionBudget. Default value is false.',
      }),
    ),
    zone: Type.Optional(
      Type.String({
        description:
          'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
  },
  {
    ref: 'RollbackNodePoolUpgradeRequest',
    description:
      'RollbackNodePoolUpgradeRequest rollbacks the previously Aborted or Failed NodePool upgrade. This will be an no-op if the last upgrade successfully completed.',
  },
)

export type RollbackNodePoolUpgradeRequest = Static<typeof RollbackNodePoolUpgradeRequestSchema>

export const SecurityBulletinEventSchema = Type.Object(
  {
    affectedSupportedMinors: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The GKE minor versions affected by this vulnerability.',
      }),
    ),
    briefDescription: Type.Optional(
      Type.String({
        description:
          'A brief description of the bulletin. See the bulletin pointed to by the bulletin_uri field for an expanded description.',
      }),
    ),
    bulletinId: Type.Optional(
      Type.String({ description: 'The ID of the bulletin corresponding to the vulnerability.' }),
    ),
    bulletinUri: Type.Optional(
      Type.String({
        description: 'The URI link to the bulletin on the website for more information.',
      }),
    ),
    cveIds: Type.Optional(
      Type.Array(Type.String(), { description: 'The CVEs associated with this bulletin.' }),
    ),
    manualStepsRequired: Type.Optional(
      Type.Boolean({
        description:
          'If this field is specified, it means there are manual steps that the user must take to make their clusters safe.',
      }),
    ),
    patchedVersions: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The GKE versions where this vulnerability is patched.',
      }),
    ),
    resourceTypeAffected: Type.Optional(
      Type.String({
        description:
          'The resource type (node/control plane) that has the vulnerability. Multiple notifications (1 notification per resource type) will be sent for a vulnerability that affects > 1 resource type.',
      }),
    ),
    severity: Type.Optional(
      Type.String({ description: 'The severity of this bulletin as it relates to GKE.' }),
    ),
    suggestedUpgradeTarget: Type.Optional(
      Type.String({
        description:
          "This represents a version selected from the patched_versions field that the cluster receiving this notification should most likely want to upgrade to based on its current version. Note that if this notification is being received by a given cluster, it means that this version is currently available as an upgrade target in that cluster's location.",
      }),
    ),
  },
  {
    ref: 'SecurityBulletinEvent',
    description:
      'SecurityBulletinEvent is a notification sent to customers when a security bulletin has been posted that they are vulnerable to.',
  },
)

export type SecurityBulletinEvent = Static<typeof SecurityBulletinEventSchema>

export const WindowsVersionSchema = Type.Object(
  {
    imageType: Type.Optional(Type.String({ description: 'Windows server image type' })),
    osVersion: Type.Optional(Type.String({ description: 'Windows server build number' })),
    supportEndDate: Type.Optional(DateSchema),
  },
  { ref: 'WindowsVersion', description: 'Windows server version.' },
)

export type WindowsVersion = Static<typeof WindowsVersionSchema>

export const WindowsVersionsSchema = Type.Object(
  {
    windowsVersions: Type.Optional(
      Type.Array(WindowsVersionSchema, { description: 'List of Windows server versions.' }),
    ),
  },
  { ref: 'WindowsVersions', description: 'Windows server versions.' },
)

export type WindowsVersions = Static<typeof WindowsVersionsSchema>

export const ServerConfigSchema = Type.Object(
  {
    channels: Type.Optional(
      Type.Array(ReleaseChannelConfigSchema, {
        description: 'List of release channel configurations.',
      }),
    ),
    defaultClusterVersion: Type.Optional(
      Type.String({ description: 'Version of Kubernetes the service deploys by default.' }),
    ),
    defaultImageType: Type.Optional(Type.String({ description: 'Default image type.' })),
    validImageTypes: Type.Optional(
      Type.Array(Type.String(), { description: 'List of valid image types.' }),
    ),
    validMasterVersions: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of valid master versions, in descending order.',
      }),
    ),
    validNodeVersions: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of valid node upgrade target versions, in descending order.',
      }),
    ),
    windowsVersionMaps: Type.Optional(
      Type.Record(Type.String(), WindowsVersionsSchema, {
        description: 'Maps of Kubernetes version and supported Windows server versions.',
      }),
    ),
  },
  { ref: 'ServerConfig', description: 'Kubernetes Engine service configuration.' },
)

export type ServerConfig = Static<typeof ServerConfigSchema>

export const SetAddonsConfigRequestSchema = Type.Object(
  {
    addonsConfig: Type.Optional(AddonsConfigSchema),
    clusterId: Type.Optional(
      Type.String({
        description:
          'Required. Deprecated. The name of the cluster to upgrade. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name (project, location, cluster) of the cluster to set addons. Specified in the format `projects/*/locations/*/clusters/*`.',
      }),
    ),
    projectId: Type.Optional(
      Type.String({
        description:
          'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
    zone: Type.Optional(
      Type.String({
        description:
          'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
  },
  {
    ref: 'SetAddonsConfigRequest',
    description: 'SetAddonsRequest sets the addons associated with the cluster.',
  },
)

export type SetAddonsConfigRequest = Static<typeof SetAddonsConfigRequestSchema>

export const SetLabelsRequestSchema = Type.Object(
  {
    clusterId: Type.Optional(
      Type.String({
        description:
          'Required. Deprecated. The name of the cluster. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
    labelFingerprint: Type.Optional(
      Type.String({
        description:
          'Required. The fingerprint of the previous set of labels for this resource, used to detect conflicts. The fingerprint is initially generated by Kubernetes Engine and changes after every request to modify or update labels. You must always provide an up-to-date fingerprint hash when updating or changing labels. Make a `get()` request to the resource to get the latest fingerprint.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name (project, location, cluster name) of the cluster to set labels. Specified in the format `projects/*/locations/*/clusters/*`.',
      }),
    ),
    projectId: Type.Optional(
      Type.String({
        description:
          'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
    resourceLabels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Required. The labels to set for that cluster.',
      }),
    ),
    zone: Type.Optional(
      Type.String({
        description:
          'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
  },
  {
    ref: 'SetLabelsRequest',
    description:
      'SetLabelsRequest sets the Google Cloud Platform labels on a Google Container Engine cluster, which will in turn set them for Google Compute Engine resources used by that cluster',
  },
)

export type SetLabelsRequest = Static<typeof SetLabelsRequestSchema>

export const SetLegacyAbacRequestSchema = Type.Object(
  {
    clusterId: Type.Optional(
      Type.String({
        description:
          'Required. Deprecated. The name of the cluster to update. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
    enabled: Type.Optional(
      Type.Boolean({
        description: 'Required. Whether ABAC authorization will be enabled in the cluster.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name (project, location, cluster name) of the cluster to set legacy abac. Specified in the format `projects/*/locations/*/clusters/*`.',
      }),
    ),
    projectId: Type.Optional(
      Type.String({
        description:
          'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
    zone: Type.Optional(
      Type.String({
        description:
          'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
  },
  {
    ref: 'SetLegacyAbacRequest',
    description:
      'SetLegacyAbacRequest enables or disables the ABAC authorization mechanism for a cluster.',
  },
)

export type SetLegacyAbacRequest = Static<typeof SetLegacyAbacRequestSchema>

export const SetLocationsRequestSchema = Type.Object(
  {
    clusterId: Type.Optional(
      Type.String({
        description:
          'Required. Deprecated. The name of the cluster to upgrade. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
    locations: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "Required. The desired list of Google Compute Engine [zones](https://cloud.google.com/compute/docs/zones#available) in which the cluster's nodes should be located. Changing the locations a cluster is in will result in nodes being either created or removed from the cluster, depending on whether locations are being added or removed. This list must always include the cluster's primary zone.",
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name (project, location, cluster) of the cluster to set locations. Specified in the format `projects/*/locations/*/clusters/*`.',
      }),
    ),
    projectId: Type.Optional(
      Type.String({
        description:
          'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
    zone: Type.Optional(
      Type.String({
        description:
          'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
  },
  {
    ref: 'SetLocationsRequest',
    description: 'SetLocationsRequest sets the locations of the cluster.',
  },
)

export type SetLocationsRequest = Static<typeof SetLocationsRequestSchema>

export const SetLoggingServiceRequestSchema = Type.Object(
  {
    clusterId: Type.Optional(
      Type.String({
        description:
          'Required. Deprecated. The name of the cluster to upgrade. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
    loggingService: Type.Optional(
      Type.String({
        description:
          'Required. The logging service the cluster should use to write logs. Currently available options: * `logging.googleapis.com/kubernetes` - The Cloud Logging service with a Kubernetes-native resource model * `logging.googleapis.com` - The legacy Cloud Logging service (no longer available as of GKE 1.15). * `none` - no logs will be exported from the cluster. If left as an empty string,`logging.googleapis.com/kubernetes` will be used for GKE 1.14+ or `logging.googleapis.com` for earlier versions.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name (project, location, cluster) of the cluster to set logging. Specified in the format `projects/*/locations/*/clusters/*`.',
      }),
    ),
    projectId: Type.Optional(
      Type.String({
        description:
          'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
    zone: Type.Optional(
      Type.String({
        description:
          'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
  },
  {
    ref: 'SetLoggingServiceRequest',
    description: 'SetLoggingServiceRequest sets the logging service of a cluster.',
  },
)

export type SetLoggingServiceRequest = Static<typeof SetLoggingServiceRequestSchema>

export const SetMaintenancePolicyRequestSchema = Type.Object(
  {
    clusterId: Type.Optional(
      Type.String({ description: 'Required. The name of the cluster to update.' }),
    ),
    maintenancePolicy: Type.Optional(MaintenancePolicySchema),
    name: Type.Optional(
      Type.String({
        description:
          'The name (project, location, cluster name) of the cluster to set maintenance policy. Specified in the format `projects/*/locations/*/clusters/*`.',
      }),
    ),
    projectId: Type.Optional(
      Type.String({
        description:
          'Required. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects).',
      }),
    ),
    zone: Type.Optional(
      Type.String({
        description:
          'Required. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides.',
      }),
    ),
  },
  {
    ref: 'SetMaintenancePolicyRequest',
    description: 'SetMaintenancePolicyRequest sets the maintenance policy for a cluster.',
  },
)

export type SetMaintenancePolicyRequest = Static<typeof SetMaintenancePolicyRequestSchema>

export const SetMasterAuthRequestSchema = Type.Object(
  {
    action: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('SET_PASSWORD'),
          Type.Literal('GENERATE_PASSWORD'),
          Type.Literal('SET_USERNAME'),
        ],
        { description: 'Required. The exact form of action to be taken on the master auth.' },
      ),
    ),
    clusterId: Type.Optional(
      Type.String({
        description:
          'Required. Deprecated. The name of the cluster to upgrade. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name (project, location, cluster) of the cluster to set auth. Specified in the format `projects/*/locations/*/clusters/*`.',
      }),
    ),
    projectId: Type.Optional(
      Type.String({
        description:
          'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
    update: Type.Optional(MasterAuthSchema),
    zone: Type.Optional(
      Type.String({
        description:
          'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
  },
  {
    ref: 'SetMasterAuthRequest',
    description: 'SetMasterAuthRequest updates the admin password of a cluster.',
  },
)

export type SetMasterAuthRequest = Static<typeof SetMasterAuthRequestSchema>

export const SetMonitoringServiceRequestSchema = Type.Object(
  {
    clusterId: Type.Optional(
      Type.String({
        description:
          'Required. Deprecated. The name of the cluster to upgrade. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
    monitoringService: Type.Optional(
      Type.String({
        description:
          'Required. The monitoring service the cluster should use to write metrics. Currently available options: * "monitoring.googleapis.com/kubernetes" - The Cloud Monitoring service with a Kubernetes-native resource model * `monitoring.googleapis.com` - The legacy Cloud Monitoring service (no longer available as of GKE 1.15). * `none` - No metrics will be exported from the cluster. If left as an empty string,`monitoring.googleapis.com/kubernetes` will be used for GKE 1.14+ or `monitoring.googleapis.com` for earlier versions.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name (project, location, cluster) of the cluster to set monitoring. Specified in the format `projects/*/locations/*/clusters/*`.',
      }),
    ),
    projectId: Type.Optional(
      Type.String({
        description:
          'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
    zone: Type.Optional(
      Type.String({
        description:
          'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
  },
  {
    ref: 'SetMonitoringServiceRequest',
    description: 'SetMonitoringServiceRequest sets the monitoring service of a cluster.',
  },
)

export type SetMonitoringServiceRequest = Static<typeof SetMonitoringServiceRequestSchema>

export const SetNetworkPolicyRequestSchema = Type.Object(
  {
    clusterId: Type.Optional(
      Type.String({
        description:
          'Required. Deprecated. The name of the cluster. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name (project, location, cluster name) of the cluster to set networking policy. Specified in the format `projects/*/locations/*/clusters/*`.',
      }),
    ),
    networkPolicy: Type.Optional(NetworkPolicySchema),
    projectId: Type.Optional(
      Type.String({
        description:
          'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
    zone: Type.Optional(
      Type.String({
        description:
          'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
  },
  {
    ref: 'SetNetworkPolicyRequest',
    description: 'SetNetworkPolicyRequest enables/disables network policy for a cluster.',
  },
)

export type SetNetworkPolicyRequest = Static<typeof SetNetworkPolicyRequestSchema>

export const SetNodePoolAutoscalingRequestSchema = Type.Object(
  {
    autoscaling: Type.Optional(NodePoolAutoscalingSchema),
    clusterId: Type.Optional(
      Type.String({
        description:
          'Required. Deprecated. The name of the cluster to upgrade. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name (project, location, cluster, node pool) of the node pool to set autoscaler settings. Specified in the format `projects/*/locations/*/clusters/*/nodePools/*`.',
      }),
    ),
    nodePoolId: Type.Optional(
      Type.String({
        description:
          'Required. Deprecated. The name of the node pool to upgrade. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
    projectId: Type.Optional(
      Type.String({
        description:
          'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
    zone: Type.Optional(
      Type.String({
        description:
          'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
  },
  {
    ref: 'SetNodePoolAutoscalingRequest',
    description: 'SetNodePoolAutoscalingRequest sets the autoscaler settings of a node pool.',
  },
)

export type SetNodePoolAutoscalingRequest = Static<typeof SetNodePoolAutoscalingRequestSchema>

export const SetNodePoolManagementRequestSchema = Type.Object(
  {
    clusterId: Type.Optional(
      Type.String({
        description:
          'Required. Deprecated. The name of the cluster to update. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
    management: Type.Optional(NodeManagementSchema),
    name: Type.Optional(
      Type.String({
        description:
          'The name (project, location, cluster, node pool id) of the node pool to set management properties. Specified in the format `projects/*/locations/*/clusters/*/nodePools/*`.',
      }),
    ),
    nodePoolId: Type.Optional(
      Type.String({
        description:
          'Required. Deprecated. The name of the node pool to update. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
    projectId: Type.Optional(
      Type.String({
        description:
          'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
    zone: Type.Optional(
      Type.String({
        description:
          'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
  },
  {
    ref: 'SetNodePoolManagementRequest',
    description: 'SetNodePoolManagementRequest sets the node management properties of a node pool.',
  },
)

export type SetNodePoolManagementRequest = Static<typeof SetNodePoolManagementRequestSchema>

export const SetNodePoolSizeRequestSchema = Type.Object(
  {
    clusterId: Type.Optional(
      Type.String({
        description:
          'Required. Deprecated. The name of the cluster to update. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name (project, location, cluster, node pool id) of the node pool to set size. Specified in the format `projects/*/locations/*/clusters/*/nodePools/*`.',
      }),
    ),
    nodeCount: Type.Optional(
      Type.Integer({ description: 'Required. The desired node count for the pool.' }),
    ),
    nodePoolId: Type.Optional(
      Type.String({
        description:
          'Required. Deprecated. The name of the node pool to update. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
    projectId: Type.Optional(
      Type.String({
        description:
          'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
    zone: Type.Optional(
      Type.String({
        description:
          'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
  },
  {
    ref: 'SetNodePoolSizeRequest',
    description: 'SetNodePoolSizeRequest sets the size of a node pool.',
  },
)

export type SetNodePoolSizeRequest = Static<typeof SetNodePoolSizeRequestSchema>

export const StartIPRotationRequestSchema = Type.Object(
  {
    clusterId: Type.Optional(
      Type.String({
        description:
          'Required. Deprecated. The name of the cluster. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name (project, location, cluster name) of the cluster to start IP rotation. Specified in the format `projects/*/locations/*/clusters/*`.',
      }),
    ),
    projectId: Type.Optional(
      Type.String({
        description:
          'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
    rotateCredentials: Type.Optional(
      Type.Boolean({ description: 'Whether to rotate credentials during IP rotation.' }),
    ),
    zone: Type.Optional(
      Type.String({
        description:
          'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
  },
  {
    ref: 'StartIPRotationRequest',
    description:
      'StartIPRotationRequest creates a new IP for the cluster and then performs a node upgrade on each node pool to point to the new IP.',
  },
)

export type StartIPRotationRequest = Static<typeof StartIPRotationRequestSchema>

export const UpdateClusterRequestSchema = Type.Object(
  {
    clusterId: Type.Optional(
      Type.String({
        description:
          'Required. Deprecated. The name of the cluster to upgrade. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name (project, location, cluster) of the cluster to update. Specified in the format `projects/*/locations/*/clusters/*`.',
      }),
    ),
    projectId: Type.Optional(
      Type.String({
        description:
          'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
    update: Type.Optional(ClusterUpdateSchema),
    zone: Type.Optional(
      Type.String({
        description:
          'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
  },
  {
    ref: 'UpdateClusterRequest',
    description: 'UpdateClusterRequest updates the settings of a cluster.',
  },
)

export type UpdateClusterRequest = Static<typeof UpdateClusterRequestSchema>

export const UpdateMasterRequestSchema = Type.Object(
  {
    clusterId: Type.Optional(
      Type.String({
        description:
          'Required. Deprecated. The name of the cluster to upgrade. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
    masterVersion: Type.Optional(
      Type.String({
        description:
          'Required. The Kubernetes version to change the master to. Users may specify either explicit versions offered by Kubernetes Engine or version aliases, which have the following behavior: - "latest": picks the highest valid Kubernetes version - "1.X": picks the highest valid patch+gke.N patch in the 1.X version - "1.X.Y": picks the highest valid gke.N patch in the 1.X.Y version - "1.X.Y-gke.N": picks an explicit Kubernetes version - "-": picks the default Kubernetes version',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name (project, location, cluster) of the cluster to update. Specified in the format `projects/*/locations/*/clusters/*`.',
      }),
    ),
    projectId: Type.Optional(
      Type.String({
        description:
          'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
    zone: Type.Optional(
      Type.String({
        description:
          'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
  },
  {
    ref: 'UpdateMasterRequest',
    description: 'UpdateMasterRequest updates the master of the cluster.',
  },
)

export type UpdateMasterRequest = Static<typeof UpdateMasterRequestSchema>

export const UpdateNodePoolRequestSchema = Type.Object(
  {
    clusterId: Type.Optional(
      Type.String({
        description:
          'Required. Deprecated. The name of the cluster to upgrade. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
    confidentialNodes: Type.Optional(ConfidentialNodesSchema),
    diskSizeGb: Type.Optional(
      Type.String({
        description:
          'Optional. The desired disk size for nodes in the node pool. Initiates an upgrade operation that migrates the nodes in the node pool to the specified disk size.',
      }),
    ),
    diskType: Type.Optional(
      Type.String({
        description:
          'Optional. The desired disk type for nodes in the node pool. Initiates an upgrade operation that migrates the nodes in the node pool to the specified disk type.',
      }),
    ),
    etag: Type.Optional(
      Type.String({
        description:
          'The current etag of the node pool. If an etag is provided and does not match the current etag of the node pool, update will be blocked and an ABORTED error will be returned.',
      }),
    ),
    fastSocket: Type.Optional(FastSocketSchema),
    gcfsConfig: Type.Optional(GcfsConfigSchema),
    gvnic: Type.Optional(VirtualNICSchema),
    imageType: Type.Optional(
      Type.String({
        description:
          'Required. The desired image type for the node pool. Please see https://cloud.google.com/kubernetes-engine/docs/concepts/node-images for available image types.',
      }),
    ),
    kubeletConfig: Type.Optional(NodeKubeletConfigSchema),
    labels: Type.Optional(NodeLabelsSchema),
    linuxNodeConfig: Type.Optional(LinuxNodeConfigSchema),
    locations: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "The desired list of Google Compute Engine [zones](https://cloud.google.com/compute/docs/zones#available) in which the node pool's nodes should be located. Changing the locations for a node pool will result in nodes being either created or removed from the node pool, depending on whether locations are being added or removed.",
      }),
    ),
    loggingConfig: Type.Optional(NodePoolLoggingConfigSchema),
    machineType: Type.Optional(
      Type.String({
        description:
          'Optional. The desired machine type for nodes in the node pool. Initiates an upgrade operation that migrates the nodes in the node pool to the specified machine type.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name (project, location, cluster, node pool) of the node pool to update. Specified in the format `projects/*/locations/*/clusters/*/nodePools/*`.',
      }),
    ),
    nodeNetworkConfig: Type.Optional(NodeNetworkConfigSchema),
    nodePoolId: Type.Optional(
      Type.String({
        description:
          'Required. Deprecated. The name of the node pool to upgrade. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
    nodeVersion: Type.Optional(
      Type.String({
        description:
          'Required. The Kubernetes version to change the nodes to (typically an upgrade). Users may specify either explicit versions offered by Kubernetes Engine or version aliases, which have the following behavior: - "latest": picks the highest valid Kubernetes version - "1.X": picks the highest valid patch+gke.N patch in the 1.X version - "1.X.Y": picks the highest valid gke.N patch in the 1.X.Y version - "1.X.Y-gke.N": picks an explicit Kubernetes version - "-": picks the Kubernetes master version',
      }),
    ),
    projectId: Type.Optional(
      Type.String({
        description:
          'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
    queuedProvisioning: Type.Optional(QueuedProvisioningSchema),
    resourceLabels: Type.Optional(ResourceLabelsSchema),
    resourceManagerTags: Type.Optional(ResourceManagerTagsSchema),
    tags: Type.Optional(NetworkTagsSchema),
    taints: Type.Optional(NodeTaintsSchema),
    upgradeSettings: Type.Optional(UpgradeSettingsSchema),
    windowsNodeConfig: Type.Optional(WindowsNodeConfigSchema),
    workloadMetadataConfig: Type.Optional(WorkloadMetadataConfigSchema),
    zone: Type.Optional(
      Type.String({
        description:
          'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
  },
  {
    ref: 'UpdateNodePoolRequest',
    description: 'SetNodePoolVersionRequest updates the version of a node pool.',
  },
)

export type UpdateNodePoolRequest = Static<typeof UpdateNodePoolRequestSchema>

export const UpgradeAvailableEventSchema = Type.Object(
  {
    releaseChannel: Type.Optional(ReleaseChannelSchema),
    resource: Type.Optional(
      Type.String({
        description:
          'Optional relative path to the resource. For example, the relative path of the node pool.',
      }),
    ),
    resourceType: Type.Optional(
      Type.Union(
        [
          Type.Literal('UPGRADE_RESOURCE_TYPE_UNSPECIFIED'),
          Type.Literal('MASTER'),
          Type.Literal('NODE_POOL'),
        ],
        { description: 'The resource type of the release version.' },
      ),
    ),
    version: Type.Optional(
      Type.String({ description: 'The release version available for upgrade.' }),
    ),
    windowsVersions: Type.Optional(WindowsVersionsSchema),
  },
  {
    ref: 'UpgradeAvailableEvent',
    description:
      'UpgradeAvailableEvent is a notification sent to customers when a new available version is released.',
  },
)

export type UpgradeAvailableEvent = Static<typeof UpgradeAvailableEventSchema>

export const UpgradeEventSchema = Type.Object(
  {
    currentVersion: Type.Optional(
      Type.String({ description: 'The current version before the upgrade.' }),
    ),
    operation: Type.Optional(
      Type.String({ description: 'The operation associated with this upgrade.' }),
    ),
    operationStartTime: Type.Optional(
      Type.String({ description: 'The time when the operation was started.' }),
    ),
    resource: Type.Optional(
      Type.String({
        description:
          'Optional relative path to the resource. For example in node pool upgrades, the relative path of the node pool.',
      }),
    ),
    resourceType: Type.Optional(
      Type.Union(
        [
          Type.Literal('UPGRADE_RESOURCE_TYPE_UNSPECIFIED'),
          Type.Literal('MASTER'),
          Type.Literal('NODE_POOL'),
        ],
        { description: 'The resource type that is upgrading.' },
      ),
    ),
    targetVersion: Type.Optional(
      Type.String({ description: 'The target version for the upgrade.' }),
    ),
  },
  {
    ref: 'UpgradeEvent',
    description:
      'UpgradeEvent is a notification sent to customers by the cluster server when a resource is upgrading.',
  },
)

export type UpgradeEvent = Static<typeof UpgradeEventSchema>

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
