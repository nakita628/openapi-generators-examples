import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const GPUDriverInstallationConfigSchema = type({
  'gpuDriverVersion?': type(
    "'GPU_DRIVER_VERSION_UNSPECIFIED' | 'INSTALLATION_DISABLED' | 'DEFAULT' | 'LATEST'",
  ).describe('Mode for how the GPU driver is installed.'),
}).describe('GPUDriverInstallationConfig specifies the version of GPU driver to be auto installed.')

export type GPUDriverInstallationConfig = typeof GPUDriverInstallationConfigSchema.infer

export const GPUSharingConfigSchema = type({
  'gpuSharingStrategy?': type("'GPU_SHARING_STRATEGY_UNSPECIFIED' | 'TIME_SHARING'").describe(
    'The type of GPU sharing strategy to enable on the GPU node.',
  ),
  'maxSharedClientsPerGpu?': type('string').describe(
    'The max number of containers that can share a physical GPU.',
  ),
}).describe('GPUSharingConfig represents the GPU sharing configuration for Hardware Accelerators.')

export type GPUSharingConfig = typeof GPUSharingConfigSchema.infer

export const AcceleratorConfigSchema = type({
  'acceleratorCount?': type('string').describe(
    'The number of the accelerator cards exposed to an instance.',
  ),
  'acceleratorType?': type('string').describe(
    'The accelerator type resource name. List of supported accelerators [here](https://cloud.google.com/compute/docs/gpus)',
  ),
  'gpuDriverInstallationConfig?': GPUDriverInstallationConfigSchema.describe(
    'The configuration for auto installation of GPU driver.',
  ),
  'gpuPartitionSize?': type('string').describe(
    'Size of partitions to create on the GPU. Valid values are described in the NVIDIA [mig user guide](https://docs.nvidia.com/datacenter/tesla/mig-user-guide/#partitioning).',
  ),
  'gpuSharingConfig?': GPUSharingConfigSchema.describe(
    'The configuration for GPU sharing options.',
  ),
  'maxTimeSharedClientsPerGpu?': type('string').describe(
    'The number of time-shared GPU resources to expose for each physical GPU.',
  ),
}).describe('AcceleratorConfig represents a Hardware Accelerator request.')

export type AcceleratorConfig = typeof AcceleratorConfigSchema.infer

export const AdditionalNodeNetworkConfigSchema = type({
  'network?': type('string').describe('Name of the VPC where the additional interface belongs'),
  'subnetwork?': type('string').describe(
    'Name of the subnetwork where the additional interface belongs',
  ),
}).describe(
  'AdditionalNodeNetworkConfig is the configuration for additional node networks within the NodeNetworkConfig message',
)

export type AdditionalNodeNetworkConfig = typeof AdditionalNodeNetworkConfigSchema.infer

export const MaxPodsConstraintSchema = type({
  'maxPodsPerNode?': type('string').describe(
    'Constraint enforced on the max num of pods per node.',
  ),
}).describe('Constraints applied to pods.')

export type MaxPodsConstraint = typeof MaxPodsConstraintSchema.infer

export const AdditionalPodNetworkConfigSchema = type({
  'maxPodsPerNode?': MaxPodsConstraintSchema.describe(
    'The maximum number of pods per node which use this pod network',
  ),
  'secondaryPodRange?': type('string').describe(
    'The name of the secondary range on the subnet which provides IP address for this pod range',
  ),
  'subnetwork?': type('string').describe(
    'Name of the subnetwork where the additional pod network belongs',
  ),
}).describe(
  'AdditionalPodNetworkConfig is the configuration for additional pod networks within the NodeNetworkConfig message',
)

export type AdditionalPodNetworkConfig = typeof AdditionalPodNetworkConfigSchema.infer

export const RangeInfoSchema = type({
  'rangeName?': type('string').describe('Output only. [Output only] Name of a range.'),
  'utilization?': type('number').describe(
    'Output only. [Output only] The utilization of the range.',
  ),
}).describe('RangeInfo contains the range name and the range utilization by this cluster.')

export type RangeInfo = typeof RangeInfoSchema.infer

export const AdditionalPodRangesConfigSchema = type({
  'podRangeInfo?': type(RangeInfoSchema)
    .array()
    .describe('Output only. [Output only] Information for additional pod range.'),
  'podRangeNames?': type('string[]').describe(
    'Name for pod secondary ipv4 range which has the actual range defined ahead.',
  ),
}).describe(
  'AdditionalPodRangesConfig is the configuration for additional pod secondary ranges supporting the ClusterUpdate message.',
)

export type AdditionalPodRangesConfig = typeof AdditionalPodRangesConfigSchema.infer

export const CloudRunConfigSchema = type({
  'disabled?': type('boolean').describe('Whether Cloud Run addon is enabled for this cluster.'),
  'loadBalancerType?': type(
    "'LOAD_BALANCER_TYPE_UNSPECIFIED' | 'LOAD_BALANCER_TYPE_EXTERNAL' | 'LOAD_BALANCER_TYPE_INTERNAL'",
  ).describe('Which load balancer type is installed for Cloud Run.'),
}).describe('Configuration options for the Cloud Run feature.')

export type CloudRunConfig = typeof CloudRunConfigSchema.infer

export const ConfigConnectorConfigSchema = type({
  'enabled?': type('boolean').describe('Whether Cloud Connector is enabled for this cluster.'),
}).describe('Configuration options for the Config Connector add-on.')

export type ConfigConnectorConfig = typeof ConfigConnectorConfigSchema.infer

export const DnsCacheConfigSchema = type({
  'enabled?': type('boolean').describe('Whether NodeLocal DNSCache is enabled for this cluster.'),
}).describe('Configuration for NodeLocal DNSCache')

export type DnsCacheConfig = typeof DnsCacheConfigSchema.infer

export const GcePersistentDiskCsiDriverConfigSchema = type({
  'enabled?': type('boolean').describe(
    'Whether the Compute Engine PD CSI driver is enabled for this cluster.',
  ),
}).describe('Configuration for the Compute Engine PD CSI driver.')

export type GcePersistentDiskCsiDriverConfig = typeof GcePersistentDiskCsiDriverConfigSchema.infer

export const GcpFilestoreCsiDriverConfigSchema = type({
  'enabled?': type('boolean').describe(
    'Whether the GCP Filestore CSI driver is enabled for this cluster.',
  ),
}).describe('Configuration for the GCP Filestore CSI driver.')

export type GcpFilestoreCsiDriverConfig = typeof GcpFilestoreCsiDriverConfigSchema.infer

export const GcsFuseCsiDriverConfigSchema = type({
  'enabled?': type('boolean').describe(
    'Whether the Cloud Storage Fuse CSI driver is enabled for this cluster.',
  ),
}).describe('Configuration for the Cloud Storage Fuse CSI driver.')

export type GcsFuseCsiDriverConfig = typeof GcsFuseCsiDriverConfigSchema.infer

export const GkeBackupAgentConfigSchema = type({
  'enabled?': type('boolean').describe(
    'Whether the Backup for GKE agent is enabled for this cluster.',
  ),
}).describe('Configuration for the Backup for GKE Agent.')

export type GkeBackupAgentConfig = typeof GkeBackupAgentConfigSchema.infer

export const HorizontalPodAutoscalingSchema = type({
  'disabled?': type('boolean').describe(
    'Whether the Horizontal Pod Autoscaling feature is enabled in the cluster. When enabled, it ensures that metrics are collected into Stackdriver Monitoring.',
  ),
}).describe(
  'Configuration options for the horizontal pod autoscaling feature, which increases or decreases the number of replica pods a replication controller has based on the resource usage of the existing pods.',
)

export type HorizontalPodAutoscaling = typeof HorizontalPodAutoscalingSchema.infer

export const HttpLoadBalancingSchema = type({
  'disabled?': type('boolean').describe(
    'Whether the HTTP Load Balancing controller is enabled in the cluster. When enabled, it runs a small pod in the cluster that manages the load balancers.',
  ),
}).describe(
  'Configuration options for the HTTP (L7) load balancing controller addon, which makes it easy to set up HTTP load balancers for services in a cluster.',
)

export type HttpLoadBalancing = typeof HttpLoadBalancingSchema.infer

export const IstioConfigSchema = type({
  'auth?': type("'AUTH_NONE' | 'AUTH_MUTUAL_TLS'").describe(
    'The specified Istio auth mode, either none, or mutual TLS.',
  ),
  'disabled?': type('boolean').describe('Whether Istio is enabled for this cluster.'),
}).describe('Configuration options for Istio addon.')

export type IstioConfig = typeof IstioConfigSchema.infer

export const KalmConfigSchema = type({
  'enabled?': type('boolean').describe('Whether KALM is enabled for this cluster.'),
}).describe('Configuration options for the KALM addon.')

export type KalmConfig = typeof KalmConfigSchema.infer

export const KubernetesDashboardSchema = type({
  'disabled?': type('boolean').describe(
    'Whether the Kubernetes Dashboard is enabled for this cluster.',
  ),
}).describe('Configuration for the Kubernetes Dashboard.')

export type KubernetesDashboard = typeof KubernetesDashboardSchema.infer

export const NetworkPolicyConfigSchema = type({
  'disabled?': type('boolean').describe('Whether NetworkPolicy is enabled for this cluster.'),
}).describe(
  'Configuration for NetworkPolicy. This only tracks whether the addon is enabled or not on the Master, it does not track whether network policy is enabled for the nodes.',
)

export type NetworkPolicyConfig = typeof NetworkPolicyConfigSchema.infer

export const StatefulHAConfigSchema = type({
  'enabled?': type('boolean').describe(
    'Whether the Stateful HA add-on is enabled for this cluster.',
  ),
}).describe('Configuration for the Stateful HA add-on.')

export type StatefulHAConfig = typeof StatefulHAConfigSchema.infer

export const AddonsConfigSchema = type({
  'cloudRunConfig?': CloudRunConfigSchema.describe(
    'Configuration for the Cloud Run addon. The `IstioConfig` addon must be enabled in order to enable Cloud Run addon. This option can only be enabled at cluster creation time.',
  ),
  'configConnectorConfig?': ConfigConnectorConfigSchema.describe(
    'Configuration for the ConfigConnector add-on, a Kubernetes extension to manage hosted GCP services through the Kubernetes API',
  ),
  'dnsCacheConfig?': DnsCacheConfigSchema.describe(
    'Configuration for NodeLocalDNS, a dns cache running on cluster nodes',
  ),
  'gcePersistentDiskCsiDriverConfig?': GcePersistentDiskCsiDriverConfigSchema.describe(
    'Configuration for the Compute Engine Persistent Disk CSI driver.',
  ),
  'gcpFilestoreCsiDriverConfig?': GcpFilestoreCsiDriverConfigSchema.describe(
    'Configuration for the GCP Filestore CSI driver.',
  ),
  'gcsFuseCsiDriverConfig?': GcsFuseCsiDriverConfigSchema.describe(
    'Configuration for the Cloud Storage Fuse CSI driver.',
  ),
  'gkeBackupAgentConfig?': GkeBackupAgentConfigSchema.describe(
    'Configuration for the Backup for GKE agent addon.',
  ),
  'horizontalPodAutoscaling?': HorizontalPodAutoscalingSchema.describe(
    'Configuration for the horizontal pod autoscaling feature, which increases or decreases the number of replica pods a replication controller has based on the resource usage of the existing pods.',
  ),
  'httpLoadBalancing?': HttpLoadBalancingSchema.describe(
    'Configuration for the HTTP (L7) load balancing controller addon, which makes it easy to set up HTTP load balancers for services in a cluster.',
  ),
  'istioConfig?': IstioConfigSchema.describe(
    'Configuration for Istio, an open platform to connect, manage, and secure microservices.',
  ),
  'kalmConfig?': KalmConfigSchema.describe(
    'Configuration for the KALM addon, which manages the lifecycle of k8s applications.',
  ),
  'kubernetesDashboard?': KubernetesDashboardSchema.describe(
    'Configuration for the Kubernetes Dashboard. This addon is deprecated, and will be disabled in 1.15. It is recommended to use the Cloud Console to manage and monitor your Kubernetes clusters, workloads and applications. For more information, see: https://cloud.google.com/kubernetes-engine/docs/concepts/dashboards',
  ),
  'networkPolicyConfig?': NetworkPolicyConfigSchema.describe(
    'Configuration for NetworkPolicy. This only tracks whether the addon is enabled or not on the Master, it does not track whether network policy is enabled for the nodes.',
  ),
  'statefulHaConfig?': StatefulHAConfigSchema.describe(
    'Optional. Configuration for the StatefulHA add-on.',
  ),
}).describe(
  'Configuration for the addons that can be automatically spun up in the cluster, enabling additional functionality.',
)

export type AddonsConfig = typeof AddonsConfigSchema.infer

export const AdvancedDatapathObservabilityConfigSchema = type({
  'enableMetrics?': type('boolean').describe('Expose flow metrics on nodes'),
  'enableRelay?': type('boolean').describe('Enable Relay component'),
  'relayMode?': type(
    "'RELAY_MODE_UNSPECIFIED' | 'DISABLED' | 'INTERNAL_VPC_LB' | 'EXTERNAL_LB'",
  ).describe('Method used to make Relay available'),
}).describe(
  'AdvancedDatapathObservabilityConfig specifies configuration of observability features of advanced datapath.',
)

export type AdvancedDatapathObservabilityConfig =
  typeof AdvancedDatapathObservabilityConfigSchema.infer

export const AdvancedMachineFeaturesSchema = type({
  'threadsPerCore?': type('string').describe(
    'The number of threads per physical core. To disable simultaneous multithreading (SMT) set this to 1. If unset, the maximum number of threads supported per core by the underlying processor is assumed.',
  ),
}).describe('Specifies options for controlling advanced machine features.')

export type AdvancedMachineFeatures = typeof AdvancedMachineFeaturesSchema.infer

export const AuthenticatorGroupsConfigSchema = type({
  'enabled?': type('boolean').describe(
    'Whether this cluster should return group membership lookups during authentication using a group of security groups.',
  ),
  'securityGroup?': type('string').describe(
    'The name of the security group-of-groups to be used. Only relevant if enabled = true.',
  ),
}).describe('Configuration for returning group information from authenticators.')

export type AuthenticatorGroupsConfig = typeof AuthenticatorGroupsConfigSchema.infer

export const AutoUpgradeOptionsSchema = type({
  'autoUpgradeStartTime?': type('string').describe(
    '[Output only] This field is set when upgrades are about to commence with the approximate start time for the upgrades, in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.',
  ),
  'description?': type('string').describe(
    '[Output only] This field is set when upgrades are about to commence with the description of the upgrade.',
  ),
}).describe(
  'AutoUpgradeOptions defines the set of options for the user to control how the Auto Upgrades will proceed.',
)

export type AutoUpgradeOptions = typeof AutoUpgradeOptionsSchema.infer

export const AutopilotConversionStatusSchema = type({
  'state?': type("'STATE_UNSPECIFIED' | 'DONE'").describe(
    'Output only. The current state of the conversion.',
  ),
}).describe('AutopilotConversionStatus represents conversion status.')

export type AutopilotConversionStatus = typeof AutopilotConversionStatusSchema.infer

export const WorkloadPolicyConfigSchema = type({
  'allowNetAdmin?': type('boolean').describe('If true, workloads can use NET_ADMIN capability.'),
}).describe('WorkloadPolicyConfig is the configuration of workload policy for autopilot clusters.')

export type WorkloadPolicyConfig = typeof WorkloadPolicyConfigSchema.infer

export const AutopilotSchema = type({
  'conversionStatus?': AutopilotConversionStatusSchema.describe(
    'Output only. ConversionStatus shows conversion status.',
  ),
  'enabled?': type('boolean').describe('Enable Autopilot'),
  'workloadPolicyConfig?': WorkloadPolicyConfigSchema.describe(
    'Workload policy configuration for Autopilot.',
  ),
}).describe('Autopilot is the configuration for Autopilot settings on the cluster.')

export type Autopilot = typeof AutopilotSchema.infer

export const AutopilotCompatibilityIssueSchema = type({
  'constraintType?': type('string').describe('The constraint type of the issue.'),
  'description?': type('string').describe('The description of the issue.'),
  'documentationUrl?': type('string').describe(
    'A URL to a public documnetation, which addresses resolving this issue.',
  ),
  'incompatibilityType?': type(
    "'UNSPECIFIED' | 'INCOMPATIBILITY' | 'ADDITIONAL_CONFIG_REQUIRED' | 'PASSED_WITH_OPTIONAL_CONFIG'",
  ).describe('The incompatibility type of this issue.'),
  'lastObservation?': type('string').describe('The last time when this issue was observed.'),
  'subjects?': type('string[]').describe(
    'The name of the resources which are subject to this issue.',
  ),
}).describe(
  'AutopilotCompatibilityIssue contains information about a specific compatibility issue with Autopilot mode.',
)

export type AutopilotCompatibilityIssue = typeof AutopilotCompatibilityIssueSchema.infer

export const NodeManagementSchema = type({
  'autoRepair?': type('boolean').describe('Whether the nodes will be automatically repaired.'),
  'autoUpgrade?': type('boolean').describe('Whether the nodes will be automatically upgraded.'),
  'upgradeOptions?': AutoUpgradeOptionsSchema.describe(
    'Specifies the Auto Upgrade knobs for the node pool.',
  ),
}).describe(
  'NodeManagement defines the set of node management services turned on for the node pool.',
)

export type NodeManagement = typeof NodeManagementSchema.infer

export const ShieldedInstanceConfigSchema = type({
  'enableIntegrityMonitoring?': type('boolean').describe(
    'Defines whether the instance has integrity monitoring enabled. Enables monitoring and attestation of the boot integrity of the instance. The attestation is performed against the integrity policy baseline. This baseline is initially derived from the implicitly trusted boot image when the instance is created.',
  ),
  'enableSecureBoot?': type('boolean').describe(
    'Defines whether the instance has Secure Boot enabled. Secure Boot helps ensure that the system only runs authentic software by verifying the digital signature of all boot components, and halting the boot process if signature verification fails.',
  ),
}).describe('A set of Shielded Instance options.')

export type ShieldedInstanceConfig = typeof ShieldedInstanceConfigSchema.infer

export const AutoscaledRolloutPolicySchema = type({}).describe(
  'Autoscaled rollout policy uses cluster autoscaler during blue-green upgrades to scale both the green and blue pools.',
)

export type AutoscaledRolloutPolicy = typeof AutoscaledRolloutPolicySchema.infer

export const StandardRolloutPolicySchema = type({
  'batchNodeCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of blue nodes to drain in a batch.',
  ),
  'batchPercentage?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Percentage of the blue pool nodes to drain in a batch. The range of this field should be (0.0, 1.0].',
    ),
  'batchSoakDuration?': type('string').describe(
    'Soak time after each batch gets drained. Default to zero.',
  ),
}).describe('Standard rollout policy is the default policy for blue-green.')

export type StandardRolloutPolicy = typeof StandardRolloutPolicySchema.infer

export const BlueGreenSettingsSchema = type({
  'autoscaledRolloutPolicy?': AutoscaledRolloutPolicySchema.describe(
    'Autoscaled policy for cluster autoscaler enabled blue-green upgrade.',
  ),
  'nodePoolSoakDuration?': type('string').describe(
    'Time needed after draining entire blue pool. After this period, blue pool will be cleaned up.',
  ),
  'standardRolloutPolicy?': StandardRolloutPolicySchema.describe(
    'Standard policy for the blue-green upgrade.',
  ),
}).describe('Settings for blue-green upgrade.')

export type BlueGreenSettings = typeof BlueGreenSettingsSchema.infer

export const UpgradeSettingsSchema = type({
  'blueGreenSettings?': BlueGreenSettingsSchema.describe(
    'Settings for blue-green upgrade strategy.',
  ),
  'maxSurge?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of nodes that can be created beyond the current size of the node pool during the upgrade process.',
  ),
  'maxUnavailable?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of nodes that can be simultaneously unavailable during the upgrade process. A node is considered available if its status is Ready.',
  ),
  'strategy?': type("'NODE_POOL_UPDATE_STRATEGY_UNSPECIFIED' | 'BLUE_GREEN' | 'SURGE'").describe(
    'Update strategy of the node pool.',
  ),
}).describe(
  'These upgrade settings control the level of parallelism and the level of disruption caused by an upgrade. maxUnavailable controls the number of nodes that can be simultaneously unavailable. maxSurge controls the number of additional nodes that can be added to the node pool temporarily for the time of the upgrade to increase the number of available nodes. (maxUnavailable + maxSurge) determines the level of parallelism (how many nodes are being upgraded at the same time). Note: upgrades inevitably introduce some disruption since workloads need to be moved from old nodes to new, upgraded ones. Even if maxUnavailable=0, this holds true. (Disruption stays within the limits of PodDisruptionBudget, if it is configured.) Consider a hypothetical node pool with 5 nodes having maxSurge=2, maxUnavailable=1. This means the upgrade process upgrades 3 nodes simultaneously. It creates 2 additional (upgraded) nodes, then it brings down 3 old (not yet upgraded) nodes at the same time. This ensures that there are always at least 4 nodes available. These upgrade settings configure the upgrade strategy for the node pool. Use strategy to switch between the strategies applied to the node pool. If the strategy is SURGE, use max_surge and max_unavailable to control the level of parallelism and the level of disruption caused by upgrade. 1. maxSurge controls the number of additional nodes that can be added to the node pool temporarily for the time of the upgrade to increase the number of available nodes. 2. maxUnavailable controls the number of nodes that can be simultaneously unavailable. 3. (maxUnavailable + maxSurge) determines the level of parallelism (how many nodes are being upgraded at the same time). If the strategy is BLUE_GREEN, use blue_green_settings to configure the blue-green upgrade related settings. 1. standard_rollout_policy is the default policy. The policy is used to control the way blue pool gets drained. The draining is executed in the batch mode. The batch size could be specified as either percentage of the node pool size or the number of nodes. batch_soak_duration is the soak time after each batch gets drained. 2. node_pool_soak_duration is the soak time after all blue nodes are drained. After this period, the blue pool nodes will be deleted.',
)

export type UpgradeSettings = typeof UpgradeSettingsSchema.infer

export const AutoprovisioningNodePoolDefaultsSchema = type({
  'bootDiskKmsKey?': type('string').describe(
    ' The Customer Managed Encryption Key used to encrypt the boot disk attached to each node in the node pool. This should be of the form projects/[KEY_PROJECT_ID]/locations/[LOCATION]/keyRings/[RING_NAME]/cryptoKeys/[KEY_NAME]. For more information about protecting resources with Cloud KMS Keys please see: https://cloud.google.com/compute/docs/disks/customer-managed-encryption',
  ),
  'diskSizeGb?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Size of the disk attached to each node, specified in GB. The smallest allowed disk size is 10GB. If unspecified, the default disk size is 100GB.',
  ),
  'diskType?': type('string').describe(
    "Type of the disk attached to each node (e.g. 'pd-standard', 'pd-ssd' or 'pd-balanced') If unspecified, the default disk type is 'pd-standard'",
  ),
  'imageType?': type('string').describe(
    'The image type to use for NAP created node. Please see https://cloud.google.com/kubernetes-engine/docs/concepts/node-images for available image types.',
  ),
  'insecureKubeletReadonlyPortEnabled?': type('boolean').describe(
    'Enable or disable Kubelet read only port.',
  ),
  'management?': NodeManagementSchema.describe('NodeManagement configuration for this NodePool.'),
  'minCpuPlatform?': type('string').describe(
    'Deprecated. Minimum CPU platform to be used for NAP created node pools. The instance may be scheduled on the specified or newer CPU platform. Applicable values are the friendly names of CPU platforms, such as minCpuPlatform: Intel Haswell or minCpuPlatform: Intel Sandy Bridge. For more information, read [how to specify min CPU platform](https://cloud.google.com/compute/docs/instances/specify-min-cpu-platform). This field is deprecated, min_cpu_platform should be specified using `cloud.google.com/requested-min-cpu-platform` label selector on the pod. To unset the min cpu platform field pass "automatic" as field value.',
  ),
  'oauthScopes?': type('string[]').describe(
    'The set of Google API scopes to be made available on all of the node VMs under the "default" service account. The following scopes are recommended, but not required, and by default are not included: * `https://www.googleapis.com/auth/compute` is required for mounting persistent storage on your nodes. * `https://www.googleapis.com/auth/devstorage.read_only` is required for communicating with **gcr.io** (the [Google Container Registry](https://cloud.google.com/container-registry/)). If unspecified, no scopes are added, unless Cloud Logging or Cloud Monitoring are enabled, in which case their required scopes will be added.',
  ),
  'serviceAccount?': type('string').describe(
    'The Google Cloud Platform Service Account to be used by the node VMs. Specify the email address of the Service Account; otherwise, if no Service Account is specified, the "default" service account is used.',
  ),
  'shieldedInstanceConfig?': ShieldedInstanceConfigSchema.describe('Shielded Instance options.'),
  'upgradeSettings?': UpgradeSettingsSchema.describe(
    'Upgrade settings control disruption and speed of the upgrade.',
  ),
}).describe('AutoprovisioningNodePoolDefaults contains defaults for a node pool created by NAP.')

export type AutoprovisioningNodePoolDefaults = typeof AutoprovisioningNodePoolDefaultsSchema.infer

export const AvailableVersionSchema = type({
  'reason?': type('string').describe('Reason for availability.'),
  'version?': type('string').describe('Kubernetes version.'),
}).describe('Deprecated.')

export type AvailableVersion = typeof AvailableVersionSchema.infer

export const BestEffortProvisioningSchema = type({
  'enabled?': type('boolean').describe(
    'When this is enabled, cluster/node pool creations will ignore non-fatal errors like stockout to best provision as many nodes as possible right now and eventually bring up all target number of nodes',
  ),
  'minProvisionNodes?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Minimum number of nodes to be provisioned to be considered as succeeded, and the rest of nodes will be provisioned gradually and eventually when stockout issue has been resolved.',
  ),
}).describe('Best effort provisioning.')

export type BestEffortProvisioning = typeof BestEffortProvisioningSchema.infer

export const BigQueryDestinationSchema = type({
  'datasetId?': type('string').describe('The ID of a BigQuery Dataset.'),
}).describe('Parameters for using BigQuery as the destination of resource usage export.')

export type BigQueryDestination = typeof BigQueryDestinationSchema.infer

export const PolicyBindingSchema = type({
  'name?': type('string').describe(
    'The relative resource name of the binauthz platform policy to audit. GKE platform policies have the following format: `projects/{project_number}/platforms/gke/policies/{policy_id}`.',
  ),
}).describe('Binauthz policy that applies to this cluster.')

export type PolicyBinding = typeof PolicyBindingSchema.infer

export const BinaryAuthorizationSchema = type({
  'enabled?': type('boolean').describe(
    'This field is deprecated. Leave this unset and instead configure BinaryAuthorization using evaluation_mode. If evaluation_mode is set to anything other than EVALUATION_MODE_UNSPECIFIED, this field is ignored.',
  ),
  'evaluationMode?': type(
    "'EVALUATION_MODE_UNSPECIFIED' | 'DISABLED' | 'PROJECT_SINGLETON_POLICY_ENFORCE' | 'POLICY_BINDINGS' | 'POLICY_BINDINGS_AND_PROJECT_SINGLETON_POLICY_ENFORCE'",
  ).describe(
    'Mode of operation for binauthz policy evaluation. If unspecified, defaults to DISABLED.',
  ),
  'policyBindings?': type(PolicyBindingSchema)
    .array()
    .describe('Optional. Binauthz policies that apply to this cluster.'),
}).describe('Configuration for Binary Authorization.')

export type BinaryAuthorization = typeof BinaryAuthorizationSchema.infer

export const BlueGreenInfoSchema = type({
  'blueInstanceGroupUrls?': type('string[]').describe(
    'The resource URLs of the [managed instance groups] (/compute/docs/instance-groups/creating-groups-of-managed-instances) associated with blue pool.',
  ),
  'bluePoolDeletionStartTime?': type('string').describe(
    'Time to start deleting blue pool to complete blue-green upgrade, in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.',
  ),
  'greenInstanceGroupUrls?': type('string[]').describe(
    'The resource URLs of the [managed instance groups] (/compute/docs/instance-groups/creating-groups-of-managed-instances) associated with green pool.',
  ),
  'greenPoolVersion?': type('string').describe('Version of green pool.'),
  'phase?': type(
    "'PHASE_UNSPECIFIED' | 'UPDATE_STARTED' | 'CREATING_GREEN_POOL' | 'CORDONING_BLUE_POOL' | 'WAITING_TO_DRAIN_BLUE_POOL' | 'DRAINING_BLUE_POOL' | 'NODE_POOL_SOAKING' | 'DELETING_BLUE_POOL' | 'ROLLBACK_STARTED'",
  ).describe('Current blue-green upgrade phase.'),
}).describe('Information relevant to blue-green upgrade.')

export type BlueGreenInfo = typeof BlueGreenInfoSchema.infer

export const CancelOperationRequestSchema = type({
  'name?': type('string').describe(
    'The name (project, location, operation id) of the operation to cancel. Specified in the format `projects/*/locations/*/operations/*`.',
  ),
  'operationId?': type('string').describe(
    'Required. Deprecated. The server-assigned `name` of the operation. This field has been deprecated and replaced by the name field.',
  ),
  'projectId?': type('string').describe(
    'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
  ),
  'zone?': type('string').describe(
    'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the operation resides. This field has been deprecated and replaced by the name field.',
  ),
}).describe('CancelOperationRequest cancels a single operation.')

export type CancelOperationRequest = typeof CancelOperationRequestSchema.infer

export const CheckAutopilotCompatibilityResponseSchema = type({
  'issues?': type(AutopilotCompatibilityIssueSchema)
    .array()
    .describe('The list of issues for the given operation.'),
  'summary?': type('string').describe('The summary of the autopilot compatibility response.'),
}).describe('CheckAutopilotCompatibilityResponse has a list of compatibility issues.')

export type CheckAutopilotCompatibilityResponse =
  typeof CheckAutopilotCompatibilityResponseSchema.infer

export const CidrBlockSchema = type({
  'cidrBlock?': type('string').describe('cidr_block must be specified in CIDR notation.'),
  'displayName?': type('string').describe(
    'display_name is an optional field for users to identify CIDR blocks.',
  ),
}).describe('CidrBlock contains an optional name and one CIDR block.')

export type CidrBlock = typeof CidrBlockSchema.infer

export const ClientCertificateConfigSchema = type({
  'issueClientCertificate?': type('boolean').describe('Issue a client certificate.'),
}).describe('Configuration for client certificates on the cluster.')

export type ClientCertificateConfig = typeof ClientCertificateConfigSchema.infer

export const ResourceLimitSchema = type({
  'maximum?': type('string').describe('Maximum amount of the resource in the cluster.'),
  'minimum?': type('string').describe('Minimum amount of the resource in the cluster.'),
  'resourceType?': type('string').describe('Resource name "cpu", "memory" or gpu-specific string.'),
}).describe(
  'Contains information about amount of some resource in the cluster. For memory, value should be in GB.',
)

export type ResourceLimit = typeof ResourceLimitSchema.infer

export const ClusterAutoscalingSchema = type({
  'autoprovisioningLocations?': type('string[]').describe(
    "The list of Google Compute Engine [zones](https://cloud.google.com/compute/docs/zones#available) in which the NodePool's nodes can be created by NAP.",
  ),
  'autoprovisioningNodePoolDefaults?': AutoprovisioningNodePoolDefaultsSchema.describe(
    'AutoprovisioningNodePoolDefaults contains defaults for a node pool created by NAP.',
  ),
  'autoscalingProfile?': type(
    "'PROFILE_UNSPECIFIED' | 'OPTIMIZE_UTILIZATION' | 'BALANCED'",
  ).describe('Defines autoscaling behaviour.'),
  'enableNodeAutoprovisioning?': type('boolean').describe(
    'Enables automatic node pool creation and deletion.',
  ),
  'resourceLimits?': type(ResourceLimitSchema)
    .array()
    .describe(
      'Contains global constraints regarding minimum and maximum amount of resources in the cluster.',
    ),
}).describe(
  'ClusterAutoscaling contains global, per-cluster information required by Cluster Autoscaler to automatically adjust the size of the cluster and create/delete node pools based on the current needs.',
)

export type ClusterAutoscaling = typeof ClusterAutoscalingSchema.infer

export const ClusterTelemetrySchema = type({
  'type?': type("'UNSPECIFIED' | 'DISABLED' | 'ENABLED' | 'SYSTEM_ONLY'").describe(
    'Type of the integration.',
  ),
}).describe('Telemetry integration for the cluster.')

export type ClusterTelemetry = typeof ClusterTelemetrySchema.infer

export const StatusConditionSchema = type({
  'canonicalCode?': type
    .enumerated(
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
    )
    .describe('Canonical code of the condition.'),
  'code?': type(
    "'UNKNOWN' | 'GCE_STOCKOUT' | 'GKE_SERVICE_ACCOUNT_DELETED' | 'GCE_QUOTA_EXCEEDED' | 'SET_BY_OPERATOR' | 'CLOUD_KMS_KEY_ERROR' | 'CA_EXPIRING'",
  ).describe(
    'Machine-friendly representation of the condition Deprecated. Use canonical_code instead.',
  ),
  'message?': type('string').describe('Human-friendly representation of the condition'),
}).describe(
  'StatusCondition describes why a cluster or a node pool has a certain status (e.g., ERROR or DEGRADED).',
)

export type StatusCondition = typeof StatusConditionSchema.infer

export const ConfidentialNodesSchema = type({
  'enabled?': type('boolean').describe('Whether Confidential Nodes feature is enabled.'),
}).describe(
  'ConfidentialNodes is configuration for the confidential nodes feature, which makes nodes run on confidential VMs.',
)

export type ConfidentialNodes = typeof ConfidentialNodesSchema.infer

export const CostManagementConfigSchema = type({
  'enabled?': type('boolean').describe('Whether the feature is enabled or not.'),
}).describe('Configuration for fine-grained cost management feature.')

export type CostManagementConfig = typeof CostManagementConfigSchema.infer

export const DatabaseEncryptionSchema = type({
  'keyName?': type('string').describe(
    'Name of CloudKMS key to use for the encryption of secrets in etcd. Ex. projects/my-project/locations/global/keyRings/my-ring/cryptoKeys/my-key',
  ),
  'state?': type("'UNKNOWN' | 'ENCRYPTED' | 'DECRYPTED'").describe(
    'The desired state of etcd encryption.',
  ),
}).describe('Configuration of etcd encryption.')

export type DatabaseEncryption = typeof DatabaseEncryptionSchema.infer

export const K8sBetaAPIConfigSchema = type({
  'enabledApis?': type('string[]').describe(
    'api name, e.g. storage.k8s.io/v1beta1/csistoragecapacities.',
  ),
}).describe('Kubernetes open source beta apis enabled on the cluster.')

export type K8sBetaAPIConfig = typeof K8sBetaAPIConfigSchema.infer

export const EnterpriseConfigSchema = type({
  'clusterTier?': type("'CLUSTER_TIER_UNSPECIFIED' | 'STANDARD' | 'ENTERPRISE'").describe(
    'Output only. [Output only] cluster_tier specifies the premium tier of the cluster.',
  ),
}).describe('EnterpriseConfig is the cluster enterprise configuration.')

export type EnterpriseConfig = typeof EnterpriseConfigSchema.infer

export const FleetSchema = type({
  'membership?': type('string').describe(
    '[Output only] The full resource name of the registered fleet membership of the cluster, in the format `//gkehub.googleapis.com/projects/*/locations/*/memberships/*`.',
  ),
  'preRegistered?': type('boolean').describe(
    '[Output only] Whether the cluster has been registered through the fleet API.',
  ),
  'project?': type('string').describe(
    'The Fleet host project(project ID or project number) where this cluster will be registered to. This field cannot be changed after the cluster has been registered.',
  ),
}).describe('Fleet is the fleet configuration for the cluster.')

export type Fleet = typeof FleetSchema.infer

export const IdentityServiceConfigSchema = type({
  'enabled?': type('boolean').describe('Whether to enable the Identity Service component'),
}).describe(
  'IdentityServiceConfig is configuration for Identity Service which allows customers to use external identity providers with the K8S API',
)

export type IdentityServiceConfig = typeof IdentityServiceConfigSchema.infer

export const PodCIDROverprovisionConfigSchema = type({
  'disable?': type('boolean').describe(
    'Whether Pod CIDR overprovisioning is disabled. Note: Pod CIDR overprovisioning is enabled by default.',
  ),
}).describe('[PRIVATE FIELD] Config for pod CIDR size overprovisioning.')

export type PodCIDROverprovisionConfig = typeof PodCIDROverprovisionConfigSchema.infer

export const IPAllocationPolicySchema = type({
  'additionalPodRangesConfig?': AdditionalPodRangesConfigSchema.describe(
    'Output only. [Output only] The additional pod ranges that are added to the cluster. These pod ranges can be used by new node pools to allocate pod IPs automatically. Once the range is removed it will not show up in IPAllocationPolicy.',
  ),
  'allowRouteOverlap?': type('boolean').describe(
    'If true, allow allocation of cluster CIDR ranges that overlap with certain kinds of network routes. By default we do not allow cluster CIDR ranges to intersect with any user declared routes. With allow_route_overlap == true, we allow overlapping with CIDR ranges that are larger than the cluster CIDR range. If this field is set to true, then cluster and services CIDRs must be fully-specified (e.g. `10.96.0.0/14`, but not `/14`), which means: 1) When `use_ip_aliases` is true, `cluster_ipv4_cidr_block` and `services_ipv4_cidr_block` must be fully-specified. 2) When `use_ip_aliases` is false, `cluster.cluster_ipv4_cidr` muse be fully-specified.',
  ),
  'clusterIpv4Cidr?': type('string').describe(
    'This field is deprecated, use cluster_ipv4_cidr_block.',
  ),
  'clusterIpv4CidrBlock?': type('string').describe(
    'The IP address range for the cluster pod IPs. If this field is set, then `cluster.cluster_ipv4_cidr` must be left blank. This field is only applicable when `use_ip_aliases` is true. Set to blank to have a range chosen with the default size. Set to /netmask (e.g. `/14`) to have a range chosen with a specific netmask. Set to a [CIDR](http://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing) notation (e.g. `10.96.0.0/14`) from the RFC-1918 private networks (e.g. `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`) to pick a specific range to use.',
  ),
  'clusterSecondaryRangeName?': type('string').describe(
    'The name of the secondary range to be used for the cluster CIDR block. The secondary range will be used for pod IP addresses. This must be an existing secondary range associated with the cluster subnetwork. This field is only applicable with use_ip_aliases and create_subnetwork is false.',
  ),
  'createSubnetwork?': type('boolean').describe(
    'Whether a new subnetwork will be created automatically for the cluster. This field is only applicable when `use_ip_aliases` is true.',
  ),
  'defaultPodIpv4RangeUtilization?': type('number').describe(
    'Output only. [Output only] The utilization of the cluster default IPv4 range for the pod. The ratio is Usage/[Total number of IPs in the secondary range], Usage=numNodes*numZones*podIPsPerNode.',
  ),
  'ipv6AccessType?': type("'IPV6_ACCESS_TYPE_UNSPECIFIED' | 'INTERNAL' | 'EXTERNAL'").describe(
    'The ipv6 access type (internal or external) when create_subnetwork is true',
  ),
  'nodeIpv4Cidr?': type('string').describe('This field is deprecated, use node_ipv4_cidr_block.'),
  'nodeIpv4CidrBlock?': type('string').describe(
    'The IP address range of the instance IPs in this cluster. This is applicable only if `create_subnetwork` is true. Set to blank to have a range chosen with the default size. Set to /netmask (e.g. `/14`) to have a range chosen with a specific netmask. Set to a [CIDR](http://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing) notation (e.g. `10.96.0.0/14`) from the RFC-1918 private networks (e.g. `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`) to pick a specific range to use.',
  ),
  'podCidrOverprovisionConfig?': PodCIDROverprovisionConfigSchema.describe(
    '[PRIVATE FIELD] Pod CIDR size overprovisioning config for the cluster. Pod CIDR size per node depends on max_pods_per_node. By default, the value of max_pods_per_node is doubled and then rounded off to next power of 2 to get the size of pod CIDR block per node. Example: max_pods_per_node of 30 would result in 64 IPs (/26). This config can disable the doubling of IPs (we still round off to next power of 2) Example: max_pods_per_node of 30 will result in 32 IPs (/27) when overprovisioning is disabled.',
  ),
  'servicesIpv4Cidr?': type('string').describe(
    'This field is deprecated, use services_ipv4_cidr_block.',
  ),
  'servicesIpv4CidrBlock?': type('string').describe(
    'The IP address range of the services IPs in this cluster. If blank, a range will be automatically chosen with the default size. This field is only applicable when `use_ip_aliases` is true. Set to blank to have a range chosen with the default size. Set to /netmask (e.g. `/14`) to have a range chosen with a specific netmask. Set to a [CIDR](http://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing) notation (e.g. `10.96.0.0/14`) from the RFC-1918 private networks (e.g. `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`) to pick a specific range to use.',
  ),
  'servicesIpv6CidrBlock?': type('string').describe(
    'Output only. [Output only] The services IPv6 CIDR block for the cluster.',
  ),
  'servicesSecondaryRangeName?': type('string').describe(
    'The name of the secondary range to be used as for the services CIDR block. The secondary range will be used for service ClusterIPs. This must be an existing secondary range associated with the cluster subnetwork. This field is only applicable with use_ip_aliases and create_subnetwork is false.',
  ),
  'stackType?': type("'STACK_TYPE_UNSPECIFIED' | 'IPV4' | 'IPV4_IPV6'").describe('IP stack type'),
  'subnetIpv6CidrBlock?': type('string').describe(
    "Output only. [Output only] The subnet's IPv6 CIDR block used by nodes and pods.",
  ),
  'subnetworkName?': type('string').describe(
    'A custom subnetwork name to be used if `create_subnetwork` is true. If this field is empty, then an automatic name will be chosen for the new subnetwork.',
  ),
  'tpuIpv4CidrBlock?': type('string').describe(
    'The IP address range of the Cloud TPUs in this cluster. If unspecified, a range will be automatically chosen with the default size. This field is only applicable when `use_ip_aliases` is true. If unspecified, the range will use the default size. Set to /netmask (e.g. `/14`) to have a range chosen with a specific netmask. Set to a [CIDR](http://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing) notation (e.g. `10.96.0.0/14`) from the RFC-1918 private networks (e.g. `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`) to pick a specific range to use. This field is deprecated, use cluster.tpu_config.ipv4_cidr_block instead.',
  ),
  'useIpAliases?': type('boolean').describe(
    'Whether alias IPs will be used for pod IPs in the cluster. This is used in conjunction with use_routes. It cannot be true if use_routes is true. If both use_ip_aliases and use_routes are false, then the server picks the default IP allocation mode',
  ),
  'useRoutes?': type('boolean').describe(
    'Whether routes will be used for pod IPs in the cluster. This is used in conjunction with use_ip_aliases. It cannot be true if use_ip_aliases is true. If both use_ip_aliases and use_routes are false, then the server picks the default IP allocation mode',
  ),
}).describe('Configuration for controlling how IPs are allocated in the cluster.')

export type IPAllocationPolicy = typeof IPAllocationPolicySchema.infer

export const LegacyAbacSchema = type({
  'enabled?': type('boolean').describe(
    'Whether the ABAC authorizer is enabled for this cluster. When enabled, identities in the system, including service accounts, nodes, and controllers, will have statically granted permissions beyond those provided by the RBAC configuration or IAM.',
  ),
}).describe('Configuration for the legacy Attribute Based Access Control authorization mode.')

export type LegacyAbac = typeof LegacyAbacSchema.infer

export const LoggingComponentConfigSchema = type({
  'enableComponents?': type(
    "'COMPONENT_UNSPECIFIED' | 'SYSTEM_COMPONENTS' | 'WORKLOADS' | 'APISERVER' | 'SCHEDULER' | 'CONTROLLER_MANAGER'",
  )
    .array()
    .describe('Select components to collect logs. An empty set would disable all logging.'),
}).describe('LoggingComponentConfig is cluster logging component configuration.')

export type LoggingComponentConfig = typeof LoggingComponentConfigSchema.infer

export const LoggingConfigSchema = type({
  'componentConfig?': LoggingComponentConfigSchema.describe('Logging components configuration'),
}).describe('LoggingConfig is cluster logging configuration.')

export type LoggingConfig = typeof LoggingConfigSchema.infer

export const DailyMaintenanceWindowSchema = type({
  'duration?': type('string').describe(
    '[Output only] Duration of the time window, automatically chosen to be smallest possible in the given scenario.',
  ),
  'startTime?': type('string').describe(
    'Time within the maintenance window to start the maintenance operations. It must be in format "HH:MM", where HH : [00-23] and MM : [00-59] GMT.',
  ),
}).describe('Time window specified for daily maintenance operations.')

export type DailyMaintenanceWindow = typeof DailyMaintenanceWindowSchema.infer

export const MaintenanceExclusionOptionsSchema = type({
  'scope?': type("'NO_UPGRADES' | 'NO_MINOR_UPGRADES' | 'NO_MINOR_OR_NODE_UPGRADES'").describe(
    'Scope specifies the upgrade scope which upgrades are blocked by the exclusion.',
  ),
}).describe('Represents the Maintenance exclusion option.')

export type MaintenanceExclusionOptions = typeof MaintenanceExclusionOptionsSchema.infer

export const TimeWindowSchema = type({
  'endTime?': type('string').describe(
    'The time that the window ends. The end time should take place after the start time.',
  ),
  'maintenanceExclusionOptions?': MaintenanceExclusionOptionsSchema.describe(
    'MaintenanceExclusionOptions provides maintenance exclusion related options.',
  ),
  'startTime?': type('string').describe('The time that the window first starts.'),
}).describe('Represents an arbitrary window of time.')

export type TimeWindow = typeof TimeWindowSchema.infer

export const RecurringTimeWindowSchema = type({
  'recurrence?': type('string').describe(
    "An RRULE (https://tools.ietf.org/html/rfc5545#section-3.8.5.3) for how this window reccurs. They go on for the span of time between the start and end time. For example, to have something repeat every weekday, you'd use: `FREQ=WEEKLY;BYDAY=MO,TU,WE,TH,FR` To repeat some window daily (equivalent to the DailyMaintenanceWindow): `FREQ=DAILY` For the first weekend of every month: `FREQ=MONTHLY;BYSETPOS=1;BYDAY=SA,SU` This specifies how frequently the window starts. Eg, if you wanted to have a 9-5 UTC-4 window every weekday, you'd use something like: ``` start time = 2019-01-01T09:00:00-0400 end time = 2019-01-01T17:00:00-0400 recurrence = FREQ=WEEKLY;BYDAY=MO,TU,WE,TH,FR ``` Windows can span multiple days. Eg, to make the window encompass every weekend from midnight Saturday till the last minute of Sunday UTC: ``` start time = 2019-01-05T00:00:00Z end time = 2019-01-07T23:59:00Z recurrence = FREQ=WEEKLY;BYDAY=SA ``` Note the start and end time's specific dates are largely arbitrary except to specify duration of the window and when it first starts. The FREQ values of HOURLY, MINUTELY, and SECONDLY are not supported.",
  ),
  'window?': TimeWindowSchema.describe('The window of the first recurrence.'),
}).describe('Represents an arbitrary window of time that recurs.')

export type RecurringTimeWindow = typeof RecurringTimeWindowSchema.infer

export const MaintenanceWindowSchema = type({
  'dailyMaintenanceWindow?': DailyMaintenanceWindowSchema.describe(
    'DailyMaintenanceWindow specifies a daily maintenance operation window.',
  ),
  'maintenanceExclusions?': type({ '[string]': TimeWindowSchema }).describe(
    'Exceptions to maintenance window. Non-emergency maintenance should not occur in these windows.',
  ),
  'recurringWindow?': RecurringTimeWindowSchema.describe(
    'RecurringWindow specifies some number of recurring time periods for maintenance to occur. The time windows may be overlapping. If no maintenance windows are set, maintenance can occur at any time.',
  ),
}).describe('MaintenanceWindow defines the maintenance window to be used for the cluster.')

export type MaintenanceWindow = typeof MaintenanceWindowSchema.infer

export const MaintenancePolicySchema = type({
  'resourceVersion?': type('string').describe(
    "A hash identifying the version of this policy, so that updates to fields of the policy won't accidentally undo intermediate changes (and so that users of the API unaware of some fields won't accidentally remove other fields). Make a `get()` request to the cluster to get the current resource version and include it with requests to set the policy.",
  ),
  'window?': MaintenanceWindowSchema.describe(
    'Specifies the maintenance window in which maintenance may be performed.',
  ),
}).describe('MaintenancePolicy defines the maintenance policy to be used for the cluster.')

export type MaintenancePolicy = typeof MaintenancePolicySchema.infer

export const MasterSchema = type({}).describe(
  'Master is the configuration for components on master.',
)

export type Master = typeof MasterSchema.infer

export const MasterAuthSchema = type({
  'clientCertificate?': type('string').describe(
    '[Output only] Base64-encoded public certificate used by clients to authenticate to the cluster endpoint.',
  ),
  'clientCertificateConfig?': ClientCertificateConfigSchema.describe(
    'Configuration for client certificate authentication on the cluster. For clusters before v1.12, if no configuration is specified, a client certificate is issued.',
  ),
  'clientKey?': type('string').describe(
    '[Output only] Base64-encoded private key used by clients to authenticate to the cluster endpoint.',
  ),
  'clusterCaCertificate?': 'string',
  'password?': type('string').describe(
    'The password to use for HTTP basic authentication to the master endpoint. Because the master endpoint is open to the Internet, you should create a strong password. If a password is provided for cluster creation, username must be non-empty. Warning: basic authentication is deprecated, and will be removed in GKE control plane versions 1.19 and newer. For a list of recommended authentication methods, see: https://cloud.google.com/kubernetes-engine/docs/how-to/api-server-authentication',
  ),
  'username?': type('string').describe(
    'The username to use for HTTP basic authentication to the master endpoint. For clusters v1.6.0 and later, basic authentication can be disabled by leaving username unspecified (or setting it to the empty string). Warning: basic authentication is deprecated, and will be removed in GKE control plane versions 1.19 and newer. For a list of recommended authentication methods, see: https://cloud.google.com/kubernetes-engine/docs/how-to/api-server-authentication',
  ),
}).describe(
  'The authentication information for accessing the master endpoint. Authentication can be done using HTTP basic auth or using client certificates.',
)

export type MasterAuth = typeof MasterAuthSchema.infer

export const MasterAuthorizedNetworksConfigSchema = type({
  'cidrBlocks?': type(CidrBlockSchema)
    .array()
    .describe(
      'cidr_blocks define up to 10 external networks that could access Kubernetes master through HTTPS.',
    ),
  'enabled?': type('boolean').describe('Whether or not master authorized networks is enabled.'),
  'gcpPublicCidrsAccessEnabled?': type('boolean').describe(
    'Whether master is accessbile via Google Compute Engine Public IP addresses.',
  ),
}).describe(
  'Configuration options for the master authorized networks feature. Enabled master authorized networks will disallow all external traffic to access Kubernetes master through HTTPS except traffic from the given CIDR blocks, Google Compute Engine Public IPs and Google Prod IPs.',
)

export type MasterAuthorizedNetworksConfig = typeof MasterAuthorizedNetworksConfigSchema.infer

export const MeshCertificatesSchema = type({
  'enableCertificates?': type('boolean').describe(
    'enable_certificates controls issuance of workload mTLS certificates. If set, the GKE Workload Identity Certificates controller and node agent will be deployed in the cluster, which can then be configured by creating a WorkloadCertificateConfig Custom Resource. Requires Workload Identity (workload_pool must be non-empty).',
  ),
}).describe('Configuration for issuance of mTLS keys and certificates to Kubernetes pods.')

export type MeshCertificates = typeof MeshCertificatesSchema.infer

export const MonitoringComponentConfigSchema = type({
  'enableComponents?': type(
    "'COMPONENT_UNSPECIFIED' | 'SYSTEM_COMPONENTS' | 'WORKLOADS' | 'APISERVER' | 'SCHEDULER' | 'CONTROLLER_MANAGER' | 'STORAGE' | 'HPA' | 'POD' | 'DAEMONSET' | 'DEPLOYMENT' | 'STATEFULSET'",
  )
    .array()
    .describe('Select components to collect metrics. An empty set would disable all monitoring.'),
}).describe('MonitoringComponentConfig is cluster monitoring component configuration.')

export type MonitoringComponentConfig = typeof MonitoringComponentConfigSchema.infer

export const ManagedPrometheusConfigSchema = type({
  'enabled?': type('boolean').describe('Enable Managed Collection.'),
}).describe(
  'ManagedPrometheusConfig defines the configuration for Google Cloud Managed Service for Prometheus.',
)

export type ManagedPrometheusConfig = typeof ManagedPrometheusConfigSchema.infer

export const MonitoringConfigSchema = type({
  'advancedDatapathObservabilityConfig?': AdvancedDatapathObservabilityConfigSchema.describe(
    'Configuration of Advanced Datapath Observability features.',
  ),
  'componentConfig?': MonitoringComponentConfigSchema.describe(
    'Monitoring components configuration',
  ),
  'managedPrometheusConfig?': ManagedPrometheusConfigSchema.describe(
    'Enable Google Cloud Managed Service for Prometheus in the cluster.',
  ),
}).describe('MonitoringConfig is cluster monitoring configuration.')

export type MonitoringConfig = typeof MonitoringConfigSchema.infer

export const DefaultSnatStatusSchema = type({
  'disabled?': type('boolean').describe('Disables cluster default sNAT rules.'),
}).describe(
  'DefaultSnatStatus contains the desired state of whether default sNAT should be disabled on the cluster.',
)

export type DefaultSnatStatus = typeof DefaultSnatStatusSchema.infer

export const DNSConfigSchema = type({
  'clusterDns?': type(
    "'PROVIDER_UNSPECIFIED' | 'PLATFORM_DEFAULT' | 'CLOUD_DNS' | 'KUBE_DNS'",
  ).describe('cluster_dns indicates which in-cluster DNS provider should be used.'),
  'clusterDnsDomain?': type('string').describe(
    'cluster_dns_domain is the suffix used for all cluster service records.',
  ),
  'clusterDnsScope?': type("'DNS_SCOPE_UNSPECIFIED' | 'CLUSTER_SCOPE' | 'VPC_SCOPE'").describe(
    'cluster_dns_scope indicates the scope of access to cluster DNS records.',
  ),
}).describe('DNSConfig contains the desired set of options for configuring clusterDNS.')

export type DNSConfig = typeof DNSConfigSchema.infer

export const GatewayAPIConfigSchema = type({
  'channel?': type(
    "'CHANNEL_UNSPECIFIED' | 'CHANNEL_DISABLED' | 'CHANNEL_EXPERIMENTAL' | 'CHANNEL_STANDARD'",
  ).describe('The Gateway API release channel to use for Gateway API.'),
}).describe('GatewayAPIConfig contains the desired config of Gateway API on this cluster.')

export type GatewayAPIConfig = typeof GatewayAPIConfigSchema.infer

export const ClusterNetworkPerformanceConfigSchema = type({
  'totalEgressBandwidthTier?': type("'TIER_UNSPECIFIED' | 'TIER_1'").describe(
    'Specifies the total network bandwidth tier for the NodePool.',
  ),
}).describe('Configuration of all network bandwidth tiers')

export type ClusterNetworkPerformanceConfig = typeof ClusterNetworkPerformanceConfigSchema.infer

export const ServiceExternalIPsConfigSchema = type({
  'enabled?': type('boolean').describe(
    'Whether Services with ExternalIPs field are allowed or not.',
  ),
}).describe('Config to block services with externalIPs field.')

export type ServiceExternalIPsConfig = typeof ServiceExternalIPsConfigSchema.infer

export const NetworkConfigSchema = type({
  'datapathProvider?': type(
    "'DATAPATH_PROVIDER_UNSPECIFIED' | 'LEGACY_DATAPATH' | 'ADVANCED_DATAPATH'",
  ).describe(
    'The desired datapath provider for this cluster. By default, uses the IPTables-based kube-proxy implementation.',
  ),
  'defaultSnatStatus?': DefaultSnatStatusSchema.describe(
    'Whether the cluster disables default in-node sNAT rules. In-node sNAT rules will be disabled when default_snat_status is disabled. When disabled is set to false, default IP masquerade rules will be applied to the nodes to prevent sNAT on cluster internal traffic.',
  ),
  'dnsConfig?': DNSConfigSchema.describe('DNSConfig contains clusterDNS config for this cluster.'),
  'enableFqdnNetworkPolicy?': type('boolean').describe(
    'Whether FQDN Network Policy is enabled on this cluster.',
  ),
  'enableIntraNodeVisibility?': type('boolean').describe(
    'Whether Intra-node visibility is enabled for this cluster. This makes same node pod to pod traffic visible for VPC network.',
  ),
  'enableL4ilbSubsetting?': type('boolean').describe(
    'Whether L4ILB Subsetting is enabled for this cluster.',
  ),
  'enableMultiNetworking?': type('boolean').describe(
    'Whether multi-networking is enabled for this cluster.',
  ),
  'gatewayApiConfig?': GatewayAPIConfigSchema.describe(
    'GatewayAPIConfig contains the desired config of Gateway API on this cluster.',
  ),
  'inTransitEncryptionConfig?': type(
    "'IN_TRANSIT_ENCRYPTION_CONFIG_UNSPECIFIED' | 'IN_TRANSIT_ENCRYPTION_DISABLED' | 'IN_TRANSIT_ENCRYPTION_INTER_NODE_TRANSPARENT'",
  ).describe('Specify the details of in-transit encryption.'),
  'network?': type('string').describe(
    'Output only. The relative name of the Google Compute Engine network(https://cloud.google.com/compute/docs/networks-and-firewalls#networks) to which the cluster is connected. Example: projects/my-project/global/networks/my-network',
  ),
  'networkPerformanceConfig?': ClusterNetworkPerformanceConfigSchema.describe(
    'Network bandwidth tier configuration.',
  ),
  'privateIpv6GoogleAccess?': type(
    "'PRIVATE_IPV6_GOOGLE_ACCESS_UNSPECIFIED' | 'PRIVATE_IPV6_GOOGLE_ACCESS_DISABLED' | 'PRIVATE_IPV6_GOOGLE_ACCESS_TO_GOOGLE' | 'PRIVATE_IPV6_GOOGLE_ACCESS_BIDIRECTIONAL'",
  ).describe(
    'The desired state of IPv6 connectivity to Google Services. By default, no private IPv6 access to or from Google Services (all access will be via IPv4)',
  ),
  'serviceExternalIpsConfig?': ServiceExternalIPsConfigSchema.describe(
    'ServiceExternalIPsConfig specifies if services with externalIPs field are blocked or not.',
  ),
  'subnetwork?': type('string').describe(
    'Output only. The relative name of the Google Compute Engine [subnetwork](https://cloud.google.com/compute/docs/vpc) to which the cluster is connected. Example: projects/my-project/regions/us-central1/subnetworks/my-subnet',
  ),
}).describe('NetworkConfig reports the relative names of network & subnetwork.')

export type NetworkConfig = typeof NetworkConfigSchema.infer

export const NetworkPolicySchema = type({
  'enabled?': type('boolean').describe('Whether network policy is enabled on the cluster.'),
  'provider?': type("'PROVIDER_UNSPECIFIED' | 'CALICO'").describe(
    'The selected network policy provider.',
  ),
}).describe(
  'Configuration options for the NetworkPolicy feature. https://kubernetes.io/docs/concepts/services-networking/networkpolicies/',
)

export type NetworkPolicy = typeof NetworkPolicySchema.infer

export const EphemeralStorageConfigSchema = type({
  'localSsdCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "Number of local SSDs to use to back ephemeral storage. Uses NVMe interfaces. The limit for this value is dependent upon the maximum number of disk available on a machine per zone. See: https://cloud.google.com/compute/docs/disks/local-ssd for more information. A zero (or unset) value has different meanings depending on machine type being used: 1. For pre-Gen3 machines, which support flexible numbers of local ssds, zero (or unset) means to disable using local SSDs as ephemeral storage. 2. For Gen3 machines which dictate a specific number of local ssds, zero (or unset) means to use the default number of local ssds that goes with that machine type. For example, for a c3-standard-8-lssd machine, 2 local ssds would be provisioned. For c3-standard-8 (which doesn't support local ssds), 0 will be provisioned. See https://cloud.google.com/compute/docs/disks/local-ssd#choose_number_local_ssds for more info.",
  ),
}).describe('EphemeralStorageConfig contains configuration for the ephemeral storage filesystem.')

export type EphemeralStorageConfig = typeof EphemeralStorageConfigSchema.infer

export const EphemeralStorageLocalSsdConfigSchema = type({
  'localSsdCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "Number of local SSDs to use to back ephemeral storage. Uses NVMe interfaces. A zero (or unset) value has different meanings depending on machine type being used: 1. For pre-Gen3 machines, which support flexible numbers of local ssds, zero (or unset) means to disable using local SSDs as ephemeral storage. The limit for this value is dependent upon the maximum number of disk available on a machine per zone. See: https://cloud.google.com/compute/docs/disks/local-ssd for more information. 2. For Gen3 machines which dictate a specific number of local ssds, zero (or unset) means to use the default number of local ssds that goes with that machine type. For example, for a c3-standard-8-lssd machine, 2 local ssds would be provisioned. For c3-standard-8 (which doesn't support local ssds), 0 will be provisioned. See https://cloud.google.com/compute/docs/disks/local-ssd#choose_number_local_ssds for more info.",
  ),
}).describe(
  'EphemeralStorageLocalSsdConfig contains configuration for the node ephemeral storage using Local SSDs.',
)

export type EphemeralStorageLocalSsdConfig = typeof EphemeralStorageLocalSsdConfigSchema.infer

export const FastSocketSchema = type({
  'enabled?': type('boolean').describe(
    'Whether Fast Socket features are enabled in the node pool.',
  ),
}).describe('Configuration of Fast Socket feature.')

export type FastSocket = typeof FastSocketSchema.infer

export const GcfsConfigSchema = type({
  'enabled?': type('boolean').describe('Whether to use GCFS.'),
}).describe('GcfsConfig contains configurations of Google Container File System.')

export type GcfsConfig = typeof GcfsConfigSchema.infer

export const VirtualNICSchema = type({
  'enabled?': type('boolean').describe('Whether gVNIC features are enabled in the node pool.'),
}).describe('Configuration of gVNIC feature.')

export type VirtualNIC = typeof VirtualNICSchema.infer

export const OpportunisticMaintenanceStrategySchema = type({
  'maintenanceAvailabilityWindow?': type('string').describe(
    'The window of time that opportunistic maintenance can run. Example: A setting of 14 days implies that opportunistic maintenance can only be ran in the 2 weeks leading up to the scheduled maintenance date. Setting 28 days allows opportunistic maintenance to run at any time in the scheduled maintenance window (all `PERIODIC` maintenance is set 28 days in advance).',
  ),
  'minNodesPerPool?': type('string').describe(
    'The minimum nodes required to be available in a pool. Blocks maintenance if it would cause the number of running nodes to dip below this value.',
  ),
  'nodeIdleTimeWindow?': type('string').describe(
    'The amount of time that a node can remain idle (no customer owned workloads running), before triggering maintenance.',
  ),
}).describe('Strategy that will trigger maintenance on behalf of the customer.')

export type OpportunisticMaintenanceStrategy = typeof OpportunisticMaintenanceStrategySchema.infer

export const HostMaintenancePolicySchema = type({
  'maintenanceInterval?': type(
    "'MAINTENANCE_INTERVAL_UNSPECIFIED' | 'AS_NEEDED' | 'PERIODIC'",
  ).describe('Specifies the frequency of planned maintenance events.'),
  'opportunisticMaintenanceStrategy?': OpportunisticMaintenanceStrategySchema.describe(
    'Strategy that will trigger maintenance on behalf of the customer.',
  ),
}).describe(
  'HostMaintenancePolicy contains the maintenance policy for the hosts on which the GKE VMs run on.',
)

export type HostMaintenancePolicy = typeof HostMaintenancePolicySchema.infer

export const NodeKubeletConfigSchema = type({
  'cpuCfsQuota?': type('boolean').describe(
    "Enable CPU CFS quota enforcement for containers that specify CPU limits. This option is enabled by default which makes kubelet use CFS quota (https://www.kernel.org/doc/Documentation/scheduler/sched-bwc.txt) to enforce container CPU limits. Otherwise, CPU limits will not be enforced at all. Disable this option to mitigate CPU throttling problems while still having your pods to be in Guaranteed QoS class by specifying the CPU limits. The default value is 'true' if unspecified.",
  ),
  'cpuCfsQuotaPeriod?': type('string').describe(
    'Set the CPU CFS quota period value \'cpu.cfs_period_us\'. The string must be a sequence of decimal numbers, each with optional fraction and a unit suffix, such as "300ms". Valid time units are "ns", "us" (or "µs"), "ms", "s", "m", "h". The value must be a positive duration.',
  ),
  'cpuManagerPolicy?': type('string').describe(
    'Control the CPU management policy on the node. See https://kubernetes.io/docs/tasks/administer-cluster/cpu-management-policies/ The following values are allowed. * "none": the default, which represents the existing scheduling behavior. * "static": allows pods with certain resource characteristics to be granted increased CPU affinity and exclusivity on the node. The default value is \'none\' if unspecified.',
  ),
  'insecureKubeletReadonlyPortEnabled?': type('boolean').describe(
    'Enable or disable Kubelet read only port.',
  ),
  'podPidsLimit?': type('string').describe(
    'Set the Pod PID limits. See https://kubernetes.io/docs/concepts/policy/pid-limiting/#pod-pid-limits Controls the maximum number of processes allowed to run in a pod. The value must be greater than or equal to 1024 and less than 4194304.',
  ),
}).describe('Node kubelet configs.')

export type NodeKubeletConfig = typeof NodeKubeletConfigSchema.infer

export const LinuxNodeConfigSchema = type({
  'cgroupMode?': type("'CGROUP_MODE_UNSPECIFIED' | 'CGROUP_MODE_V1' | 'CGROUP_MODE_V2'").describe(
    'cgroup_mode specifies the cgroup mode to be used on the node.',
  ),
  'sysctls?': type({ '[string]': 'string' }).describe(
    'The Linux kernel parameters to be applied to the nodes and all pods running on the nodes. The following parameters are supported. net.core.busy_poll net.core.busy_read net.core.netdev_max_backlog net.core.rmem_max net.core.wmem_default net.core.wmem_max net.core.optmem_max net.core.somaxconn net.ipv4.tcp_rmem net.ipv4.tcp_wmem net.ipv4.tcp_tw_reuse',
  ),
}).describe('Parameters that can be configured on Linux nodes.')

export type LinuxNodeConfig = typeof LinuxNodeConfigSchema.infer

export const LocalNvmeSsdBlockConfigSchema = type({
  'localSsdCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "Number of local NVMe SSDs to use. The limit for this value is dependent upon the maximum number of disk available on a machine per zone. See: https://cloud.google.com/compute/docs/disks/local-ssd for more information. A zero (or unset) value has different meanings depending on machine type being used: 1. For pre-Gen3 machines, which support flexible numbers of local ssds, zero (or unset) means to disable using local SSDs as ephemeral storage. 2. For Gen3 machines which dictate a specific number of local ssds, zero (or unset) means to use the default number of local ssds that goes with that machine type. For example, for a c3-standard-8-lssd machine, 2 local ssds would be provisioned. For c3-standard-8 (which doesn't support local ssds), 0 will be provisioned. See https://cloud.google.com/compute/docs/disks/local-ssd#choose_number_local_ssds for more info.",
  ),
}).describe('LocalNvmeSsdBlockConfig contains configuration for using raw-block local NVMe SSDs')

export type LocalNvmeSsdBlockConfig = typeof LocalNvmeSsdBlockConfigSchema.infer

export const LoggingVariantConfigSchema = type({
  'variant?': type("'VARIANT_UNSPECIFIED' | 'DEFAULT' | 'MAX_THROUGHPUT'").describe(
    'Logging variant deployed on nodes.',
  ),
}).describe('LoggingVariantConfig specifies the behaviour of the logging component.')

export type LoggingVariantConfig = typeof LoggingVariantConfigSchema.infer

export const NodePoolLoggingConfigSchema = type({
  'variantConfig?': LoggingVariantConfigSchema.describe('Logging variant configuration.'),
}).describe('NodePoolLoggingConfig specifies logging configuration for nodepools.')

export type NodePoolLoggingConfig = typeof NodePoolLoggingConfigSchema.infer

export const ReservationAffinitySchema = type({
  'consumeReservationType?': type(
    "'UNSPECIFIED' | 'NO_RESERVATION' | 'ANY_RESERVATION' | 'SPECIFIC_RESERVATION'",
  ).describe('Corresponds to the type of reservation consumption.'),
  'key?': type('string').describe(
    'Corresponds to the label key of a reservation resource. To target a SPECIFIC_RESERVATION by name, specify "compute.googleapis.com/reservation-name" as the key and specify the name of your reservation as its value.',
  ),
  'values?': type('string[]').describe(
    'Corresponds to the label value(s) of reservation resource(s).',
  ),
}).describe(
  '[ReservationAffinity](https://cloud.google.com/compute/docs/instances/reserving-zonal-resources) is the configuration of desired reservation which instances could take capacity from.',
)

export type ReservationAffinity = typeof ReservationAffinitySchema.infer

export const ResourceManagerTagsSchema = type({
  'tags?': type({ '[string]': 'string' }).describe(
    'Tags must be in one of the following formats ([KEY]=[VALUE]) 1. `tagKeys/{tag_key_id}=tagValues/{tag_value_id}` 2. `{org_id}/{tag_key_name}={tag_value_name}` 3. `{project_id}/{tag_key_name}={tag_value_name}`',
  ),
}).describe(
  'A map of resource manager tag keys and values to be attached to the nodes for managing Compute Engine firewalls using Network Firewall Policies. Tags must be according to specifications in https://cloud.google.com/vpc/docs/tags-firewalls-overview#specifications. A maximum of 5 tag key-value pairs can be specified. Existing tags will be replaced with new values.',
)

export type ResourceManagerTags = typeof ResourceManagerTagsSchema.infer

export const SandboxConfigSchema = type({
  'sandboxType?': type('string').describe(
    "Type of the sandbox to use for the node (e.g. 'gvisor')",
  ),
  'type?': type("'UNSPECIFIED' | 'GVISOR'").describe('Type of the sandbox to use for the node.'),
}).describe('SandboxConfig contains configurations of the sandbox to use for the node.')

export type SandboxConfig = typeof SandboxConfigSchema.infer

export const SecondaryBootDiskSchema = type({
  'diskImage?': type('string').describe('Fully-qualified resource ID for an existing disk image.'),
  'mode?': type("'MODE_UNSPECIFIED' | 'CONTAINER_IMAGE_CACHE'").describe(
    'Disk mode (container image cache, etc.)',
  ),
}).describe(
  'SecondaryBootDisk represents a persistent disk attached to a node with special configurations based on its mode.',
)

export type SecondaryBootDisk = typeof SecondaryBootDiskSchema.infer

export const NodeAffinitySchema = type({
  'key?': type('string').describe('Key for NodeAffinity.'),
  'operator?': type("'OPERATOR_UNSPECIFIED' | 'IN' | 'NOT_IN'").describe(
    'Operator for NodeAffinity.',
  ),
  'values?': type('string[]').describe('Values for NodeAffinity.'),
}).describe(
  'Specifies the NodeAffinity key, values, and affinity operator according to [shared sole tenant node group affinities](https://cloud.google.com/compute/docs/nodes/sole-tenant-nodes#node_affinity_and_anti-affinity).',
)

export type NodeAffinity = typeof NodeAffinitySchema.infer

export const SoleTenantConfigSchema = type({
  'nodeAffinities?': type(NodeAffinitySchema)
    .array()
    .describe('NodeAffinities used to match to a shared sole tenant node group.'),
}).describe(
  'SoleTenantConfig contains the NodeAffinities to specify what shared sole tenant node groups should back the node pool.',
)

export type SoleTenantConfig = typeof SoleTenantConfigSchema.infer

export const NodeTaintSchema = type({
  'effect?': type(
    "'EFFECT_UNSPECIFIED' | 'NO_SCHEDULE' | 'PREFER_NO_SCHEDULE' | 'NO_EXECUTE'",
  ).describe('Effect for taint.'),
  'key?': type('string').describe('Key for taint.'),
  'value?': type('string').describe('Value for taint.'),
}).describe(
  'Kubernetes taint is composed of three fields: key, value, and effect. Effect can only be one of three types: NoSchedule, PreferNoSchedule or NoExecute. See [here](https://kubernetes.io/docs/concepts/configuration/taint-and-toleration) for more information, including usage and the valid values.',
)

export type NodeTaint = typeof NodeTaintSchema.infer

export const WindowsNodeConfigSchema = type({
  'osVersion?': type(
    "'OS_VERSION_UNSPECIFIED' | 'OS_VERSION_LTSC2019' | 'OS_VERSION_LTSC2022'",
  ).describe('OSVersion specifies the Windows node config to be used on the node'),
}).describe(
  'Parameters that can be configured on Windows nodes. Windows Node Config that define the parameters that will be used to configure the Windows node pool settings',
)

export type WindowsNodeConfig = typeof WindowsNodeConfigSchema.infer

export const WorkloadMetadataConfigSchema = type({
  'mode?': type("'MODE_UNSPECIFIED' | 'GCE_METADATA' | 'GKE_METADATA'").describe(
    'Mode is the configuration for how to expose metadata to workloads running on the node pool.',
  ),
  'nodeMetadata?': type("'UNSPECIFIED' | 'SECURE' | 'EXPOSE' | 'GKE_METADATA_SERVER'").describe(
    'NodeMetadata is the configuration for how to expose metadata to the workloads running on the node.',
  ),
}).describe(
  'WorkloadMetadataConfig defines the metadata configuration to expose to workloads on the node pool.',
)

export type WorkloadMetadataConfig = typeof WorkloadMetadataConfigSchema.infer

export const NodeConfigSchema = type({
  'accelerators?': type(AcceleratorConfigSchema)
    .array()
    .describe(
      'A list of hardware accelerators to be attached to each node. See https://cloud.google.com/compute/docs/gpus for more information about support for GPUs.',
    ),
  'advancedMachineFeatures?': AdvancedMachineFeaturesSchema.describe(
    'Advanced features for the Compute Engine VM.',
  ),
  'bootDiskKmsKey?': type('string').describe(
    ' The Customer Managed Encryption Key used to encrypt the boot disk attached to each node in the node pool. This should be of the form projects/[KEY_PROJECT_ID]/locations/[LOCATION]/keyRings/[RING_NAME]/cryptoKeys/[KEY_NAME]. For more information about protecting resources with Cloud KMS Keys please see: https://cloud.google.com/compute/docs/disks/customer-managed-encryption',
  ),
  'confidentialNodes?': ConfidentialNodesSchema.describe(
    'Confidential nodes config. All the nodes in the node pool will be Confidential VM once enabled.',
  ),
  'diskSizeGb?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Size of the disk attached to each node, specified in GB. The smallest allowed disk size is 10GB. If unspecified, the default disk size is 100GB.',
  ),
  'diskType?': type('string').describe(
    "Type of the disk attached to each node (e.g. 'pd-standard', 'pd-ssd' or 'pd-balanced') If unspecified, the default disk type is 'pd-standard'",
  ),
  'enableConfidentialStorage?': type('boolean').describe('Optional. Reserved for future use.'),
  'ephemeralStorageConfig?': EphemeralStorageConfigSchema.describe(
    'Parameters for the ephemeral storage filesystem. If unspecified, ephemeral storage is backed by the boot disk.',
  ),
  'ephemeralStorageLocalSsdConfig?': EphemeralStorageLocalSsdConfigSchema.describe(
    'Parameters for the node ephemeral storage using Local SSDs. If unspecified, ephemeral storage is backed by the boot disk. This field is functionally equivalent to the ephemeral_storage_config',
  ),
  'fastSocket?': FastSocketSchema.describe('Enable or disable NCCL fast socket for the node pool.'),
  'gcfsConfig?': GcfsConfigSchema.describe('GCFS (Google Container File System) configs.'),
  'gvnic?': VirtualNICSchema.describe('Enable or disable gvnic on the node pool.'),
  'hostMaintenancePolicy?': HostMaintenancePolicySchema.describe(
    'HostMaintenancePolicy contains the desired maintenance policy for the Google Compute Engine hosts.',
  ),
  'imageType?': type('string').describe(
    'The image type to use for this node. Note that for a given image type, the latest version of it will be used. Please see https://cloud.google.com/kubernetes-engine/docs/concepts/node-images for available image types.',
  ),
  'kubeletConfig?': NodeKubeletConfigSchema.describe('Node kubelet configs.'),
  'labels?': type({ '[string]': 'string' }).describe(
    "The map of Kubernetes labels (key/value pairs) to be applied to each node. These will added in addition to any default label(s) that Kubernetes may apply to the node. In case of conflict in label keys, the applied set may differ depending on the Kubernetes version -- it's best to assume the behavior is undefined and conflicts should be avoided. For more information, including usage and the valid values, see: https://kubernetes.io/docs/concepts/overview/working-with-objects/labels/",
  ),
  'linuxNodeConfig?': LinuxNodeConfigSchema.describe(
    'Parameters that can be configured on Linux nodes.',
  ),
  'localNvmeSsdBlockConfig?': LocalNvmeSsdBlockConfigSchema.describe(
    'Parameters for using raw-block Local NVMe SSDs.',
  ),
  'localSsdCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of local SSD disks to be attached to the node. The limit for this value is dependent upon the maximum number of disks available on a machine per zone. See: https://cloud.google.com/compute/docs/disks/local-ssd for more information.',
  ),
  'loggingConfig?': NodePoolLoggingConfigSchema.describe('Logging configuration.'),
  'machineType?': type('string').describe(
    'The name of a Google Compute Engine [machine type](https://cloud.google.com/compute/docs/machine-types). If unspecified, the default machine type is `e2-medium`.',
  ),
  'metadata?': type({ '[string]': 'string' }).describe(
    'The metadata key/value pairs assigned to instances in the cluster. Keys must conform to the regexp `[a-zA-Z0-9-_]+` and be less than 128 bytes in length. These are reflected as part of a URL in the metadata server. Additionally, to avoid ambiguity, keys must not conflict with any other metadata keys for the project or be one of the reserved keys: - "cluster-location" - "cluster-name" - "cluster-uid" - "configure-sh" - "containerd-configure-sh" - "enable-oslogin" - "gci-ensure-gke-docker" - "gci-metrics-enabled" - "gci-update-strategy" - "instance-template" - "kube-env" - "startup-script" - "user-data" - "disable-address-manager" - "windows-startup-script-ps1" - "common-psm1" - "k8s-node-setup-psm1" - "install-ssh-psm1" - "user-profile-psm1" Values are free-form strings, and only have meaning as interpreted by the image running in the instance. The only restriction placed on them is that each value\'s size must be less than or equal to 32 KB. The total size of all keys and values must be less than 512 KB.',
  ),
  'minCpuPlatform?': type('string').describe(
    'Minimum CPU platform to be used by this instance. The instance may be scheduled on the specified or newer CPU platform. Applicable values are the friendly names of CPU platforms, such as `minCpuPlatform: "Intel Haswell"` or `minCpuPlatform: "Intel Sandy Bridge"`. For more information, read [how to specify min CPU platform](https://cloud.google.com/compute/docs/instances/specify-min-cpu-platform).',
  ),
  'nodeGroup?': type('string').describe(
    'Setting this field will assign instances of this pool to run on the specified node group. This is useful for running workloads on [sole tenant nodes](https://cloud.google.com/compute/docs/nodes/sole-tenant-nodes).',
  ),
  'oauthScopes?': type('string[]').describe(
    'The set of Google API scopes to be made available on all of the node VMs under the "default" service account. The following scopes are recommended, but not required, and by default are not included: * `https://www.googleapis.com/auth/compute` is required for mounting persistent storage on your nodes. * `https://www.googleapis.com/auth/devstorage.read_only` is required for communicating with **gcr.io** (the [Google Container Registry](https://cloud.google.com/container-registry/)). If unspecified, no scopes are added, unless Cloud Logging or Cloud Monitoring are enabled, in which case their required scopes will be added.',
  ),
  'preemptible?': type('boolean').describe(
    'Whether the nodes are created as preemptible VM instances. See: https://cloud.google.com/compute/docs/instances/preemptible for more information about preemptible VM instances.',
  ),
  'reservationAffinity?': ReservationAffinitySchema.describe(
    'The optional reservation affinity. Setting this field will apply the specified [Zonal Compute Reservation](https://cloud.google.com/compute/docs/instances/reserving-zonal-resources) to this node pool.',
  ),
  'resourceLabels?': type({ '[string]': 'string' }).describe(
    'The resource labels for the node pool to use to annotate any related Google Compute Engine resources.',
  ),
  'resourceManagerTags?': ResourceManagerTagsSchema.describe(
    'A map of resource manager tag keys and values to be attached to the nodes.',
  ),
  'sandboxConfig?': SandboxConfigSchema.describe('Sandbox configuration for this node.'),
  'secondaryBootDisks?': type(SecondaryBootDiskSchema)
    .array()
    .describe('List of secondary boot disks attached to the nodes.'),
  'serviceAccount?': type('string').describe(
    'The Google Cloud Platform Service Account to be used by the node VMs. Specify the email address of the Service Account; otherwise, if no Service Account is specified, the "default" service account is used.',
  ),
  'shieldedInstanceConfig?': ShieldedInstanceConfigSchema.describe('Shielded Instance options.'),
  'soleTenantConfig?': SoleTenantConfigSchema.describe(
    'Parameters for node pools to be backed by shared sole tenant node groups.',
  ),
  'spot?': type('boolean').describe(
    'Spot flag for enabling Spot VM, which is a rebrand of the existing preemptible flag.',
  ),
  'tags?': type('string[]').describe(
    'The list of instance tags applied to all nodes. Tags are used to identify valid sources or targets for network firewalls and are specified by the client during cluster or node pool creation. Each tag within the list must comply with RFC1035.',
  ),
  'taints?': type(NodeTaintSchema)
    .array()
    .describe(
      'List of kubernetes taints to be applied to each node. For more information, including usage and the valid values, see: https://kubernetes.io/docs/concepts/configuration/taint-and-toleration/',
    ),
  'windowsNodeConfig?': WindowsNodeConfigSchema.describe(
    'Parameters that can be configured on Windows nodes.',
  ),
  'workloadMetadataConfig?': WorkloadMetadataConfigSchema.describe(
    'The workload metadata configuration for this node.',
  ),
}).describe(
  'Parameters that describe the nodes in a cluster. GKE Autopilot clusters do not recognize parameters in `NodeConfig`. Use AutoprovisioningNodePoolDefaults instead.',
)

export type NodeConfig = typeof NodeConfigSchema.infer

export const NetworkTagsSchema = type({
  'tags?': type('string[]').describe('List of network tags.'),
}).describe(
  "Collection of Compute Engine network tags that can be applied to a node's underlying VM instance. (See `tags` field in [`NodeConfig`](/kubernetes-engine/docs/reference/rest/v1/NodeConfig)).",
)

export type NetworkTags = typeof NetworkTagsSchema.infer

export const NodePoolAutoConfigSchema = type({
  'networkTags?': NetworkTagsSchema.describe(
    'The list of instance tags applied to all nodes. Tags are used to identify valid sources or targets for network firewalls and are specified by the client during cluster creation. Each tag within the list must comply with RFC1035.',
  ),
  'resourceManagerTags?': ResourceManagerTagsSchema.describe(
    'Resource manager tag keys and values to be attached to the nodes for managing Compute Engine firewalls using Network Firewall Policies.',
  ),
}).describe(
  'node pool configs that apply to all auto-provisioned node pools in autopilot clusters and node auto-provisioning enabled clusters',
)

export type NodePoolAutoConfig = typeof NodePoolAutoConfigSchema.infer

export const NodeConfigDefaultsSchema = type({
  'gcfsConfig?': GcfsConfigSchema.describe(
    'GCFS (Google Container File System, also known as Riptide) options.',
  ),
  'hostMaintenancePolicy?': HostMaintenancePolicySchema.describe(
    'HostMaintenancePolicy contains the desired maintenance policy for the Google Compute Engine hosts.',
  ),
  'loggingConfig?': NodePoolLoggingConfigSchema.describe('Logging configuration for node pools.'),
}).describe('Subset of NodeConfig message that has defaults.')

export type NodeConfigDefaults = typeof NodeConfigDefaultsSchema.infer

export const NodePoolDefaultsSchema = type({
  'nodeConfigDefaults?': NodeConfigDefaultsSchema.describe(
    'Subset of NodeConfig message that has defaults.',
  ),
}).describe('Subset of Nodepool message that has defaults.')

export type NodePoolDefaults = typeof NodePoolDefaultsSchema.infer

export const NodePoolAutoscalingSchema = type({
  'autoprovisioned?': type('boolean').describe('Can this node pool be deleted automatically.'),
  'enabled?': type('boolean').describe('Is autoscaling enabled for this node pool.'),
  'locationPolicy?': type("'LOCATION_POLICY_UNSPECIFIED' | 'BALANCED' | 'ANY'").describe(
    'Location policy used when scaling up a nodepool.',
  ),
  'maxNodeCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Maximum number of nodes for one location in the NodePool. Must be >= min_node_count. There has to be enough quota to scale up the cluster.',
  ),
  'minNodeCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Minimum number of nodes for one location in the NodePool. Must be >= 1 and <= max_node_count.',
  ),
  'totalMaxNodeCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Maximum number of nodes in the node pool. Must be greater than total_min_node_count. There has to be enough quota to scale up the cluster. The total_*_node_count fields are mutually exclusive with the *_node_count fields.',
  ),
  'totalMinNodeCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Minimum number of nodes in the node pool. Must be greater than 1 less than total_max_node_count. The total_*_node_count fields are mutually exclusive with the *_node_count fields.',
  ),
}).describe(
  'NodePoolAutoscaling contains information required by cluster autoscaler to adjust the size of the node pool to the current cluster usage.',
)

export type NodePoolAutoscaling = typeof NodePoolAutoscalingSchema.infer

export const NetworkPerformanceConfigSchema = type({
  'externalIpEgressBandwidthTier?': type("'TIER_UNSPECIFIED' | 'TIER_1'").describe(
    'Specifies the network bandwidth tier for the NodePool for traffic to external/public IP addresses.',
  ),
  'totalEgressBandwidthTier?': type("'TIER_UNSPECIFIED' | 'TIER_1'").describe(
    'Specifies the total network bandwidth tier for the NodePool.',
  ),
}).describe('Configuration of all network bandwidth tiers')

export type NetworkPerformanceConfig = typeof NetworkPerformanceConfigSchema.infer

export const NodeNetworkConfigSchema = type({
  'additionalNodeNetworkConfigs?': type(AdditionalNodeNetworkConfigSchema)
    .array()
    .describe(
      'We specify the additional node networks for this node pool using this list. Each node network corresponds to an additional interface',
    ),
  'additionalPodNetworkConfigs?': type(AdditionalPodNetworkConfigSchema)
    .array()
    .describe(
      'We specify the additional pod networks for this node pool using this list. Each pod network corresponds to an additional alias IP range for the node',
    ),
  'createPodRange?': type('boolean').describe(
    'Input only. Whether to create a new range for pod IPs in this node pool. Defaults are provided for `pod_range` and `pod_ipv4_cidr_block` if they are not specified. If neither `create_pod_range` or `pod_range` are specified, the cluster-level default (`ip_allocation_policy.cluster_ipv4_cidr_block`) is used. Only applicable if `ip_allocation_policy.use_ip_aliases` is true. This field cannot be changed after the node pool has been created.',
  ),
  'enablePrivateNodes?': type('boolean').describe(
    'Whether nodes have internal IP addresses only. If enable_private_nodes is not specified, then the value is derived from cluster.privateClusterConfig.enablePrivateNodes',
  ),
  'networkPerformanceConfig?': NetworkPerformanceConfigSchema.describe(
    'Network bandwidth tier configuration.',
  ),
  'podCidrOverprovisionConfig?': PodCIDROverprovisionConfigSchema.describe(
    '[PRIVATE FIELD] Pod CIDR size overprovisioning config for the nodepool. Pod CIDR size per node depends on max_pods_per_node. By default, the value of max_pods_per_node is rounded off to next power of 2 and we then double that to get the size of pod CIDR block per node. Example: max_pods_per_node of 30 would result in 64 IPs (/26). This config can disable the doubling of IPs (we still round off to next power of 2) Example: max_pods_per_node of 30 will result in 32 IPs (/27) when overprovisioning is disabled.',
  ),
  'podIpv4CidrBlock?': type('string').describe(
    'The IP address range for pod IPs in this node pool. Only applicable if `create_pod_range` is true. Set to blank to have a range chosen with the default size. Set to /netmask (e.g. `/14`) to have a range chosen with a specific netmask. Set to a [CIDR](https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing) notation (e.g. `10.96.0.0/14`) to pick a specific range to use. Only applicable if `ip_allocation_policy.use_ip_aliases` is true. This field cannot be changed after the node pool has been created.',
  ),
  'podIpv4RangeUtilization?': type('number').describe(
    'Output only. [Output only] The utilization of the IPv4 range for the pod. The ratio is Usage/[Total number of IPs in the secondary range], Usage=numNodes*numZones*podIPsPerNode.',
  ),
  'podRange?': type('string').describe(
    'The ID of the secondary range for pod IPs. If `create_pod_range` is true, this ID is used for the new range. If `create_pod_range` is false, uses an existing secondary range with this ID. Only applicable if `ip_allocation_policy.use_ip_aliases` is true. This field cannot be changed after the node pool has been created.',
  ),
}).describe('Parameters for node pool-level network config.')

export type NodeNetworkConfig = typeof NodeNetworkConfigSchema.infer

export const PlacementPolicySchema = type({
  'policyName?': type('string').describe(
    'If set, refers to the name of a custom resource policy supplied by the user. The resource policy must be in the same project and region as the node pool. If not found, InvalidArgument error is returned.',
  ),
  'tpuTopology?': type('string').describe(
    'TPU placement topology for pod slice node pool. https://cloud.google.com/tpu/docs/types-topologies#tpu_topologies',
  ),
  'type?': type("'TYPE_UNSPECIFIED' | 'COMPACT'").describe('The type of placement.'),
}).describe('PlacementPolicy defines the placement policy used by the node pool.')

export type PlacementPolicy = typeof PlacementPolicySchema.infer

export const QueuedProvisioningSchema = type({
  'enabled?': type('boolean').describe(
    'Denotes that this nodepool is QRM specific, meaning nodes can be only obtained through queuing via the Cluster Autoscaler ProvisioningRequest API.',
  ),
}).describe('QueuedProvisioning defines the queued provisioning used by the node pool.')

export type QueuedProvisioning = typeof QueuedProvisioningSchema.infer

export const UpdateInfoSchema = type({
  'blueGreenInfo?': BlueGreenInfoSchema.describe('Information of a blue-green upgrade.'),
}).describe(
  'UpdateInfo contains resource (instance groups, etc), status and other intermediate information relevant to a node pool upgrade.',
)

export type UpdateInfo = typeof UpdateInfoSchema.infer

export const NodePoolSchema = type({
  'autoscaling?': NodePoolAutoscalingSchema.describe(
    'Autoscaler configuration for this NodePool. Autoscaler is enabled only if a valid configuration is present.',
  ),
  'bestEffortProvisioning?': BestEffortProvisioningSchema.describe(
    'Enable best effort provisioning for nodes',
  ),
  'conditions?': type(StatusConditionSchema)
    .array()
    .describe('Which conditions caused the current node pool state.'),
  'config?': NodeConfigSchema.describe('The node configuration of the pool.'),
  'etag?': type('string').describe(
    'This checksum is computed by the server based on the value of node pool fields, and may be sent on update requests to ensure the client has an up-to-date value before proceeding.',
  ),
  'initialNodeCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'The initial node count for the pool. You must ensure that your Compute Engine [resource quota](https://cloud.google.com/compute/quotas) is sufficient for this number of instances. You must also have available firewall and routes quota.',
  ),
  'instanceGroupUrls?': type('string[]').describe(
    '[Output only] The resource URLs of the [managed instance groups](https://cloud.google.com/compute/docs/instance-groups/creating-groups-of-managed-instances) associated with this node pool. During the node pool blue-green upgrade operation, the URLs contain both blue and green resources.',
  ),
  'locations?': type('string[]').describe(
    "The list of Google Compute Engine [zones](https://cloud.google.com/compute/docs/zones#available) in which the NodePool's nodes should be located. If this value is unspecified during node pool creation, the [Cluster.Locations](https://cloud.google.com/kubernetes-engine/docs/reference/rest/v1/projects.locations.clusters#Cluster.FIELDS.locations) value will be used, instead. Warning: changing node pool locations will result in nodes being added and/or removed.",
  ),
  'management?': NodeManagementSchema.describe('NodeManagement configuration for this NodePool.'),
  'maxPodsConstraint?': MaxPodsConstraintSchema.describe(
    'The constraint on the maximum number of pods that can be run simultaneously on a node in the node pool.',
  ),
  'name?': type('string').describe('The name of the node pool.'),
  'networkConfig?': NodeNetworkConfigSchema.describe(
    'Networking configuration for this NodePool. If specified, it overrides the cluster-level defaults.',
  ),
  'placementPolicy?': PlacementPolicySchema.describe('Specifies the node placement policy.'),
  'podIpv4CidrSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    '[Output only] The pod CIDR block size per node in this node pool.',
  ),
  'queuedProvisioning?': QueuedProvisioningSchema.describe(
    'Specifies the configuration of queued provisioning.',
  ),
  'selfLink?': type('string').describe('[Output only] Server-defined URL for the resource.'),
  'status?': type(
    "'STATUS_UNSPECIFIED' | 'PROVISIONING' | 'RUNNING' | 'RUNNING_WITH_ERROR' | 'RECONCILING' | 'STOPPING' | 'ERROR'",
  ).describe('[Output only] The status of the nodes in this pool instance.'),
  'statusMessage?': type('string').describe(
    '[Output only] Deprecated. Use conditions instead. Additional information about the current status of this node pool instance, if available.',
  ),
  'updateInfo?': UpdateInfoSchema.describe(
    'Output only. [Output only] Update info contains relevant information during a node pool update.',
  ),
  'upgradeSettings?': UpgradeSettingsSchema.describe(
    'Upgrade settings control disruption and speed of the upgrade.',
  ),
  'version?': type('string').describe(
    "The version of Kubernetes running on this NodePool's nodes. If unspecified, it defaults as described [here](https://cloud.google.com/kubernetes-engine/versioning#specifying_node_version).",
  ),
}).describe(
  "NodePool contains the name and configuration for a cluster's node pool. Node pools are a set of nodes (i.e. VM's), with a common configuration and specification, under the control of the cluster master. They may have a set of Kubernetes labels applied to them, which may be used to reference them during pod scheduling. They may also be resized up or down, to accommodate the workload.",
)

export type NodePool = typeof NodePoolSchema.infer

export const FilterSchema = type({
  'eventType?': type(
    "'EVENT_TYPE_UNSPECIFIED' | 'UPGRADE_AVAILABLE_EVENT' | 'UPGRADE_EVENT' | 'SECURITY_BULLETIN_EVENT'",
  )
    .array()
    .describe('Event types to allowlist.'),
}).describe(
  'Allows filtering to one or more specific event types. If event types are present, those and only those event types will be transmitted to the cluster. Other types will be skipped. If no filter is specified, or no event types are present, all event types will be sent',
)

export type Filter = typeof FilterSchema.infer

export const PubSubSchema = type({
  'enabled?': type('boolean').describe('Enable notifications for Pub/Sub.'),
  'filter?': FilterSchema.describe(
    'Allows filtering to one or more specific event types. If no filter is specified, or if a filter is specified with no event types, all event types will be sent',
  ),
  'topic?': type('string').describe(
    'The desired Pub/Sub topic to which notifications will be sent by GKE. Format is `projects/{project}/topics/{topic}`.',
  ),
}).describe('Pub/Sub specific notification config.')

export type PubSub = typeof PubSubSchema.infer

export const NotificationConfigSchema = type({
  'pubsub?': PubSubSchema.describe('Notification config for Pub/Sub.'),
}).describe('NotificationConfig is the configuration of notifications.')

export type NotificationConfig = typeof NotificationConfigSchema.infer

export const ParentProductConfigSchema = type({
  'labels?': type({ '[string]': 'string' }).describe(
    'Labels contain the configuration of the parent product.',
  ),
  'productName?': type('string').describe(
    'Name of the parent product associated with the cluster.',
  ),
}).describe(
  'ParentProductConfig is the configuration of the parent product of the cluster. This field is used by Google internal products that are built on top of a GKE cluster and take the ownership of the cluster.',
)

export type ParentProductConfig = typeof ParentProductConfigSchema.infer

export const PodSecurityPolicyConfigSchema = type({
  'enabled?': type('boolean').describe(
    'Enable the PodSecurityPolicy controller for this cluster. If enabled, pods must be valid under a PodSecurityPolicy to be created.',
  ),
}).describe('Configuration for the PodSecurityPolicy feature.')

export type PodSecurityPolicyConfig = typeof PodSecurityPolicyConfigSchema.infer

export const PrivateClusterMasterGlobalAccessConfigSchema = type({
  'enabled?': type('boolean').describe('Whenever master is accessible globally or not.'),
}).describe('Configuration for controlling master global access settings.')

export type PrivateClusterMasterGlobalAccessConfig =
  typeof PrivateClusterMasterGlobalAccessConfigSchema.infer

export const PrivateClusterConfigSchema = type({
  'enablePrivateEndpoint?': type('boolean').describe(
    "Whether the master's internal IP address is used as the cluster endpoint.",
  ),
  'enablePrivateNodes?': type('boolean').describe(
    'Whether nodes have internal IP addresses only. If enabled, all nodes are given only RFC 1918 private addresses and communicate with the master via private networking.',
  ),
  'masterGlobalAccessConfig?': PrivateClusterMasterGlobalAccessConfigSchema.describe(
    'Controls master global access settings.',
  ),
  'masterIpv4CidrBlock?': type('string').describe(
    "The IP range in CIDR notation to use for the hosted master network. This range will be used for assigning internal IP addresses to the master or set of masters, as well as the ILB VIP. This range must not overlap with any other ranges in use within the cluster's network.",
  ),
  'peeringName?': type('string').describe(
    'Output only. The peering name in the customer VPC used by this cluster.',
  ),
  'privateEndpoint?': type('string').describe(
    "Output only. The internal IP address of this cluster's master endpoint.",
  ),
  'privateEndpointSubnetwork?': type('string').describe(
    "Subnet to provision the master's private endpoint during cluster creation. Specified in projects/*/regions/*/subnetworks/* format.",
  ),
  'publicEndpoint?': type('string').describe(
    "Output only. The external IP address of this cluster's master endpoint.",
  ),
}).describe('Configuration options for private clusters.')

export type PrivateClusterConfig = typeof PrivateClusterConfigSchema.infer

export const WorkloadConfigSchema = type({
  'auditMode?': type(
    "'MODE_UNSPECIFIED' | 'DISABLED' | 'BASIC' | 'BASELINE' | 'RESTRICTED'",
  ).describe("Sets which mode of auditing should be used for the cluster's workloads."),
}).describe(
  'WorkloadConfig defines the flags to enable or disable the workload configurations for the cluster.',
)

export type WorkloadConfig = typeof WorkloadConfigSchema.infer

export const ProtectConfigSchema = type({
  'workloadConfig?': WorkloadConfigSchema.describe(
    "WorkloadConfig defines which actions are enabled for a cluster's workload configurations.",
  ),
  'workloadVulnerabilityMode?': type(
    "'WORKLOAD_VULNERABILITY_MODE_UNSPECIFIED' | 'DISABLED' | 'BASIC'",
  ).describe('Sets which mode to use for Protect workload vulnerability scanning feature.'),
}).describe(
  'ProtectConfig defines the flags needed to enable/disable features for the Protect API.',
)

export type ProtectConfig = typeof ProtectConfigSchema.infer

export const ReleaseChannelSchema = type({
  'channel?': type("'UNSPECIFIED' | 'RAPID' | 'REGULAR' | 'STABLE'").describe(
    'channel specifies which release channel the cluster is subscribed to.',
  ),
}).describe(
  'ReleaseChannel indicates which release channel a cluster is subscribed to. Release channels are arranged in order of risk. When a cluster is subscribed to a release channel, Google maintains both the master version and the node version. Node auto-upgrade defaults to true and cannot be disabled.',
)

export type ReleaseChannel = typeof ReleaseChannelSchema.infer

export const ConsumptionMeteringConfigSchema = type({
  'enabled?': type('boolean').describe(
    'Whether to enable consumption metering for this cluster. If enabled, a second BigQuery table will be created to hold resource consumption records.',
  ),
}).describe('Parameters for controlling consumption metering.')

export type ConsumptionMeteringConfig = typeof ConsumptionMeteringConfigSchema.infer

export const ResourceUsageExportConfigSchema = type({
  'bigqueryDestination?': BigQueryDestinationSchema.describe(
    'Configuration to use BigQuery as usage export destination.',
  ),
  'consumptionMeteringConfig?': ConsumptionMeteringConfigSchema.describe(
    'Configuration to enable resource consumption metering.',
  ),
  'enableNetworkEgressMetering?': type('boolean').describe(
    'Whether to enable network egress metering for this cluster. If enabled, a daemonset will be created in the cluster to meter network egress traffic.',
  ),
}).describe('Configuration for exporting cluster resource usages.')

export type ResourceUsageExportConfig = typeof ResourceUsageExportConfigSchema.infer

export const SecurityPostureConfigSchema = type({
  'mode?': type("'MODE_UNSPECIFIED' | 'DISABLED' | 'BASIC'").describe(
    'Sets which mode to use for Security Posture features.',
  ),
  'vulnerabilityMode?': type(
    "'VULNERABILITY_MODE_UNSPECIFIED' | 'VULNERABILITY_DISABLED' | 'VULNERABILITY_BASIC' | 'VULNERABILITY_ENTERPRISE'",
  ).describe('Sets which mode to use for vulnerability scanning.'),
}).describe(
  'SecurityPostureConfig defines the flags needed to enable/disable features for the Security Posture API.',
)

export type SecurityPostureConfig = typeof SecurityPostureConfigSchema.infer

export const ShieldedNodesSchema = type({
  'enabled?': type('boolean').describe(
    'Whether Shielded Nodes features are enabled on all nodes in this cluster.',
  ),
}).describe('Configuration of Shielded Nodes feature.')

export type ShieldedNodes = typeof ShieldedNodesSchema.infer

export const TpuConfigSchema = type({
  'enabled?': type('boolean').describe('Whether Cloud TPU integration is enabled or not.'),
  'ipv4CidrBlock?': type('string').describe('IPv4 CIDR block reserved for Cloud TPU in the VPC.'),
  'useServiceNetworking?': type('boolean').describe(
    'Whether to use service networking for Cloud TPU or not.',
  ),
}).describe('Configuration for Cloud TPU.')

export type TpuConfig = typeof TpuConfigSchema.infer

export const VerticalPodAutoscalingSchema = type({
  'enabled?': type('boolean').describe('Enables vertical pod autoscaling.'),
}).describe(
  'VerticalPodAutoscaling contains global, per-cluster information required by Vertical Pod Autoscaler to automatically adjust the resources of pods controlled by it.',
)

export type VerticalPodAutoscaling = typeof VerticalPodAutoscalingSchema.infer

export const WorkloadALTSConfigSchema = type({
  'enableAlts?': type('boolean').describe(
    'enable_alts controls whether the alts handshaker should be enabled or not for direct-path. Requires Workload Identity (workload_pool must be non-empty).',
  ),
}).describe('Configuration for direct-path (via ALTS) with workload identity.')

export type WorkloadALTSConfig = typeof WorkloadALTSConfigSchema.infer

export const WorkloadCertificatesSchema = type({
  'enableCertificates?': type('boolean').describe(
    'enable_certificates controls issuance of workload mTLS certificates. If set, the GKE Workload Identity Certificates controller and node agent will be deployed in the cluster, which can then be configured by creating a WorkloadCertificateConfig Custom Resource. Requires Workload Identity (workload_pool must be non-empty).',
  ),
}).describe('Configuration for issuance of mTLS keys and certificates to Kubernetes pods.')

export type WorkloadCertificates = typeof WorkloadCertificatesSchema.infer

export const WorkloadIdentityConfigSchema = type({
  'identityNamespace?': type('string').describe(
    'IAM Identity Namespace to attach all Kubernetes Service Accounts to.',
  ),
  'identityProvider?': type('string').describe(
    'identity provider is the third party identity provider.',
  ),
  'workloadPool?': type('string').describe(
    'The workload pool to attach all Kubernetes service accounts to.',
  ),
}).describe('Configuration for the use of Kubernetes Service Accounts in GCP IAM policies.')

export type WorkloadIdentityConfig = typeof WorkloadIdentityConfigSchema.infer

export const ClusterSchema = type({
  'addonsConfig?': AddonsConfigSchema.describe(
    'Configurations for the various addons available to run in the cluster.',
  ),
  'authenticatorGroupsConfig?': AuthenticatorGroupsConfigSchema.describe(
    'Configuration controlling RBAC group membership information.',
  ),
  'autopilot?': AutopilotSchema.describe('Autopilot configuration for the cluster.'),
  'autoscaling?': ClusterAutoscalingSchema.describe('Cluster-level autoscaling configuration.'),
  'binaryAuthorization?': BinaryAuthorizationSchema.describe(
    'Configuration for Binary Authorization.',
  ),
  'clusterIpv4Cidr?': type('string').describe(
    'The IP address range of the container pods in this cluster, in [CIDR](http://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing) notation (e.g. `10.96.0.0/14`). Leave blank to have one automatically chosen or specify a `/14` block in `10.0.0.0/8`.',
  ),
  'clusterTelemetry?': ClusterTelemetrySchema.describe('Telemetry integration for the cluster.'),
  'conditions?': type(StatusConditionSchema)
    .array()
    .describe('Which conditions caused the current cluster state.'),
  'confidentialNodes?': ConfidentialNodesSchema.describe(
    'Configuration of Confidential Nodes. All the nodes in the cluster will be Confidential VM once enabled.',
  ),
  'costManagementConfig?': CostManagementConfigSchema.describe(
    'Configuration for the fine-grained cost management feature.',
  ),
  'createTime?': type('string').describe(
    '[Output only] The time the cluster was created, in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.',
  ),
  'currentMasterVersion?': type('string').describe(
    '[Output only] The current software version of the master endpoint.',
  ),
  'currentNodeCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    '[Output only] The number of nodes currently in the cluster. Deprecated. Call Kubernetes API directly to retrieve node information.',
  ),
  'currentNodeVersion?': type('string').describe(
    "[Output only] Deprecated, use [NodePool.version](https://cloud.google.com/kubernetes-engine/docs/reference/rest/v1beta1/projects.locations.clusters.nodePools) instead. The current version of the node software components. If they are currently at multiple versions because they're in the process of being upgraded, this reflects the minimum version of all nodes.",
  ),
  'databaseEncryption?': DatabaseEncryptionSchema.describe('Configuration of etcd encryption.'),
  'defaultMaxPodsConstraint?': MaxPodsConstraintSchema.describe(
    'The default constraint on the maximum number of pods that can be run simultaneously on a node in the node pool of this cluster. Only honored if cluster created with IP Alias support.',
  ),
  'description?': type('string').describe('An optional description of this cluster.'),
  'enableK8sBetaApis?': K8sBetaAPIConfigSchema.describe(
    'Kubernetes open source beta apis enabled on the cluster. Only beta apis.',
  ),
  'enableKubernetesAlpha?': type('boolean').describe(
    'Kubernetes alpha features are enabled on this cluster. This includes alpha API groups (e.g. v1beta1) and features that may not be production ready in the kubernetes version of the master and nodes. The cluster has no SLA for uptime and master/node upgrades are disabled. Alpha enabled clusters are automatically deleted thirty days after creation.',
  ),
  'enableTpu?': type('boolean').describe(
    'Enable the ability to use Cloud TPUs in this cluster. This field is deprecated, use tpu_config.enabled instead.',
  ),
  'endpoint?': type('string').describe(
    "[Output only] The IP address of this cluster's master endpoint. The endpoint can be accessed from the internet at `https://username:password@endpoint/`. See the `masterAuth` property of this resource for username and password information.",
  ),
  'enterpriseConfig?': EnterpriseConfigSchema.describe('GKE Enterprise Configuration.'),
  'etag?': type('string').describe(
    'This checksum is computed by the server based on the value of cluster fields, and may be sent on update requests to ensure the client has an up-to-date value before proceeding.',
  ),
  'expireTime?': type('string').describe(
    '[Output only] The time the cluster will be automatically deleted in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.',
  ),
  'fleet?': FleetSchema.describe('Fleet information for the cluster.'),
  'id?': type('string').describe('Output only. Unique id for the cluster.'),
  'identityServiceConfig?': IdentityServiceConfigSchema.describe(
    'Configuration for Identity Service component.',
  ),
  'initialClusterVersion?': type('string').describe(
    'The initial Kubernetes version for this cluster. Valid versions are those found in validMasterVersions returned by getServerConfig. The version can be upgraded over time; such upgrades are reflected in currentMasterVersion and currentNodeVersion. Users may specify either explicit versions offered by Kubernetes Engine or version aliases, which have the following behavior: - "latest": picks the highest valid Kubernetes version - "1.X": picks the highest valid patch+gke.N patch in the 1.X version - "1.X.Y": picks the highest valid gke.N patch in the 1.X.Y version - "1.X.Y-gke.N": picks an explicit Kubernetes version - "","-": picks the default Kubernetes version',
  ),
  'initialNodeCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'The number of nodes to create in this cluster. You must ensure that your Compute Engine [resource quota](https://cloud.google.com/compute/quotas) is sufficient for this number of instances. You must also have available firewall and routes quota. For requests, this field should only be used in lieu of a "node_pool" object, since this configuration (along with the "node_config") will be used to create a "NodePool" object with an auto-generated name. Do not use this and a node_pool at the same time. This field is deprecated, use node_pool.initial_node_count instead.',
  ),
  'instanceGroupUrls?': type('string[]').describe(
    'Deprecated. Use node_pools.instance_group_urls.',
  ),
  'ipAllocationPolicy?': IPAllocationPolicySchema.describe(
    'Configuration for cluster IP allocation.',
  ),
  'labelFingerprint?': type('string').describe(
    'The fingerprint of the set of labels for this cluster.',
  ),
  'legacyAbac?': LegacyAbacSchema.describe('Configuration for the legacy ABAC authorization mode.'),
  'location?': type('string').describe(
    '[Output only] The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/regions-zones/regions-zones#available) or [region](https://cloud.google.com/compute/docs/regions-zones/regions-zones#available) in which the cluster resides.',
  ),
  'locations?': type('string[]').describe(
    "The list of Google Compute Engine [zones](https://cloud.google.com/compute/docs/zones#available) in which the cluster's nodes should be located. This field provides a default value if [NodePool.Locations](https://cloud.google.com/kubernetes-engine/docs/reference/rest/v1/projects.locations.clusters.nodePools#NodePool.FIELDS.locations) are not specified during node pool creation. Warning: changing cluster locations will update the [NodePool.Locations](https://cloud.google.com/kubernetes-engine/docs/reference/rest/v1/projects.locations.clusters.nodePools#NodePool.FIELDS.locations) of all node pools and will result in nodes being added and/or removed.",
  ),
  'loggingConfig?': LoggingConfigSchema.describe('Logging configuration for the cluster.'),
  'loggingService?': type('string').describe(
    'The logging service the cluster should use to write logs. Currently available options: * `logging.googleapis.com/kubernetes` - The Cloud Logging service with a Kubernetes-native resource model * `logging.googleapis.com` - The legacy Cloud Logging service (no longer available as of GKE 1.15). * `none` - no logs will be exported from the cluster. If left as an empty string,`logging.googleapis.com/kubernetes` will be used for GKE 1.14+ or `logging.googleapis.com` for earlier versions.',
  ),
  'maintenancePolicy?': MaintenancePolicySchema.describe(
    'Configure the maintenance policy for this cluster.',
  ),
  'master?': MasterSchema.describe('Configuration for master components.'),
  'masterAuth?': MasterAuthSchema.describe(
    'The authentication information for accessing the master endpoint. If unspecified, the defaults are used: For clusters before v1.12, if master_auth is unspecified, `username` will be set to "admin", a random password will be generated, and a client certificate will be issued.',
  ),
  'masterAuthorizedNetworksConfig?': MasterAuthorizedNetworksConfigSchema.describe(
    'The configuration options for master authorized networks feature.',
  ),
  'masterIpv4CidrBlock?': type('string').describe(
    'The IP prefix in CIDR notation to use for the hosted master network. This prefix will be used for assigning private IP addresses to the master or set of masters, as well as the ILB VIP. This field is deprecated, use private_cluster_config.master_ipv4_cidr_block instead.',
  ),
  'meshCertificates?': MeshCertificatesSchema.describe(
    'Configuration for issuance of mTLS keys and certificates to Kubernetes pods.',
  ),
  'monitoringConfig?': MonitoringConfigSchema.describe('Monitoring configuration for the cluster.'),
  'monitoringService?': type('string').describe(
    'The monitoring service the cluster should use to write metrics. Currently available options: * "monitoring.googleapis.com/kubernetes" - The Cloud Monitoring service with a Kubernetes-native resource model * `monitoring.googleapis.com` - The legacy Cloud Monitoring service (no longer available as of GKE 1.15). * `none` - No metrics will be exported from the cluster. If left as an empty string,`monitoring.googleapis.com/kubernetes` will be used for GKE 1.14+ or `monitoring.googleapis.com` for earlier versions.',
  ),
  'name?': type('string').describe(
    'The name of this cluster. The name must be unique within this project and location (e.g. zone or region), and can be up to 40 characters with the following restrictions: * Lowercase letters, numbers, and hyphens only. * Must start with a letter. * Must end with a number or a letter.',
  ),
  'network?': type('string').describe(
    'The name of the Google Compute Engine [network](https://cloud.google.com/compute/docs/networks-and-firewalls#networks) to which the cluster is connected. If left unspecified, the `default` network will be used. On output this shows the network ID instead of the name.',
  ),
  'networkConfig?': NetworkConfigSchema.describe('Configuration for cluster networking.'),
  'networkPolicy?': NetworkPolicySchema.describe(
    'Configuration options for the NetworkPolicy feature.',
  ),
  'nodeConfig?': NodeConfigSchema.describe(
    'Parameters used in creating the cluster\'s nodes. For requests, this field should only be used in lieu of a "node_pool" object, since this configuration (along with the "initial_node_count") will be used to create a "NodePool" object with an auto-generated name. Do not use this and a node_pool at the same time. For responses, this field will be populated with the node configuration of the first node pool. (For configuration of each node pool, see `node_pool.config`) If unspecified, the defaults are used. This field is deprecated, use node_pool.config instead.',
  ),
  'nodeIpv4CidrSize?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    '[Output only] The size of the address space on each node for hosting containers. This is provisioned from within the `container_ipv4_cidr` range. This field will only be set when cluster is in route-based network mode.',
  ),
  'nodePoolAutoConfig?': NodePoolAutoConfigSchema.describe(
    'Node pool configs that apply to all auto-provisioned node pools in autopilot clusters and node auto-provisioning enabled clusters.',
  ),
  'nodePoolDefaults?': NodePoolDefaultsSchema.describe(
    'Default NodePool settings for the entire cluster. These settings are overridden if specified on the specific NodePool object.',
  ),
  'nodePools?': type(NodePoolSchema)
    .array()
    .describe(
      'The node pools associated with this cluster. This field should not be set if "node_config" or "initial_node_count" are specified.',
    ),
  'notificationConfig?': NotificationConfigSchema.describe(
    'Notification configuration of the cluster.',
  ),
  'parentProductConfig?': ParentProductConfigSchema.describe(
    'The configuration of the parent product of the cluster. This field is used by Google internal products that are built on top of the GKE cluster and take the ownership of the cluster.',
  ),
  'podSecurityPolicyConfig?': PodSecurityPolicyConfigSchema.describe(
    'Configuration for the PodSecurityPolicy feature.',
  ),
  'privateCluster?': type('boolean').describe(
    'If this is a private cluster setup. Private clusters are clusters that, by default have no external IP addresses on the nodes and where nodes and the master communicate over private IP addresses. This field is deprecated, use private_cluster_config.enable_private_nodes instead.',
  ),
  'privateClusterConfig?': PrivateClusterConfigSchema.describe(
    'Configuration for private cluster.',
  ),
  'protectConfig?': ProtectConfigSchema.describe(
    'Deprecated: Use SecurityPostureConfig instead. Enable/Disable Protect API features for the cluster.',
  ),
  'releaseChannel?': ReleaseChannelSchema.describe(
    'Release channel configuration. If left unspecified on cluster creation and a version is specified, the cluster is enrolled in the most mature release channel where the version is available (first checking STABLE, then REGULAR, and finally RAPID). Otherwise, if no release channel configuration and no version is specified, the cluster is enrolled in the REGULAR channel with its default version.',
  ),
  'resourceLabels?': type({ '[string]': 'string' }).describe(
    'The resource labels for the cluster to use to annotate any related Google Compute Engine resources.',
  ),
  'resourceUsageExportConfig?': ResourceUsageExportConfigSchema.describe(
    'Configuration for exporting resource usages. Resource usage export is disabled when this config unspecified.',
  ),
  'securityPostureConfig?': SecurityPostureConfigSchema.describe(
    'Enable/Disable Security Posture API features for the cluster.',
  ),
  'selfLink?': type('string').describe('[Output only] Server-defined URL for the resource.'),
  'servicesIpv4Cidr?': type('string').describe(
    '[Output only] The IP address range of the Kubernetes services in this cluster, in [CIDR](http://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing) notation (e.g. `1.2.3.4/29`). Service addresses are typically put in the last `/16` from the container CIDR.',
  ),
  'shieldedNodes?': ShieldedNodesSchema.describe('Shielded Nodes configuration.'),
  'status?': type(
    "'STATUS_UNSPECIFIED' | 'PROVISIONING' | 'RUNNING' | 'RECONCILING' | 'STOPPING' | 'ERROR' | 'DEGRADED'",
  ).describe('[Output only] The current status of this cluster.'),
  'statusMessage?': type('string').describe(
    '[Output only] Deprecated. Use conditions instead. Additional information about the current status of this cluster, if available.',
  ),
  'subnetwork?': type('string').describe(
    'The name of the Google Compute Engine [subnetwork](https://cloud.google.com/compute/docs/subnetworks) to which the cluster is connected. On output this shows the subnetwork ID instead of the name.',
  ),
  'tpuConfig?': TpuConfigSchema.describe('Configuration for Cloud TPU support;'),
  'tpuIpv4CidrBlock?': type('string').describe(
    '[Output only] The IP address range of the Cloud TPUs in this cluster, in [CIDR](http://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing) notation (e.g. `1.2.3.4/29`).',
  ),
  'verticalPodAutoscaling?': VerticalPodAutoscalingSchema.describe(
    'Cluster-level Vertical Pod Autoscaling configuration.',
  ),
  'workloadAltsConfig?': WorkloadALTSConfigSchema.describe(
    'Configuration for direct-path (via ALTS) with workload identity.',
  ),
  'workloadCertificates?': WorkloadCertificatesSchema.describe(
    'Configuration for issuance of mTLS keys and certificates to Kubernetes pods.',
  ),
  'workloadIdentityConfig?': WorkloadIdentityConfigSchema.describe(
    'Configuration for the use of Kubernetes Service Accounts in GCP IAM policies.',
  ),
  'zone?': type('string').describe(
    '[Output only] The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field is deprecated, use location instead.',
  ),
}).describe('A Google Kubernetes Engine cluster.')

export type Cluster = typeof ClusterSchema.infer

export const IntraNodeVisibilityConfigSchema = type({
  'enabled?': type('boolean').describe('Enables intra node visibility for this cluster.'),
}).describe(
  'IntraNodeVisibilityConfig contains the desired config of the intra-node visibility on this cluster.',
)

export type IntraNodeVisibilityConfig = typeof IntraNodeVisibilityConfigSchema.infer

export const ILBSubsettingConfigSchema = type({
  'enabled?': type('boolean').describe('Enables l4 ILB subsetting for this cluster'),
}).describe(
  'ILBSubsettingConfig contains the desired config of L4 Internal LoadBalancer subsetting on this cluster.',
)

export type ILBSubsettingConfig = typeof ILBSubsettingConfigSchema.infer

export const ClusterUpdateSchema = type({
  'additionalPodRangesConfig?': AdditionalPodRangesConfigSchema.describe(
    'The additional pod ranges to be added to the cluster. These pod ranges can be used by node pools to allocate pod IPs.',
  ),
  'desiredAddonsConfig?': AddonsConfigSchema.describe(
    'Configurations for the various addons available to run in the cluster.',
  ),
  'desiredAuthenticatorGroupsConfig?': AuthenticatorGroupsConfigSchema.describe(
    'AuthenticatorGroupsConfig specifies the config for the cluster security groups settings.',
  ),
  'desiredAutopilotWorkloadPolicyConfig?': WorkloadPolicyConfigSchema.describe(
    'The desired workload policy configuration for the autopilot cluster.',
  ),
  'desiredBinaryAuthorization?': BinaryAuthorizationSchema.describe(
    'The desired configuration options for the Binary Authorization feature.',
  ),
  'desiredClusterAutoscaling?': ClusterAutoscalingSchema.describe(
    'Cluster-level autoscaling configuration.',
  ),
  'desiredClusterTelemetry?': ClusterTelemetrySchema.describe(
    'The desired telemetry integration for the cluster.',
  ),
  'desiredCostManagementConfig?': CostManagementConfigSchema.describe(
    'The desired configuration for the fine-grained cost management feature.',
  ),
  'desiredDatabaseEncryption?': DatabaseEncryptionSchema.describe(
    'Configuration of etcd encryption.',
  ),
  'desiredDatapathProvider?': type(
    "'DATAPATH_PROVIDER_UNSPECIFIED' | 'LEGACY_DATAPATH' | 'ADVANCED_DATAPATH'",
  ).describe('The desired datapath provider for the cluster.'),
  'desiredDefaultSnatStatus?': DefaultSnatStatusSchema.describe(
    'The desired status of whether to disable default sNAT for this cluster.',
  ),
  'desiredDnsConfig?': DNSConfigSchema.describe(
    'DNSConfig contains clusterDNS config for this cluster.',
  ),
  'desiredEnableFqdnNetworkPolicy?': type('boolean').describe(
    'Enable/Disable FQDN Network Policy for the cluster.',
  ),
  'desiredEnablePrivateEndpoint?': type('boolean').describe(
    "Enable/Disable private endpoint for the cluster's master.",
  ),
  'desiredFleet?': FleetSchema.describe('The desired fleet configuration for the cluster.'),
  'desiredGatewayApiConfig?': GatewayAPIConfigSchema.describe(
    'The desired config of Gateway API on this cluster.',
  ),
  'desiredGcfsConfig?': GcfsConfigSchema.describe('The desired GCFS config for the cluster.'),
  'desiredHostMaintenancePolicy?': HostMaintenancePolicySchema.describe(
    'HostMaintenancePolicy contains the desired maintenance policy for the Google Compute Engine hosts.',
  ),
  'desiredIdentityServiceConfig?': IdentityServiceConfigSchema.describe(
    'The desired Identity Service component configuration.',
  ),
  'desiredImageType?': type('string').describe(
    'The desired image type for the node pool. NOTE: Set the "desired_node_pool" field as well.',
  ),
  'desiredInTransitEncryptionConfig?': type(
    "'IN_TRANSIT_ENCRYPTION_CONFIG_UNSPECIFIED' | 'IN_TRANSIT_ENCRYPTION_DISABLED' | 'IN_TRANSIT_ENCRYPTION_INTER_NODE_TRANSPARENT'",
  ).describe('Specify the details of in-transit encryption.'),
  'desiredIntraNodeVisibilityConfig?': IntraNodeVisibilityConfigSchema.describe(
    'The desired config of Intra-node visibility.',
  ),
  'desiredK8sBetaApis?': K8sBetaAPIConfigSchema.describe('Beta APIs enabled for cluster.'),
  'desiredL4ilbSubsettingConfig?': ILBSubsettingConfigSchema.describe(
    'The desired L4 Internal Load Balancer Subsetting configuration.',
  ),
  'desiredLocations?': type('string[]').describe(
    "The desired list of Google Compute Engine [zones](https://cloud.google.com/compute/docs/zones#available) in which the cluster's nodes should be located. This list must always include the cluster's primary zone. Warning: changing cluster locations will update the locations of all node pools and will result in nodes being added and/or removed.",
  ),
  'desiredLoggingConfig?': LoggingConfigSchema.describe('The desired logging configuration.'),
  'desiredLoggingService?': type('string').describe(
    'The logging service the cluster should use to write logs. Currently available options: * `logging.googleapis.com/kubernetes` - The Cloud Logging service with a Kubernetes-native resource model * `logging.googleapis.com` - The legacy Cloud Logging service (no longer available as of GKE 1.15). * `none` - no logs will be exported from the cluster. If left as an empty string,`logging.googleapis.com/kubernetes` will be used for GKE 1.14+ or `logging.googleapis.com` for earlier versions.',
  ),
  'desiredMaster?': MasterSchema.describe('Configuration for master components.'),
  'desiredMasterAuthorizedNetworksConfig?': MasterAuthorizedNetworksConfigSchema.describe(
    'The desired configuration options for master authorized networks feature.',
  ),
  'desiredMasterVersion?': type('string').describe(
    'The Kubernetes version to change the master to. The only valid value is the latest supported version. Users may specify either explicit versions offered by Kubernetes Engine or version aliases, which have the following behavior: - "latest": picks the highest valid Kubernetes version - "1.X": picks the highest valid patch+gke.N patch in the 1.X version - "1.X.Y": picks the highest valid gke.N patch in the 1.X.Y version - "1.X.Y-gke.N": picks an explicit Kubernetes version - "-": picks the default Kubernetes version',
  ),
  'desiredMeshCertificates?': MeshCertificatesSchema.describe(
    'Configuration for issuance of mTLS keys and certificates to Kubernetes pods.',
  ),
  'desiredMonitoringConfig?': MonitoringConfigSchema.describe(
    'The desired monitoring configuration.',
  ),
  'desiredMonitoringService?': type('string').describe(
    'The monitoring service the cluster should use to write metrics. Currently available options: * "monitoring.googleapis.com/kubernetes" - The Cloud Monitoring service with a Kubernetes-native resource model * `monitoring.googleapis.com` - The legacy Cloud Monitoring service (no longer available as of GKE 1.15). * `none` - No metrics will be exported from the cluster. If left as an empty string,`monitoring.googleapis.com/kubernetes` will be used for GKE 1.14+ or `monitoring.googleapis.com` for earlier versions.',
  ),
  'desiredNetworkPerformanceConfig?': ClusterNetworkPerformanceConfigSchema.describe(
    'The desired network performance config.',
  ),
  'desiredNodePoolAutoConfigNetworkTags?': NetworkTagsSchema.describe(
    'The desired network tags that apply to all auto-provisioned node pools in autopilot clusters and node auto-provisioning enabled clusters.',
  ),
  'desiredNodePoolAutoConfigResourceManagerTags?': ResourceManagerTagsSchema.describe(
    'The desired resource manager tags that apply to all auto-provisioned node pools in autopilot clusters and node auto-provisioning enabled clusters.',
  ),
  'desiredNodePoolAutoscaling?': NodePoolAutoscalingSchema.describe(
    'Autoscaler configuration for the node pool specified in desired_node_pool_id. If there is only one pool in the cluster and desired_node_pool_id is not provided then the change applies to that single node pool.',
  ),
  'desiredNodePoolId?': type('string').describe(
    'The node pool to be upgraded. This field is mandatory if "desired_node_version", "desired_image_family", "desired_node_pool_autoscaling", or "desired_workload_metadata_config" is specified and there is more than one node pool on the cluster.',
  ),
  'desiredNodePoolLoggingConfig?': NodePoolLoggingConfigSchema.describe(
    'The desired node pool logging configuration defaults for the cluster.',
  ),
  'desiredNodeVersion?': type('string').describe(
    'The Kubernetes version to change the nodes to (typically an upgrade). Users may specify either explicit versions offered by Kubernetes Engine or version aliases, which have the following behavior: - "latest": picks the highest valid Kubernetes version - "1.X": picks the highest valid patch+gke.N patch in the 1.X version - "1.X.Y": picks the highest valid gke.N patch in the 1.X.Y version - "1.X.Y-gke.N": picks an explicit Kubernetes version - "-": picks the Kubernetes master version',
  ),
  'desiredNotificationConfig?': NotificationConfigSchema.describe(
    'The desired notification configuration.',
  ),
  'desiredParentProductConfig?': ParentProductConfigSchema.describe(
    'The desired parent product config for the cluster.',
  ),
  'desiredPodSecurityPolicyConfig?': PodSecurityPolicyConfigSchema.describe(
    'The desired configuration options for the PodSecurityPolicy feature.',
  ),
  'desiredPrivateClusterConfig?': PrivateClusterConfigSchema.describe(
    'The desired private cluster configuration.',
  ),
  'desiredPrivateIpv6GoogleAccess?': type(
    "'PRIVATE_IPV6_GOOGLE_ACCESS_UNSPECIFIED' | 'PRIVATE_IPV6_GOOGLE_ACCESS_DISABLED' | 'PRIVATE_IPV6_GOOGLE_ACCESS_TO_GOOGLE' | 'PRIVATE_IPV6_GOOGLE_ACCESS_BIDIRECTIONAL'",
  ).describe('The desired state of IPv6 connectivity to Google Services.'),
  'desiredProtectConfig?': ProtectConfigSchema.describe(
    'Deprecated: Use DesiredSecurityPostureConfig instead. Enable/Disable Protect API features for the cluster.',
  ),
  'desiredReleaseChannel?': ReleaseChannelSchema.describe(
    'The desired release channel configuration.',
  ),
  'desiredResourceUsageExportConfig?': ResourceUsageExportConfigSchema.describe(
    'The desired configuration for exporting resource usage.',
  ),
  'desiredSecurityPostureConfig?': SecurityPostureConfigSchema.describe(
    'Enable/Disable Security Posture API features for the cluster.',
  ),
  'desiredServiceExternalIpsConfig?': ServiceExternalIPsConfigSchema.describe(
    'ServiceExternalIPsConfig specifies the config for the use of Services with ExternalIPs field.',
  ),
  'desiredShieldedNodes?': ShieldedNodesSchema.describe('Configuration for Shielded Nodes.'),
  'desiredStackType?': type("'STACK_TYPE_UNSPECIFIED' | 'IPV4' | 'IPV4_IPV6'").describe(
    'The desired stack type of the cluster. If a stack type is provided and does not match the current stack type of the cluster, update will attempt to change the stack type to the new type.',
  ),
  'desiredTpuConfig?': TpuConfigSchema.describe('The desired Cloud TPU configuration.'),
  'desiredVerticalPodAutoscaling?': VerticalPodAutoscalingSchema.describe(
    'Cluster-level Vertical Pod Autoscaling configuration.',
  ),
  'desiredWorkloadAltsConfig?': WorkloadALTSConfigSchema.describe(
    'Configuration for direct-path (via ALTS) with workload identity.',
  ),
  'desiredWorkloadCertificates?': WorkloadCertificatesSchema.describe(
    'Configuration for issuance of mTLS keys and certificates to Kubernetes pods.',
  ),
  'desiredWorkloadIdentityConfig?': WorkloadIdentityConfigSchema.describe(
    'Configuration for Workload Identity.',
  ),
  'enableK8sBetaApis?': K8sBetaAPIConfigSchema.describe(
    'Kubernetes open source beta apis enabled on the cluster. Only beta apis',
  ),
  'etag?': type('string').describe(
    'The current etag of the cluster. If an etag is provided and does not match the current etag of the cluster, update will be blocked and an ABORTED error will be returned.',
  ),
  'removedAdditionalPodRangesConfig?': AdditionalPodRangesConfigSchema.describe(
    "The additional pod ranges that are to be removed from the cluster. The pod ranges specified here must have been specified earlier in the 'additional_pod_ranges_config' argument.",
  ),
}).describe(
  'ClusterUpdate describes an update to the cluster. Exactly one update can be applied to a cluster with each request, so at most one field can be provided.',
)

export type ClusterUpdate = typeof ClusterUpdateSchema.infer

export const CompleteIPRotationRequestSchema = type({
  'clusterId?': type('string').describe(
    'Required. Deprecated. The name of the cluster. This field has been deprecated and replaced by the name field.',
  ),
  'name?': type('string').describe(
    'The name (project, location, cluster name) of the cluster to complete IP rotation. Specified in the format `projects/*/locations/*/clusters/*`.',
  ),
  'projectId?': type('string').describe(
    'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
  ),
  'zone?': type('string').describe(
    'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
  ),
}).describe('CompleteIPRotationRequest moves the cluster master back into single-IP mode.')

export type CompleteIPRotationRequest = typeof CompleteIPRotationRequestSchema.infer

export const CompleteNodePoolUpgradeRequestSchema = type({}).describe(
  'CompleteNodePoolUpgradeRequest sets the name of target node pool to complete upgrade.',
)

export type CompleteNodePoolUpgradeRequest = typeof CompleteNodePoolUpgradeRequestSchema.infer

export const CreateClusterRequestSchema = type({
  'cluster?': ClusterSchema.describe(
    'Required. A [cluster resource](https://cloud.google.com/container-engine/reference/rest/v1beta1/projects.locations.clusters)',
  ),
  'parent?': type('string').describe(
    'The parent (project and location) where the cluster will be created. Specified in the format `projects/*/locations/*`.',
  ),
  'projectId?': type('string').describe(
    'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the parent field.',
  ),
  'zone?': type('string').describe(
    'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the parent field.',
  ),
}).describe('CreateClusterRequest creates a cluster.')

export type CreateClusterRequest = typeof CreateClusterRequestSchema.infer

export const CreateNodePoolRequestSchema = type({
  'clusterId?': type('string').describe(
    'Required. Deprecated. The name of the cluster. This field has been deprecated and replaced by the parent field.',
  ),
  'nodePool?': NodePoolSchema.describe('Required. The node pool to create.'),
  'parent?': type('string').describe(
    'The parent (project, location, cluster name) where the node pool will be created. Specified in the format `projects/*/locations/*/clusters/*`.',
  ),
  'projectId?': type('string').describe(
    'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the parent field.',
  ),
  'zone?': type('string').describe(
    'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the parent field.',
  ),
}).describe('CreateNodePoolRequest creates a node pool for a cluster.')

export type CreateNodePoolRequest = typeof CreateNodePoolRequestSchema.infer

export const DateSchema = type({
  'day?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
  ),
  'month?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
  ),
  'year?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
  ),
}).describe(
  'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
)

export type Date = typeof DateSchema.infer

export const EmptySchema = type({}).describe(
  'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
)

export type Empty = typeof EmptySchema.infer

export const HttpCacheControlResponseHeaderSchema = type({
  'age?': type('string').describe(
    '14.6 response cache age, in seconds since the response is generated',
  ),
  'directive?': type('string').describe('14.9 request and response directives'),
  'expires?': type('string').describe('14.21 response cache expires, in RFC 1123 date format'),
}).describe('RFC-2616: cache control support')

export type HttpCacheControlResponseHeader = typeof HttpCacheControlResponseHeaderSchema.infer

export const JwkSchema = type({
  'alg?': type('string').describe('Algorithm.'),
  'crv?': type('string').describe('Used for ECDSA keys.'),
  'e?': type('string').describe('Used for RSA keys.'),
  'kid?': type('string').describe('Key ID.'),
  'kty?': type('string').describe('Key Type.'),
  'n?': type('string').describe('Used for RSA keys.'),
  'use?': type('string').describe('Permitted uses for the public keys.'),
  'x?': type('string').describe('Used for ECDSA keys.'),
  'y?': type('string').describe('Used for ECDSA keys.'),
}).describe('Jwk is a JSON Web Key as specified in RFC 7517')

export type Jwk = typeof JwkSchema.infer

export const GetJSONWebKeysResponseSchema = type({
  'cacheHeader?': HttpCacheControlResponseHeaderSchema.describe(
    'OnePlatform automatically extracts this field and uses it to set the HTTP Cache-Control header.',
  ),
  'keys?': type(JwkSchema)
    .array()
    .describe('The public component of the keys used by the cluster to sign token requests.'),
}).describe('GetJSONWebKeysResponse is a valid JSON Web Key Set as specififed in rfc 7517')

export type GetJSONWebKeysResponse = typeof GetJSONWebKeysResponseSchema.infer

export const GetOpenIDConfigResponseSchema = type({
  'cacheHeader?': HttpCacheControlResponseHeaderSchema.describe(
    'OnePlatform automatically extracts this field and uses it to set the HTTP Cache-Control header.',
  ),
  'claims_supported?': type('string[]').describe('Supported claims.'),
  'grant_types?': type('string[]').describe('Supported grant types.'),
  'id_token_signing_alg_values_supported?': type('string[]').describe(
    'supported ID Token signing Algorithms.',
  ),
  'issuer?': type('string').describe('OIDC Issuer.'),
  'jwks_uri?': type('string').describe('JSON Web Key uri.'),
  'response_types_supported?': type('string[]').describe('Supported response types.'),
  'subject_types_supported?': type('string[]').describe('Supported subject types.'),
}).describe(
  'GetOpenIDConfigResponse is an OIDC discovery document for the cluster. See the OpenID Connect Discovery 1.0 specification for details.',
)

export type GetOpenIDConfigResponse = typeof GetOpenIDConfigResponseSchema.infer

export const ListClustersResponseSchema = type({
  'clusters?': type(ClusterSchema)
    .array()
    .describe('A list of clusters in the project in the specified zone, or across all ones.'),
  'missingZones?': type('string[]').describe(
    'If any zones are listed here, the list of clusters returned may be missing those zones.',
  ),
}).describe('ListClustersResponse is the result of ListClustersRequest.')

export type ListClustersResponse = typeof ListClustersResponseSchema.infer

export const LocationSchema = type({
  'name?': type('string').describe(
    'Contains the name of the resource requested. Specified in the format `projects/*/locations/*`.',
  ),
  'recommended?': type('boolean').describe(
    'Whether the location is recommended for GKE cluster scheduling.',
  ),
  'type?': type("'LOCATION_TYPE_UNSPECIFIED' | 'ZONE' | 'REGION'").describe(
    'Contains the type of location this Location is for. Regional or Zonal.',
  ),
}).describe(
  'Location returns the location name, and if the location is recommended for GKE cluster scheduling.',
)

export type Location = typeof LocationSchema.infer

export const ListLocationsResponseSchema = type({
  'locations?': type(LocationSchema).array().describe('A full list of GKE locations.'),
  'nextPageToken?': type('string').describe(
    'Only return ListLocationsResponse that occur after the page_token. This value should be populated from the ListLocationsResponse.next_page_token if that response token was set (which happens when listing more Locations than fit in a single ListLocationsResponse).',
  ),
}).describe(
  'ListLocationsResponse returns the list of all GKE locations and their recommendation state.',
)

export type ListLocationsResponse = typeof ListLocationsResponseSchema.infer

export const ListNodePoolsResponseSchema = type({
  'nodePools?': type(NodePoolSchema).array().describe('A list of node pools for a cluster.'),
}).describe('ListNodePoolsResponse is the result of ListNodePoolsRequest.')

export type ListNodePoolsResponse = typeof ListNodePoolsResponseSchema.infer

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
  'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
)

export type Status = typeof StatusSchema.infer

export const MetricSchema = type({
  'doubleValue?': type('number').describe('For metrics with floating point value.'),
  'intValue?': type('string').describe('For metrics with integer value.'),
  'name?': type('string').describe('Required. Metric name, e.g., "nodes total", "percent done".'),
  'stringValue?': type('string').describe(
    'For metrics with custom values (ratios, visual progress, etc.).',
  ),
}).describe('Progress metric is (string, int|float|string) pair.')

export type Metric = typeof MetricSchema.infer

export const OperationProgressSchema = scope({
  MetricSchema: MetricSchema,
  OperationProgressSchema: [
    {
      'metrics?': [
        'MetricSchema[]',
        '@',
        'Progress metric bundle, for example: metrics: [{name: "nodes done", int_value: 15}, {name: "nodes total", int_value: 32}] or metrics: [{name: "progress", double_value: 0.56}, {name: "progress scale", double_value: 1.0}]',
      ],
      'name?': [
        'string',
        '@',
        'A non-parameterized string describing an operation stage. Unset for single-stage operations.',
      ],
      'stages?': ['OperationProgressSchema[]', '@', 'Substages of an operation or a stage.'],
      'status?': [
        "'STATUS_UNSPECIFIED' | 'PENDING' | 'RUNNING' | 'DONE' | 'ABORTING'",
        '@',
        'Status of an operation stage. Unset for single-stage operations.',
      ],
    },
    '@',
    'Information about operation (or operation stage) progress.',
  ],
}).export().OperationProgressSchema

export type OperationProgress = typeof OperationProgressSchema.infer

export const OperationSchema = type({
  'clusterConditions?': type(StatusConditionSchema)
    .array()
    .describe(
      'Which conditions caused the current cluster state. Deprecated. Use field error instead.',
    ),
  'detail?': type('string').describe('Detailed operation progress, if available.'),
  'endTime?': type('string').describe(
    '[Output only] The time the operation completed, in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.',
  ),
  'error?': StatusSchema.describe('The error result of the operation in case of failure.'),
  'location?': type('string').describe(
    '[Output only] The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/regions-zones/regions-zones#available) or [region](https://cloud.google.com/compute/docs/regions-zones/regions-zones#available) in which the cluster resides.',
  ),
  'name?': type('string').describe('The server-assigned ID for the operation.'),
  'nodepoolConditions?': type(StatusConditionSchema)
    .array()
    .describe(
      'Which conditions caused the current node pool state. Deprecated. Use field error instead.',
    ),
  'operationType?': type
    .enumerated(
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
    )
    .describe('The operation type.'),
  'progress?': OperationProgressSchema.describe(
    'Output only. [Output only] Progress information for an operation.',
  ),
  'selfLink?': type('string').describe(
    'Server-defined URI for the operation. Example: `https://container.googleapis.com/v1alpha1/projects/123/locations/us-central1/operations/operation-123`.',
  ),
  'startTime?': type('string').describe(
    '[Output only] The time the operation started, in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.',
  ),
  'status?': type("'STATUS_UNSPECIFIED' | 'PENDING' | 'RUNNING' | 'DONE' | 'ABORTING'").describe(
    'The current status of the operation.',
  ),
  'statusMessage?': type('string').describe(
    'Output only. If an error has occurred, a textual description of the error. Deprecated. Use field error instead.',
  ),
  'targetLink?': type('string').describe(
    'Server-defined URI for the target of the operation. The format of this is a URI to the resource being modified (such as a cluster, node pool, or node). For node pool repairs, there may be multiple nodes being repaired, but only one will be the target. Examples: - ## `https://container.googleapis.com/v1/projects/123/locations/us-central1/clusters/my-cluster` ## `https://container.googleapis.com/v1/projects/123/zones/us-central1-c/clusters/my-cluster/nodePools/my-np` `https://container.googleapis.com/v1/projects/123/zones/us-central1-c/clusters/my-cluster/nodePools/my-np/node/my-node`',
  ),
  'zone?': type('string').describe(
    'The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the operation is taking place. This field is deprecated, use location instead.',
  ),
}).describe(
  'This operation resource represents operations that may have happened or are happening on the cluster. All fields are output only.',
)

export type Operation = typeof OperationSchema.infer

export const ListOperationsResponseSchema = type({
  'missingZones?': type('string[]').describe(
    'If any zones are listed here, the list of operations returned may be missing the operations from those zones.',
  ),
  'operations?': type(OperationSchema)
    .array()
    .describe('A list of operations in the project in the specified zone.'),
}).describe('ListOperationsResponse is the result of ListOperationsRequest.')

export type ListOperationsResponse = typeof ListOperationsResponseSchema.infer

export const UsableSubnetworkSecondaryRangeSchema = type({
  'ipCidrRange?': type('string').describe(
    'The range of IP addresses belonging to this subnetwork secondary range.',
  ),
  'rangeName?': type('string').describe(
    'The name associated with this subnetwork secondary range, used when adding an alias IP range to a VM instance.',
  ),
  'status?': type(
    "'UNKNOWN' | 'UNUSED' | 'IN_USE_SERVICE' | 'IN_USE_SHAREABLE_POD' | 'IN_USE_MANAGED_POD'",
  ).describe('This field is to determine the status of the secondary range programmably.'),
}).describe('Secondary IP range of a usable subnetwork.')

export type UsableSubnetworkSecondaryRange = typeof UsableSubnetworkSecondaryRangeSchema.infer

export const UsableSubnetworkSchema = type({
  'ipCidrRange?': type('string').describe(
    'The range of internal addresses that are owned by this subnetwork.',
  ),
  'network?': type('string').describe(
    'Network Name. Example: projects/my-project/global/networks/my-network',
  ),
  'secondaryIpRanges?': type(UsableSubnetworkSecondaryRangeSchema)
    .array()
    .describe('Secondary IP ranges.'),
  'statusMessage?': type('string').describe(
    'A human readable status message representing the reasons for cases where the caller cannot use the secondary ranges under the subnet. For example if the secondary_ip_ranges is empty due to a permission issue, an insufficient permission message will be given by status_message.',
  ),
  'subnetwork?': type('string').describe(
    'Subnetwork Name. Example: projects/my-project/regions/us-central1/subnetworks/my-subnet',
  ),
}).describe(
  'UsableSubnetwork resource returns the subnetwork name, its associated network and the primary CIDR range.',
)

export type UsableSubnetwork = typeof UsableSubnetworkSchema.infer

export const ListUsableSubnetworksResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'This token allows you to get the next page of results for list requests. If the number of results is larger than `page_size`, use the `next_page_token` as a value for the query parameter `page_token` in the next request. The value will become empty when there are no more pages.',
  ),
  'subnetworks?': type(UsableSubnetworkSchema)
    .array()
    .describe('A list of usable subnetworks in the specified network project.'),
}).describe('ListUsableSubnetworksResponse is the response of ListUsableSubnetworksRequest.')

export type ListUsableSubnetworksResponse = typeof ListUsableSubnetworksResponseSchema.infer

export const NodeLabelsSchema = type({
  'labels?': type({ '[string]': 'string' }).describe(
    'Map of node label keys and node label values.',
  ),
}).describe(
  'Collection of node-level [Kubernetes labels](https://kubernetes.io/docs/concepts/overview/working-with-objects/labels).',
)

export type NodeLabels = typeof NodeLabelsSchema.infer

export const NodeTaintsSchema = type({
  'taints?': type(NodeTaintSchema).array().describe('List of node taints.'),
}).describe(
  'Collection of Kubernetes [node taints](https://kubernetes.io/docs/concepts/configuration/taint-and-toleration).',
)

export type NodeTaints = typeof NodeTaintsSchema.infer

export const ReleaseChannelConfigSchema = type({
  'availableVersions?': type(AvailableVersionSchema)
    .array()
    .describe(
      'Deprecated. This field has been deprecated and replaced with the valid_versions field.',
    ),
  'channel?': type("'UNSPECIFIED' | 'RAPID' | 'REGULAR' | 'STABLE'").describe(
    'The release channel this configuration applies to.',
  ),
  'defaultVersion?': type('string').describe(
    'The default version for newly created clusters on the channel.',
  ),
  'validVersions?': type('string[]').describe('List of valid versions for the channel.'),
}).describe('ReleaseChannelConfig exposes configuration for a release channel.')

export type ReleaseChannelConfig = typeof ReleaseChannelConfigSchema.infer

export const ResourceLabelsSchema = type({
  'labels?': type({ '[string]': 'string' }).describe(
    'Map of node label keys and node label values.',
  ),
}).describe(
  'Collection of [GCP labels](https://cloud.google.com/resource-manager/docs/creating-managing-labels).',
)

export type ResourceLabels = typeof ResourceLabelsSchema.infer

export const RollbackNodePoolUpgradeRequestSchema = type({
  'clusterId?': type('string').describe(
    'Required. Deprecated. The name of the cluster to rollback. This field has been deprecated and replaced by the name field.',
  ),
  'name?': type('string').describe(
    'The name (project, location, cluster, node pool id) of the node poll to rollback upgrade. Specified in the format `projects/*/locations/*/clusters/*/nodePools/*`.',
  ),
  'nodePoolId?': type('string').describe(
    'Required. Deprecated. The name of the node pool to rollback. This field has been deprecated and replaced by the name field.',
  ),
  'projectId?': type('string').describe(
    'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
  ),
  'respectPdb?': type('boolean').describe(
    'Option for rollback to ignore the PodDisruptionBudget. Default value is false.',
  ),
  'zone?': type('string').describe(
    'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
  ),
}).describe(
  'RollbackNodePoolUpgradeRequest rollbacks the previously Aborted or Failed NodePool upgrade. This will be an no-op if the last upgrade successfully completed.',
)

export type RollbackNodePoolUpgradeRequest = typeof RollbackNodePoolUpgradeRequestSchema.infer

export const SecurityBulletinEventSchema = type({
  'affectedSupportedMinors?': type('string[]').describe(
    'The GKE minor versions affected by this vulnerability.',
  ),
  'briefDescription?': type('string').describe(
    'A brief description of the bulletin. See the bulletin pointed to by the bulletin_uri field for an expanded description.',
  ),
  'bulletinId?': type('string').describe(
    'The ID of the bulletin corresponding to the vulnerability.',
  ),
  'bulletinUri?': type('string').describe(
    'The URI link to the bulletin on the website for more information.',
  ),
  'cveIds?': type('string[]').describe('The CVEs associated with this bulletin.'),
  'manualStepsRequired?': type('boolean').describe(
    'If this field is specified, it means there are manual steps that the user must take to make their clusters safe.',
  ),
  'patchedVersions?': type('string[]').describe(
    'The GKE versions where this vulnerability is patched.',
  ),
  'resourceTypeAffected?': type('string').describe(
    'The resource type (node/control plane) that has the vulnerability. Multiple notifications (1 notification per resource type) will be sent for a vulnerability that affects > 1 resource type.',
  ),
  'severity?': type('string').describe('The severity of this bulletin as it relates to GKE.'),
  'suggestedUpgradeTarget?': type('string').describe(
    "This represents a version selected from the patched_versions field that the cluster receiving this notification should most likely want to upgrade to based on its current version. Note that if this notification is being received by a given cluster, it means that this version is currently available as an upgrade target in that cluster's location.",
  ),
}).describe(
  'SecurityBulletinEvent is a notification sent to customers when a security bulletin has been posted that they are vulnerable to.',
)

export type SecurityBulletinEvent = typeof SecurityBulletinEventSchema.infer

export const WindowsVersionSchema = type({
  'imageType?': type('string').describe('Windows server image type'),
  'osVersion?': type('string').describe('Windows server build number'),
  'supportEndDate?': DateSchema.describe('Mainstream support end date'),
}).describe('Windows server version.')

export type WindowsVersion = typeof WindowsVersionSchema.infer

export const WindowsVersionsSchema = type({
  'windowsVersions?': type(WindowsVersionSchema)
    .array()
    .describe('List of Windows server versions.'),
}).describe('Windows server versions.')

export type WindowsVersions = typeof WindowsVersionsSchema.infer

export const ServerConfigSchema = type({
  'channels?': type(ReleaseChannelConfigSchema)
    .array()
    .describe('List of release channel configurations.'),
  'defaultClusterVersion?': type('string').describe(
    'Version of Kubernetes the service deploys by default.',
  ),
  'defaultImageType?': type('string').describe('Default image type.'),
  'validImageTypes?': type('string[]').describe('List of valid image types.'),
  'validMasterVersions?': type('string[]').describe(
    'List of valid master versions, in descending order.',
  ),
  'validNodeVersions?': type('string[]').describe(
    'List of valid node upgrade target versions, in descending order.',
  ),
  'windowsVersionMaps?': type({ '[string]': WindowsVersionsSchema }).describe(
    'Maps of Kubernetes version and supported Windows server versions.',
  ),
}).describe('Kubernetes Engine service configuration.')

export type ServerConfig = typeof ServerConfigSchema.infer

export const SetAddonsConfigRequestSchema = type({
  'addonsConfig?': AddonsConfigSchema.describe(
    'Required. The desired configurations for the various addons available to run in the cluster.',
  ),
  'clusterId?': type('string').describe(
    'Required. Deprecated. The name of the cluster to upgrade. This field has been deprecated and replaced by the name field.',
  ),
  'name?': type('string').describe(
    'The name (project, location, cluster) of the cluster to set addons. Specified in the format `projects/*/locations/*/clusters/*`.',
  ),
  'projectId?': type('string').describe(
    'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
  ),
  'zone?': type('string').describe(
    'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
  ),
}).describe('SetAddonsRequest sets the addons associated with the cluster.')

export type SetAddonsConfigRequest = typeof SetAddonsConfigRequestSchema.infer

export const SetLabelsRequestSchema = type({
  'clusterId?': type('string').describe(
    'Required. Deprecated. The name of the cluster. This field has been deprecated and replaced by the name field.',
  ),
  'labelFingerprint?': type('string').describe(
    'Required. The fingerprint of the previous set of labels for this resource, used to detect conflicts. The fingerprint is initially generated by Kubernetes Engine and changes after every request to modify or update labels. You must always provide an up-to-date fingerprint hash when updating or changing labels. Make a `get()` request to the resource to get the latest fingerprint.',
  ),
  'name?': type('string').describe(
    'The name (project, location, cluster name) of the cluster to set labels. Specified in the format `projects/*/locations/*/clusters/*`.',
  ),
  'projectId?': type('string').describe(
    'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
  ),
  'resourceLabels?': type({ '[string]': 'string' }).describe(
    'Required. The labels to set for that cluster.',
  ),
  'zone?': type('string').describe(
    'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
  ),
}).describe(
  'SetLabelsRequest sets the Google Cloud Platform labels on a Google Container Engine cluster, which will in turn set them for Google Compute Engine resources used by that cluster',
)

export type SetLabelsRequest = typeof SetLabelsRequestSchema.infer

export const SetLegacyAbacRequestSchema = type({
  'clusterId?': type('string').describe(
    'Required. Deprecated. The name of the cluster to update. This field has been deprecated and replaced by the name field.',
  ),
  'enabled?': type('boolean').describe(
    'Required. Whether ABAC authorization will be enabled in the cluster.',
  ),
  'name?': type('string').describe(
    'The name (project, location, cluster name) of the cluster to set legacy abac. Specified in the format `projects/*/locations/*/clusters/*`.',
  ),
  'projectId?': type('string').describe(
    'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
  ),
  'zone?': type('string').describe(
    'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
  ),
}).describe(
  'SetLegacyAbacRequest enables or disables the ABAC authorization mechanism for a cluster.',
)

export type SetLegacyAbacRequest = typeof SetLegacyAbacRequestSchema.infer

export const SetLocationsRequestSchema = type({
  'clusterId?': type('string').describe(
    'Required. Deprecated. The name of the cluster to upgrade. This field has been deprecated and replaced by the name field.',
  ),
  'locations?': type('string[]').describe(
    "Required. The desired list of Google Compute Engine [zones](https://cloud.google.com/compute/docs/zones#available) in which the cluster's nodes should be located. Changing the locations a cluster is in will result in nodes being either created or removed from the cluster, depending on whether locations are being added or removed. This list must always include the cluster's primary zone.",
  ),
  'name?': type('string').describe(
    'The name (project, location, cluster) of the cluster to set locations. Specified in the format `projects/*/locations/*/clusters/*`.',
  ),
  'projectId?': type('string').describe(
    'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
  ),
  'zone?': type('string').describe(
    'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
  ),
}).describe('SetLocationsRequest sets the locations of the cluster.')

export type SetLocationsRequest = typeof SetLocationsRequestSchema.infer

export const SetLoggingServiceRequestSchema = type({
  'clusterId?': type('string').describe(
    'Required. Deprecated. The name of the cluster to upgrade. This field has been deprecated and replaced by the name field.',
  ),
  'loggingService?': type('string').describe(
    'Required. The logging service the cluster should use to write logs. Currently available options: * `logging.googleapis.com/kubernetes` - The Cloud Logging service with a Kubernetes-native resource model * `logging.googleapis.com` - The legacy Cloud Logging service (no longer available as of GKE 1.15). * `none` - no logs will be exported from the cluster. If left as an empty string,`logging.googleapis.com/kubernetes` will be used for GKE 1.14+ or `logging.googleapis.com` for earlier versions.',
  ),
  'name?': type('string').describe(
    'The name (project, location, cluster) of the cluster to set logging. Specified in the format `projects/*/locations/*/clusters/*`.',
  ),
  'projectId?': type('string').describe(
    'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
  ),
  'zone?': type('string').describe(
    'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
  ),
}).describe('SetLoggingServiceRequest sets the logging service of a cluster.')

export type SetLoggingServiceRequest = typeof SetLoggingServiceRequestSchema.infer

export const SetMaintenancePolicyRequestSchema = type({
  'clusterId?': type('string').describe('Required. The name of the cluster to update.'),
  'maintenancePolicy?': MaintenancePolicySchema.describe(
    'Required. The maintenance policy to be set for the cluster. An empty field clears the existing maintenance policy.',
  ),
  'name?': type('string').describe(
    'The name (project, location, cluster name) of the cluster to set maintenance policy. Specified in the format `projects/*/locations/*/clusters/*`.',
  ),
  'projectId?': type('string').describe(
    'Required. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects).',
  ),
  'zone?': type('string').describe(
    'Required. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides.',
  ),
}).describe('SetMaintenancePolicyRequest sets the maintenance policy for a cluster.')

export type SetMaintenancePolicyRequest = typeof SetMaintenancePolicyRequestSchema.infer

export const SetMasterAuthRequestSchema = type({
  'action?': type("'UNKNOWN' | 'SET_PASSWORD' | 'GENERATE_PASSWORD' | 'SET_USERNAME'").describe(
    'Required. The exact form of action to be taken on the master auth.',
  ),
  'clusterId?': type('string').describe(
    'Required. Deprecated. The name of the cluster to upgrade. This field has been deprecated and replaced by the name field.',
  ),
  'name?': type('string').describe(
    'The name (project, location, cluster) of the cluster to set auth. Specified in the format `projects/*/locations/*/clusters/*`.',
  ),
  'projectId?': type('string').describe(
    'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
  ),
  'update?': MasterAuthSchema.describe('Required. A description of the update.'),
  'zone?': type('string').describe(
    'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
  ),
}).describe('SetMasterAuthRequest updates the admin password of a cluster.')

export type SetMasterAuthRequest = typeof SetMasterAuthRequestSchema.infer

export const SetMonitoringServiceRequestSchema = type({
  'clusterId?': type('string').describe(
    'Required. Deprecated. The name of the cluster to upgrade. This field has been deprecated and replaced by the name field.',
  ),
  'monitoringService?': type('string').describe(
    'Required. The monitoring service the cluster should use to write metrics. Currently available options: * "monitoring.googleapis.com/kubernetes" - The Cloud Monitoring service with a Kubernetes-native resource model * `monitoring.googleapis.com` - The legacy Cloud Monitoring service (no longer available as of GKE 1.15). * `none` - No metrics will be exported from the cluster. If left as an empty string,`monitoring.googleapis.com/kubernetes` will be used for GKE 1.14+ or `monitoring.googleapis.com` for earlier versions.',
  ),
  'name?': type('string').describe(
    'The name (project, location, cluster) of the cluster to set monitoring. Specified in the format `projects/*/locations/*/clusters/*`.',
  ),
  'projectId?': type('string').describe(
    'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
  ),
  'zone?': type('string').describe(
    'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
  ),
}).describe('SetMonitoringServiceRequest sets the monitoring service of a cluster.')

export type SetMonitoringServiceRequest = typeof SetMonitoringServiceRequestSchema.infer

export const SetNetworkPolicyRequestSchema = type({
  'clusterId?': type('string').describe(
    'Required. Deprecated. The name of the cluster. This field has been deprecated and replaced by the name field.',
  ),
  'name?': type('string').describe(
    'The name (project, location, cluster name) of the cluster to set networking policy. Specified in the format `projects/*/locations/*/clusters/*`.',
  ),
  'networkPolicy?': NetworkPolicySchema.describe(
    'Required. Configuration options for the NetworkPolicy feature.',
  ),
  'projectId?': type('string').describe(
    'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
  ),
  'zone?': type('string').describe(
    'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
  ),
}).describe('SetNetworkPolicyRequest enables/disables network policy for a cluster.')

export type SetNetworkPolicyRequest = typeof SetNetworkPolicyRequestSchema.infer

export const SetNodePoolAutoscalingRequestSchema = type({
  'autoscaling?': NodePoolAutoscalingSchema.describe(
    'Required. Autoscaling configuration for the node pool.',
  ),
  'clusterId?': type('string').describe(
    'Required. Deprecated. The name of the cluster to upgrade. This field has been deprecated and replaced by the name field.',
  ),
  'name?': type('string').describe(
    'The name (project, location, cluster, node pool) of the node pool to set autoscaler settings. Specified in the format `projects/*/locations/*/clusters/*/nodePools/*`.',
  ),
  'nodePoolId?': type('string').describe(
    'Required. Deprecated. The name of the node pool to upgrade. This field has been deprecated and replaced by the name field.',
  ),
  'projectId?': type('string').describe(
    'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
  ),
  'zone?': type('string').describe(
    'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
  ),
}).describe('SetNodePoolAutoscalingRequest sets the autoscaler settings of a node pool.')

export type SetNodePoolAutoscalingRequest = typeof SetNodePoolAutoscalingRequestSchema.infer

export const SetNodePoolManagementRequestSchema = type({
  'clusterId?': type('string').describe(
    'Required. Deprecated. The name of the cluster to update. This field has been deprecated and replaced by the name field.',
  ),
  'management?': NodeManagementSchema.describe(
    'Required. NodeManagement configuration for the node pool.',
  ),
  'name?': type('string').describe(
    'The name (project, location, cluster, node pool id) of the node pool to set management properties. Specified in the format `projects/*/locations/*/clusters/*/nodePools/*`.',
  ),
  'nodePoolId?': type('string').describe(
    'Required. Deprecated. The name of the node pool to update. This field has been deprecated and replaced by the name field.',
  ),
  'projectId?': type('string').describe(
    'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
  ),
  'zone?': type('string').describe(
    'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
  ),
}).describe('SetNodePoolManagementRequest sets the node management properties of a node pool.')

export type SetNodePoolManagementRequest = typeof SetNodePoolManagementRequestSchema.infer

export const SetNodePoolSizeRequestSchema = type({
  'clusterId?': type('string').describe(
    'Required. Deprecated. The name of the cluster to update. This field has been deprecated and replaced by the name field.',
  ),
  'name?': type('string').describe(
    'The name (project, location, cluster, node pool id) of the node pool to set size. Specified in the format `projects/*/locations/*/clusters/*/nodePools/*`.',
  ),
  'nodeCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Required. The desired node count for the pool.',
  ),
  'nodePoolId?': type('string').describe(
    'Required. Deprecated. The name of the node pool to update. This field has been deprecated and replaced by the name field.',
  ),
  'projectId?': type('string').describe(
    'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
  ),
  'zone?': type('string').describe(
    'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
  ),
}).describe('SetNodePoolSizeRequest sets the size of a node pool.')

export type SetNodePoolSizeRequest = typeof SetNodePoolSizeRequestSchema.infer

export const StartIPRotationRequestSchema = type({
  'clusterId?': type('string').describe(
    'Required. Deprecated. The name of the cluster. This field has been deprecated and replaced by the name field.',
  ),
  'name?': type('string').describe(
    'The name (project, location, cluster name) of the cluster to start IP rotation. Specified in the format `projects/*/locations/*/clusters/*`.',
  ),
  'projectId?': type('string').describe(
    'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
  ),
  'rotateCredentials?': type('boolean').describe(
    'Whether to rotate credentials during IP rotation.',
  ),
  'zone?': type('string').describe(
    'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
  ),
}).describe(
  'StartIPRotationRequest creates a new IP for the cluster and then performs a node upgrade on each node pool to point to the new IP.',
)

export type StartIPRotationRequest = typeof StartIPRotationRequestSchema.infer

export const UpdateClusterRequestSchema = type({
  'clusterId?': type('string').describe(
    'Required. Deprecated. The name of the cluster to upgrade. This field has been deprecated and replaced by the name field.',
  ),
  'name?': type('string').describe(
    'The name (project, location, cluster) of the cluster to update. Specified in the format `projects/*/locations/*/clusters/*`.',
  ),
  'projectId?': type('string').describe(
    'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
  ),
  'update?': ClusterUpdateSchema.describe('Required. A description of the update.'),
  'zone?': type('string').describe(
    'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
  ),
}).describe('UpdateClusterRequest updates the settings of a cluster.')

export type UpdateClusterRequest = typeof UpdateClusterRequestSchema.infer

export const UpdateMasterRequestSchema = type({
  'clusterId?': type('string').describe(
    'Required. Deprecated. The name of the cluster to upgrade. This field has been deprecated and replaced by the name field.',
  ),
  'masterVersion?': type('string').describe(
    'Required. The Kubernetes version to change the master to. Users may specify either explicit versions offered by Kubernetes Engine or version aliases, which have the following behavior: - "latest": picks the highest valid Kubernetes version - "1.X": picks the highest valid patch+gke.N patch in the 1.X version - "1.X.Y": picks the highest valid gke.N patch in the 1.X.Y version - "1.X.Y-gke.N": picks an explicit Kubernetes version - "-": picks the default Kubernetes version',
  ),
  'name?': type('string').describe(
    'The name (project, location, cluster) of the cluster to update. Specified in the format `projects/*/locations/*/clusters/*`.',
  ),
  'projectId?': type('string').describe(
    'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
  ),
  'zone?': type('string').describe(
    'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
  ),
}).describe('UpdateMasterRequest updates the master of the cluster.')

export type UpdateMasterRequest = typeof UpdateMasterRequestSchema.infer

export const UpdateNodePoolRequestSchema = type({
  'clusterId?': type('string').describe(
    'Required. Deprecated. The name of the cluster to upgrade. This field has been deprecated and replaced by the name field.',
  ),
  'confidentialNodes?': ConfidentialNodesSchema.describe(
    'Confidential nodes config. All the nodes in the node pool will be Confidential VM once enabled.',
  ),
  'diskSizeGb?': type('string').describe(
    'Optional. The desired disk size for nodes in the node pool. Initiates an upgrade operation that migrates the nodes in the node pool to the specified disk size.',
  ),
  'diskType?': type('string').describe(
    'Optional. The desired disk type for nodes in the node pool. Initiates an upgrade operation that migrates the nodes in the node pool to the specified disk type.',
  ),
  'etag?': type('string').describe(
    'The current etag of the node pool. If an etag is provided and does not match the current etag of the node pool, update will be blocked and an ABORTED error will be returned.',
  ),
  'fastSocket?': FastSocketSchema.describe('Enable or disable NCCL fast socket for the node pool.'),
  'gcfsConfig?': GcfsConfigSchema.describe('GCFS config.'),
  'gvnic?': VirtualNICSchema.describe('Enable or disable gvnic on the node pool.'),
  'imageType?': type('string').describe(
    'Required. The desired image type for the node pool. Please see https://cloud.google.com/kubernetes-engine/docs/concepts/node-images for available image types.',
  ),
  'kubeletConfig?': NodeKubeletConfigSchema.describe('Node kubelet configs.'),
  'labels?': NodeLabelsSchema.describe(
    'The desired node labels to be applied to all nodes in the node pool. If this field is not present, the labels will not be changed. Otherwise, the existing node labels will be *replaced* with the provided labels.',
  ),
  'linuxNodeConfig?': LinuxNodeConfigSchema.describe(
    'Parameters that can be configured on Linux nodes.',
  ),
  'locations?': type('string[]').describe(
    "The desired list of Google Compute Engine [zones](https://cloud.google.com/compute/docs/zones#available) in which the node pool's nodes should be located. Changing the locations for a node pool will result in nodes being either created or removed from the node pool, depending on whether locations are being added or removed.",
  ),
  'loggingConfig?': NodePoolLoggingConfigSchema.describe('Logging configuration.'),
  'machineType?': type('string').describe(
    'Optional. The desired machine type for nodes in the node pool. Initiates an upgrade operation that migrates the nodes in the node pool to the specified machine type.',
  ),
  'name?': type('string').describe(
    'The name (project, location, cluster, node pool) of the node pool to update. Specified in the format `projects/*/locations/*/clusters/*/nodePools/*`.',
  ),
  'nodeNetworkConfig?': NodeNetworkConfigSchema.describe('Node network config.'),
  'nodePoolId?': type('string').describe(
    'Required. Deprecated. The name of the node pool to upgrade. This field has been deprecated and replaced by the name field.',
  ),
  'nodeVersion?': type('string').describe(
    'Required. The Kubernetes version to change the nodes to (typically an upgrade). Users may specify either explicit versions offered by Kubernetes Engine or version aliases, which have the following behavior: - "latest": picks the highest valid Kubernetes version - "1.X": picks the highest valid patch+gke.N patch in the 1.X version - "1.X.Y": picks the highest valid gke.N patch in the 1.X.Y version - "1.X.Y-gke.N": picks an explicit Kubernetes version - "-": picks the Kubernetes master version',
  ),
  'projectId?': type('string').describe(
    'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
  ),
  'queuedProvisioning?': QueuedProvisioningSchema.describe(
    'Specifies the configuration of queued provisioning.',
  ),
  'resourceLabels?': ResourceLabelsSchema.describe(
    'The resource labels for the node pool to use to annotate any related Google Compute Engine resources.',
  ),
  'resourceManagerTags?': ResourceManagerTagsSchema.describe(
    'Desired resource manager tag keys and values to be attached to the nodes for managing Compute Engine firewalls using Network Firewall Policies. Existing tags will be replaced with new values.',
  ),
  'tags?': NetworkTagsSchema.describe(
    'The desired network tags to be applied to all nodes in the node pool. If this field is not present, the tags will not be changed. Otherwise, the existing network tags will be *replaced* with the provided tags.',
  ),
  'taints?': NodeTaintsSchema.describe(
    'The desired node taints to be applied to all nodes in the node pool. If this field is not present, the taints will not be changed. Otherwise, the existing node taints will be *replaced* with the provided taints.',
  ),
  'upgradeSettings?': UpgradeSettingsSchema.describe(
    'Upgrade settings control disruption and speed of the upgrade.',
  ),
  'windowsNodeConfig?': WindowsNodeConfigSchema.describe(
    'Parameters that can be configured on Windows nodes.',
  ),
  'workloadMetadataConfig?': WorkloadMetadataConfigSchema.describe(
    'The desired workload metadata config for the node pool.',
  ),
  'zone?': type('string').describe(
    'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
  ),
}).describe('SetNodePoolVersionRequest updates the version of a node pool.')

export type UpdateNodePoolRequest = typeof UpdateNodePoolRequestSchema.infer

export const UpgradeAvailableEventSchema = type({
  'releaseChannel?': ReleaseChannelSchema.describe(
    'The release channel of the version. If empty, it means a non-channel release.',
  ),
  'resource?': type('string').describe(
    'Optional relative path to the resource. For example, the relative path of the node pool.',
  ),
  'resourceType?': type("'UPGRADE_RESOURCE_TYPE_UNSPECIFIED' | 'MASTER' | 'NODE_POOL'").describe(
    'The resource type of the release version.',
  ),
  'version?': type('string').describe('The release version available for upgrade.'),
  'windowsVersions?': WindowsVersionsSchema.describe('Windows node versions info.'),
}).describe(
  'UpgradeAvailableEvent is a notification sent to customers when a new available version is released.',
)

export type UpgradeAvailableEvent = typeof UpgradeAvailableEventSchema.infer

export const UpgradeEventSchema = type({
  'currentVersion?': type('string').describe('The current version before the upgrade.'),
  'operation?': type('string').describe('The operation associated with this upgrade.'),
  'operationStartTime?': type('string').describe('The time when the operation was started.'),
  'resource?': type('string').describe(
    'Optional relative path to the resource. For example in node pool upgrades, the relative path of the node pool.',
  ),
  'resourceType?': type("'UPGRADE_RESOURCE_TYPE_UNSPECIFIED' | 'MASTER' | 'NODE_POOL'").describe(
    'The resource type that is upgrading.',
  ),
  'targetVersion?': type('string').describe('The target version for the upgrade.'),
}).describe(
  'UpgradeEvent is a notification sent to customers by the cluster server when a resource is upgrading.',
)

export type UpgradeEvent = typeof UpgradeEventSchema.infer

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

export const getV1beta1ProjectsProjectIdZonesZoneClustersHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string', zone: 'string' })['~standard'] },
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
      'parent?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListClustersResponseSchema['~standard'] },
})

export const postV1beta1ProjectsProjectIdZonesZoneClustersHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string', zone: 'string' })['~standard'] },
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
  json: { '~standard': CreateClusterRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1beta1ProjectsProjectIdZonesZoneClustersClusterIdHandler = defineHandler({
  param: {
    '~standard': type({ projectId: 'string', zone: 'string', clusterId: 'string' })['~standard'],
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
      'name?': 'string',
    })['~standard'],
  },
  response: { '~standard': ClusterSchema['~standard'] },
})

export const putV1beta1ProjectsProjectIdZonesZoneClustersClusterIdHandler = defineHandler({
  param: {
    '~standard': type({ projectId: 'string', zone: 'string', clusterId: 'string' })['~standard'],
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
  json: { '~standard': UpdateClusterRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const deleteV1beta1ProjectsProjectIdZonesZoneClustersClusterIdHandler = defineHandler({
  param: {
    '~standard': type({ projectId: 'string', zone: 'string', clusterId: 'string' })['~standard'],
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
      'name?': 'string',
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdAddonsHandler = defineHandler({
  param: {
    '~standard': type({ projectId: 'string', zone: 'string', clusterId: 'string' })['~standard'],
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
  json: { '~standard': SetAddonsConfigRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdLegacyAbacHandler =
  defineHandler({
    param: {
      '~standard': type({ projectId: 'string', zone: 'string', clusterId: 'string' })['~standard'],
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
    json: { '~standard': SetLegacyAbacRequestSchema['~standard'] },
    response: { '~standard': OperationSchema['~standard'] },
  })

export const postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdLocationsHandler = defineHandler(
  {
    param: {
      '~standard': type({ projectId: 'string', zone: 'string', clusterId: 'string' })['~standard'],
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
    json: { '~standard': SetLocationsRequestSchema['~standard'] },
    response: { '~standard': OperationSchema['~standard'] },
  },
)

export const postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdLoggingHandler = defineHandler({
  param: {
    '~standard': type({ projectId: 'string', zone: 'string', clusterId: 'string' })['~standard'],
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
  json: { '~standard': SetLoggingServiceRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdMasterHandler = defineHandler({
  param: {
    '~standard': type({ projectId: 'string', zone: 'string', clusterId: 'string' })['~standard'],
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
  json: { '~standard': UpdateMasterRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdMonitoringHandler =
  defineHandler({
    param: {
      '~standard': type({ projectId: 'string', zone: 'string', clusterId: 'string' })['~standard'],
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
    json: { '~standard': SetMonitoringServiceRequestSchema['~standard'] },
    response: { '~standard': OperationSchema['~standard'] },
  })

export const getV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsHandler = defineHandler({
  param: {
    '~standard': type({ projectId: 'string', zone: 'string', clusterId: 'string' })['~standard'],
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
      'parent?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListNodePoolsResponseSchema['~standard'] },
})

export const postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsHandler = defineHandler(
  {
    param: {
      '~standard': type({ projectId: 'string', zone: 'string', clusterId: 'string' })['~standard'],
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
    json: { '~standard': CreateNodePoolRequestSchema['~standard'] },
    response: { '~standard': OperationSchema['~standard'] },
  },
)

export const getV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectId: 'string',
        zone: 'string',
        clusterId: 'string',
        nodePoolId: 'string',
      })['~standard'],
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
        'name?': 'string',
      })['~standard'],
    },
    response: { '~standard': NodePoolSchema['~standard'] },
  })

export const deleteV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectId: 'string',
        zone: 'string',
        clusterId: 'string',
        nodePoolId: 'string',
      })['~standard'],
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
        'name?': 'string',
      })['~standard'],
    },
    response: { '~standard': OperationSchema['~standard'] },
  })

export const postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdAutoscalingHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectId: 'string',
        zone: 'string',
        clusterId: 'string',
        nodePoolId: 'string',
      })['~standard'],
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
    json: { '~standard': SetNodePoolAutoscalingRequestSchema['~standard'] },
    response: { '~standard': OperationSchema['~standard'] },
  })

export const postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdSetManagementHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectId: 'string',
        zone: 'string',
        clusterId: 'string',
        nodePoolId: 'string',
      })['~standard'],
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
    json: { '~standard': SetNodePoolManagementRequestSchema['~standard'] },
    response: { '~standard': OperationSchema['~standard'] },
  })

export const postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdSetSizeHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectId: 'string',
        zone: 'string',
        clusterId: 'string',
        nodePoolId: 'string',
      })['~standard'],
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
    json: { '~standard': SetNodePoolSizeRequestSchema['~standard'] },
    response: { '~standard': OperationSchema['~standard'] },
  })

export const postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdUpdateHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectId: 'string',
        zone: 'string',
        clusterId: 'string',
        nodePoolId: 'string',
      })['~standard'],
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
    json: { '~standard': UpdateNodePoolRequestSchema['~standard'] },
    response: { '~standard': OperationSchema['~standard'] },
  })

export const postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdRollbackHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectId: 'string',
        zone: 'string',
        clusterId: 'string',
        nodePoolId: 'string',
      })['~standard'],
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
    json: { '~standard': RollbackNodePoolUpgradeRequestSchema['~standard'] },
    response: { '~standard': OperationSchema['~standard'] },
  })

export const postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdResourceLabelsHandler =
  defineHandler({
    param: {
      '~standard': type({ projectId: 'string', zone: 'string', clusterId: 'string' })['~standard'],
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
    json: { '~standard': SetLabelsRequestSchema['~standard'] },
    response: { '~standard': OperationSchema['~standard'] },
  })

export const postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdCompleteIpRotationHandler =
  defineHandler({
    param: {
      '~standard': type({ projectId: 'string', zone: 'string', clusterId: 'string' })['~standard'],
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
    json: { '~standard': CompleteIPRotationRequestSchema['~standard'] },
    response: { '~standard': OperationSchema['~standard'] },
  })

export const postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdSetMaintenancePolicyHandler =
  defineHandler({
    param: {
      '~standard': type({ projectId: 'string', zone: 'string', clusterId: 'string' })['~standard'],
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
    json: { '~standard': SetMaintenancePolicyRequestSchema['~standard'] },
    response: { '~standard': OperationSchema['~standard'] },
  })

export const postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdSetMasterAuthHandler =
  defineHandler({
    param: {
      '~standard': type({ projectId: 'string', zone: 'string', clusterId: 'string' })['~standard'],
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
    json: { '~standard': SetMasterAuthRequestSchema['~standard'] },
    response: { '~standard': OperationSchema['~standard'] },
  })

export const postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdSetNetworkPolicyHandler =
  defineHandler({
    param: {
      '~standard': type({ projectId: 'string', zone: 'string', clusterId: 'string' })['~standard'],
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
    json: { '~standard': SetNetworkPolicyRequestSchema['~standard'] },
    response: { '~standard': OperationSchema['~standard'] },
  })

export const postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdStartIpRotationHandler =
  defineHandler({
    param: {
      '~standard': type({ projectId: 'string', zone: 'string', clusterId: 'string' })['~standard'],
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
    json: { '~standard': StartIPRotationRequestSchema['~standard'] },
    response: { '~standard': OperationSchema['~standard'] },
  })

export const getV1beta1ProjectsProjectIdZonesZoneOperationsHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string', zone: 'string' })['~standard'] },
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
      'parent?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListOperationsResponseSchema['~standard'] },
})

export const getV1beta1ProjectsProjectIdZonesZoneOperationsOperationIdHandler = defineHandler({
  param: {
    '~standard': type({ projectId: 'string', zone: 'string', operationId: 'string' })['~standard'],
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
      'name?': 'string',
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1beta1ProjectsProjectIdZonesZoneOperationsOperationIdCancelHandler =
  defineHandler({
    param: {
      '~standard': type({ projectId: 'string', zone: 'string', operationId: 'string' })[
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
    json: { '~standard': CancelOperationRequestSchema['~standard'] },
    response: { '~standard': EmptySchema['~standard'] },
  })

export const getV1beta1ProjectsProjectIdZonesZoneServerconfigHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string', zone: 'string' })['~standard'] },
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
      'name?': 'string',
    })['~standard'],
  },
  response: { '~standard': ServerConfigSchema['~standard'] },
})

export const getV1beta1NameHandler = defineHandler({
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
      'operationId?': 'string',
      'projectId?': 'string',
      'zone?': 'string',
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const putV1beta1NameHandler = defineHandler({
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
  json: { '~standard': UpdateNodePoolRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const deleteV1beta1NameHandler = defineHandler({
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
      'clusterId?': 'string',
      'nodePoolId?': 'string',
      'projectId?': 'string',
      'zone?': 'string',
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1beta1NameServerConfigHandler = defineHandler({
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
      'projectId?': 'string',
      'zone?': 'string',
    })['~standard'],
  },
  response: { '~standard': ServerConfigSchema['~standard'] },
})

export const postV1beta1NameCancelHandler = defineHandler({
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
  json: { '~standard': CancelOperationRequestSchema['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const getV1beta1NameCheckAutopilotCompatibilityHandler = defineHandler({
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
  response: { '~standard': CheckAutopilotCompatibilityResponseSchema['~standard'] },
})

export const postV1beta1NameCompleteIpRotationHandler = defineHandler({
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
  json: { '~standard': CompleteIPRotationRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1beta1NameCompleteUpgradeHandler = defineHandler({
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
  json: { '~standard': CompleteNodePoolUpgradeRequestSchema['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const postV1beta1NameRollbackHandler = defineHandler({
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
  json: { '~standard': RollbackNodePoolUpgradeRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1beta1NameSetAddonsHandler = defineHandler({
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
  json: { '~standard': SetAddonsConfigRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1beta1NameSetAutoscalingHandler = defineHandler({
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
  json: { '~standard': SetNodePoolAutoscalingRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1beta1NameSetLegacyAbacHandler = defineHandler({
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
  json: { '~standard': SetLegacyAbacRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1beta1NameSetLocationsHandler = defineHandler({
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
  json: { '~standard': SetLocationsRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1beta1NameSetLoggingHandler = defineHandler({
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
  json: { '~standard': SetLoggingServiceRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1beta1NameSetMaintenancePolicyHandler = defineHandler({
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
  json: { '~standard': SetMaintenancePolicyRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1beta1NameSetManagementHandler = defineHandler({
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
  json: { '~standard': SetNodePoolManagementRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1beta1NameSetMasterAuthHandler = defineHandler({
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
  json: { '~standard': SetMasterAuthRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1beta1NameSetMonitoringHandler = defineHandler({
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
  json: { '~standard': SetMonitoringServiceRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1beta1NameSetNetworkPolicyHandler = defineHandler({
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
  json: { '~standard': SetNetworkPolicyRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1beta1NameSetResourceLabelsHandler = defineHandler({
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
  json: { '~standard': SetLabelsRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1beta1NameSetSizeHandler = defineHandler({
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
  json: { '~standard': SetNodePoolSizeRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1beta1NameStartIpRotationHandler = defineHandler({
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
  json: { '~standard': StartIPRotationRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1beta1NameUpdateMasterHandler = defineHandler({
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
  json: { '~standard': UpdateMasterRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1beta1ParentWellKnownOpenidConfigurationHandler = defineHandler({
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
  response: { '~standard': GetOpenIDConfigResponseSchema['~standard'] },
})

export const getV1beta1ParentAggregatedUsableSubnetworksHandler = defineHandler({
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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListUsableSubnetworksResponseSchema['~standard'] },
})

export const getV1beta1ParentClustersHandler = defineHandler({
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
      'projectId?': 'string',
      'zone?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListClustersResponseSchema['~standard'] },
})

export const postV1beta1ParentClustersHandler = defineHandler({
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
  json: { '~standard': CreateClusterRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1beta1ParentJwksHandler = defineHandler({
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
  response: { '~standard': GetJSONWebKeysResponseSchema['~standard'] },
})

export const getV1beta1ParentLocationsHandler = defineHandler({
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
  response: { '~standard': ListLocationsResponseSchema['~standard'] },
})

export const getV1beta1ParentNodePoolsHandler = defineHandler({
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
      'clusterId?': 'string',
      'projectId?': 'string',
      'zone?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListNodePoolsResponseSchema['~standard'] },
})

export const postV1beta1ParentNodePoolsHandler = defineHandler({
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
  json: { '~standard': CreateNodePoolRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1beta1ParentOperationsHandler = defineHandler({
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
      'projectId?': 'string',
      'zone?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListOperationsResponseSchema['~standard'] },
})
