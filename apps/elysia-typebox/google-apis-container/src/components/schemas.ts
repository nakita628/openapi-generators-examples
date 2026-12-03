import { t } from 'elysia'

export const GPUDriverInstallationConfigSchema = t.Object(
  {
    gpuDriverVersion: t.Optional(
      t.UnionEnum(
        ['GPU_DRIVER_VERSION_UNSPECIFIED', 'INSTALLATION_DISABLED', 'DEFAULT', 'LATEST'],
        { description: 'Mode for how the GPU driver is installed.', default: undefined },
      ),
    ),
  },
  {
    description:
      'GPUDriverInstallationConfig specifies the version of GPU driver to be auto installed.',
  },
)

export const GPUSharingConfigSchema = t.Object(
  {
    gpuSharingStrategy: t.Optional(
      t.UnionEnum(['GPU_SHARING_STRATEGY_UNSPECIFIED', 'TIME_SHARING'], {
        description: 'The type of GPU sharing strategy to enable on the GPU node.',
        default: undefined,
      }),
    ),
    maxSharedClientsPerGpu: t.Optional(
      t.String({ description: 'The max number of containers that can share a physical GPU.' }),
    ),
  },
  {
    description:
      'GPUSharingConfig represents the GPU sharing configuration for Hardware Accelerators.',
  },
)

export const AcceleratorConfigSchema = t.Object(
  {
    acceleratorCount: t.Optional(
      t.String({ description: 'The number of the accelerator cards exposed to an instance.' }),
    ),
    acceleratorType: t.Optional(
      t.String({
        description:
          'The accelerator type resource name. List of supported accelerators [here](https://cloud.google.com/compute/docs/gpus)',
      }),
    ),
    gpuDriverInstallationConfig: t.Optional(GPUDriverInstallationConfigSchema),
    gpuPartitionSize: t.Optional(
      t.String({
        description:
          'Size of partitions to create on the GPU. Valid values are described in the NVIDIA [mig user guide](https://docs.nvidia.com/datacenter/tesla/mig-user-guide/#partitioning).',
      }),
    ),
    gpuSharingConfig: t.Optional(GPUSharingConfigSchema),
    maxTimeSharedClientsPerGpu: t.Optional(
      t.String({
        description: 'The number of time-shared GPU resources to expose for each physical GPU.',
        deprecated: true,
      }),
    ),
  },
  { description: 'AcceleratorConfig represents a Hardware Accelerator request.' },
)

export const AdditionalNodeNetworkConfigSchema = t.Object(
  {
    network: t.Optional(
      t.String({ description: 'Name of the VPC where the additional interface belongs' }),
    ),
    subnetwork: t.Optional(
      t.String({ description: 'Name of the subnetwork where the additional interface belongs' }),
    ),
  },
  {
    description:
      'AdditionalNodeNetworkConfig is the configuration for additional node networks within the NodeNetworkConfig message',
  },
)

export const MaxPodsConstraintSchema = t.Object(
  {
    maxPodsPerNode: t.Optional(
      t.String({ description: 'Constraint enforced on the max num of pods per node.' }),
    ),
  },
  { description: 'Constraints applied to pods.' },
)

export const AdditionalPodNetworkConfigSchema = t.Object(
  {
    maxPodsPerNode: t.Optional(MaxPodsConstraintSchema),
    secondaryPodRange: t.Optional(
      t.String({
        description:
          'The name of the secondary range on the subnet which provides IP address for this pod range',
      }),
    ),
    subnetwork: t.Optional(
      t.String({ description: 'Name of the subnetwork where the additional pod network belongs' }),
    ),
  },
  {
    description:
      'AdditionalPodNetworkConfig is the configuration for additional pod networks within the NodeNetworkConfig message',
  },
)

export const RangeInfoSchema = t.Object(
  {
    rangeName: t.ReadonlyOptional(
      t.String({ description: 'Output only. [Output only] Name of a range.', readOnly: true }),
    ),
    utilization: t.ReadonlyOptional(
      t.Number({
        format: 'double',
        description: 'Output only. [Output only] The utilization of the range.',
        readOnly: true,
      }),
    ),
  },
  { description: 'RangeInfo contains the range name and the range utilization by this cluster.' },
)

export const AdditionalPodRangesConfigSchema = t.Object(
  {
    podRangeInfo: t.ReadonlyOptional(
      t.Array(RangeInfoSchema, {
        description: 'Output only. [Output only] Information for additional pod range.',
        readOnly: true,
      }),
    ),
    podRangeNames: t.Optional(
      t.Array(t.String(), {
        description: 'Name for pod secondary ipv4 range which has the actual range defined ahead.',
      }),
    ),
  },
  {
    description:
      'AdditionalPodRangesConfig is the configuration for additional pod secondary ranges supporting the ClusterUpdate message.',
  },
)

export const CloudRunConfigSchema = t.Object(
  {
    disabled: t.Optional(
      t.Boolean({ description: 'Whether Cloud Run addon is enabled for this cluster.' }),
    ),
    loadBalancerType: t.Optional(
      t.UnionEnum(
        [
          'LOAD_BALANCER_TYPE_UNSPECIFIED',
          'LOAD_BALANCER_TYPE_EXTERNAL',
          'LOAD_BALANCER_TYPE_INTERNAL',
        ],
        { description: 'Which load balancer type is installed for Cloud Run.', default: undefined },
      ),
    ),
  },
  { description: 'Configuration options for the Cloud Run feature.' },
)

export const ConfigConnectorConfigSchema = t.Object(
  {
    enabled: t.Optional(
      t.Boolean({ description: 'Whether Cloud Connector is enabled for this cluster.' }),
    ),
  },
  { description: 'Configuration options for the Config Connector add-on.' },
)

export const DnsCacheConfigSchema = t.Object(
  {
    enabled: t.Optional(
      t.Boolean({ description: 'Whether NodeLocal DNSCache is enabled for this cluster.' }),
    ),
  },
  { description: 'Configuration for NodeLocal DNSCache' },
)

export const GcePersistentDiskCsiDriverConfigSchema = t.Object(
  {
    enabled: t.Optional(
      t.Boolean({
        description: 'Whether the Compute Engine PD CSI driver is enabled for this cluster.',
      }),
    ),
  },
  { description: 'Configuration for the Compute Engine PD CSI driver.' },
)

export const GcpFilestoreCsiDriverConfigSchema = t.Object(
  {
    enabled: t.Optional(
      t.Boolean({
        description: 'Whether the GCP Filestore CSI driver is enabled for this cluster.',
      }),
    ),
  },
  { description: 'Configuration for the GCP Filestore CSI driver.' },
)

export const GcsFuseCsiDriverConfigSchema = t.Object(
  {
    enabled: t.Optional(
      t.Boolean({
        description: 'Whether the Cloud Storage Fuse CSI driver is enabled for this cluster.',
      }),
    ),
  },
  { description: 'Configuration for the Cloud Storage Fuse CSI driver.' },
)

export const GkeBackupAgentConfigSchema = t.Object(
  {
    enabled: t.Optional(
      t.Boolean({ description: 'Whether the Backup for GKE agent is enabled for this cluster.' }),
    ),
  },
  { description: 'Configuration for the Backup for GKE Agent.' },
)

export const HorizontalPodAutoscalingSchema = t.Object(
  {
    disabled: t.Optional(
      t.Boolean({
        description:
          'Whether the Horizontal Pod Autoscaling feature is enabled in the cluster. When enabled, it ensures that metrics are collected into Stackdriver Monitoring.',
      }),
    ),
  },
  {
    description:
      'Configuration options for the horizontal pod autoscaling feature, which increases or decreases the number of replica pods a replication controller has based on the resource usage of the existing pods.',
  },
)

export const HttpLoadBalancingSchema = t.Object(
  {
    disabled: t.Optional(
      t.Boolean({
        description:
          'Whether the HTTP Load Balancing controller is enabled in the cluster. When enabled, it runs a small pod in the cluster that manages the load balancers.',
      }),
    ),
  },
  {
    description:
      'Configuration options for the HTTP (L7) load balancing controller addon, which makes it easy to set up HTTP load balancers for services in a cluster.',
  },
)

export const IstioConfigSchema = t.Object(
  {
    auth: t.Optional(
      t.UnionEnum(['AUTH_NONE', 'AUTH_MUTUAL_TLS'], {
        description: 'The specified Istio auth mode, either none, or mutual TLS.',
        deprecated: true,
        default: undefined,
      }),
    ),
    disabled: t.Optional(
      t.Boolean({ description: 'Whether Istio is enabled for this cluster.', deprecated: true }),
    ),
  },
  { description: 'Configuration options for Istio addon.' },
)

export const KalmConfigSchema = t.Object(
  {
    enabled: t.Optional(
      t.Boolean({ description: 'Whether KALM is enabled for this cluster.', deprecated: true }),
    ),
  },
  { description: 'Configuration options for the KALM addon.' },
)

export const KubernetesDashboardSchema = t.Object(
  {
    disabled: t.Optional(
      t.Boolean({ description: 'Whether the Kubernetes Dashboard is enabled for this cluster.' }),
    ),
  },
  { description: 'Configuration for the Kubernetes Dashboard.' },
)

export const NetworkPolicyConfigSchema = t.Object(
  {
    disabled: t.Optional(
      t.Boolean({ description: 'Whether NetworkPolicy is enabled for this cluster.' }),
    ),
  },
  {
    description:
      'Configuration for NetworkPolicy. This only tracks whether the addon is enabled or not on the Master, it does not track whether network policy is enabled for the nodes.',
  },
)

export const StatefulHAConfigSchema = t.Object(
  {
    enabled: t.Optional(
      t.Boolean({ description: 'Whether the Stateful HA add-on is enabled for this cluster.' }),
    ),
  },
  { description: 'Configuration for the Stateful HA add-on.' },
)

export const AddonsConfigSchema = t.Object(
  {
    cloudRunConfig: t.Optional(CloudRunConfigSchema),
    configConnectorConfig: t.Optional(ConfigConnectorConfigSchema),
    dnsCacheConfig: t.Optional(DnsCacheConfigSchema),
    gcePersistentDiskCsiDriverConfig: t.Optional(GcePersistentDiskCsiDriverConfigSchema),
    gcpFilestoreCsiDriverConfig: t.Optional(GcpFilestoreCsiDriverConfigSchema),
    gcsFuseCsiDriverConfig: t.Optional(GcsFuseCsiDriverConfigSchema),
    gkeBackupAgentConfig: t.Optional(GkeBackupAgentConfigSchema),
    horizontalPodAutoscaling: t.Optional(HorizontalPodAutoscalingSchema),
    httpLoadBalancing: t.Optional(HttpLoadBalancingSchema),
    istioConfig: t.Optional(IstioConfigSchema),
    kalmConfig: t.Optional(KalmConfigSchema),
    kubernetesDashboard: t.Optional(KubernetesDashboardSchema),
    networkPolicyConfig: t.Optional(NetworkPolicyConfigSchema),
    statefulHaConfig: t.Optional(StatefulHAConfigSchema),
  },
  {
    description:
      'Configuration for the addons that can be automatically spun up in the cluster, enabling additional functionality.',
  },
)

export const AdvancedDatapathObservabilityConfigSchema = t.Object(
  {
    enableMetrics: t.Optional(t.Boolean({ description: 'Expose flow metrics on nodes' })),
    enableRelay: t.Optional(t.Boolean({ description: 'Enable Relay component' })),
    relayMode: t.Optional(
      t.UnionEnum(['RELAY_MODE_UNSPECIFIED', 'DISABLED', 'INTERNAL_VPC_LB', 'EXTERNAL_LB'], {
        description: 'Method used to make Relay available',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'AdvancedDatapathObservabilityConfig specifies configuration of observability features of advanced datapath.',
  },
)

export const AdvancedMachineFeaturesSchema = t.Object(
  {
    threadsPerCore: t.Optional(
      t.String({
        description:
          'The number of threads per physical core. To disable simultaneous multithreading (SMT) set this to 1. If unset, the maximum number of threads supported per core by the underlying processor is assumed.',
      }),
    ),
  },
  { description: 'Specifies options for controlling advanced machine features.' },
)

export const AuthenticatorGroupsConfigSchema = t.Object(
  {
    enabled: t.Optional(
      t.Boolean({
        description:
          'Whether this cluster should return group membership lookups during authentication using a group of security groups.',
      }),
    ),
    securityGroup: t.Optional(
      t.String({
        description:
          'The name of the security group-of-groups to be used. Only relevant if enabled = true.',
      }),
    ),
  },
  { description: 'Configuration for returning group information from authenticators.' },
)

export const AutoUpgradeOptionsSchema = t.Object(
  {
    autoUpgradeStartTime: t.Optional(
      t.String({
        description:
          '[Output only] This field is set when upgrades are about to commence with the approximate start time for the upgrades, in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.',
      }),
    ),
    description: t.Optional(
      t.String({
        description:
          '[Output only] This field is set when upgrades are about to commence with the description of the upgrade.',
      }),
    ),
  },
  {
    description:
      'AutoUpgradeOptions defines the set of options for the user to control how the Auto Upgrades will proceed.',
  },
)

export const AutopilotConversionStatusSchema = t.Object(
  {
    state: t.ReadonlyOptional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'DONE'], {
        description: 'Output only. The current state of the conversion.',
        readOnly: true,
        default: undefined,
      }),
    ),
  },
  { description: 'AutopilotConversionStatus represents conversion status.' },
)

export const WorkloadPolicyConfigSchema = t.Object(
  {
    allowNetAdmin: t.Optional(
      t.Boolean({ description: 'If true, workloads can use NET_ADMIN capability.' }),
    ),
  },
  {
    description:
      'WorkloadPolicyConfig is the configuration of workload policy for autopilot clusters.',
  },
)

export const AutopilotSchema = t.Object(
  {
    conversionStatus: t.ReadonlyOptional(AutopilotConversionStatusSchema),
    enabled: t.Optional(t.Boolean({ description: 'Enable Autopilot' })),
    workloadPolicyConfig: t.Optional(WorkloadPolicyConfigSchema),
  },
  { description: 'Autopilot is the configuration for Autopilot settings on the cluster.' },
)

export const AutopilotCompatibilityIssueSchema = t.Object(
  {
    constraintType: t.Optional(t.String({ description: 'The constraint type of the issue.' })),
    description: t.Optional(t.String({ description: 'The description of the issue.' })),
    documentationUrl: t.Optional(
      t.String({
        description: 'A URL to a public documnetation, which addresses resolving this issue.',
      }),
    ),
    incompatibilityType: t.Optional(
      t.UnionEnum(
        [
          'UNSPECIFIED',
          'INCOMPATIBILITY',
          'ADDITIONAL_CONFIG_REQUIRED',
          'PASSED_WITH_OPTIONAL_CONFIG',
        ],
        { description: 'The incompatibility type of this issue.', default: undefined },
      ),
    ),
    lastObservation: t.Optional(
      t.String({ description: 'The last time when this issue was observed.' }),
    ),
    subjects: t.Optional(
      t.Array(t.String(), {
        description: 'The name of the resources which are subject to this issue.',
      }),
    ),
  },
  {
    description:
      'AutopilotCompatibilityIssue contains information about a specific compatibility issue with Autopilot mode.',
  },
)

export const NodeManagementSchema = t.Object(
  {
    autoRepair: t.Optional(
      t.Boolean({ description: 'Whether the nodes will be automatically repaired.' }),
    ),
    autoUpgrade: t.Optional(
      t.Boolean({ description: 'Whether the nodes will be automatically upgraded.' }),
    ),
    upgradeOptions: t.Optional(AutoUpgradeOptionsSchema),
  },
  {
    description:
      'NodeManagement defines the set of node management services turned on for the node pool.',
  },
)

export const ShieldedInstanceConfigSchema = t.Object(
  {
    enableIntegrityMonitoring: t.Optional(
      t.Boolean({
        description:
          'Defines whether the instance has integrity monitoring enabled. Enables monitoring and attestation of the boot integrity of the instance. The attestation is performed against the integrity policy baseline. This baseline is initially derived from the implicitly trusted boot image when the instance is created.',
      }),
    ),
    enableSecureBoot: t.Optional(
      t.Boolean({
        description:
          'Defines whether the instance has Secure Boot enabled. Secure Boot helps ensure that the system only runs authentic software by verifying the digital signature of all boot components, and halting the boot process if signature verification fails.',
      }),
    ),
  },
  { description: 'A set of Shielded Instance options.' },
)

export const AutoscaledRolloutPolicySchema = t.Object(
  {},
  {
    description:
      'Autoscaled rollout policy uses cluster autoscaler during blue-green upgrades to scale both the green and blue pools.',
  },
)

export const StandardRolloutPolicySchema = t.Object(
  {
    batchNodeCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Number of blue nodes to drain in a batch.',
      }),
    ),
    batchPercentage: t.Optional(
      t.Number({
        format: 'float',
        description:
          'Percentage of the blue pool nodes to drain in a batch. The range of this field should be (0.0, 1.0].',
      }),
    ),
    batchSoakDuration: t.Optional(
      t.String({ description: 'Soak time after each batch gets drained. Default to zero.' }),
    ),
  },
  { description: 'Standard rollout policy is the default policy for blue-green.' },
)

export const BlueGreenSettingsSchema = t.Object(
  {
    autoscaledRolloutPolicy: t.Optional(AutoscaledRolloutPolicySchema),
    nodePoolSoakDuration: t.Optional(
      t.String({
        description:
          'Time needed after draining entire blue pool. After this period, blue pool will be cleaned up.',
      }),
    ),
    standardRolloutPolicy: t.Optional(StandardRolloutPolicySchema),
  },
  { description: 'Settings for blue-green upgrade.' },
)

export const UpgradeSettingsSchema = t.Object(
  {
    blueGreenSettings: t.Optional(BlueGreenSettingsSchema),
    maxSurge: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The maximum number of nodes that can be created beyond the current size of the node pool during the upgrade process.',
      }),
    ),
    maxUnavailable: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The maximum number of nodes that can be simultaneously unavailable during the upgrade process. A node is considered available if its status is Ready.',
      }),
    ),
    strategy: t.Optional(
      t.UnionEnum(['NODE_POOL_UPDATE_STRATEGY_UNSPECIFIED', 'BLUE_GREEN', 'SURGE'], {
        description: 'Update strategy of the node pool.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'These upgrade settings control the level of parallelism and the level of disruption caused by an upgrade. maxUnavailable controls the number of nodes that can be simultaneously unavailable. maxSurge controls the number of additional nodes that can be added to the node pool temporarily for the time of the upgrade to increase the number of available nodes. (maxUnavailable + maxSurge) determines the level of parallelism (how many nodes are being upgraded at the same time). Note: upgrades inevitably introduce some disruption since workloads need to be moved from old nodes to new, upgraded ones. Even if maxUnavailable=0, this holds true. (Disruption stays within the limits of PodDisruptionBudget, if it is configured.) Consider a hypothetical node pool with 5 nodes having maxSurge=2, maxUnavailable=1. This means the upgrade process upgrades 3 nodes simultaneously. It creates 2 additional (upgraded) nodes, then it brings down 3 old (not yet upgraded) nodes at the same time. This ensures that there are always at least 4 nodes available. These upgrade settings configure the upgrade strategy for the node pool. Use strategy to switch between the strategies applied to the node pool. If the strategy is SURGE, use max_surge and max_unavailable to control the level of parallelism and the level of disruption caused by upgrade. 1. maxSurge controls the number of additional nodes that can be added to the node pool temporarily for the time of the upgrade to increase the number of available nodes. 2. maxUnavailable controls the number of nodes that can be simultaneously unavailable. 3. (maxUnavailable + maxSurge) determines the level of parallelism (how many nodes are being upgraded at the same time). If the strategy is BLUE_GREEN, use blue_green_settings to configure the blue-green upgrade related settings. 1. standard_rollout_policy is the default policy. The policy is used to control the way blue pool gets drained. The draining is executed in the batch mode. The batch size could be specified as either percentage of the node pool size or the number of nodes. batch_soak_duration is the soak time after each batch gets drained. 2. node_pool_soak_duration is the soak time after all blue nodes are drained. After this period, the blue pool nodes will be deleted.',
  },
)

export const AutoprovisioningNodePoolDefaultsSchema = t.Object(
  {
    bootDiskKmsKey: t.Optional(
      t.String({
        description:
          ' The Customer Managed Encryption Key used to encrypt the boot disk attached to each node in the node pool. This should be of the form projects/[KEY_PROJECT_ID]/locations/[LOCATION]/keyRings/[RING_NAME]/cryptoKeys/[KEY_NAME]. For more information about protecting resources with Cloud KMS Keys please see: https://cloud.google.com/compute/docs/disks/customer-managed-encryption',
      }),
    ),
    diskSizeGb: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Size of the disk attached to each node, specified in GB. The smallest allowed disk size is 10GB. If unspecified, the default disk size is 100GB.',
      }),
    ),
    diskType: t.Optional(
      t.String({
        description:
          "Type of the disk attached to each node (e.g. 'pd-standard', 'pd-ssd' or 'pd-balanced') If unspecified, the default disk type is 'pd-standard'",
      }),
    ),
    imageType: t.Optional(
      t.String({
        description:
          'The image type to use for NAP created node. Please see https://cloud.google.com/kubernetes-engine/docs/concepts/node-images for available image types.',
      }),
    ),
    insecureKubeletReadonlyPortEnabled: t.Optional(
      t.Boolean({ description: 'Enable or disable Kubelet read only port.' }),
    ),
    management: t.Optional(NodeManagementSchema),
    minCpuPlatform: t.Optional(
      t.String({
        description:
          'Deprecated. Minimum CPU platform to be used for NAP created node pools. The instance may be scheduled on the specified or newer CPU platform. Applicable values are the friendly names of CPU platforms, such as minCpuPlatform: Intel Haswell or minCpuPlatform: Intel Sandy Bridge. For more information, read [how to specify min CPU platform](https://cloud.google.com/compute/docs/instances/specify-min-cpu-platform). This field is deprecated, min_cpu_platform should be specified using `cloud.google.com/requested-min-cpu-platform` label selector on the pod. To unset the min cpu platform field pass "automatic" as field value.',
        deprecated: true,
      }),
    ),
    oauthScopes: t.Optional(
      t.Array(t.String(), {
        description:
          'The set of Google API scopes to be made available on all of the node VMs under the "default" service account. The following scopes are recommended, but not required, and by default are not included: * `https://www.googleapis.com/auth/compute` is required for mounting persistent storage on your nodes. * `https://www.googleapis.com/auth/devstorage.read_only` is required for communicating with **gcr.io** (the [Google Container Registry](https://cloud.google.com/container-registry/)). If unspecified, no scopes are added, unless Cloud Logging or Cloud Monitoring are enabled, in which case their required scopes will be added.',
      }),
    ),
    serviceAccount: t.Optional(
      t.String({
        description:
          'The Google Cloud Platform Service Account to be used by the node VMs. Specify the email address of the Service Account; otherwise, if no Service Account is specified, the "default" service account is used.',
      }),
    ),
    shieldedInstanceConfig: t.Optional(ShieldedInstanceConfigSchema),
    upgradeSettings: t.Optional(UpgradeSettingsSchema),
  },
  {
    description:
      'AutoprovisioningNodePoolDefaults contains defaults for a node pool created by NAP.',
  },
)

export const AvailableVersionSchema = t.Object(
  {
    reason: t.Optional(t.String({ description: 'Reason for availability.' })),
    version: t.Optional(t.String({ description: 'Kubernetes version.' })),
  },
  { description: 'Deprecated.', deprecated: true },
)

export const BestEffortProvisioningSchema = t.Object(
  {
    enabled: t.Optional(
      t.Boolean({
        description:
          'When this is enabled, cluster/node pool creations will ignore non-fatal errors like stockout to best provision as many nodes as possible right now and eventually bring up all target number of nodes',
      }),
    ),
    minProvisionNodes: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Minimum number of nodes to be provisioned to be considered as succeeded, and the rest of nodes will be provisioned gradually and eventually when stockout issue has been resolved.',
      }),
    ),
  },
  { description: 'Best effort provisioning.' },
)

export const BigQueryDestinationSchema = t.Object(
  { datasetId: t.Optional(t.String({ description: 'The ID of a BigQuery Dataset.' })) },
  { description: 'Parameters for using BigQuery as the destination of resource usage export.' },
)

export const PolicyBindingSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'The relative resource name of the binauthz platform policy to audit. GKE platform policies have the following format: `projects/{project_number}/platforms/gke/policies/{policy_id}`.',
      }),
    ),
  },
  { description: 'Binauthz policy that applies to this cluster.' },
)

export const BinaryAuthorizationSchema = t.Object(
  {
    enabled: t.Optional(
      t.Boolean({
        description:
          'This field is deprecated. Leave this unset and instead configure BinaryAuthorization using evaluation_mode. If evaluation_mode is set to anything other than EVALUATION_MODE_UNSPECIFIED, this field is ignored.',
        deprecated: true,
      }),
    ),
    evaluationMode: t.Optional(
      t.UnionEnum(
        [
          'EVALUATION_MODE_UNSPECIFIED',
          'DISABLED',
          'PROJECT_SINGLETON_POLICY_ENFORCE',
          'POLICY_BINDINGS',
          'POLICY_BINDINGS_AND_PROJECT_SINGLETON_POLICY_ENFORCE',
        ],
        {
          description:
            'Mode of operation for binauthz policy evaluation. If unspecified, defaults to DISABLED.',
          default: undefined,
        },
      ),
    ),
    policyBindings: t.Optional(
      t.Array(PolicyBindingSchema, {
        description: 'Optional. Binauthz policies that apply to this cluster.',
      }),
    ),
  },
  { description: 'Configuration for Binary Authorization.' },
)

export const BlueGreenInfoSchema = t.Object(
  {
    blueInstanceGroupUrls: t.Optional(
      t.Array(t.String(), {
        description:
          'The resource URLs of the [managed instance groups] (/compute/docs/instance-groups/creating-groups-of-managed-instances) associated with blue pool.',
      }),
    ),
    bluePoolDeletionStartTime: t.Optional(
      t.String({
        description:
          'Time to start deleting blue pool to complete blue-green upgrade, in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.',
      }),
    ),
    greenInstanceGroupUrls: t.Optional(
      t.Array(t.String(), {
        description:
          'The resource URLs of the [managed instance groups] (/compute/docs/instance-groups/creating-groups-of-managed-instances) associated with green pool.',
      }),
    ),
    greenPoolVersion: t.Optional(t.String({ description: 'Version of green pool.' })),
    phase: t.Optional(
      t.UnionEnum(
        [
          'PHASE_UNSPECIFIED',
          'UPDATE_STARTED',
          'CREATING_GREEN_POOL',
          'CORDONING_BLUE_POOL',
          'WAITING_TO_DRAIN_BLUE_POOL',
          'DRAINING_BLUE_POOL',
          'NODE_POOL_SOAKING',
          'DELETING_BLUE_POOL',
          'ROLLBACK_STARTED',
        ],
        { description: 'Current blue-green upgrade phase.', default: undefined },
      ),
    ),
  },
  { description: 'Information relevant to blue-green upgrade.' },
)

export const CancelOperationRequestSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'The name (project, location, operation id) of the operation to cancel. Specified in the format `projects/*/locations/*/operations/*`.',
      }),
    ),
    operationId: t.Optional(
      t.String({
        description:
          'Required. Deprecated. The server-assigned `name` of the operation. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
    projectId: t.Optional(
      t.String({
        description:
          'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
    zone: t.Optional(
      t.String({
        description:
          'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the operation resides. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
  },
  { description: 'CancelOperationRequest cancels a single operation.' },
)

export const CheckAutopilotCompatibilityResponseSchema = t.Object(
  {
    issues: t.Optional(
      t.Array(AutopilotCompatibilityIssueSchema, {
        description: 'The list of issues for the given operation.',
      }),
    ),
    summary: t.Optional(
      t.String({ description: 'The summary of the autopilot compatibility response.' }),
    ),
  },
  { description: 'CheckAutopilotCompatibilityResponse has a list of compatibility issues.' },
)

export const CidrBlockSchema = t.Object(
  {
    cidrBlock: t.Optional(
      t.String({ description: 'cidr_block must be specified in CIDR notation.' }),
    ),
    displayName: t.Optional(
      t.String({
        description: 'display_name is an optional field for users to identify CIDR blocks.',
      }),
    ),
  },
  { description: 'CidrBlock contains an optional name and one CIDR block.' },
)

export const ClientCertificateConfigSchema = t.Object(
  { issueClientCertificate: t.Optional(t.Boolean({ description: 'Issue a client certificate.' })) },
  { description: 'Configuration for client certificates on the cluster.' },
)

export const ResourceLimitSchema = t.Object(
  {
    maximum: t.Optional(
      t.String({ description: 'Maximum amount of the resource in the cluster.' }),
    ),
    minimum: t.Optional(
      t.String({ description: 'Minimum amount of the resource in the cluster.' }),
    ),
    resourceType: t.Optional(
      t.String({ description: 'Resource name "cpu", "memory" or gpu-specific string.' }),
    ),
  },
  {
    description:
      'Contains information about amount of some resource in the cluster. For memory, value should be in GB.',
  },
)

export const ClusterAutoscalingSchema = t.Object(
  {
    autoprovisioningLocations: t.Optional(
      t.Array(t.String(), {
        description:
          "The list of Google Compute Engine [zones](https://cloud.google.com/compute/docs/zones#available) in which the NodePool's nodes can be created by NAP.",
      }),
    ),
    autoprovisioningNodePoolDefaults: t.Optional(AutoprovisioningNodePoolDefaultsSchema),
    autoscalingProfile: t.Optional(
      t.UnionEnum(['PROFILE_UNSPECIFIED', 'OPTIMIZE_UTILIZATION', 'BALANCED'], {
        description: 'Defines autoscaling behaviour.',
        default: undefined,
      }),
    ),
    enableNodeAutoprovisioning: t.Optional(
      t.Boolean({ description: 'Enables automatic node pool creation and deletion.' }),
    ),
    resourceLimits: t.Optional(
      t.Array(ResourceLimitSchema, {
        description:
          'Contains global constraints regarding minimum and maximum amount of resources in the cluster.',
      }),
    ),
  },
  {
    description:
      'ClusterAutoscaling contains global, per-cluster information required by Cluster Autoscaler to automatically adjust the size of the cluster and create/delete node pools based on the current needs.',
  },
)

export const ClusterTelemetrySchema = t.Object(
  {
    type: t.Optional(
      t.UnionEnum(['UNSPECIFIED', 'DISABLED', 'ENABLED', 'SYSTEM_ONLY'], {
        description: 'Type of the integration.',
        default: undefined,
      }),
    ),
  },
  { description: 'Telemetry integration for the cluster.' },
)

export const StatusConditionSchema = t.Object(
  {
    canonicalCode: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'Canonical code of the condition.', default: undefined },
      ),
    ),
    code: t.Optional(
      t.UnionEnum(
        [
          'UNKNOWN',
          'GCE_STOCKOUT',
          'GKE_SERVICE_ACCOUNT_DELETED',
          'GCE_QUOTA_EXCEEDED',
          'SET_BY_OPERATOR',
          'CLOUD_KMS_KEY_ERROR',
          'CA_EXPIRING',
        ],
        {
          description:
            'Machine-friendly representation of the condition Deprecated. Use canonical_code instead.',
          deprecated: true,
          default: undefined,
        },
      ),
    ),
    message: t.Optional(
      t.String({ description: 'Human-friendly representation of the condition' }),
    ),
  },
  {
    description:
      'StatusCondition describes why a cluster or a node pool has a certain status (e.g., ERROR or DEGRADED).',
  },
)

export const ConfidentialNodesSchema = t.Object(
  {
    enabled: t.Optional(
      t.Boolean({ description: 'Whether Confidential Nodes feature is enabled.' }),
    ),
  },
  {
    description:
      'ConfidentialNodes is configuration for the confidential nodes feature, which makes nodes run on confidential VMs.',
  },
)

export const CostManagementConfigSchema = t.Object(
  { enabled: t.Optional(t.Boolean({ description: 'Whether the feature is enabled or not.' })) },
  { description: 'Configuration for fine-grained cost management feature.' },
)

export const DatabaseEncryptionSchema = t.Object(
  {
    keyName: t.Optional(
      t.String({
        description:
          'Name of CloudKMS key to use for the encryption of secrets in etcd. Ex. projects/my-project/locations/global/keyRings/my-ring/cryptoKeys/my-key',
      }),
    ),
    state: t.Optional(
      t.UnionEnum(['UNKNOWN', 'ENCRYPTED', 'DECRYPTED'], {
        description: 'The desired state of etcd encryption.',
        default: undefined,
      }),
    ),
  },
  { description: 'Configuration of etcd encryption.' },
)

export const K8sBetaAPIConfigSchema = t.Object(
  {
    enabledApis: t.Optional(
      t.Array(t.String(), {
        description: 'api name, e.g. storage.k8s.io/v1beta1/csistoragecapacities.',
      }),
    ),
  },
  { description: 'Kubernetes open source beta apis enabled on the cluster.' },
)

export const EnterpriseConfigSchema = t.Object(
  {
    clusterTier: t.ReadonlyOptional(
      t.UnionEnum(['CLUSTER_TIER_UNSPECIFIED', 'STANDARD', 'ENTERPRISE'], {
        description:
          'Output only. [Output only] cluster_tier specifies the premium tier of the cluster.',
        readOnly: true,
        default: undefined,
      }),
    ),
  },
  { description: 'EnterpriseConfig is the cluster enterprise configuration.' },
)

export const FleetSchema = t.Object(
  {
    membership: t.Optional(
      t.String({
        description:
          '[Output only] The full resource name of the registered fleet membership of the cluster, in the format `//gkehub.googleapis.com/projects/*/locations/*/memberships/*`.',
      }),
    ),
    preRegistered: t.Optional(
      t.Boolean({
        description: '[Output only] Whether the cluster has been registered through the fleet API.',
      }),
    ),
    project: t.Optional(
      t.String({
        description:
          'The Fleet host project(project ID or project number) where this cluster will be registered to. This field cannot be changed after the cluster has been registered.',
      }),
    ),
  },
  { description: 'Fleet is the fleet configuration for the cluster.' },
)

export const IdentityServiceConfigSchema = t.Object(
  {
    enabled: t.Optional(
      t.Boolean({ description: 'Whether to enable the Identity Service component' }),
    ),
  },
  {
    description:
      'IdentityServiceConfig is configuration for Identity Service which allows customers to use external identity providers with the K8S API',
  },
)

export const PodCIDROverprovisionConfigSchema = t.Object(
  {
    disable: t.Optional(
      t.Boolean({
        description:
          'Whether Pod CIDR overprovisioning is disabled. Note: Pod CIDR overprovisioning is enabled by default.',
      }),
    ),
  },
  { description: '[PRIVATE FIELD] Config for pod CIDR size overprovisioning.' },
)

export const IPAllocationPolicySchema = t.Object(
  {
    additionalPodRangesConfig: t.ReadonlyOptional(AdditionalPodRangesConfigSchema),
    allowRouteOverlap: t.Optional(
      t.Boolean({
        description:
          'If true, allow allocation of cluster CIDR ranges that overlap with certain kinds of network routes. By default we do not allow cluster CIDR ranges to intersect with any user declared routes. With allow_route_overlap == true, we allow overlapping with CIDR ranges that are larger than the cluster CIDR range. If this field is set to true, then cluster and services CIDRs must be fully-specified (e.g. `10.96.0.0/14`, but not `/14`), which means: 1) When `use_ip_aliases` is true, `cluster_ipv4_cidr_block` and `services_ipv4_cidr_block` must be fully-specified. 2) When `use_ip_aliases` is false, `cluster.cluster_ipv4_cidr` muse be fully-specified.',
      }),
    ),
    clusterIpv4Cidr: t.Optional(
      t.String({
        description: 'This field is deprecated, use cluster_ipv4_cidr_block.',
        deprecated: true,
      }),
    ),
    clusterIpv4CidrBlock: t.Optional(
      t.String({
        description:
          'The IP address range for the cluster pod IPs. If this field is set, then `cluster.cluster_ipv4_cidr` must be left blank. This field is only applicable when `use_ip_aliases` is true. Set to blank to have a range chosen with the default size. Set to /netmask (e.g. `/14`) to have a range chosen with a specific netmask. Set to a [CIDR](http://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing) notation (e.g. `10.96.0.0/14`) from the RFC-1918 private networks (e.g. `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`) to pick a specific range to use.',
      }),
    ),
    clusterSecondaryRangeName: t.Optional(
      t.String({
        description:
          'The name of the secondary range to be used for the cluster CIDR block. The secondary range will be used for pod IP addresses. This must be an existing secondary range associated with the cluster subnetwork. This field is only applicable with use_ip_aliases and create_subnetwork is false.',
      }),
    ),
    createSubnetwork: t.Optional(
      t.Boolean({
        description:
          'Whether a new subnetwork will be created automatically for the cluster. This field is only applicable when `use_ip_aliases` is true.',
      }),
    ),
    defaultPodIpv4RangeUtilization: t.ReadonlyOptional(
      t.Number({
        format: 'double',
        description:
          'Output only. [Output only] The utilization of the cluster default IPv4 range for the pod. The ratio is Usage/[Total number of IPs in the secondary range], Usage=numNodes*numZones*podIPsPerNode.',
        readOnly: true,
      }),
    ),
    ipv6AccessType: t.Optional(
      t.UnionEnum(['IPV6_ACCESS_TYPE_UNSPECIFIED', 'INTERNAL', 'EXTERNAL'], {
        description: 'The ipv6 access type (internal or external) when create_subnetwork is true',
        default: undefined,
      }),
    ),
    nodeIpv4Cidr: t.Optional(
      t.String({
        description: 'This field is deprecated, use node_ipv4_cidr_block.',
        deprecated: true,
      }),
    ),
    nodeIpv4CidrBlock: t.Optional(
      t.String({
        description:
          'The IP address range of the instance IPs in this cluster. This is applicable only if `create_subnetwork` is true. Set to blank to have a range chosen with the default size. Set to /netmask (e.g. `/14`) to have a range chosen with a specific netmask. Set to a [CIDR](http://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing) notation (e.g. `10.96.0.0/14`) from the RFC-1918 private networks (e.g. `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`) to pick a specific range to use.',
      }),
    ),
    podCidrOverprovisionConfig: t.Optional(PodCIDROverprovisionConfigSchema),
    servicesIpv4Cidr: t.Optional(
      t.String({
        description: 'This field is deprecated, use services_ipv4_cidr_block.',
        deprecated: true,
      }),
    ),
    servicesIpv4CidrBlock: t.Optional(
      t.String({
        description:
          'The IP address range of the services IPs in this cluster. If blank, a range will be automatically chosen with the default size. This field is only applicable when `use_ip_aliases` is true. Set to blank to have a range chosen with the default size. Set to /netmask (e.g. `/14`) to have a range chosen with a specific netmask. Set to a [CIDR](http://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing) notation (e.g. `10.96.0.0/14`) from the RFC-1918 private networks (e.g. `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`) to pick a specific range to use.',
      }),
    ),
    servicesIpv6CidrBlock: t.ReadonlyOptional(
      t.String({
        description: 'Output only. [Output only] The services IPv6 CIDR block for the cluster.',
        readOnly: true,
      }),
    ),
    servicesSecondaryRangeName: t.Optional(
      t.String({
        description:
          'The name of the secondary range to be used as for the services CIDR block. The secondary range will be used for service ClusterIPs. This must be an existing secondary range associated with the cluster subnetwork. This field is only applicable with use_ip_aliases and create_subnetwork is false.',
      }),
    ),
    stackType: t.Optional(
      t.UnionEnum(['STACK_TYPE_UNSPECIFIED', 'IPV4', 'IPV4_IPV6'], {
        description: 'IP stack type',
        default: undefined,
      }),
    ),
    subnetIpv6CidrBlock: t.ReadonlyOptional(
      t.String({
        description:
          "Output only. [Output only] The subnet's IPv6 CIDR block used by nodes and pods.",
        readOnly: true,
      }),
    ),
    subnetworkName: t.Optional(
      t.String({
        description:
          'A custom subnetwork name to be used if `create_subnetwork` is true. If this field is empty, then an automatic name will be chosen for the new subnetwork.',
      }),
    ),
    tpuIpv4CidrBlock: t.Optional(
      t.String({
        description:
          'The IP address range of the Cloud TPUs in this cluster. If unspecified, a range will be automatically chosen with the default size. This field is only applicable when `use_ip_aliases` is true. If unspecified, the range will use the default size. Set to /netmask (e.g. `/14`) to have a range chosen with a specific netmask. Set to a [CIDR](http://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing) notation (e.g. `10.96.0.0/14`) from the RFC-1918 private networks (e.g. `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`) to pick a specific range to use. This field is deprecated, use cluster.tpu_config.ipv4_cidr_block instead.',
      }),
    ),
    useIpAliases: t.Optional(
      t.Boolean({
        description:
          'Whether alias IPs will be used for pod IPs in the cluster. This is used in conjunction with use_routes. It cannot be true if use_routes is true. If both use_ip_aliases and use_routes are false, then the server picks the default IP allocation mode',
      }),
    ),
    useRoutes: t.Optional(
      t.Boolean({
        description:
          'Whether routes will be used for pod IPs in the cluster. This is used in conjunction with use_ip_aliases. It cannot be true if use_ip_aliases is true. If both use_ip_aliases and use_routes are false, then the server picks the default IP allocation mode',
      }),
    ),
  },
  { description: 'Configuration for controlling how IPs are allocated in the cluster.' },
)

export const LegacyAbacSchema = t.Object(
  {
    enabled: t.Optional(
      t.Boolean({
        description:
          'Whether the ABAC authorizer is enabled for this cluster. When enabled, identities in the system, including service accounts, nodes, and controllers, will have statically granted permissions beyond those provided by the RBAC configuration or IAM.',
      }),
    ),
  },
  {
    description: 'Configuration for the legacy Attribute Based Access Control authorization mode.',
  },
)

export const LoggingComponentConfigSchema = t.Object(
  {
    enableComponents: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'COMPONENT_UNSPECIFIED',
            'SYSTEM_COMPONENTS',
            'WORKLOADS',
            'APISERVER',
            'SCHEDULER',
            'CONTROLLER_MANAGER',
          ],
          { default: undefined },
        ),
        {
          description: 'Select components to collect logs. An empty set would disable all logging.',
        },
      ),
    ),
  },
  { description: 'LoggingComponentConfig is cluster logging component configuration.' },
)

export const LoggingConfigSchema = t.Object(
  { componentConfig: t.Optional(LoggingComponentConfigSchema) },
  { description: 'LoggingConfig is cluster logging configuration.' },
)

export const DailyMaintenanceWindowSchema = t.Object(
  {
    duration: t.Optional(
      t.String({
        description:
          '[Output only] Duration of the time window, automatically chosen to be smallest possible in the given scenario.',
      }),
    ),
    startTime: t.Optional(
      t.String({
        description:
          'Time within the maintenance window to start the maintenance operations. It must be in format "HH:MM", where HH : [00-23] and MM : [00-59] GMT.',
      }),
    ),
  },
  { description: 'Time window specified for daily maintenance operations.' },
)

export const MaintenanceExclusionOptionsSchema = t.Object(
  {
    scope: t.Optional(
      t.UnionEnum(['NO_UPGRADES', 'NO_MINOR_UPGRADES', 'NO_MINOR_OR_NODE_UPGRADES'], {
        description:
          'Scope specifies the upgrade scope which upgrades are blocked by the exclusion.',
        default: undefined,
      }),
    ),
  },
  { description: 'Represents the Maintenance exclusion option.' },
)

export const TimeWindowSchema = t.Object(
  {
    endTime: t.Optional(
      t.String({
        description:
          'The time that the window ends. The end time should take place after the start time.',
      }),
    ),
    maintenanceExclusionOptions: t.Optional(MaintenanceExclusionOptionsSchema),
    startTime: t.Optional(t.String({ description: 'The time that the window first starts.' })),
  },
  { description: 'Represents an arbitrary window of time.' },
)

export const RecurringTimeWindowSchema = t.Object(
  {
    recurrence: t.Optional(
      t.String({
        description:
          "An RRULE (https://tools.ietf.org/html/rfc5545#section-3.8.5.3) for how this window reccurs. They go on for the span of time between the start and end time. For example, to have something repeat every weekday, you'd use: `FREQ=WEEKLY;BYDAY=MO,TU,WE,TH,FR` To repeat some window daily (equivalent to the DailyMaintenanceWindow): `FREQ=DAILY` For the first weekend of every month: `FREQ=MONTHLY;BYSETPOS=1;BYDAY=SA,SU` This specifies how frequently the window starts. Eg, if you wanted to have a 9-5 UTC-4 window every weekday, you'd use something like: ``` start time = 2019-01-01T09:00:00-0400 end time = 2019-01-01T17:00:00-0400 recurrence = FREQ=WEEKLY;BYDAY=MO,TU,WE,TH,FR ``` Windows can span multiple days. Eg, to make the window encompass every weekend from midnight Saturday till the last minute of Sunday UTC: ``` start time = 2019-01-05T00:00:00Z end time = 2019-01-07T23:59:00Z recurrence = FREQ=WEEKLY;BYDAY=SA ``` Note the start and end time's specific dates are largely arbitrary except to specify duration of the window and when it first starts. The FREQ values of HOURLY, MINUTELY, and SECONDLY are not supported.",
      }),
    ),
    window: t.Optional(TimeWindowSchema),
  },
  { description: 'Represents an arbitrary window of time that recurs.' },
)

export const MaintenanceWindowSchema = t.Object(
  {
    dailyMaintenanceWindow: t.Optional(DailyMaintenanceWindowSchema),
    maintenanceExclusions: t.Optional(
      t.Record(t.String(), TimeWindowSchema, {
        description:
          'Exceptions to maintenance window. Non-emergency maintenance should not occur in these windows.',
      }),
    ),
    recurringWindow: t.Optional(RecurringTimeWindowSchema),
  },
  { description: 'MaintenanceWindow defines the maintenance window to be used for the cluster.' },
)

export const MaintenancePolicySchema = t.Object(
  {
    resourceVersion: t.Optional(
      t.String({
        description:
          "A hash identifying the version of this policy, so that updates to fields of the policy won't accidentally undo intermediate changes (and so that users of the API unaware of some fields won't accidentally remove other fields). Make a `get()` request to the cluster to get the current resource version and include it with requests to set the policy.",
      }),
    ),
    window: t.Optional(MaintenanceWindowSchema),
  },
  { description: 'MaintenancePolicy defines the maintenance policy to be used for the cluster.' },
)

export const MasterSchema = t.Object(
  {},
  { description: 'Master is the configuration for components on master.' },
)

export const MasterAuthSchema = t.Object(
  {
    clientCertificate: t.Optional(
      t.String({
        description:
          '[Output only] Base64-encoded public certificate used by clients to authenticate to the cluster endpoint.',
      }),
    ),
    clientCertificateConfig: t.Optional(ClientCertificateConfigSchema),
    clientKey: t.Optional(
      t.String({
        description:
          '[Output only] Base64-encoded private key used by clients to authenticate to the cluster endpoint.',
      }),
    ),
    clusterCaCertificate: t.Optional(t.String()),
    password: t.Optional(
      t.String({
        description:
          'The password to use for HTTP basic authentication to the master endpoint. Because the master endpoint is open to the Internet, you should create a strong password. If a password is provided for cluster creation, username must be non-empty. Warning: basic authentication is deprecated, and will be removed in GKE control plane versions 1.19 and newer. For a list of recommended authentication methods, see: https://cloud.google.com/kubernetes-engine/docs/how-to/api-server-authentication',
        deprecated: true,
      }),
    ),
    username: t.Optional(
      t.String({
        description:
          'The username to use for HTTP basic authentication to the master endpoint. For clusters v1.6.0 and later, basic authentication can be disabled by leaving username unspecified (or setting it to the empty string). Warning: basic authentication is deprecated, and will be removed in GKE control plane versions 1.19 and newer. For a list of recommended authentication methods, see: https://cloud.google.com/kubernetes-engine/docs/how-to/api-server-authentication',
        deprecated: true,
      }),
    ),
  },
  {
    description:
      'The authentication information for accessing the master endpoint. Authentication can be done using HTTP basic auth or using client certificates.',
  },
)

export const MasterAuthorizedNetworksConfigSchema = t.Object(
  {
    cidrBlocks: t.Optional(
      t.Array(CidrBlockSchema, {
        description:
          'cidr_blocks define up to 10 external networks that could access Kubernetes master through HTTPS.',
      }),
    ),
    enabled: t.Optional(
      t.Boolean({ description: 'Whether or not master authorized networks is enabled.' }),
    ),
    gcpPublicCidrsAccessEnabled: t.Optional(
      t.Boolean({
        description: 'Whether master is accessbile via Google Compute Engine Public IP addresses.',
      }),
    ),
  },
  {
    description:
      'Configuration options for the master authorized networks feature. Enabled master authorized networks will disallow all external traffic to access Kubernetes master through HTTPS except traffic from the given CIDR blocks, Google Compute Engine Public IPs and Google Prod IPs.',
  },
)

export const MeshCertificatesSchema = t.Object(
  {
    enableCertificates: t.Optional(
      t.Boolean({
        description:
          'enable_certificates controls issuance of workload mTLS certificates. If set, the GKE Workload Identity Certificates controller and node agent will be deployed in the cluster, which can then be configured by creating a WorkloadCertificateConfig Custom Resource. Requires Workload Identity (workload_pool must be non-empty).',
      }),
    ),
  },
  { description: 'Configuration for issuance of mTLS keys and certificates to Kubernetes pods.' },
)

export const MonitoringComponentConfigSchema = t.Object(
  {
    enableComponents: t.Optional(
      t.Array(
        t.UnionEnum(
          [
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
          ],
          { default: undefined },
        ),
        {
          description:
            'Select components to collect metrics. An empty set would disable all monitoring.',
        },
      ),
    ),
  },
  { description: 'MonitoringComponentConfig is cluster monitoring component configuration.' },
)

export const ManagedPrometheusConfigSchema = t.Object(
  { enabled: t.Optional(t.Boolean({ description: 'Enable Managed Collection.' })) },
  {
    description:
      'ManagedPrometheusConfig defines the configuration for Google Cloud Managed Service for Prometheus.',
  },
)

export const MonitoringConfigSchema = t.Object(
  {
    advancedDatapathObservabilityConfig: t.Optional(AdvancedDatapathObservabilityConfigSchema),
    componentConfig: t.Optional(MonitoringComponentConfigSchema),
    managedPrometheusConfig: t.Optional(ManagedPrometheusConfigSchema),
  },
  { description: 'MonitoringConfig is cluster monitoring configuration.' },
)

export const DefaultSnatStatusSchema = t.Object(
  { disabled: t.Optional(t.Boolean({ description: 'Disables cluster default sNAT rules.' })) },
  {
    description:
      'DefaultSnatStatus contains the desired state of whether default sNAT should be disabled on the cluster.',
  },
)

export const DNSConfigSchema = t.Object(
  {
    clusterDns: t.Optional(
      t.UnionEnum(['PROVIDER_UNSPECIFIED', 'PLATFORM_DEFAULT', 'CLOUD_DNS', 'KUBE_DNS'], {
        description: 'cluster_dns indicates which in-cluster DNS provider should be used.',
        default: undefined,
      }),
    ),
    clusterDnsDomain: t.Optional(
      t.String({
        description: 'cluster_dns_domain is the suffix used for all cluster service records.',
      }),
    ),
    clusterDnsScope: t.Optional(
      t.UnionEnum(['DNS_SCOPE_UNSPECIFIED', 'CLUSTER_SCOPE', 'VPC_SCOPE'], {
        description: 'cluster_dns_scope indicates the scope of access to cluster DNS records.',
        default: undefined,
      }),
    ),
  },
  { description: 'DNSConfig contains the desired set of options for configuring clusterDNS.' },
)

export const GatewayAPIConfigSchema = t.Object(
  {
    channel: t.Optional(
      t.UnionEnum(
        ['CHANNEL_UNSPECIFIED', 'CHANNEL_DISABLED', 'CHANNEL_EXPERIMENTAL', 'CHANNEL_STANDARD'],
        {
          description: 'The Gateway API release channel to use for Gateway API.',
          default: undefined,
        },
      ),
    ),
  },
  { description: 'GatewayAPIConfig contains the desired config of Gateway API on this cluster.' },
)

export const ClusterNetworkPerformanceConfigSchema = t.Object(
  {
    totalEgressBandwidthTier: t.Optional(
      t.UnionEnum(['TIER_UNSPECIFIED', 'TIER_1'], {
        description: 'Specifies the total network bandwidth tier for the NodePool.',
        default: undefined,
      }),
    ),
  },
  { description: 'Configuration of all network bandwidth tiers' },
)

export const ServiceExternalIPsConfigSchema = t.Object(
  {
    enabled: t.Optional(
      t.Boolean({ description: 'Whether Services with ExternalIPs field are allowed or not.' }),
    ),
  },
  { description: 'Config to block services with externalIPs field.' },
)

export const NetworkConfigSchema = t.Object(
  {
    datapathProvider: t.Optional(
      t.UnionEnum(['DATAPATH_PROVIDER_UNSPECIFIED', 'LEGACY_DATAPATH', 'ADVANCED_DATAPATH'], {
        description:
          'The desired datapath provider for this cluster. By default, uses the IPTables-based kube-proxy implementation.',
        default: undefined,
      }),
    ),
    defaultSnatStatus: t.Optional(DefaultSnatStatusSchema),
    dnsConfig: t.Optional(DNSConfigSchema),
    enableFqdnNetworkPolicy: t.Optional(
      t.Boolean({ description: 'Whether FQDN Network Policy is enabled on this cluster.' }),
    ),
    enableIntraNodeVisibility: t.Optional(
      t.Boolean({
        description:
          'Whether Intra-node visibility is enabled for this cluster. This makes same node pod to pod traffic visible for VPC network.',
      }),
    ),
    enableL4ilbSubsetting: t.Optional(
      t.Boolean({ description: 'Whether L4ILB Subsetting is enabled for this cluster.' }),
    ),
    enableMultiNetworking: t.Optional(
      t.Boolean({ description: 'Whether multi-networking is enabled for this cluster.' }),
    ),
    gatewayApiConfig: t.Optional(GatewayAPIConfigSchema),
    inTransitEncryptionConfig: t.Optional(
      t.UnionEnum(
        [
          'IN_TRANSIT_ENCRYPTION_CONFIG_UNSPECIFIED',
          'IN_TRANSIT_ENCRYPTION_DISABLED',
          'IN_TRANSIT_ENCRYPTION_INTER_NODE_TRANSPARENT',
        ],
        { description: 'Specify the details of in-transit encryption.', default: undefined },
      ),
    ),
    network: t.Optional(
      t.String({
        description:
          'Output only. The relative name of the Google Compute Engine network(https://cloud.google.com/compute/docs/networks-and-firewalls#networks) to which the cluster is connected. Example: projects/my-project/global/networks/my-network',
      }),
    ),
    networkPerformanceConfig: t.Optional(ClusterNetworkPerformanceConfigSchema),
    privateIpv6GoogleAccess: t.Optional(
      t.UnionEnum(
        [
          'PRIVATE_IPV6_GOOGLE_ACCESS_UNSPECIFIED',
          'PRIVATE_IPV6_GOOGLE_ACCESS_DISABLED',
          'PRIVATE_IPV6_GOOGLE_ACCESS_TO_GOOGLE',
          'PRIVATE_IPV6_GOOGLE_ACCESS_BIDIRECTIONAL',
        ],
        {
          description:
            'The desired state of IPv6 connectivity to Google Services. By default, no private IPv6 access to or from Google Services (all access will be via IPv4)',
          default: undefined,
        },
      ),
    ),
    serviceExternalIpsConfig: t.Optional(ServiceExternalIPsConfigSchema),
    subnetwork: t.Optional(
      t.String({
        description:
          'Output only. The relative name of the Google Compute Engine [subnetwork](https://cloud.google.com/compute/docs/vpc) to which the cluster is connected. Example: projects/my-project/regions/us-central1/subnetworks/my-subnet',
      }),
    ),
  },
  { description: 'NetworkConfig reports the relative names of network & subnetwork.' },
)

export const NetworkPolicySchema = t.Object(
  {
    enabled: t.Optional(
      t.Boolean({ description: 'Whether network policy is enabled on the cluster.' }),
    ),
    provider: t.Optional(
      t.UnionEnum(['PROVIDER_UNSPECIFIED', 'CALICO'], {
        description: 'The selected network policy provider.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Configuration options for the NetworkPolicy feature. https://kubernetes.io/docs/concepts/services-networking/networkpolicies/',
  },
)

export const EphemeralStorageConfigSchema = t.Object(
  {
    localSsdCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "Number of local SSDs to use to back ephemeral storage. Uses NVMe interfaces. The limit for this value is dependent upon the maximum number of disk available on a machine per zone. See: https://cloud.google.com/compute/docs/disks/local-ssd for more information. A zero (or unset) value has different meanings depending on machine type being used: 1. For pre-Gen3 machines, which support flexible numbers of local ssds, zero (or unset) means to disable using local SSDs as ephemeral storage. 2. For Gen3 machines which dictate a specific number of local ssds, zero (or unset) means to use the default number of local ssds that goes with that machine type. For example, for a c3-standard-8-lssd machine, 2 local ssds would be provisioned. For c3-standard-8 (which doesn't support local ssds), 0 will be provisioned. See https://cloud.google.com/compute/docs/disks/local-ssd#choose_number_local_ssds for more info.",
      }),
    ),
  },
  {
    description:
      'EphemeralStorageConfig contains configuration for the ephemeral storage filesystem.',
  },
)

export const EphemeralStorageLocalSsdConfigSchema = t.Object(
  {
    localSsdCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "Number of local SSDs to use to back ephemeral storage. Uses NVMe interfaces. A zero (or unset) value has different meanings depending on machine type being used: 1. For pre-Gen3 machines, which support flexible numbers of local ssds, zero (or unset) means to disable using local SSDs as ephemeral storage. The limit for this value is dependent upon the maximum number of disk available on a machine per zone. See: https://cloud.google.com/compute/docs/disks/local-ssd for more information. 2. For Gen3 machines which dictate a specific number of local ssds, zero (or unset) means to use the default number of local ssds that goes with that machine type. For example, for a c3-standard-8-lssd machine, 2 local ssds would be provisioned. For c3-standard-8 (which doesn't support local ssds), 0 will be provisioned. See https://cloud.google.com/compute/docs/disks/local-ssd#choose_number_local_ssds for more info.",
      }),
    ),
  },
  {
    description:
      'EphemeralStorageLocalSsdConfig contains configuration for the node ephemeral storage using Local SSDs.',
  },
)

export const FastSocketSchema = t.Object(
  {
    enabled: t.Optional(
      t.Boolean({ description: 'Whether Fast Socket features are enabled in the node pool.' }),
    ),
  },
  { description: 'Configuration of Fast Socket feature.' },
)

export const GcfsConfigSchema = t.Object(
  { enabled: t.Optional(t.Boolean({ description: 'Whether to use GCFS.' })) },
  { description: 'GcfsConfig contains configurations of Google Container File System.' },
)

export const VirtualNICSchema = t.Object(
  {
    enabled: t.Optional(
      t.Boolean({ description: 'Whether gVNIC features are enabled in the node pool.' }),
    ),
  },
  { description: 'Configuration of gVNIC feature.' },
)

export const OpportunisticMaintenanceStrategySchema = t.Object(
  {
    maintenanceAvailabilityWindow: t.Optional(
      t.String({
        description:
          'The window of time that opportunistic maintenance can run. Example: A setting of 14 days implies that opportunistic maintenance can only be ran in the 2 weeks leading up to the scheduled maintenance date. Setting 28 days allows opportunistic maintenance to run at any time in the scheduled maintenance window (all `PERIODIC` maintenance is set 28 days in advance).',
      }),
    ),
    minNodesPerPool: t.Optional(
      t.String({
        description:
          'The minimum nodes required to be available in a pool. Blocks maintenance if it would cause the number of running nodes to dip below this value.',
      }),
    ),
    nodeIdleTimeWindow: t.Optional(
      t.String({
        description:
          'The amount of time that a node can remain idle (no customer owned workloads running), before triggering maintenance.',
      }),
    ),
  },
  { description: 'Strategy that will trigger maintenance on behalf of the customer.' },
)

export const HostMaintenancePolicySchema = t.Object(
  {
    maintenanceInterval: t.Optional(
      t.UnionEnum(['MAINTENANCE_INTERVAL_UNSPECIFIED', 'AS_NEEDED', 'PERIODIC'], {
        description: 'Specifies the frequency of planned maintenance events.',
        default: undefined,
      }),
    ),
    opportunisticMaintenanceStrategy: t.Optional(OpportunisticMaintenanceStrategySchema),
  },
  {
    description:
      'HostMaintenancePolicy contains the maintenance policy for the hosts on which the GKE VMs run on.',
  },
)

export const NodeKubeletConfigSchema = t.Object(
  {
    cpuCfsQuota: t.Optional(
      t.Boolean({
        description:
          "Enable CPU CFS quota enforcement for containers that specify CPU limits. This option is enabled by default which makes kubelet use CFS quota (https://www.kernel.org/doc/Documentation/scheduler/sched-bwc.txt) to enforce container CPU limits. Otherwise, CPU limits will not be enforced at all. Disable this option to mitigate CPU throttling problems while still having your pods to be in Guaranteed QoS class by specifying the CPU limits. The default value is 'true' if unspecified.",
      }),
    ),
    cpuCfsQuotaPeriod: t.Optional(
      t.String({
        description:
          'Set the CPU CFS quota period value \'cpu.cfs_period_us\'. The string must be a sequence of decimal numbers, each with optional fraction and a unit suffix, such as "300ms". Valid time units are "ns", "us" (or "µs"), "ms", "s", "m", "h". The value must be a positive duration.',
      }),
    ),
    cpuManagerPolicy: t.Optional(
      t.String({
        description:
          'Control the CPU management policy on the node. See https://kubernetes.io/docs/tasks/administer-cluster/cpu-management-policies/ The following values are allowed. * "none": the default, which represents the existing scheduling behavior. * "static": allows pods with certain resource characteristics to be granted increased CPU affinity and exclusivity on the node. The default value is \'none\' if unspecified.',
      }),
    ),
    insecureKubeletReadonlyPortEnabled: t.Optional(
      t.Boolean({ description: 'Enable or disable Kubelet read only port.' }),
    ),
    podPidsLimit: t.Optional(
      t.String({
        description:
          'Set the Pod PID limits. See https://kubernetes.io/docs/concepts/policy/pid-limiting/#pod-pid-limits Controls the maximum number of processes allowed to run in a pod. The value must be greater than or equal to 1024 and less than 4194304.',
      }),
    ),
  },
  { description: 'Node kubelet configs.' },
)

export const LinuxNodeConfigSchema = t.Object(
  {
    cgroupMode: t.Optional(
      t.UnionEnum(['CGROUP_MODE_UNSPECIFIED', 'CGROUP_MODE_V1', 'CGROUP_MODE_V2'], {
        description: 'cgroup_mode specifies the cgroup mode to be used on the node.',
        default: undefined,
      }),
    ),
    sysctls: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'The Linux kernel parameters to be applied to the nodes and all pods running on the nodes. The following parameters are supported. net.core.busy_poll net.core.busy_read net.core.netdev_max_backlog net.core.rmem_max net.core.wmem_default net.core.wmem_max net.core.optmem_max net.core.somaxconn net.ipv4.tcp_rmem net.ipv4.tcp_wmem net.ipv4.tcp_tw_reuse',
      }),
    ),
  },
  { description: 'Parameters that can be configured on Linux nodes.' },
)

export const LocalNvmeSsdBlockConfigSchema = t.Object(
  {
    localSsdCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "Number of local NVMe SSDs to use. The limit for this value is dependent upon the maximum number of disk available on a machine per zone. See: https://cloud.google.com/compute/docs/disks/local-ssd for more information. A zero (or unset) value has different meanings depending on machine type being used: 1. For pre-Gen3 machines, which support flexible numbers of local ssds, zero (or unset) means to disable using local SSDs as ephemeral storage. 2. For Gen3 machines which dictate a specific number of local ssds, zero (or unset) means to use the default number of local ssds that goes with that machine type. For example, for a c3-standard-8-lssd machine, 2 local ssds would be provisioned. For c3-standard-8 (which doesn't support local ssds), 0 will be provisioned. See https://cloud.google.com/compute/docs/disks/local-ssd#choose_number_local_ssds for more info.",
      }),
    ),
  },
  {
    description:
      'LocalNvmeSsdBlockConfig contains configuration for using raw-block local NVMe SSDs',
  },
)

export const LoggingVariantConfigSchema = t.Object(
  {
    variant: t.Optional(
      t.UnionEnum(['VARIANT_UNSPECIFIED', 'DEFAULT', 'MAX_THROUGHPUT'], {
        description: 'Logging variant deployed on nodes.',
        default: undefined,
      }),
    ),
  },
  { description: 'LoggingVariantConfig specifies the behaviour of the logging component.' },
)

export const NodePoolLoggingConfigSchema = t.Object(
  { variantConfig: t.Optional(LoggingVariantConfigSchema) },
  { description: 'NodePoolLoggingConfig specifies logging configuration for nodepools.' },
)

export const ReservationAffinitySchema = t.Object(
  {
    consumeReservationType: t.Optional(
      t.UnionEnum(['UNSPECIFIED', 'NO_RESERVATION', 'ANY_RESERVATION', 'SPECIFIC_RESERVATION'], {
        description: 'Corresponds to the type of reservation consumption.',
        default: undefined,
      }),
    ),
    key: t.Optional(
      t.String({
        description:
          'Corresponds to the label key of a reservation resource. To target a SPECIFIC_RESERVATION by name, specify "compute.googleapis.com/reservation-name" as the key and specify the name of your reservation as its value.',
      }),
    ),
    values: t.Optional(
      t.Array(t.String(), {
        description: 'Corresponds to the label value(s) of reservation resource(s).',
      }),
    ),
  },
  {
    description:
      '[ReservationAffinity](https://cloud.google.com/compute/docs/instances/reserving-zonal-resources) is the configuration of desired reservation which instances could take capacity from.',
  },
)

export const ResourceManagerTagsSchema = t.Object(
  {
    tags: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Tags must be in one of the following formats ([KEY]=[VALUE]) 1. `tagKeys/{tag_key_id}=tagValues/{tag_value_id}` 2. `{org_id}/{tag_key_name}={tag_value_name}` 3. `{project_id}/{tag_key_name}={tag_value_name}`',
      }),
    ),
  },
  {
    description:
      'A map of resource manager tag keys and values to be attached to the nodes for managing Compute Engine firewalls using Network Firewall Policies. Tags must be according to specifications in https://cloud.google.com/vpc/docs/tags-firewalls-overview#specifications. A maximum of 5 tag key-value pairs can be specified. Existing tags will be replaced with new values.',
  },
)

export const SandboxConfigSchema = t.Object(
  {
    sandboxType: t.Optional(
      t.String({
        description: "Type of the sandbox to use for the node (e.g. 'gvisor')",
        deprecated: true,
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['UNSPECIFIED', 'GVISOR'], {
        description: 'Type of the sandbox to use for the node.',
        default: undefined,
      }),
    ),
  },
  { description: 'SandboxConfig contains configurations of the sandbox to use for the node.' },
)

export const SecondaryBootDiskSchema = t.Object(
  {
    diskImage: t.Optional(
      t.String({ description: 'Fully-qualified resource ID for an existing disk image.' }),
    ),
    mode: t.Optional(
      t.UnionEnum(['MODE_UNSPECIFIED', 'CONTAINER_IMAGE_CACHE'], {
        description: 'Disk mode (container image cache, etc.)',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'SecondaryBootDisk represents a persistent disk attached to a node with special configurations based on its mode.',
  },
)

export const NodeAffinitySchema = t.Object(
  {
    key: t.Optional(t.String({ description: 'Key for NodeAffinity.' })),
    operator: t.Optional(
      t.UnionEnum(['OPERATOR_UNSPECIFIED', 'IN', 'NOT_IN'], {
        description: 'Operator for NodeAffinity.',
        default: undefined,
      }),
    ),
    values: t.Optional(t.Array(t.String(), { description: 'Values for NodeAffinity.' })),
  },
  {
    description:
      'Specifies the NodeAffinity key, values, and affinity operator according to [shared sole tenant node group affinities](https://cloud.google.com/compute/docs/nodes/sole-tenant-nodes#node_affinity_and_anti-affinity).',
  },
)

export const SoleTenantConfigSchema = t.Object(
  {
    nodeAffinities: t.Optional(
      t.Array(NodeAffinitySchema, {
        description: 'NodeAffinities used to match to a shared sole tenant node group.',
      }),
    ),
  },
  {
    description:
      'SoleTenantConfig contains the NodeAffinities to specify what shared sole tenant node groups should back the node pool.',
  },
)

export const NodeTaintSchema = t.Object(
  {
    effect: t.Optional(
      t.UnionEnum(['EFFECT_UNSPECIFIED', 'NO_SCHEDULE', 'PREFER_NO_SCHEDULE', 'NO_EXECUTE'], {
        description: 'Effect for taint.',
        default: undefined,
      }),
    ),
    key: t.Optional(t.String({ description: 'Key for taint.' })),
    value: t.Optional(t.String({ description: 'Value for taint.' })),
  },
  {
    description:
      'Kubernetes taint is composed of three fields: key, value, and effect. Effect can only be one of three types: NoSchedule, PreferNoSchedule or NoExecute. See [here](https://kubernetes.io/docs/concepts/configuration/taint-and-toleration) for more information, including usage and the valid values.',
  },
)

export const WindowsNodeConfigSchema = t.Object(
  {
    osVersion: t.Optional(
      t.UnionEnum(['OS_VERSION_UNSPECIFIED', 'OS_VERSION_LTSC2019', 'OS_VERSION_LTSC2022'], {
        description: 'OSVersion specifies the Windows node config to be used on the node',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Parameters that can be configured on Windows nodes. Windows Node Config that define the parameters that will be used to configure the Windows node pool settings',
  },
)

export const WorkloadMetadataConfigSchema = t.Object(
  {
    mode: t.Optional(
      t.UnionEnum(['MODE_UNSPECIFIED', 'GCE_METADATA', 'GKE_METADATA'], {
        description:
          'Mode is the configuration for how to expose metadata to workloads running on the node pool.',
        default: undefined,
      }),
    ),
    nodeMetadata: t.Optional(
      t.UnionEnum(['UNSPECIFIED', 'SECURE', 'EXPOSE', 'GKE_METADATA_SERVER'], {
        description:
          'NodeMetadata is the configuration for how to expose metadata to the workloads running on the node.',
        deprecated: true,
        default: undefined,
      }),
    ),
  },
  {
    description:
      'WorkloadMetadataConfig defines the metadata configuration to expose to workloads on the node pool.',
  },
)

export const NodeConfigSchema = t.Object(
  {
    accelerators: t.Optional(
      t.Array(AcceleratorConfigSchema, {
        description:
          'A list of hardware accelerators to be attached to each node. See https://cloud.google.com/compute/docs/gpus for more information about support for GPUs.',
      }),
    ),
    advancedMachineFeatures: t.Optional(AdvancedMachineFeaturesSchema),
    bootDiskKmsKey: t.Optional(
      t.String({
        description:
          ' The Customer Managed Encryption Key used to encrypt the boot disk attached to each node in the node pool. This should be of the form projects/[KEY_PROJECT_ID]/locations/[LOCATION]/keyRings/[RING_NAME]/cryptoKeys/[KEY_NAME]. For more information about protecting resources with Cloud KMS Keys please see: https://cloud.google.com/compute/docs/disks/customer-managed-encryption',
      }),
    ),
    confidentialNodes: t.Optional(ConfidentialNodesSchema),
    diskSizeGb: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Size of the disk attached to each node, specified in GB. The smallest allowed disk size is 10GB. If unspecified, the default disk size is 100GB.',
      }),
    ),
    diskType: t.Optional(
      t.String({
        description:
          "Type of the disk attached to each node (e.g. 'pd-standard', 'pd-ssd' or 'pd-balanced') If unspecified, the default disk type is 'pd-standard'",
      }),
    ),
    enableConfidentialStorage: t.Optional(
      t.Boolean({ description: 'Optional. Reserved for future use.' }),
    ),
    ephemeralStorageConfig: t.Optional(EphemeralStorageConfigSchema),
    ephemeralStorageLocalSsdConfig: t.Optional(EphemeralStorageLocalSsdConfigSchema),
    fastSocket: t.Optional(FastSocketSchema),
    gcfsConfig: t.Optional(GcfsConfigSchema),
    gvnic: t.Optional(VirtualNICSchema),
    hostMaintenancePolicy: t.Optional(HostMaintenancePolicySchema),
    imageType: t.Optional(
      t.String({
        description:
          'The image type to use for this node. Note that for a given image type, the latest version of it will be used. Please see https://cloud.google.com/kubernetes-engine/docs/concepts/node-images for available image types.',
      }),
    ),
    kubeletConfig: t.Optional(NodeKubeletConfigSchema),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          "The map of Kubernetes labels (key/value pairs) to be applied to each node. These will added in addition to any default label(s) that Kubernetes may apply to the node. In case of conflict in label keys, the applied set may differ depending on the Kubernetes version -- it's best to assume the behavior is undefined and conflicts should be avoided. For more information, including usage and the valid values, see: https://kubernetes.io/docs/concepts/overview/working-with-objects/labels/",
      }),
    ),
    linuxNodeConfig: t.Optional(LinuxNodeConfigSchema),
    localNvmeSsdBlockConfig: t.Optional(LocalNvmeSsdBlockConfigSchema),
    localSsdCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The number of local SSD disks to be attached to the node. The limit for this value is dependent upon the maximum number of disks available on a machine per zone. See: https://cloud.google.com/compute/docs/disks/local-ssd for more information.',
      }),
    ),
    loggingConfig: t.Optional(NodePoolLoggingConfigSchema),
    machineType: t.Optional(
      t.String({
        description:
          'The name of a Google Compute Engine [machine type](https://cloud.google.com/compute/docs/machine-types). If unspecified, the default machine type is `e2-medium`.',
      }),
    ),
    metadata: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'The metadata key/value pairs assigned to instances in the cluster. Keys must conform to the regexp `[a-zA-Z0-9-_]+` and be less than 128 bytes in length. These are reflected as part of a URL in the metadata server. Additionally, to avoid ambiguity, keys must not conflict with any other metadata keys for the project or be one of the reserved keys: - "cluster-location" - "cluster-name" - "cluster-uid" - "configure-sh" - "containerd-configure-sh" - "enable-oslogin" - "gci-ensure-gke-docker" - "gci-metrics-enabled" - "gci-update-strategy" - "instance-template" - "kube-env" - "startup-script" - "user-data" - "disable-address-manager" - "windows-startup-script-ps1" - "common-psm1" - "k8s-node-setup-psm1" - "install-ssh-psm1" - "user-profile-psm1" Values are free-form strings, and only have meaning as interpreted by the image running in the instance. The only restriction placed on them is that each value\'s size must be less than or equal to 32 KB. The total size of all keys and values must be less than 512 KB.',
      }),
    ),
    minCpuPlatform: t.Optional(
      t.String({
        description:
          'Minimum CPU platform to be used by this instance. The instance may be scheduled on the specified or newer CPU platform. Applicable values are the friendly names of CPU platforms, such as `minCpuPlatform: "Intel Haswell"` or `minCpuPlatform: "Intel Sandy Bridge"`. For more information, read [how to specify min CPU platform](https://cloud.google.com/compute/docs/instances/specify-min-cpu-platform).',
      }),
    ),
    nodeGroup: t.Optional(
      t.String({
        description:
          'Setting this field will assign instances of this pool to run on the specified node group. This is useful for running workloads on [sole tenant nodes](https://cloud.google.com/compute/docs/nodes/sole-tenant-nodes).',
      }),
    ),
    oauthScopes: t.Optional(
      t.Array(t.String(), {
        description:
          'The set of Google API scopes to be made available on all of the node VMs under the "default" service account. The following scopes are recommended, but not required, and by default are not included: * `https://www.googleapis.com/auth/compute` is required for mounting persistent storage on your nodes. * `https://www.googleapis.com/auth/devstorage.read_only` is required for communicating with **gcr.io** (the [Google Container Registry](https://cloud.google.com/container-registry/)). If unspecified, no scopes are added, unless Cloud Logging or Cloud Monitoring are enabled, in which case their required scopes will be added.',
      }),
    ),
    preemptible: t.Optional(
      t.Boolean({
        description:
          'Whether the nodes are created as preemptible VM instances. See: https://cloud.google.com/compute/docs/instances/preemptible for more information about preemptible VM instances.',
      }),
    ),
    reservationAffinity: t.Optional(ReservationAffinitySchema),
    resourceLabels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'The resource labels for the node pool to use to annotate any related Google Compute Engine resources.',
      }),
    ),
    resourceManagerTags: t.Optional(ResourceManagerTagsSchema),
    sandboxConfig: t.Optional(SandboxConfigSchema),
    secondaryBootDisks: t.Optional(
      t.Array(SecondaryBootDiskSchema, {
        description: 'List of secondary boot disks attached to the nodes.',
      }),
    ),
    serviceAccount: t.Optional(
      t.String({
        description:
          'The Google Cloud Platform Service Account to be used by the node VMs. Specify the email address of the Service Account; otherwise, if no Service Account is specified, the "default" service account is used.',
      }),
    ),
    shieldedInstanceConfig: t.Optional(ShieldedInstanceConfigSchema),
    soleTenantConfig: t.Optional(SoleTenantConfigSchema),
    spot: t.Optional(
      t.Boolean({
        description:
          'Spot flag for enabling Spot VM, which is a rebrand of the existing preemptible flag.',
      }),
    ),
    tags: t.Optional(
      t.Array(t.String(), {
        description:
          'The list of instance tags applied to all nodes. Tags are used to identify valid sources or targets for network firewalls and are specified by the client during cluster or node pool creation. Each tag within the list must comply with RFC1035.',
      }),
    ),
    taints: t.Optional(
      t.Array(NodeTaintSchema, {
        description:
          'List of kubernetes taints to be applied to each node. For more information, including usage and the valid values, see: https://kubernetes.io/docs/concepts/configuration/taint-and-toleration/',
      }),
    ),
    windowsNodeConfig: t.Optional(WindowsNodeConfigSchema),
    workloadMetadataConfig: t.Optional(WorkloadMetadataConfigSchema),
  },
  {
    description:
      'Parameters that describe the nodes in a cluster. GKE Autopilot clusters do not recognize parameters in `NodeConfig`. Use AutoprovisioningNodePoolDefaults instead.',
  },
)

export const NetworkTagsSchema = t.Object(
  { tags: t.Optional(t.Array(t.String(), { description: 'List of network tags.' })) },
  {
    description:
      "Collection of Compute Engine network tags that can be applied to a node's underlying VM instance. (See `tags` field in [`NodeConfig`](/kubernetes-engine/docs/reference/rest/v1/NodeConfig)).",
  },
)

export const NodePoolAutoConfigSchema = t.Object(
  {
    networkTags: t.Optional(NetworkTagsSchema),
    resourceManagerTags: t.Optional(ResourceManagerTagsSchema),
  },
  {
    description:
      'node pool configs that apply to all auto-provisioned node pools in autopilot clusters and node auto-provisioning enabled clusters',
  },
)

export const NodeConfigDefaultsSchema = t.Object(
  {
    gcfsConfig: t.Optional(GcfsConfigSchema),
    hostMaintenancePolicy: t.Optional(HostMaintenancePolicySchema),
    loggingConfig: t.Optional(NodePoolLoggingConfigSchema),
  },
  { description: 'Subset of NodeConfig message that has defaults.' },
)

export const NodePoolDefaultsSchema = t.Object(
  { nodeConfigDefaults: t.Optional(NodeConfigDefaultsSchema) },
  { description: 'Subset of Nodepool message that has defaults.' },
)

export const NodePoolAutoscalingSchema = t.Object(
  {
    autoprovisioned: t.Optional(
      t.Boolean({ description: 'Can this node pool be deleted automatically.' }),
    ),
    enabled: t.Optional(t.Boolean({ description: 'Is autoscaling enabled for this node pool.' })),
    locationPolicy: t.Optional(
      t.UnionEnum(['LOCATION_POLICY_UNSPECIFIED', 'BALANCED', 'ANY'], {
        description: 'Location policy used when scaling up a nodepool.',
        default: undefined,
      }),
    ),
    maxNodeCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Maximum number of nodes for one location in the NodePool. Must be >= min_node_count. There has to be enough quota to scale up the cluster.',
      }),
    ),
    minNodeCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Minimum number of nodes for one location in the NodePool. Must be >= 1 and <= max_node_count.',
      }),
    ),
    totalMaxNodeCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Maximum number of nodes in the node pool. Must be greater than total_min_node_count. There has to be enough quota to scale up the cluster. The total_*_node_count fields are mutually exclusive with the *_node_count fields.',
      }),
    ),
    totalMinNodeCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Minimum number of nodes in the node pool. Must be greater than 1 less than total_max_node_count. The total_*_node_count fields are mutually exclusive with the *_node_count fields.',
      }),
    ),
  },
  {
    description:
      'NodePoolAutoscaling contains information required by cluster autoscaler to adjust the size of the node pool to the current cluster usage.',
  },
)

export const NetworkPerformanceConfigSchema = t.Object(
  {
    externalIpEgressBandwidthTier: t.Optional(
      t.UnionEnum(['TIER_UNSPECIFIED', 'TIER_1'], {
        description:
          'Specifies the network bandwidth tier for the NodePool for traffic to external/public IP addresses.',
        default: undefined,
      }),
    ),
    totalEgressBandwidthTier: t.Optional(
      t.UnionEnum(['TIER_UNSPECIFIED', 'TIER_1'], {
        description: 'Specifies the total network bandwidth tier for the NodePool.',
        default: undefined,
      }),
    ),
  },
  { description: 'Configuration of all network bandwidth tiers' },
)

export const NodeNetworkConfigSchema = t.Object(
  {
    additionalNodeNetworkConfigs: t.Optional(
      t.Array(AdditionalNodeNetworkConfigSchema, {
        description:
          'We specify the additional node networks for this node pool using this list. Each node network corresponds to an additional interface',
      }),
    ),
    additionalPodNetworkConfigs: t.Optional(
      t.Array(AdditionalPodNetworkConfigSchema, {
        description:
          'We specify the additional pod networks for this node pool using this list. Each pod network corresponds to an additional alias IP range for the node',
      }),
    ),
    createPodRange: t.Optional(
      t.Boolean({
        description:
          'Input only. Whether to create a new range for pod IPs in this node pool. Defaults are provided for `pod_range` and `pod_ipv4_cidr_block` if they are not specified. If neither `create_pod_range` or `pod_range` are specified, the cluster-level default (`ip_allocation_policy.cluster_ipv4_cidr_block`) is used. Only applicable if `ip_allocation_policy.use_ip_aliases` is true. This field cannot be changed after the node pool has been created.',
      }),
    ),
    enablePrivateNodes: t.Optional(
      t.Boolean({
        description:
          'Whether nodes have internal IP addresses only. If enable_private_nodes is not specified, then the value is derived from cluster.privateClusterConfig.enablePrivateNodes',
      }),
    ),
    networkPerformanceConfig: t.Optional(NetworkPerformanceConfigSchema),
    podCidrOverprovisionConfig: t.Optional(PodCIDROverprovisionConfigSchema),
    podIpv4CidrBlock: t.Optional(
      t.String({
        description:
          'The IP address range for pod IPs in this node pool. Only applicable if `create_pod_range` is true. Set to blank to have a range chosen with the default size. Set to /netmask (e.g. `/14`) to have a range chosen with a specific netmask. Set to a [CIDR](https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing) notation (e.g. `10.96.0.0/14`) to pick a specific range to use. Only applicable if `ip_allocation_policy.use_ip_aliases` is true. This field cannot be changed after the node pool has been created.',
      }),
    ),
    podIpv4RangeUtilization: t.ReadonlyOptional(
      t.Number({
        format: 'double',
        description:
          'Output only. [Output only] The utilization of the IPv4 range for the pod. The ratio is Usage/[Total number of IPs in the secondary range], Usage=numNodes*numZones*podIPsPerNode.',
        readOnly: true,
      }),
    ),
    podRange: t.Optional(
      t.String({
        description:
          'The ID of the secondary range for pod IPs. If `create_pod_range` is true, this ID is used for the new range. If `create_pod_range` is false, uses an existing secondary range with this ID. Only applicable if `ip_allocation_policy.use_ip_aliases` is true. This field cannot be changed after the node pool has been created.',
      }),
    ),
  },
  { description: 'Parameters for node pool-level network config.' },
)

export const PlacementPolicySchema = t.Object(
  {
    policyName: t.Optional(
      t.String({
        description:
          'If set, refers to the name of a custom resource policy supplied by the user. The resource policy must be in the same project and region as the node pool. If not found, InvalidArgument error is returned.',
      }),
    ),
    tpuTopology: t.Optional(
      t.String({
        description:
          'TPU placement topology for pod slice node pool. https://cloud.google.com/tpu/docs/types-topologies#tpu_topologies',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['TYPE_UNSPECIFIED', 'COMPACT'], {
        description: 'The type of placement.',
        default: undefined,
      }),
    ),
  },
  { description: 'PlacementPolicy defines the placement policy used by the node pool.' },
)

export const QueuedProvisioningSchema = t.Object(
  {
    enabled: t.Optional(
      t.Boolean({
        description:
          'Denotes that this nodepool is QRM specific, meaning nodes can be only obtained through queuing via the Cluster Autoscaler ProvisioningRequest API.',
      }),
    ),
  },
  { description: 'QueuedProvisioning defines the queued provisioning used by the node pool.' },
)

export const UpdateInfoSchema = t.Object(
  { blueGreenInfo: t.Optional(BlueGreenInfoSchema) },
  {
    description:
      'UpdateInfo contains resource (instance groups, etc), status and other intermediate information relevant to a node pool upgrade.',
  },
)

export const NodePoolSchema = t.Object(
  {
    autoscaling: t.Optional(NodePoolAutoscalingSchema),
    bestEffortProvisioning: t.Optional(BestEffortProvisioningSchema),
    conditions: t.Optional(
      t.Array(StatusConditionSchema, {
        description: 'Which conditions caused the current node pool state.',
      }),
    ),
    config: t.Optional(NodeConfigSchema),
    etag: t.Optional(
      t.String({
        description:
          'This checksum is computed by the server based on the value of node pool fields, and may be sent on update requests to ensure the client has an up-to-date value before proceeding.',
      }),
    ),
    initialNodeCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The initial node count for the pool. You must ensure that your Compute Engine [resource quota](https://cloud.google.com/compute/quotas) is sufficient for this number of instances. You must also have available firewall and routes quota.',
      }),
    ),
    instanceGroupUrls: t.Optional(
      t.Array(t.String(), {
        description:
          '[Output only] The resource URLs of the [managed instance groups](https://cloud.google.com/compute/docs/instance-groups/creating-groups-of-managed-instances) associated with this node pool. During the node pool blue-green upgrade operation, the URLs contain both blue and green resources.',
      }),
    ),
    locations: t.Optional(
      t.Array(t.String(), {
        description:
          "The list of Google Compute Engine [zones](https://cloud.google.com/compute/docs/zones#available) in which the NodePool's nodes should be located. If this value is unspecified during node pool creation, the [Cluster.Locations](https://cloud.google.com/kubernetes-engine/docs/reference/rest/v1/projects.locations.clusters#Cluster.FIELDS.locations) value will be used, instead. Warning: changing node pool locations will result in nodes being added and/or removed.",
      }),
    ),
    management: t.Optional(NodeManagementSchema),
    maxPodsConstraint: t.Optional(MaxPodsConstraintSchema),
    name: t.Optional(t.String({ description: 'The name of the node pool.' })),
    networkConfig: t.Optional(NodeNetworkConfigSchema),
    placementPolicy: t.Optional(PlacementPolicySchema),
    podIpv4CidrSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: '[Output only] The pod CIDR block size per node in this node pool.',
      }),
    ),
    queuedProvisioning: t.Optional(QueuedProvisioningSchema),
    selfLink: t.Optional(
      t.String({ description: '[Output only] Server-defined URL for the resource.' }),
    ),
    status: t.Optional(
      t.UnionEnum(
        [
          'STATUS_UNSPECIFIED',
          'PROVISIONING',
          'RUNNING',
          'RUNNING_WITH_ERROR',
          'RECONCILING',
          'STOPPING',
          'ERROR',
        ],
        {
          description: '[Output only] The status of the nodes in this pool instance.',
          default: undefined,
        },
      ),
    ),
    statusMessage: t.Optional(
      t.String({
        description:
          '[Output only] Deprecated. Use conditions instead. Additional information about the current status of this node pool instance, if available.',
        deprecated: true,
      }),
    ),
    updateInfo: t.ReadonlyOptional(UpdateInfoSchema),
    upgradeSettings: t.Optional(UpgradeSettingsSchema),
    version: t.Optional(
      t.String({
        description:
          "The version of Kubernetes running on this NodePool's nodes. If unspecified, it defaults as described [here](https://cloud.google.com/kubernetes-engine/versioning#specifying_node_version).",
      }),
    ),
  },
  {
    description:
      "NodePool contains the name and configuration for a cluster's node pool. Node pools are a set of nodes (i.e. VM's), with a common configuration and specification, under the control of the cluster master. They may have a set of Kubernetes labels applied to them, which may be used to reference them during pod scheduling. They may also be resized up or down, to accommodate the workload.",
  },
)

export const FilterSchema = t.Object(
  {
    eventType: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'EVENT_TYPE_UNSPECIFIED',
            'UPGRADE_AVAILABLE_EVENT',
            'UPGRADE_EVENT',
            'SECURITY_BULLETIN_EVENT',
          ],
          { default: undefined },
        ),
        { description: 'Event types to allowlist.' },
      ),
    ),
  },
  {
    description:
      'Allows filtering to one or more specific event types. If event types are present, those and only those event types will be transmitted to the cluster. Other types will be skipped. If no filter is specified, or no event types are present, all event types will be sent',
  },
)

export const PubSubSchema = t.Object(
  {
    enabled: t.Optional(t.Boolean({ description: 'Enable notifications for Pub/Sub.' })),
    filter: t.Optional(FilterSchema),
    topic: t.Optional(
      t.String({
        description:
          'The desired Pub/Sub topic to which notifications will be sent by GKE. Format is `projects/{project}/topics/{topic}`.',
      }),
    ),
  },
  { description: 'Pub/Sub specific notification config.' },
)

export const NotificationConfigSchema = t.Object(
  { pubsub: t.Optional(PubSubSchema) },
  { description: 'NotificationConfig is the configuration of notifications.' },
)

export const ParentProductConfigSchema = t.Object(
  {
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'Labels contain the configuration of the parent product.',
      }),
    ),
    productName: t.Optional(
      t.String({ description: 'Name of the parent product associated with the cluster.' }),
    ),
  },
  {
    description:
      'ParentProductConfig is the configuration of the parent product of the cluster. This field is used by Google internal products that are built on top of a GKE cluster and take the ownership of the cluster.',
  },
)

export const PodSecurityPolicyConfigSchema = t.Object(
  {
    enabled: t.Optional(
      t.Boolean({
        description:
          'Enable the PodSecurityPolicy controller for this cluster. If enabled, pods must be valid under a PodSecurityPolicy to be created.',
      }),
    ),
  },
  { description: 'Configuration for the PodSecurityPolicy feature.' },
)

export const PrivateClusterMasterGlobalAccessConfigSchema = t.Object(
  {
    enabled: t.Optional(
      t.Boolean({ description: 'Whenever master is accessible globally or not.' }),
    ),
  },
  { description: 'Configuration for controlling master global access settings.' },
)

export const PrivateClusterConfigSchema = t.Object(
  {
    enablePrivateEndpoint: t.Optional(
      t.Boolean({
        description: "Whether the master's internal IP address is used as the cluster endpoint.",
      }),
    ),
    enablePrivateNodes: t.Optional(
      t.Boolean({
        description:
          'Whether nodes have internal IP addresses only. If enabled, all nodes are given only RFC 1918 private addresses and communicate with the master via private networking.',
      }),
    ),
    masterGlobalAccessConfig: t.Optional(PrivateClusterMasterGlobalAccessConfigSchema),
    masterIpv4CidrBlock: t.Optional(
      t.String({
        description:
          "The IP range in CIDR notation to use for the hosted master network. This range will be used for assigning internal IP addresses to the master or set of masters, as well as the ILB VIP. This range must not overlap with any other ranges in use within the cluster's network.",
      }),
    ),
    peeringName: t.Optional(
      t.String({
        description: 'Output only. The peering name in the customer VPC used by this cluster.',
      }),
    ),
    privateEndpoint: t.Optional(
      t.String({
        description: "Output only. The internal IP address of this cluster's master endpoint.",
      }),
    ),
    privateEndpointSubnetwork: t.Optional(
      t.String({
        description:
          "Subnet to provision the master's private endpoint during cluster creation. Specified in projects/*/regions/*/subnetworks/* format.",
      }),
    ),
    publicEndpoint: t.Optional(
      t.String({
        description: "Output only. The external IP address of this cluster's master endpoint.",
      }),
    ),
  },
  { description: 'Configuration options for private clusters.' },
)

export const WorkloadConfigSchema = t.Object(
  {
    auditMode: t.Optional(
      t.UnionEnum(['MODE_UNSPECIFIED', 'DISABLED', 'BASIC', 'BASELINE', 'RESTRICTED'], {
        description: "Sets which mode of auditing should be used for the cluster's workloads.",
        default: undefined,
      }),
    ),
  },
  {
    description:
      'WorkloadConfig defines the flags to enable or disable the workload configurations for the cluster.',
  },
)

export const ProtectConfigSchema = t.Object(
  {
    workloadConfig: t.Optional(WorkloadConfigSchema),
    workloadVulnerabilityMode: t.Optional(
      t.UnionEnum(['WORKLOAD_VULNERABILITY_MODE_UNSPECIFIED', 'DISABLED', 'BASIC'], {
        description: 'Sets which mode to use for Protect workload vulnerability scanning feature.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'ProtectConfig defines the flags needed to enable/disable features for the Protect API.',
  },
)

export const ReleaseChannelSchema = t.Object(
  {
    channel: t.Optional(
      t.UnionEnum(['UNSPECIFIED', 'RAPID', 'REGULAR', 'STABLE'], {
        description: 'channel specifies which release channel the cluster is subscribed to.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'ReleaseChannel indicates which release channel a cluster is subscribed to. Release channels are arranged in order of risk. When a cluster is subscribed to a release channel, Google maintains both the master version and the node version. Node auto-upgrade defaults to true and cannot be disabled.',
  },
)

export const ConsumptionMeteringConfigSchema = t.Object(
  {
    enabled: t.Optional(
      t.Boolean({
        description:
          'Whether to enable consumption metering for this cluster. If enabled, a second BigQuery table will be created to hold resource consumption records.',
      }),
    ),
  },
  { description: 'Parameters for controlling consumption metering.' },
)

export const ResourceUsageExportConfigSchema = t.Object(
  {
    bigqueryDestination: t.Optional(BigQueryDestinationSchema),
    consumptionMeteringConfig: t.Optional(ConsumptionMeteringConfigSchema),
    enableNetworkEgressMetering: t.Optional(
      t.Boolean({
        description:
          'Whether to enable network egress metering for this cluster. If enabled, a daemonset will be created in the cluster to meter network egress traffic.',
      }),
    ),
  },
  { description: 'Configuration for exporting cluster resource usages.' },
)

export const SecurityPostureConfigSchema = t.Object(
  {
    mode: t.Optional(
      t.UnionEnum(['MODE_UNSPECIFIED', 'DISABLED', 'BASIC'], {
        description: 'Sets which mode to use for Security Posture features.',
        default: undefined,
      }),
    ),
    vulnerabilityMode: t.Optional(
      t.UnionEnum(
        [
          'VULNERABILITY_MODE_UNSPECIFIED',
          'VULNERABILITY_DISABLED',
          'VULNERABILITY_BASIC',
          'VULNERABILITY_ENTERPRISE',
        ],
        { description: 'Sets which mode to use for vulnerability scanning.', default: undefined },
      ),
    ),
  },
  {
    description:
      'SecurityPostureConfig defines the flags needed to enable/disable features for the Security Posture API.',
  },
)

export const ShieldedNodesSchema = t.Object(
  {
    enabled: t.Optional(
      t.Boolean({
        description: 'Whether Shielded Nodes features are enabled on all nodes in this cluster.',
      }),
    ),
  },
  { description: 'Configuration of Shielded Nodes feature.' },
)

export const TpuConfigSchema = t.Object(
  {
    enabled: t.Optional(
      t.Boolean({ description: 'Whether Cloud TPU integration is enabled or not.' }),
    ),
    ipv4CidrBlock: t.Optional(
      t.String({ description: 'IPv4 CIDR block reserved for Cloud TPU in the VPC.' }),
    ),
    useServiceNetworking: t.Optional(
      t.Boolean({ description: 'Whether to use service networking for Cloud TPU or not.' }),
    ),
  },
  { description: 'Configuration for Cloud TPU.' },
)

export const VerticalPodAutoscalingSchema = t.Object(
  { enabled: t.Optional(t.Boolean({ description: 'Enables vertical pod autoscaling.' })) },
  {
    description:
      'VerticalPodAutoscaling contains global, per-cluster information required by Vertical Pod Autoscaler to automatically adjust the resources of pods controlled by it.',
  },
)

export const WorkloadALTSConfigSchema = t.Object(
  {
    enableAlts: t.Optional(
      t.Boolean({
        description:
          'enable_alts controls whether the alts handshaker should be enabled or not for direct-path. Requires Workload Identity (workload_pool must be non-empty).',
      }),
    ),
  },
  { description: 'Configuration for direct-path (via ALTS) with workload identity.' },
)

export const WorkloadCertificatesSchema = t.Object(
  {
    enableCertificates: t.Optional(
      t.Boolean({
        description:
          'enable_certificates controls issuance of workload mTLS certificates. If set, the GKE Workload Identity Certificates controller and node agent will be deployed in the cluster, which can then be configured by creating a WorkloadCertificateConfig Custom Resource. Requires Workload Identity (workload_pool must be non-empty).',
      }),
    ),
  },
  { description: 'Configuration for issuance of mTLS keys and certificates to Kubernetes pods.' },
)

export const WorkloadIdentityConfigSchema = t.Object(
  {
    identityNamespace: t.Optional(
      t.String({
        description: 'IAM Identity Namespace to attach all Kubernetes Service Accounts to.',
        deprecated: true,
      }),
    ),
    identityProvider: t.Optional(
      t.String({ description: 'identity provider is the third party identity provider.' }),
    ),
    workloadPool: t.Optional(
      t.String({ description: 'The workload pool to attach all Kubernetes service accounts to.' }),
    ),
  },
  { description: 'Configuration for the use of Kubernetes Service Accounts in GCP IAM policies.' },
)

export const ClusterSchema = t.Object(
  {
    addonsConfig: t.Optional(AddonsConfigSchema),
    authenticatorGroupsConfig: t.Optional(AuthenticatorGroupsConfigSchema),
    autopilot: t.Optional(AutopilotSchema),
    autoscaling: t.Optional(ClusterAutoscalingSchema),
    binaryAuthorization: t.Optional(BinaryAuthorizationSchema),
    clusterIpv4Cidr: t.Optional(
      t.String({
        description:
          'The IP address range of the container pods in this cluster, in [CIDR](http://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing) notation (e.g. `10.96.0.0/14`). Leave blank to have one automatically chosen or specify a `/14` block in `10.0.0.0/8`.',
      }),
    ),
    clusterTelemetry: t.Optional(ClusterTelemetrySchema),
    conditions: t.Optional(
      t.Array(StatusConditionSchema, {
        description: 'Which conditions caused the current cluster state.',
      }),
    ),
    confidentialNodes: t.Optional(ConfidentialNodesSchema),
    costManagementConfig: t.Optional(CostManagementConfigSchema),
    createTime: t.Optional(
      t.String({
        description:
          '[Output only] The time the cluster was created, in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.',
      }),
    ),
    currentMasterVersion: t.Optional(
      t.String({
        description: '[Output only] The current software version of the master endpoint.',
      }),
    ),
    currentNodeCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          '[Output only] The number of nodes currently in the cluster. Deprecated. Call Kubernetes API directly to retrieve node information.',
        deprecated: true,
      }),
    ),
    currentNodeVersion: t.Optional(
      t.String({
        description:
          "[Output only] Deprecated, use [NodePool.version](https://cloud.google.com/kubernetes-engine/docs/reference/rest/v1beta1/projects.locations.clusters.nodePools) instead. The current version of the node software components. If they are currently at multiple versions because they're in the process of being upgraded, this reflects the minimum version of all nodes.",
        deprecated: true,
      }),
    ),
    databaseEncryption: t.Optional(DatabaseEncryptionSchema),
    defaultMaxPodsConstraint: t.Optional(MaxPodsConstraintSchema),
    description: t.Optional(t.String({ description: 'An optional description of this cluster.' })),
    enableK8sBetaApis: t.Optional(K8sBetaAPIConfigSchema),
    enableKubernetesAlpha: t.Optional(
      t.Boolean({
        description:
          'Kubernetes alpha features are enabled on this cluster. This includes alpha API groups (e.g. v1beta1) and features that may not be production ready in the kubernetes version of the master and nodes. The cluster has no SLA for uptime and master/node upgrades are disabled. Alpha enabled clusters are automatically deleted thirty days after creation.',
      }),
    ),
    enableTpu: t.Optional(
      t.Boolean({
        description:
          'Enable the ability to use Cloud TPUs in this cluster. This field is deprecated, use tpu_config.enabled instead.',
      }),
    ),
    endpoint: t.Optional(
      t.String({
        description:
          "[Output only] The IP address of this cluster's master endpoint. The endpoint can be accessed from the internet at `https://username:password@endpoint/`. See the `masterAuth` property of this resource for username and password information.",
      }),
    ),
    enterpriseConfig: t.Optional(EnterpriseConfigSchema),
    etag: t.Optional(
      t.String({
        description:
          'This checksum is computed by the server based on the value of cluster fields, and may be sent on update requests to ensure the client has an up-to-date value before proceeding.',
      }),
    ),
    expireTime: t.Optional(
      t.String({
        description:
          '[Output only] The time the cluster will be automatically deleted in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.',
      }),
    ),
    fleet: t.Optional(FleetSchema),
    id: t.ReadonlyOptional(
      t.String({ description: 'Output only. Unique id for the cluster.', readOnly: true }),
    ),
    identityServiceConfig: t.Optional(IdentityServiceConfigSchema),
    initialClusterVersion: t.Optional(
      t.String({
        description:
          'The initial Kubernetes version for this cluster. Valid versions are those found in validMasterVersions returned by getServerConfig. The version can be upgraded over time; such upgrades are reflected in currentMasterVersion and currentNodeVersion. Users may specify either explicit versions offered by Kubernetes Engine or version aliases, which have the following behavior: - "latest": picks the highest valid Kubernetes version - "1.X": picks the highest valid patch+gke.N patch in the 1.X version - "1.X.Y": picks the highest valid gke.N patch in the 1.X.Y version - "1.X.Y-gke.N": picks an explicit Kubernetes version - "","-": picks the default Kubernetes version',
      }),
    ),
    initialNodeCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The number of nodes to create in this cluster. You must ensure that your Compute Engine [resource quota](https://cloud.google.com/compute/quotas) is sufficient for this number of instances. You must also have available firewall and routes quota. For requests, this field should only be used in lieu of a "node_pool" object, since this configuration (along with the "node_config") will be used to create a "NodePool" object with an auto-generated name. Do not use this and a node_pool at the same time. This field is deprecated, use node_pool.initial_node_count instead.',
        deprecated: true,
      }),
    ),
    instanceGroupUrls: t.Optional(
      t.Array(t.String(), {
        description: 'Deprecated. Use node_pools.instance_group_urls.',
        deprecated: true,
      }),
    ),
    ipAllocationPolicy: t.Optional(IPAllocationPolicySchema),
    labelFingerprint: t.Optional(
      t.String({ description: 'The fingerprint of the set of labels for this cluster.' }),
    ),
    legacyAbac: t.Optional(LegacyAbacSchema),
    location: t.Optional(
      t.String({
        description:
          '[Output only] The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/regions-zones/regions-zones#available) or [region](https://cloud.google.com/compute/docs/regions-zones/regions-zones#available) in which the cluster resides.',
      }),
    ),
    locations: t.Optional(
      t.Array(t.String(), {
        description:
          "The list of Google Compute Engine [zones](https://cloud.google.com/compute/docs/zones#available) in which the cluster's nodes should be located. This field provides a default value if [NodePool.Locations](https://cloud.google.com/kubernetes-engine/docs/reference/rest/v1/projects.locations.clusters.nodePools#NodePool.FIELDS.locations) are not specified during node pool creation. Warning: changing cluster locations will update the [NodePool.Locations](https://cloud.google.com/kubernetes-engine/docs/reference/rest/v1/projects.locations.clusters.nodePools#NodePool.FIELDS.locations) of all node pools and will result in nodes being added and/or removed.",
      }),
    ),
    loggingConfig: t.Optional(LoggingConfigSchema),
    loggingService: t.Optional(
      t.String({
        description:
          'The logging service the cluster should use to write logs. Currently available options: * `logging.googleapis.com/kubernetes` - The Cloud Logging service with a Kubernetes-native resource model * `logging.googleapis.com` - The legacy Cloud Logging service (no longer available as of GKE 1.15). * `none` - no logs will be exported from the cluster. If left as an empty string,`logging.googleapis.com/kubernetes` will be used for GKE 1.14+ or `logging.googleapis.com` for earlier versions.',
      }),
    ),
    maintenancePolicy: t.Optional(MaintenancePolicySchema),
    master: t.Optional(MasterSchema),
    masterAuth: t.Optional(MasterAuthSchema),
    masterAuthorizedNetworksConfig: t.Optional(MasterAuthorizedNetworksConfigSchema),
    masterIpv4CidrBlock: t.Optional(
      t.String({
        description:
          'The IP prefix in CIDR notation to use for the hosted master network. This prefix will be used for assigning private IP addresses to the master or set of masters, as well as the ILB VIP. This field is deprecated, use private_cluster_config.master_ipv4_cidr_block instead.',
        deprecated: true,
      }),
    ),
    meshCertificates: t.Optional(MeshCertificatesSchema),
    monitoringConfig: t.Optional(MonitoringConfigSchema),
    monitoringService: t.Optional(
      t.String({
        description:
          'The monitoring service the cluster should use to write metrics. Currently available options: * "monitoring.googleapis.com/kubernetes" - The Cloud Monitoring service with a Kubernetes-native resource model * `monitoring.googleapis.com` - The legacy Cloud Monitoring service (no longer available as of GKE 1.15). * `none` - No metrics will be exported from the cluster. If left as an empty string,`monitoring.googleapis.com/kubernetes` will be used for GKE 1.14+ or `monitoring.googleapis.com` for earlier versions.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The name of this cluster. The name must be unique within this project and location (e.g. zone or region), and can be up to 40 characters with the following restrictions: * Lowercase letters, numbers, and hyphens only. * Must start with a letter. * Must end with a number or a letter.',
      }),
    ),
    network: t.Optional(
      t.String({
        description:
          'The name of the Google Compute Engine [network](https://cloud.google.com/compute/docs/networks-and-firewalls#networks) to which the cluster is connected. If left unspecified, the `default` network will be used. On output this shows the network ID instead of the name.',
      }),
    ),
    networkConfig: t.Optional(NetworkConfigSchema),
    networkPolicy: t.Optional(NetworkPolicySchema),
    nodeConfig: t.Optional(NodeConfigSchema),
    nodeIpv4CidrSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          '[Output only] The size of the address space on each node for hosting containers. This is provisioned from within the `container_ipv4_cidr` range. This field will only be set when cluster is in route-based network mode.',
      }),
    ),
    nodePoolAutoConfig: t.Optional(NodePoolAutoConfigSchema),
    nodePoolDefaults: t.Optional(NodePoolDefaultsSchema),
    nodePools: t.Optional(
      t.Array(NodePoolSchema, {
        description:
          'The node pools associated with this cluster. This field should not be set if "node_config" or "initial_node_count" are specified.',
      }),
    ),
    notificationConfig: t.Optional(NotificationConfigSchema),
    parentProductConfig: t.Optional(ParentProductConfigSchema),
    podSecurityPolicyConfig: t.Optional(PodSecurityPolicyConfigSchema),
    privateCluster: t.Optional(
      t.Boolean({
        description:
          'If this is a private cluster setup. Private clusters are clusters that, by default have no external IP addresses on the nodes and where nodes and the master communicate over private IP addresses. This field is deprecated, use private_cluster_config.enable_private_nodes instead.',
        deprecated: true,
      }),
    ),
    privateClusterConfig: t.Optional(PrivateClusterConfigSchema),
    protectConfig: t.Optional(ProtectConfigSchema),
    releaseChannel: t.Optional(ReleaseChannelSchema),
    resourceLabels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'The resource labels for the cluster to use to annotate any related Google Compute Engine resources.',
      }),
    ),
    resourceUsageExportConfig: t.Optional(ResourceUsageExportConfigSchema),
    securityPostureConfig: t.Optional(SecurityPostureConfigSchema),
    selfLink: t.Optional(
      t.String({ description: '[Output only] Server-defined URL for the resource.' }),
    ),
    servicesIpv4Cidr: t.Optional(
      t.String({
        description:
          '[Output only] The IP address range of the Kubernetes services in this cluster, in [CIDR](http://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing) notation (e.g. `1.2.3.4/29`). Service addresses are typically put in the last `/16` from the container CIDR.',
      }),
    ),
    shieldedNodes: t.Optional(ShieldedNodesSchema),
    status: t.Optional(
      t.UnionEnum(
        [
          'STATUS_UNSPECIFIED',
          'PROVISIONING',
          'RUNNING',
          'RECONCILING',
          'STOPPING',
          'ERROR',
          'DEGRADED',
        ],
        { description: '[Output only] The current status of this cluster.', default: undefined },
      ),
    ),
    statusMessage: t.Optional(
      t.String({
        description:
          '[Output only] Deprecated. Use conditions instead. Additional information about the current status of this cluster, if available.',
        deprecated: true,
      }),
    ),
    subnetwork: t.Optional(
      t.String({
        description:
          'The name of the Google Compute Engine [subnetwork](https://cloud.google.com/compute/docs/subnetworks) to which the cluster is connected. On output this shows the subnetwork ID instead of the name.',
      }),
    ),
    tpuConfig: t.Optional(TpuConfigSchema),
    tpuIpv4CidrBlock: t.Optional(
      t.String({
        description:
          '[Output only] The IP address range of the Cloud TPUs in this cluster, in [CIDR](http://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing) notation (e.g. `1.2.3.4/29`).',
      }),
    ),
    verticalPodAutoscaling: t.Optional(VerticalPodAutoscalingSchema),
    workloadAltsConfig: t.Optional(WorkloadALTSConfigSchema),
    workloadCertificates: t.Optional(WorkloadCertificatesSchema),
    workloadIdentityConfig: t.Optional(WorkloadIdentityConfigSchema),
    zone: t.Optional(
      t.String({
        description:
          '[Output only] The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field is deprecated, use location instead.',
        deprecated: true,
      }),
    ),
  },
  { description: 'A Google Kubernetes Engine cluster.' },
)

export const IntraNodeVisibilityConfigSchema = t.Object(
  {
    enabled: t.Optional(
      t.Boolean({ description: 'Enables intra node visibility for this cluster.' }),
    ),
  },
  {
    description:
      'IntraNodeVisibilityConfig contains the desired config of the intra-node visibility on this cluster.',
  },
)

export const ILBSubsettingConfigSchema = t.Object(
  { enabled: t.Optional(t.Boolean({ description: 'Enables l4 ILB subsetting for this cluster' })) },
  {
    description:
      'ILBSubsettingConfig contains the desired config of L4 Internal LoadBalancer subsetting on this cluster.',
  },
)

export const ClusterUpdateSchema = t.Object(
  {
    additionalPodRangesConfig: t.Optional(AdditionalPodRangesConfigSchema),
    desiredAddonsConfig: t.Optional(AddonsConfigSchema),
    desiredAuthenticatorGroupsConfig: t.Optional(AuthenticatorGroupsConfigSchema),
    desiredAutopilotWorkloadPolicyConfig: t.Optional(WorkloadPolicyConfigSchema),
    desiredBinaryAuthorization: t.Optional(BinaryAuthorizationSchema),
    desiredClusterAutoscaling: t.Optional(ClusterAutoscalingSchema),
    desiredClusterTelemetry: t.Optional(ClusterTelemetrySchema),
    desiredCostManagementConfig: t.Optional(CostManagementConfigSchema),
    desiredDatabaseEncryption: t.Optional(DatabaseEncryptionSchema),
    desiredDatapathProvider: t.Optional(
      t.UnionEnum(['DATAPATH_PROVIDER_UNSPECIFIED', 'LEGACY_DATAPATH', 'ADVANCED_DATAPATH'], {
        description: 'The desired datapath provider for the cluster.',
        default: undefined,
      }),
    ),
    desiredDefaultSnatStatus: t.Optional(DefaultSnatStatusSchema),
    desiredDnsConfig: t.Optional(DNSConfigSchema),
    desiredEnableFqdnNetworkPolicy: t.Optional(
      t.Boolean({ description: 'Enable/Disable FQDN Network Policy for the cluster.' }),
    ),
    desiredEnablePrivateEndpoint: t.Optional(
      t.Boolean({ description: "Enable/Disable private endpoint for the cluster's master." }),
    ),
    desiredFleet: t.Optional(FleetSchema),
    desiredGatewayApiConfig: t.Optional(GatewayAPIConfigSchema),
    desiredGcfsConfig: t.Optional(GcfsConfigSchema),
    desiredHostMaintenancePolicy: t.Optional(HostMaintenancePolicySchema),
    desiredIdentityServiceConfig: t.Optional(IdentityServiceConfigSchema),
    desiredImageType: t.Optional(
      t.String({
        description:
          'The desired image type for the node pool. NOTE: Set the "desired_node_pool" field as well.',
      }),
    ),
    desiredInTransitEncryptionConfig: t.Optional(
      t.UnionEnum(
        [
          'IN_TRANSIT_ENCRYPTION_CONFIG_UNSPECIFIED',
          'IN_TRANSIT_ENCRYPTION_DISABLED',
          'IN_TRANSIT_ENCRYPTION_INTER_NODE_TRANSPARENT',
        ],
        { description: 'Specify the details of in-transit encryption.', default: undefined },
      ),
    ),
    desiredIntraNodeVisibilityConfig: t.Optional(IntraNodeVisibilityConfigSchema),
    desiredK8sBetaApis: t.Optional(K8sBetaAPIConfigSchema),
    desiredL4ilbSubsettingConfig: t.Optional(ILBSubsettingConfigSchema),
    desiredLocations: t.Optional(
      t.Array(t.String(), {
        description:
          "The desired list of Google Compute Engine [zones](https://cloud.google.com/compute/docs/zones#available) in which the cluster's nodes should be located. This list must always include the cluster's primary zone. Warning: changing cluster locations will update the locations of all node pools and will result in nodes being added and/or removed.",
      }),
    ),
    desiredLoggingConfig: t.Optional(LoggingConfigSchema),
    desiredLoggingService: t.Optional(
      t.String({
        description:
          'The logging service the cluster should use to write logs. Currently available options: * `logging.googleapis.com/kubernetes` - The Cloud Logging service with a Kubernetes-native resource model * `logging.googleapis.com` - The legacy Cloud Logging service (no longer available as of GKE 1.15). * `none` - no logs will be exported from the cluster. If left as an empty string,`logging.googleapis.com/kubernetes` will be used for GKE 1.14+ or `logging.googleapis.com` for earlier versions.',
      }),
    ),
    desiredMaster: t.Optional(MasterSchema),
    desiredMasterAuthorizedNetworksConfig: t.Optional(MasterAuthorizedNetworksConfigSchema),
    desiredMasterVersion: t.Optional(
      t.String({
        description:
          'The Kubernetes version to change the master to. The only valid value is the latest supported version. Users may specify either explicit versions offered by Kubernetes Engine or version aliases, which have the following behavior: - "latest": picks the highest valid Kubernetes version - "1.X": picks the highest valid patch+gke.N patch in the 1.X version - "1.X.Y": picks the highest valid gke.N patch in the 1.X.Y version - "1.X.Y-gke.N": picks an explicit Kubernetes version - "-": picks the default Kubernetes version',
      }),
    ),
    desiredMeshCertificates: t.Optional(MeshCertificatesSchema),
    desiredMonitoringConfig: t.Optional(MonitoringConfigSchema),
    desiredMonitoringService: t.Optional(
      t.String({
        description:
          'The monitoring service the cluster should use to write metrics. Currently available options: * "monitoring.googleapis.com/kubernetes" - The Cloud Monitoring service with a Kubernetes-native resource model * `monitoring.googleapis.com` - The legacy Cloud Monitoring service (no longer available as of GKE 1.15). * `none` - No metrics will be exported from the cluster. If left as an empty string,`monitoring.googleapis.com/kubernetes` will be used for GKE 1.14+ or `monitoring.googleapis.com` for earlier versions.',
      }),
    ),
    desiredNetworkPerformanceConfig: t.Optional(ClusterNetworkPerformanceConfigSchema),
    desiredNodePoolAutoConfigNetworkTags: t.Optional(NetworkTagsSchema),
    desiredNodePoolAutoConfigResourceManagerTags: t.Optional(ResourceManagerTagsSchema),
    desiredNodePoolAutoscaling: t.Optional(NodePoolAutoscalingSchema),
    desiredNodePoolId: t.Optional(
      t.String({
        description:
          'The node pool to be upgraded. This field is mandatory if "desired_node_version", "desired_image_family", "desired_node_pool_autoscaling", or "desired_workload_metadata_config" is specified and there is more than one node pool on the cluster.',
      }),
    ),
    desiredNodePoolLoggingConfig: t.Optional(NodePoolLoggingConfigSchema),
    desiredNodeVersion: t.Optional(
      t.String({
        description:
          'The Kubernetes version to change the nodes to (typically an upgrade). Users may specify either explicit versions offered by Kubernetes Engine or version aliases, which have the following behavior: - "latest": picks the highest valid Kubernetes version - "1.X": picks the highest valid patch+gke.N patch in the 1.X version - "1.X.Y": picks the highest valid gke.N patch in the 1.X.Y version - "1.X.Y-gke.N": picks an explicit Kubernetes version - "-": picks the Kubernetes master version',
      }),
    ),
    desiredNotificationConfig: t.Optional(NotificationConfigSchema),
    desiredParentProductConfig: t.Optional(ParentProductConfigSchema),
    desiredPodSecurityPolicyConfig: t.Optional(PodSecurityPolicyConfigSchema),
    desiredPrivateClusterConfig: t.Optional(PrivateClusterConfigSchema),
    desiredPrivateIpv6GoogleAccess: t.Optional(
      t.UnionEnum(
        [
          'PRIVATE_IPV6_GOOGLE_ACCESS_UNSPECIFIED',
          'PRIVATE_IPV6_GOOGLE_ACCESS_DISABLED',
          'PRIVATE_IPV6_GOOGLE_ACCESS_TO_GOOGLE',
          'PRIVATE_IPV6_GOOGLE_ACCESS_BIDIRECTIONAL',
        ],
        {
          description: 'The desired state of IPv6 connectivity to Google Services.',
          default: undefined,
        },
      ),
    ),
    desiredProtectConfig: t.Optional(ProtectConfigSchema),
    desiredReleaseChannel: t.Optional(ReleaseChannelSchema),
    desiredResourceUsageExportConfig: t.Optional(ResourceUsageExportConfigSchema),
    desiredSecurityPostureConfig: t.Optional(SecurityPostureConfigSchema),
    desiredServiceExternalIpsConfig: t.Optional(ServiceExternalIPsConfigSchema),
    desiredShieldedNodes: t.Optional(ShieldedNodesSchema),
    desiredStackType: t.Optional(
      t.UnionEnum(['STACK_TYPE_UNSPECIFIED', 'IPV4', 'IPV4_IPV6'], {
        description:
          'The desired stack type of the cluster. If a stack type is provided and does not match the current stack type of the cluster, update will attempt to change the stack type to the new type.',
        default: undefined,
      }),
    ),
    desiredTpuConfig: t.Optional(TpuConfigSchema),
    desiredVerticalPodAutoscaling: t.Optional(VerticalPodAutoscalingSchema),
    desiredWorkloadAltsConfig: t.Optional(WorkloadALTSConfigSchema),
    desiredWorkloadCertificates: t.Optional(WorkloadCertificatesSchema),
    desiredWorkloadIdentityConfig: t.Optional(WorkloadIdentityConfigSchema),
    enableK8sBetaApis: t.Optional(K8sBetaAPIConfigSchema),
    etag: t.Optional(
      t.String({
        description:
          'The current etag of the cluster. If an etag is provided and does not match the current etag of the cluster, update will be blocked and an ABORTED error will be returned.',
      }),
    ),
    removedAdditionalPodRangesConfig: t.Optional(AdditionalPodRangesConfigSchema),
  },
  {
    description:
      'ClusterUpdate describes an update to the cluster. Exactly one update can be applied to a cluster with each request, so at most one field can be provided.',
  },
)

export const CompleteIPRotationRequestSchema = t.Object(
  {
    clusterId: t.Optional(
      t.String({
        description:
          'Required. Deprecated. The name of the cluster. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The name (project, location, cluster name) of the cluster to complete IP rotation. Specified in the format `projects/*/locations/*/clusters/*`.',
      }),
    ),
    projectId: t.Optional(
      t.String({
        description:
          'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
    zone: t.Optional(
      t.String({
        description:
          'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
  },
  { description: 'CompleteIPRotationRequest moves the cluster master back into single-IP mode.' },
)

export const CompleteNodePoolUpgradeRequestSchema = t.Object(
  {},
  {
    description:
      'CompleteNodePoolUpgradeRequest sets the name of target node pool to complete upgrade.',
  },
)

export const CreateClusterRequestSchema = t.Object(
  {
    cluster: t.Optional(ClusterSchema),
    parent: t.Optional(
      t.String({
        description:
          'The parent (project and location) where the cluster will be created. Specified in the format `projects/*/locations/*`.',
      }),
    ),
    projectId: t.Optional(
      t.String({
        description:
          'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the parent field.',
        deprecated: true,
      }),
    ),
    zone: t.Optional(
      t.String({
        description:
          'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the parent field.',
        deprecated: true,
      }),
    ),
  },
  { description: 'CreateClusterRequest creates a cluster.' },
)

export const CreateNodePoolRequestSchema = t.Object(
  {
    clusterId: t.Optional(
      t.String({
        description:
          'Required. Deprecated. The name of the cluster. This field has been deprecated and replaced by the parent field.',
        deprecated: true,
      }),
    ),
    nodePool: t.Optional(NodePoolSchema),
    parent: t.Optional(
      t.String({
        description:
          'The parent (project, location, cluster name) where the node pool will be created. Specified in the format `projects/*/locations/*/clusters/*`.',
      }),
    ),
    projectId: t.Optional(
      t.String({
        description:
          'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the parent field.',
        deprecated: true,
      }),
    ),
    zone: t.Optional(
      t.String({
        description:
          'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the parent field.',
        deprecated: true,
      }),
    ),
  },
  { description: 'CreateNodePoolRequest creates a node pool for a cluster.' },
)

export const DateSchema = t.Object(
  {
    day: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
      }),
    ),
    month: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
      }),
    ),
    year: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
      }),
    ),
  },
  {
    description:
      'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
  },
)

export const EmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export const HttpCacheControlResponseHeaderSchema = t.Object(
  {
    age: t.Optional(
      t.String({
        description: '14.6 response cache age, in seconds since the response is generated',
      }),
    ),
    directive: t.Optional(t.String({ description: '14.9 request and response directives' })),
    expires: t.Optional(
      t.String({ description: '14.21 response cache expires, in RFC 1123 date format' }),
    ),
  },
  { description: 'RFC-2616: cache control support' },
)

export const JwkSchema = t.Object(
  {
    alg: t.Optional(t.String({ description: 'Algorithm.' })),
    crv: t.Optional(t.String({ description: 'Used for ECDSA keys.' })),
    e: t.Optional(t.String({ description: 'Used for RSA keys.' })),
    kid: t.Optional(t.String({ description: 'Key ID.' })),
    kty: t.Optional(t.String({ description: 'Key Type.' })),
    n: t.Optional(t.String({ description: 'Used for RSA keys.' })),
    use: t.Optional(t.String({ description: 'Permitted uses for the public keys.' })),
    x: t.Optional(t.String({ description: 'Used for ECDSA keys.' })),
    y: t.Optional(t.String({ description: 'Used for ECDSA keys.' })),
  },
  { description: 'Jwk is a JSON Web Key as specified in RFC 7517' },
)

export const GetJSONWebKeysResponseSchema = t.Object(
  {
    cacheHeader: t.Optional(HttpCacheControlResponseHeaderSchema),
    keys: t.Optional(
      t.Array(JwkSchema, {
        description: 'The public component of the keys used by the cluster to sign token requests.',
      }),
    ),
  },
  { description: 'GetJSONWebKeysResponse is a valid JSON Web Key Set as specififed in rfc 7517' },
)

export const GetOpenIDConfigResponseSchema = t.Object(
  {
    cacheHeader: t.Optional(HttpCacheControlResponseHeaderSchema),
    claims_supported: t.Optional(t.Array(t.String(), { description: 'Supported claims.' })),
    grant_types: t.Optional(t.Array(t.String(), { description: 'Supported grant types.' })),
    id_token_signing_alg_values_supported: t.Optional(
      t.Array(t.String(), { description: 'supported ID Token signing Algorithms.' }),
    ),
    issuer: t.Optional(t.String({ description: 'OIDC Issuer.' })),
    jwks_uri: t.Optional(t.String({ description: 'JSON Web Key uri.' })),
    response_types_supported: t.Optional(
      t.Array(t.String(), { description: 'Supported response types.' }),
    ),
    subject_types_supported: t.Optional(
      t.Array(t.String(), { description: 'Supported subject types.' }),
    ),
  },
  {
    description:
      'GetOpenIDConfigResponse is an OIDC discovery document for the cluster. See the OpenID Connect Discovery 1.0 specification for details.',
  },
)

export const ListClustersResponseSchema = t.Object(
  {
    clusters: t.Optional(
      t.Array(ClusterSchema, {
        description: 'A list of clusters in the project in the specified zone, or across all ones.',
      }),
    ),
    missingZones: t.Optional(
      t.Array(t.String(), {
        description:
          'If any zones are listed here, the list of clusters returned may be missing those zones.',
      }),
    ),
  },
  { description: 'ListClustersResponse is the result of ListClustersRequest.' },
)

export const LocationSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'Contains the name of the resource requested. Specified in the format `projects/*/locations/*`.',
      }),
    ),
    recommended: t.Optional(
      t.Boolean({ description: 'Whether the location is recommended for GKE cluster scheduling.' }),
    ),
    type: t.Optional(
      t.UnionEnum(['LOCATION_TYPE_UNSPECIFIED', 'ZONE', 'REGION'], {
        description: 'Contains the type of location this Location is for. Regional or Zonal.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Location returns the location name, and if the location is recommended for GKE cluster scheduling.',
  },
)

export const ListLocationsResponseSchema = t.Object(
  {
    locations: t.Optional(
      t.Array(LocationSchema, { description: 'A full list of GKE locations.' }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'Only return ListLocationsResponse that occur after the page_token. This value should be populated from the ListLocationsResponse.next_page_token if that response token was set (which happens when listing more Locations than fit in a single ListLocationsResponse).',
      }),
    ),
  },
  {
    description:
      'ListLocationsResponse returns the list of all GKE locations and their recommendation state.',
  },
)

export const ListNodePoolsResponseSchema = t.Object(
  {
    nodePools: t.Optional(
      t.Array(NodePoolSchema, { description: 'A list of node pools for a cluster.' }),
    ),
  },
  { description: 'ListNodePoolsResponse is the result of ListNodePoolsRequest.' },
)

export const StatusSchema = t.Object(
  {
    code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: t.Optional(
      t.Array(t.Record(t.String(), t.Unknown()), {
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      }),
    ),
    message: t.Optional(
      t.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export const MetricSchema = t.Object(
  {
    doubleValue: t.Optional(
      t.Number({ format: 'double', description: 'For metrics with floating point value.' }),
    ),
    intValue: t.Optional(t.String({ description: 'For metrics with integer value.' })),
    name: t.Optional(
      t.String({ description: 'Required. Metric name, e.g., "nodes total", "percent done".' }),
    ),
    stringValue: t.Optional(
      t.String({ description: 'For metrics with custom values (ratios, visual progress, etc.).' }),
    ),
  },
  { description: 'Progress metric is (string, int|float|string) pair.' },
)

export const OperationProgressSchema = t.Recursive((Self) =>
  t.Object(
    {
      metrics: t.Optional(
        t.Array(MetricSchema, {
          description:
            'Progress metric bundle, for example: metrics: [{name: "nodes done", int_value: 15}, {name: "nodes total", int_value: 32}] or metrics: [{name: "progress", double_value: 0.56}, {name: "progress scale", double_value: 1.0}]',
        }),
      ),
      name: t.Optional(
        t.String({
          description:
            'A non-parameterized string describing an operation stage. Unset for single-stage operations.',
        }),
      ),
      stages: t.Optional(t.Array(Self, { description: 'Substages of an operation or a stage.' })),
      status: t.Optional(
        t.UnionEnum(['STATUS_UNSPECIFIED', 'PENDING', 'RUNNING', 'DONE', 'ABORTING'], {
          description: 'Status of an operation stage. Unset for single-stage operations.',
          default: undefined,
        }),
      ),
    },
    { description: 'Information about operation (or operation stage) progress.' },
  ),
)

export const OperationSchema = t.Object(
  {
    clusterConditions: t.Optional(
      t.Array(StatusConditionSchema, {
        description:
          'Which conditions caused the current cluster state. Deprecated. Use field error instead.',
        deprecated: true,
      }),
    ),
    detail: t.Optional(t.String({ description: 'Detailed operation progress, if available.' })),
    endTime: t.Optional(
      t.String({
        description:
          '[Output only] The time the operation completed, in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.',
      }),
    ),
    error: t.Optional(StatusSchema),
    location: t.Optional(
      t.String({
        description:
          '[Output only] The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/regions-zones/regions-zones#available) or [region](https://cloud.google.com/compute/docs/regions-zones/regions-zones#available) in which the cluster resides.',
      }),
    ),
    name: t.Optional(t.String({ description: 'The server-assigned ID for the operation.' })),
    nodepoolConditions: t.Optional(
      t.Array(StatusConditionSchema, {
        description:
          'Which conditions caused the current node pool state. Deprecated. Use field error instead.',
        deprecated: true,
      }),
    ),
    operationType: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'The operation type.', default: undefined },
      ),
    ),
    progress: t.ReadonlyOptional(OperationProgressSchema),
    selfLink: t.Optional(
      t.String({
        description:
          'Server-defined URI for the operation. Example: `https://container.googleapis.com/v1alpha1/projects/123/locations/us-central1/operations/operation-123`.',
      }),
    ),
    startTime: t.Optional(
      t.String({
        description:
          '[Output only] The time the operation started, in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['STATUS_UNSPECIFIED', 'PENDING', 'RUNNING', 'DONE', 'ABORTING'], {
        description: 'The current status of the operation.',
        default: undefined,
      }),
    ),
    statusMessage: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. If an error has occurred, a textual description of the error. Deprecated. Use field error instead.',
        readOnly: true,
        deprecated: true,
      }),
    ),
    targetLink: t.Optional(
      t.String({
        description:
          'Server-defined URI for the target of the operation. The format of this is a URI to the resource being modified (such as a cluster, node pool, or node). For node pool repairs, there may be multiple nodes being repaired, but only one will be the target. Examples: - ## `https://container.googleapis.com/v1/projects/123/locations/us-central1/clusters/my-cluster` ## `https://container.googleapis.com/v1/projects/123/zones/us-central1-c/clusters/my-cluster/nodePools/my-np` `https://container.googleapis.com/v1/projects/123/zones/us-central1-c/clusters/my-cluster/nodePools/my-np/node/my-node`',
      }),
    ),
    zone: t.Optional(
      t.String({
        description:
          'The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the operation is taking place. This field is deprecated, use location instead.',
        deprecated: true,
      }),
    ),
  },
  {
    description:
      'This operation resource represents operations that may have happened or are happening on the cluster. All fields are output only.',
  },
)

export const ListOperationsResponseSchema = t.Object(
  {
    missingZones: t.Optional(
      t.Array(t.String(), {
        description:
          'If any zones are listed here, the list of operations returned may be missing the operations from those zones.',
      }),
    ),
    operations: t.Optional(
      t.Array(OperationSchema, {
        description: 'A list of operations in the project in the specified zone.',
      }),
    ),
  },
  { description: 'ListOperationsResponse is the result of ListOperationsRequest.' },
)

export const UsableSubnetworkSecondaryRangeSchema = t.Object(
  {
    ipCidrRange: t.Optional(
      t.String({
        description: 'The range of IP addresses belonging to this subnetwork secondary range.',
      }),
    ),
    rangeName: t.Optional(
      t.String({
        description:
          'The name associated with this subnetwork secondary range, used when adding an alias IP range to a VM instance.',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(
        ['UNKNOWN', 'UNUSED', 'IN_USE_SERVICE', 'IN_USE_SHAREABLE_POD', 'IN_USE_MANAGED_POD'],
        {
          description: 'This field is to determine the status of the secondary range programmably.',
          default: undefined,
        },
      ),
    ),
  },
  { description: 'Secondary IP range of a usable subnetwork.' },
)

export const UsableSubnetworkSchema = t.Object(
  {
    ipCidrRange: t.Optional(
      t.String({
        description: 'The range of internal addresses that are owned by this subnetwork.',
      }),
    ),
    network: t.Optional(
      t.String({
        description: 'Network Name. Example: projects/my-project/global/networks/my-network',
      }),
    ),
    secondaryIpRanges: t.Optional(
      t.Array(UsableSubnetworkSecondaryRangeSchema, { description: 'Secondary IP ranges.' }),
    ),
    statusMessage: t.Optional(
      t.String({
        description:
          'A human readable status message representing the reasons for cases where the caller cannot use the secondary ranges under the subnet. For example if the secondary_ip_ranges is empty due to a permission issue, an insufficient permission message will be given by status_message.',
      }),
    ),
    subnetwork: t.Optional(
      t.String({
        description:
          'Subnetwork Name. Example: projects/my-project/regions/us-central1/subnetworks/my-subnet',
      }),
    ),
  },
  {
    description:
      'UsableSubnetwork resource returns the subnetwork name, its associated network and the primary CIDR range.',
  },
)

export const ListUsableSubnetworksResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'This token allows you to get the next page of results for list requests. If the number of results is larger than `page_size`, use the `next_page_token` as a value for the query parameter `page_token` in the next request. The value will become empty when there are no more pages.',
      }),
    ),
    subnetworks: t.Optional(
      t.Array(UsableSubnetworkSchema, {
        description: 'A list of usable subnetworks in the specified network project.',
      }),
    ),
  },
  { description: 'ListUsableSubnetworksResponse is the response of ListUsableSubnetworksRequest.' },
)

export const NodeLabelsSchema = t.Object(
  {
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'Map of node label keys and node label values.',
      }),
    ),
  },
  {
    description:
      'Collection of node-level [Kubernetes labels](https://kubernetes.io/docs/concepts/overview/working-with-objects/labels).',
  },
)

export const NodeTaintsSchema = t.Object(
  { taints: t.Optional(t.Array(NodeTaintSchema, { description: 'List of node taints.' })) },
  {
    description:
      'Collection of Kubernetes [node taints](https://kubernetes.io/docs/concepts/configuration/taint-and-toleration).',
  },
)

export const ReleaseChannelConfigSchema = t.Object(
  {
    availableVersions: t.Optional(
      t.Array(AvailableVersionSchema, {
        description:
          'Deprecated. This field has been deprecated and replaced with the valid_versions field.',
        deprecated: true,
      }),
    ),
    channel: t.Optional(
      t.UnionEnum(['UNSPECIFIED', 'RAPID', 'REGULAR', 'STABLE'], {
        description: 'The release channel this configuration applies to.',
        default: undefined,
      }),
    ),
    defaultVersion: t.Optional(
      t.String({ description: 'The default version for newly created clusters on the channel.' }),
    ),
    validVersions: t.Optional(
      t.Array(t.String(), { description: 'List of valid versions for the channel.' }),
    ),
  },
  { description: 'ReleaseChannelConfig exposes configuration for a release channel.' },
)

export const ResourceLabelsSchema = t.Object(
  {
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'Map of node label keys and node label values.',
      }),
    ),
  },
  {
    description:
      'Collection of [GCP labels](https://cloud.google.com/resource-manager/docs/creating-managing-labels).',
  },
)

export const RollbackNodePoolUpgradeRequestSchema = t.Object(
  {
    clusterId: t.Optional(
      t.String({
        description:
          'Required. Deprecated. The name of the cluster to rollback. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The name (project, location, cluster, node pool id) of the node poll to rollback upgrade. Specified in the format `projects/*/locations/*/clusters/*/nodePools/*`.',
      }),
    ),
    nodePoolId: t.Optional(
      t.String({
        description:
          'Required. Deprecated. The name of the node pool to rollback. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
    projectId: t.Optional(
      t.String({
        description:
          'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
    respectPdb: t.Optional(
      t.Boolean({
        description:
          'Option for rollback to ignore the PodDisruptionBudget. Default value is false.',
      }),
    ),
    zone: t.Optional(
      t.String({
        description:
          'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
  },
  {
    description:
      'RollbackNodePoolUpgradeRequest rollbacks the previously Aborted or Failed NodePool upgrade. This will be an no-op if the last upgrade successfully completed.',
  },
)

export const SecurityBulletinEventSchema = t.Object(
  {
    affectedSupportedMinors: t.Optional(
      t.Array(t.String(), {
        description: 'The GKE minor versions affected by this vulnerability.',
      }),
    ),
    briefDescription: t.Optional(
      t.String({
        description:
          'A brief description of the bulletin. See the bulletin pointed to by the bulletin_uri field for an expanded description.',
      }),
    ),
    bulletinId: t.Optional(
      t.String({ description: 'The ID of the bulletin corresponding to the vulnerability.' }),
    ),
    bulletinUri: t.Optional(
      t.String({
        description: 'The URI link to the bulletin on the website for more information.',
      }),
    ),
    cveIds: t.Optional(
      t.Array(t.String(), { description: 'The CVEs associated with this bulletin.' }),
    ),
    manualStepsRequired: t.Optional(
      t.Boolean({
        description:
          'If this field is specified, it means there are manual steps that the user must take to make their clusters safe.',
      }),
    ),
    patchedVersions: t.Optional(
      t.Array(t.String(), { description: 'The GKE versions where this vulnerability is patched.' }),
    ),
    resourceTypeAffected: t.Optional(
      t.String({
        description:
          'The resource type (node/control plane) that has the vulnerability. Multiple notifications (1 notification per resource type) will be sent for a vulnerability that affects > 1 resource type.',
      }),
    ),
    severity: t.Optional(
      t.String({ description: 'The severity of this bulletin as it relates to GKE.' }),
    ),
    suggestedUpgradeTarget: t.Optional(
      t.String({
        description:
          "This represents a version selected from the patched_versions field that the cluster receiving this notification should most likely want to upgrade to based on its current version. Note that if this notification is being received by a given cluster, it means that this version is currently available as an upgrade target in that cluster's location.",
      }),
    ),
  },
  {
    description:
      'SecurityBulletinEvent is a notification sent to customers when a security bulletin has been posted that they are vulnerable to.',
  },
)

export const WindowsVersionSchema = t.Object(
  {
    imageType: t.Optional(t.String({ description: 'Windows server image type' })),
    osVersion: t.Optional(t.String({ description: 'Windows server build number' })),
    supportEndDate: t.Optional(DateSchema),
  },
  { description: 'Windows server version.' },
)

export const WindowsVersionsSchema = t.Object(
  {
    windowsVersions: t.Optional(
      t.Array(WindowsVersionSchema, { description: 'List of Windows server versions.' }),
    ),
  },
  { description: 'Windows server versions.' },
)

export const ServerConfigSchema = t.Object(
  {
    channels: t.Optional(
      t.Array(ReleaseChannelConfigSchema, {
        description: 'List of release channel configurations.',
      }),
    ),
    defaultClusterVersion: t.Optional(
      t.String({ description: 'Version of Kubernetes the service deploys by default.' }),
    ),
    defaultImageType: t.Optional(t.String({ description: 'Default image type.' })),
    validImageTypes: t.Optional(t.Array(t.String(), { description: 'List of valid image types.' })),
    validMasterVersions: t.Optional(
      t.Array(t.String(), { description: 'List of valid master versions, in descending order.' }),
    ),
    validNodeVersions: t.Optional(
      t.Array(t.String(), {
        description: 'List of valid node upgrade target versions, in descending order.',
      }),
    ),
    windowsVersionMaps: t.Optional(
      t.Record(t.String(), WindowsVersionsSchema, {
        description: 'Maps of Kubernetes version and supported Windows server versions.',
      }),
    ),
  },
  { description: 'Kubernetes Engine service configuration.' },
)

export const SetAddonsConfigRequestSchema = t.Object(
  {
    addonsConfig: t.Optional(AddonsConfigSchema),
    clusterId: t.Optional(
      t.String({
        description:
          'Required. Deprecated. The name of the cluster to upgrade. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The name (project, location, cluster) of the cluster to set addons. Specified in the format `projects/*/locations/*/clusters/*`.',
      }),
    ),
    projectId: t.Optional(
      t.String({
        description:
          'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
    zone: t.Optional(
      t.String({
        description:
          'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
  },
  { description: 'SetAddonsRequest sets the addons associated with the cluster.' },
)

export const SetLabelsRequestSchema = t.Object(
  {
    clusterId: t.Optional(
      t.String({
        description:
          'Required. Deprecated. The name of the cluster. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
    labelFingerprint: t.Optional(
      t.String({
        description:
          'Required. The fingerprint of the previous set of labels for this resource, used to detect conflicts. The fingerprint is initially generated by Kubernetes Engine and changes after every request to modify or update labels. You must always provide an up-to-date fingerprint hash when updating or changing labels. Make a `get()` request to the resource to get the latest fingerprint.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The name (project, location, cluster name) of the cluster to set labels. Specified in the format `projects/*/locations/*/clusters/*`.',
      }),
    ),
    projectId: t.Optional(
      t.String({
        description:
          'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
    resourceLabels: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'Required. The labels to set for that cluster.',
      }),
    ),
    zone: t.Optional(
      t.String({
        description:
          'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
  },
  {
    description:
      'SetLabelsRequest sets the Google Cloud Platform labels on a Google Container Engine cluster, which will in turn set them for Google Compute Engine resources used by that cluster',
  },
)

export const SetLegacyAbacRequestSchema = t.Object(
  {
    clusterId: t.Optional(
      t.String({
        description:
          'Required. Deprecated. The name of the cluster to update. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
    enabled: t.Optional(
      t.Boolean({
        description: 'Required. Whether ABAC authorization will be enabled in the cluster.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The name (project, location, cluster name) of the cluster to set legacy abac. Specified in the format `projects/*/locations/*/clusters/*`.',
      }),
    ),
    projectId: t.Optional(
      t.String({
        description:
          'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
    zone: t.Optional(
      t.String({
        description:
          'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
  },
  {
    description:
      'SetLegacyAbacRequest enables or disables the ABAC authorization mechanism for a cluster.',
  },
)

export const SetLocationsRequestSchema = t.Object(
  {
    clusterId: t.Optional(
      t.String({
        description:
          'Required. Deprecated. The name of the cluster to upgrade. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
    locations: t.Optional(
      t.Array(t.String(), {
        description:
          "Required. The desired list of Google Compute Engine [zones](https://cloud.google.com/compute/docs/zones#available) in which the cluster's nodes should be located. Changing the locations a cluster is in will result in nodes being either created or removed from the cluster, depending on whether locations are being added or removed. This list must always include the cluster's primary zone.",
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The name (project, location, cluster) of the cluster to set locations. Specified in the format `projects/*/locations/*/clusters/*`.',
      }),
    ),
    projectId: t.Optional(
      t.String({
        description:
          'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
    zone: t.Optional(
      t.String({
        description:
          'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
  },
  { description: 'SetLocationsRequest sets the locations of the cluster.' },
)

export const SetLoggingServiceRequestSchema = t.Object(
  {
    clusterId: t.Optional(
      t.String({
        description:
          'Required. Deprecated. The name of the cluster to upgrade. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
    loggingService: t.Optional(
      t.String({
        description:
          'Required. The logging service the cluster should use to write logs. Currently available options: * `logging.googleapis.com/kubernetes` - The Cloud Logging service with a Kubernetes-native resource model * `logging.googleapis.com` - The legacy Cloud Logging service (no longer available as of GKE 1.15). * `none` - no logs will be exported from the cluster. If left as an empty string,`logging.googleapis.com/kubernetes` will be used for GKE 1.14+ or `logging.googleapis.com` for earlier versions.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The name (project, location, cluster) of the cluster to set logging. Specified in the format `projects/*/locations/*/clusters/*`.',
      }),
    ),
    projectId: t.Optional(
      t.String({
        description:
          'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
    zone: t.Optional(
      t.String({
        description:
          'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
  },
  { description: 'SetLoggingServiceRequest sets the logging service of a cluster.' },
)

export const SetMaintenancePolicyRequestSchema = t.Object(
  {
    clusterId: t.Optional(
      t.String({ description: 'Required. The name of the cluster to update.' }),
    ),
    maintenancePolicy: t.Optional(MaintenancePolicySchema),
    name: t.Optional(
      t.String({
        description:
          'The name (project, location, cluster name) of the cluster to set maintenance policy. Specified in the format `projects/*/locations/*/clusters/*`.',
      }),
    ),
    projectId: t.Optional(
      t.String({
        description:
          'Required. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects).',
      }),
    ),
    zone: t.Optional(
      t.String({
        description:
          'Required. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides.',
      }),
    ),
  },
  { description: 'SetMaintenancePolicyRequest sets the maintenance policy for a cluster.' },
)

export const SetMasterAuthRequestSchema = t.Object(
  {
    action: t.Optional(
      t.UnionEnum(['UNKNOWN', 'SET_PASSWORD', 'GENERATE_PASSWORD', 'SET_USERNAME'], {
        description: 'Required. The exact form of action to be taken on the master auth.',
        default: undefined,
      }),
    ),
    clusterId: t.Optional(
      t.String({
        description:
          'Required. Deprecated. The name of the cluster to upgrade. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The name (project, location, cluster) of the cluster to set auth. Specified in the format `projects/*/locations/*/clusters/*`.',
      }),
    ),
    projectId: t.Optional(
      t.String({
        description:
          'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
    update: t.Optional(MasterAuthSchema),
    zone: t.Optional(
      t.String({
        description:
          'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
  },
  { description: 'SetMasterAuthRequest updates the admin password of a cluster.' },
)

export const SetMonitoringServiceRequestSchema = t.Object(
  {
    clusterId: t.Optional(
      t.String({
        description:
          'Required. Deprecated. The name of the cluster to upgrade. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
    monitoringService: t.Optional(
      t.String({
        description:
          'Required. The monitoring service the cluster should use to write metrics. Currently available options: * "monitoring.googleapis.com/kubernetes" - The Cloud Monitoring service with a Kubernetes-native resource model * `monitoring.googleapis.com` - The legacy Cloud Monitoring service (no longer available as of GKE 1.15). * `none` - No metrics will be exported from the cluster. If left as an empty string,`monitoring.googleapis.com/kubernetes` will be used for GKE 1.14+ or `monitoring.googleapis.com` for earlier versions.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The name (project, location, cluster) of the cluster to set monitoring. Specified in the format `projects/*/locations/*/clusters/*`.',
      }),
    ),
    projectId: t.Optional(
      t.String({
        description:
          'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
    zone: t.Optional(
      t.String({
        description:
          'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
  },
  { description: 'SetMonitoringServiceRequest sets the monitoring service of a cluster.' },
)

export const SetNetworkPolicyRequestSchema = t.Object(
  {
    clusterId: t.Optional(
      t.String({
        description:
          'Required. Deprecated. The name of the cluster. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The name (project, location, cluster name) of the cluster to set networking policy. Specified in the format `projects/*/locations/*/clusters/*`.',
      }),
    ),
    networkPolicy: t.Optional(NetworkPolicySchema),
    projectId: t.Optional(
      t.String({
        description:
          'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
    zone: t.Optional(
      t.String({
        description:
          'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
  },
  { description: 'SetNetworkPolicyRequest enables/disables network policy for a cluster.' },
)

export const SetNodePoolAutoscalingRequestSchema = t.Object(
  {
    autoscaling: t.Optional(NodePoolAutoscalingSchema),
    clusterId: t.Optional(
      t.String({
        description:
          'Required. Deprecated. The name of the cluster to upgrade. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The name (project, location, cluster, node pool) of the node pool to set autoscaler settings. Specified in the format `projects/*/locations/*/clusters/*/nodePools/*`.',
      }),
    ),
    nodePoolId: t.Optional(
      t.String({
        description:
          'Required. Deprecated. The name of the node pool to upgrade. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
    projectId: t.Optional(
      t.String({
        description:
          'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
    zone: t.Optional(
      t.String({
        description:
          'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
  },
  { description: 'SetNodePoolAutoscalingRequest sets the autoscaler settings of a node pool.' },
)

export const SetNodePoolManagementRequestSchema = t.Object(
  {
    clusterId: t.Optional(
      t.String({
        description:
          'Required. Deprecated. The name of the cluster to update. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
    management: t.Optional(NodeManagementSchema),
    name: t.Optional(
      t.String({
        description:
          'The name (project, location, cluster, node pool id) of the node pool to set management properties. Specified in the format `projects/*/locations/*/clusters/*/nodePools/*`.',
      }),
    ),
    nodePoolId: t.Optional(
      t.String({
        description:
          'Required. Deprecated. The name of the node pool to update. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
    projectId: t.Optional(
      t.String({
        description:
          'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
    zone: t.Optional(
      t.String({
        description:
          'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
  },
  {
    description: 'SetNodePoolManagementRequest sets the node management properties of a node pool.',
  },
)

export const SetNodePoolSizeRequestSchema = t.Object(
  {
    clusterId: t.Optional(
      t.String({
        description:
          'Required. Deprecated. The name of the cluster to update. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The name (project, location, cluster, node pool id) of the node pool to set size. Specified in the format `projects/*/locations/*/clusters/*/nodePools/*`.',
      }),
    ),
    nodeCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Required. The desired node count for the pool.',
      }),
    ),
    nodePoolId: t.Optional(
      t.String({
        description:
          'Required. Deprecated. The name of the node pool to update. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
    projectId: t.Optional(
      t.String({
        description:
          'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
    zone: t.Optional(
      t.String({
        description:
          'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
  },
  { description: 'SetNodePoolSizeRequest sets the size of a node pool.' },
)

export const StartIPRotationRequestSchema = t.Object(
  {
    clusterId: t.Optional(
      t.String({
        description:
          'Required. Deprecated. The name of the cluster. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The name (project, location, cluster name) of the cluster to start IP rotation. Specified in the format `projects/*/locations/*/clusters/*`.',
      }),
    ),
    projectId: t.Optional(
      t.String({
        description:
          'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
    rotateCredentials: t.Optional(
      t.Boolean({ description: 'Whether to rotate credentials during IP rotation.' }),
    ),
    zone: t.Optional(
      t.String({
        description:
          'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
  },
  {
    description:
      'StartIPRotationRequest creates a new IP for the cluster and then performs a node upgrade on each node pool to point to the new IP.',
  },
)

export const UpdateClusterRequestSchema = t.Object(
  {
    clusterId: t.Optional(
      t.String({
        description:
          'Required. Deprecated. The name of the cluster to upgrade. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The name (project, location, cluster) of the cluster to update. Specified in the format `projects/*/locations/*/clusters/*`.',
      }),
    ),
    projectId: t.Optional(
      t.String({
        description:
          'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
    update: t.Optional(ClusterUpdateSchema),
    zone: t.Optional(
      t.String({
        description:
          'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
  },
  { description: 'UpdateClusterRequest updates the settings of a cluster.' },
)

export const UpdateMasterRequestSchema = t.Object(
  {
    clusterId: t.Optional(
      t.String({
        description:
          'Required. Deprecated. The name of the cluster to upgrade. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
    masterVersion: t.Optional(
      t.String({
        description:
          'Required. The Kubernetes version to change the master to. Users may specify either explicit versions offered by Kubernetes Engine or version aliases, which have the following behavior: - "latest": picks the highest valid Kubernetes version - "1.X": picks the highest valid patch+gke.N patch in the 1.X version - "1.X.Y": picks the highest valid gke.N patch in the 1.X.Y version - "1.X.Y-gke.N": picks an explicit Kubernetes version - "-": picks the default Kubernetes version',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The name (project, location, cluster) of the cluster to update. Specified in the format `projects/*/locations/*/clusters/*`.',
      }),
    ),
    projectId: t.Optional(
      t.String({
        description:
          'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
    zone: t.Optional(
      t.String({
        description:
          'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
  },
  { description: 'UpdateMasterRequest updates the master of the cluster.' },
)

export const UpdateNodePoolRequestSchema = t.Object(
  {
    clusterId: t.Optional(
      t.String({
        description:
          'Required. Deprecated. The name of the cluster to upgrade. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
    confidentialNodes: t.Optional(ConfidentialNodesSchema),
    diskSizeGb: t.Optional(
      t.String({
        description:
          'Optional. The desired disk size for nodes in the node pool. Initiates an upgrade operation that migrates the nodes in the node pool to the specified disk size.',
      }),
    ),
    diskType: t.Optional(
      t.String({
        description:
          'Optional. The desired disk type for nodes in the node pool. Initiates an upgrade operation that migrates the nodes in the node pool to the specified disk type.',
      }),
    ),
    etag: t.Optional(
      t.String({
        description:
          'The current etag of the node pool. If an etag is provided and does not match the current etag of the node pool, update will be blocked and an ABORTED error will be returned.',
      }),
    ),
    fastSocket: t.Optional(FastSocketSchema),
    gcfsConfig: t.Optional(GcfsConfigSchema),
    gvnic: t.Optional(VirtualNICSchema),
    imageType: t.Optional(
      t.String({
        description:
          'Required. The desired image type for the node pool. Please see https://cloud.google.com/kubernetes-engine/docs/concepts/node-images for available image types.',
      }),
    ),
    kubeletConfig: t.Optional(NodeKubeletConfigSchema),
    labels: t.Optional(NodeLabelsSchema),
    linuxNodeConfig: t.Optional(LinuxNodeConfigSchema),
    locations: t.Optional(
      t.Array(t.String(), {
        description:
          "The desired list of Google Compute Engine [zones](https://cloud.google.com/compute/docs/zones#available) in which the node pool's nodes should be located. Changing the locations for a node pool will result in nodes being either created or removed from the node pool, depending on whether locations are being added or removed.",
      }),
    ),
    loggingConfig: t.Optional(NodePoolLoggingConfigSchema),
    machineType: t.Optional(
      t.String({
        description:
          'Optional. The desired machine type for nodes in the node pool. Initiates an upgrade operation that migrates the nodes in the node pool to the specified machine type.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The name (project, location, cluster, node pool) of the node pool to update. Specified in the format `projects/*/locations/*/clusters/*/nodePools/*`.',
      }),
    ),
    nodeNetworkConfig: t.Optional(NodeNetworkConfigSchema),
    nodePoolId: t.Optional(
      t.String({
        description:
          'Required. Deprecated. The name of the node pool to upgrade. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
    nodeVersion: t.Optional(
      t.String({
        description:
          'Required. The Kubernetes version to change the nodes to (typically an upgrade). Users may specify either explicit versions offered by Kubernetes Engine or version aliases, which have the following behavior: - "latest": picks the highest valid Kubernetes version - "1.X": picks the highest valid patch+gke.N patch in the 1.X version - "1.X.Y": picks the highest valid gke.N patch in the 1.X.Y version - "1.X.Y-gke.N": picks an explicit Kubernetes version - "-": picks the Kubernetes master version',
      }),
    ),
    projectId: t.Optional(
      t.String({
        description:
          'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
    queuedProvisioning: t.Optional(QueuedProvisioningSchema),
    resourceLabels: t.Optional(ResourceLabelsSchema),
    resourceManagerTags: t.Optional(ResourceManagerTagsSchema),
    tags: t.Optional(NetworkTagsSchema),
    taints: t.Optional(NodeTaintsSchema),
    upgradeSettings: t.Optional(UpgradeSettingsSchema),
    windowsNodeConfig: t.Optional(WindowsNodeConfigSchema),
    workloadMetadataConfig: t.Optional(WorkloadMetadataConfigSchema),
    zone: t.Optional(
      t.String({
        description:
          'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
        deprecated: true,
      }),
    ),
  },
  { description: 'SetNodePoolVersionRequest updates the version of a node pool.' },
)

export const UpgradeAvailableEventSchema = t.Object(
  {
    releaseChannel: t.Optional(ReleaseChannelSchema),
    resource: t.Optional(
      t.String({
        description:
          'Optional relative path to the resource. For example, the relative path of the node pool.',
      }),
    ),
    resourceType: t.Optional(
      t.UnionEnum(['UPGRADE_RESOURCE_TYPE_UNSPECIFIED', 'MASTER', 'NODE_POOL'], {
        description: 'The resource type of the release version.',
        default: undefined,
      }),
    ),
    version: t.Optional(t.String({ description: 'The release version available for upgrade.' })),
    windowsVersions: t.Optional(WindowsVersionsSchema),
  },
  {
    description:
      'UpgradeAvailableEvent is a notification sent to customers when a new available version is released.',
  },
)

export const UpgradeEventSchema = t.Object(
  {
    currentVersion: t.Optional(
      t.String({ description: 'The current version before the upgrade.' }),
    ),
    operation: t.Optional(t.String({ description: 'The operation associated with this upgrade.' })),
    operationStartTime: t.Optional(
      t.String({ description: 'The time when the operation was started.' }),
    ),
    resource: t.Optional(
      t.String({
        description:
          'Optional relative path to the resource. For example in node pool upgrades, the relative path of the node pool.',
      }),
    ),
    resourceType: t.Optional(
      t.UnionEnum(['UPGRADE_RESOURCE_TYPE_UNSPECIFIED', 'MASTER', 'NODE_POOL'], {
        description: 'The resource type that is upgrading.',
        default: undefined,
      }),
    ),
    targetVersion: t.Optional(t.String({ description: 'The target version for the upgrade.' })),
  },
  {
    description:
      'UpgradeEvent is a notification sent to customers by the cluster server when a resource is upgrading.',
  },
)
