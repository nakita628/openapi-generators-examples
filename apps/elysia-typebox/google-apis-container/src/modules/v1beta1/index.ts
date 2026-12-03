import { Elysia } from 'elysia'
import {
  AcceleratorConfigSchema,
  AdditionalNodeNetworkConfigSchema,
  AdditionalPodNetworkConfigSchema,
  AdditionalPodRangesConfigSchema,
  AddonsConfigSchema,
  AdvancedDatapathObservabilityConfigSchema,
  AdvancedMachineFeaturesSchema,
  AuthenticatorGroupsConfigSchema,
  AutoUpgradeOptionsSchema,
  AutopilotSchema,
  AutopilotConversionStatusSchema,
  AutoprovisioningNodePoolDefaultsSchema,
  AutoscaledRolloutPolicySchema,
  AvailableVersionSchema,
  BestEffortProvisioningSchema,
  BigQueryDestinationSchema,
  BinaryAuthorizationSchema,
  BlueGreenInfoSchema,
  BlueGreenSettingsSchema,
  CidrBlockSchema,
  ClientCertificateConfigSchema,
  CloudRunConfigSchema,
  ClusterSchema,
  ClusterAutoscalingSchema,
  ClusterNetworkPerformanceConfigSchema,
  ClusterTelemetrySchema,
  ClusterUpdateSchema,
  ConfidentialNodesSchema,
  ConfigConnectorConfigSchema,
  ConsumptionMeteringConfigSchema,
  CostManagementConfigSchema,
  CreateClusterRequestSchema,
  CreateNodePoolRequestSchema,
  DNSConfigSchema,
  DailyMaintenanceWindowSchema,
  DatabaseEncryptionSchema,
  DateSchema,
  DefaultSnatStatusSchema,
  DnsCacheConfigSchema,
  EnterpriseConfigSchema,
  EphemeralStorageConfigSchema,
  EphemeralStorageLocalSsdConfigSchema,
  FastSocketSchema,
  FilterSchema,
  FleetSchema,
  GPUDriverInstallationConfigSchema,
  GPUSharingConfigSchema,
  GatewayAPIConfigSchema,
  GcePersistentDiskCsiDriverConfigSchema,
  GcfsConfigSchema,
  GcpFilestoreCsiDriverConfigSchema,
  GcsFuseCsiDriverConfigSchema,
  GetJSONWebKeysResponseSchema,
  GetOpenIDConfigResponseSchema,
  GkeBackupAgentConfigSchema,
  HorizontalPodAutoscalingSchema,
  HostMaintenancePolicySchema,
  HttpCacheControlResponseHeaderSchema,
  HttpLoadBalancingSchema,
  ILBSubsettingConfigSchema,
  IPAllocationPolicySchema,
  IdentityServiceConfigSchema,
  IntraNodeVisibilityConfigSchema,
  IstioConfigSchema,
  JwkSchema,
  K8sBetaAPIConfigSchema,
  KalmConfigSchema,
  KubernetesDashboardSchema,
  LegacyAbacSchema,
  LinuxNodeConfigSchema,
  ListClustersResponseSchema,
  ListLocationsResponseSchema,
  ListNodePoolsResponseSchema,
  ListOperationsResponseSchema,
  ListUsableSubnetworksResponseSchema,
  LocalNvmeSsdBlockConfigSchema,
  LocationSchema,
  LoggingComponentConfigSchema,
  LoggingConfigSchema,
  LoggingVariantConfigSchema,
  MaintenanceExclusionOptionsSchema,
  MaintenancePolicySchema,
  MaintenanceWindowSchema,
  ManagedPrometheusConfigSchema,
  MasterSchema,
  MasterAuthSchema,
  MasterAuthorizedNetworksConfigSchema,
  MaxPodsConstraintSchema,
  MeshCertificatesSchema,
  MetricSchema,
  MonitoringComponentConfigSchema,
  MonitoringConfigSchema,
  NetworkConfigSchema,
  NetworkPerformanceConfigSchema,
  NetworkPolicySchema,
  NetworkPolicyConfigSchema,
  NetworkTagsSchema,
  NodeAffinitySchema,
  NodeConfigSchema,
  NodeConfigDefaultsSchema,
  NodeKubeletConfigSchema,
  NodeLabelsSchema,
  NodeManagementSchema,
  NodeNetworkConfigSchema,
  NodePoolSchema,
  NodePoolAutoConfigSchema,
  NodePoolAutoscalingSchema,
  NodePoolDefaultsSchema,
  NodePoolLoggingConfigSchema,
  NodeTaintSchema,
  NodeTaintsSchema,
  NotificationConfigSchema,
  OperationSchema,
  OperationProgressSchema,
  OpportunisticMaintenanceStrategySchema,
  ParentProductConfigSchema,
  PlacementPolicySchema,
  PodCIDROverprovisionConfigSchema,
  PodSecurityPolicyConfigSchema,
  PolicyBindingSchema,
  PrivateClusterConfigSchema,
  PrivateClusterMasterGlobalAccessConfigSchema,
  ProtectConfigSchema,
  PubSubSchema,
  QueuedProvisioningSchema,
  RangeInfoSchema,
  RecurringTimeWindowSchema,
  ReleaseChannelSchema,
  ReleaseChannelConfigSchema,
  ReservationAffinitySchema,
  ResourceLabelsSchema,
  ResourceLimitSchema,
  ResourceManagerTagsSchema,
  ResourceUsageExportConfigSchema,
  SandboxConfigSchema,
  SecondaryBootDiskSchema,
  SecurityPostureConfigSchema,
  ServerConfigSchema,
  ServiceExternalIPsConfigSchema,
  SetAddonsConfigRequestSchema,
  SetLabelsRequestSchema,
  SetLegacyAbacRequestSchema,
  SetLocationsRequestSchema,
  SetLoggingServiceRequestSchema,
  SetMonitoringServiceRequestSchema,
  SetNodePoolAutoscalingRequestSchema,
  SetNodePoolManagementRequestSchema,
  SetNodePoolSizeRequestSchema,
  ShieldedInstanceConfigSchema,
  ShieldedNodesSchema,
  SoleTenantConfigSchema,
  StandardRolloutPolicySchema,
  StatefulHAConfigSchema,
  StatusSchema,
  StatusConditionSchema,
  TimeWindowSchema,
  TpuConfigSchema,
  UpdateClusterRequestSchema,
  UpdateInfoSchema,
  UpdateMasterRequestSchema,
  UpdateNodePoolRequestSchema,
  UpgradeSettingsSchema,
  UsableSubnetworkSchema,
  UsableSubnetworkSecondaryRangeSchema,
  VerticalPodAutoscalingSchema,
  VirtualNICSchema,
  WindowsNodeConfigSchema,
  WindowsVersionSchema,
  WindowsVersionsSchema,
  WorkloadALTSConfigSchema,
  WorkloadCertificatesSchema,
  WorkloadConfigSchema,
  WorkloadIdentityConfigSchema,
  WorkloadMetadataConfigSchema,
  WorkloadPolicyConfigSchema,
} from '../../components/schemas'
import { V1beta1Model } from './model'

export const v1beta1 = new Elysia()
  .model({
    AcceleratorConfig: AcceleratorConfigSchema,
    AdditionalNodeNetworkConfig: AdditionalNodeNetworkConfigSchema,
    AdditionalPodNetworkConfig: AdditionalPodNetworkConfigSchema,
    AdditionalPodRangesConfig: AdditionalPodRangesConfigSchema,
    AddonsConfig: AddonsConfigSchema,
    AdvancedDatapathObservabilityConfig: AdvancedDatapathObservabilityConfigSchema,
    AdvancedMachineFeatures: AdvancedMachineFeaturesSchema,
    AuthenticatorGroupsConfig: AuthenticatorGroupsConfigSchema,
    AutoUpgradeOptions: AutoUpgradeOptionsSchema,
    Autopilot: AutopilotSchema,
    AutopilotConversionStatus: AutopilotConversionStatusSchema,
    AutoprovisioningNodePoolDefaults: AutoprovisioningNodePoolDefaultsSchema,
    AutoscaledRolloutPolicy: AutoscaledRolloutPolicySchema,
    AvailableVersion: AvailableVersionSchema,
    BestEffortProvisioning: BestEffortProvisioningSchema,
    BigQueryDestination: BigQueryDestinationSchema,
    BinaryAuthorization: BinaryAuthorizationSchema,
    BlueGreenInfo: BlueGreenInfoSchema,
    BlueGreenSettings: BlueGreenSettingsSchema,
    CidrBlock: CidrBlockSchema,
    ClientCertificateConfig: ClientCertificateConfigSchema,
    CloudRunConfig: CloudRunConfigSchema,
    Cluster: ClusterSchema,
    ClusterAutoscaling: ClusterAutoscalingSchema,
    ClusterNetworkPerformanceConfig: ClusterNetworkPerformanceConfigSchema,
    ClusterTelemetry: ClusterTelemetrySchema,
    ClusterUpdate: ClusterUpdateSchema,
    ConfidentialNodes: ConfidentialNodesSchema,
    ConfigConnectorConfig: ConfigConnectorConfigSchema,
    ConsumptionMeteringConfig: ConsumptionMeteringConfigSchema,
    CostManagementConfig: CostManagementConfigSchema,
    CreateClusterRequest: CreateClusterRequestSchema,
    CreateNodePoolRequest: CreateNodePoolRequestSchema,
    DNSConfig: DNSConfigSchema,
    DailyMaintenanceWindow: DailyMaintenanceWindowSchema,
    DatabaseEncryption: DatabaseEncryptionSchema,
    Date: DateSchema,
    DefaultSnatStatus: DefaultSnatStatusSchema,
    DnsCacheConfig: DnsCacheConfigSchema,
    EnterpriseConfig: EnterpriseConfigSchema,
    EphemeralStorageConfig: EphemeralStorageConfigSchema,
    EphemeralStorageLocalSsdConfig: EphemeralStorageLocalSsdConfigSchema,
    FastSocket: FastSocketSchema,
    Filter: FilterSchema,
    Fleet: FleetSchema,
    GPUDriverInstallationConfig: GPUDriverInstallationConfigSchema,
    GPUSharingConfig: GPUSharingConfigSchema,
    GatewayAPIConfig: GatewayAPIConfigSchema,
    GcePersistentDiskCsiDriverConfig: GcePersistentDiskCsiDriverConfigSchema,
    GcfsConfig: GcfsConfigSchema,
    GcpFilestoreCsiDriverConfig: GcpFilestoreCsiDriverConfigSchema,
    GcsFuseCsiDriverConfig: GcsFuseCsiDriverConfigSchema,
    GetJSONWebKeysResponse: GetJSONWebKeysResponseSchema,
    GetOpenIDConfigResponse: GetOpenIDConfigResponseSchema,
    GkeBackupAgentConfig: GkeBackupAgentConfigSchema,
    HorizontalPodAutoscaling: HorizontalPodAutoscalingSchema,
    HostMaintenancePolicy: HostMaintenancePolicySchema,
    HttpCacheControlResponseHeader: HttpCacheControlResponseHeaderSchema,
    HttpLoadBalancing: HttpLoadBalancingSchema,
    ILBSubsettingConfig: ILBSubsettingConfigSchema,
    IPAllocationPolicy: IPAllocationPolicySchema,
    IdentityServiceConfig: IdentityServiceConfigSchema,
    IntraNodeVisibilityConfig: IntraNodeVisibilityConfigSchema,
    IstioConfig: IstioConfigSchema,
    Jwk: JwkSchema,
    K8sBetaAPIConfig: K8sBetaAPIConfigSchema,
    KalmConfig: KalmConfigSchema,
    KubernetesDashboard: KubernetesDashboardSchema,
    LegacyAbac: LegacyAbacSchema,
    LinuxNodeConfig: LinuxNodeConfigSchema,
    ListClustersResponse: ListClustersResponseSchema,
    ListLocationsResponse: ListLocationsResponseSchema,
    ListNodePoolsResponse: ListNodePoolsResponseSchema,
    ListOperationsResponse: ListOperationsResponseSchema,
    ListUsableSubnetworksResponse: ListUsableSubnetworksResponseSchema,
    LocalNvmeSsdBlockConfig: LocalNvmeSsdBlockConfigSchema,
    Location: LocationSchema,
    LoggingComponentConfig: LoggingComponentConfigSchema,
    LoggingConfig: LoggingConfigSchema,
    LoggingVariantConfig: LoggingVariantConfigSchema,
    MaintenanceExclusionOptions: MaintenanceExclusionOptionsSchema,
    MaintenancePolicy: MaintenancePolicySchema,
    MaintenanceWindow: MaintenanceWindowSchema,
    ManagedPrometheusConfig: ManagedPrometheusConfigSchema,
    Master: MasterSchema,
    MasterAuth: MasterAuthSchema,
    MasterAuthorizedNetworksConfig: MasterAuthorizedNetworksConfigSchema,
    MaxPodsConstraint: MaxPodsConstraintSchema,
    MeshCertificates: MeshCertificatesSchema,
    Metric: MetricSchema,
    MonitoringComponentConfig: MonitoringComponentConfigSchema,
    MonitoringConfig: MonitoringConfigSchema,
    NetworkConfig: NetworkConfigSchema,
    NetworkPerformanceConfig: NetworkPerformanceConfigSchema,
    NetworkPolicy: NetworkPolicySchema,
    NetworkPolicyConfig: NetworkPolicyConfigSchema,
    NetworkTags: NetworkTagsSchema,
    NodeAffinity: NodeAffinitySchema,
    NodeConfig: NodeConfigSchema,
    NodeConfigDefaults: NodeConfigDefaultsSchema,
    NodeKubeletConfig: NodeKubeletConfigSchema,
    NodeLabels: NodeLabelsSchema,
    NodeManagement: NodeManagementSchema,
    NodeNetworkConfig: NodeNetworkConfigSchema,
    NodePool: NodePoolSchema,
    NodePoolAutoConfig: NodePoolAutoConfigSchema,
    NodePoolAutoscaling: NodePoolAutoscalingSchema,
    NodePoolDefaults: NodePoolDefaultsSchema,
    NodePoolLoggingConfig: NodePoolLoggingConfigSchema,
    NodeTaint: NodeTaintSchema,
    NodeTaints: NodeTaintsSchema,
    NotificationConfig: NotificationConfigSchema,
    Operation: OperationSchema,
    OperationProgress: OperationProgressSchema,
    OpportunisticMaintenanceStrategy: OpportunisticMaintenanceStrategySchema,
    ParentProductConfig: ParentProductConfigSchema,
    PlacementPolicy: PlacementPolicySchema,
    PodCIDROverprovisionConfig: PodCIDROverprovisionConfigSchema,
    PodSecurityPolicyConfig: PodSecurityPolicyConfigSchema,
    PolicyBinding: PolicyBindingSchema,
    PrivateClusterConfig: PrivateClusterConfigSchema,
    PrivateClusterMasterGlobalAccessConfig: PrivateClusterMasterGlobalAccessConfigSchema,
    ProtectConfig: ProtectConfigSchema,
    PubSub: PubSubSchema,
    QueuedProvisioning: QueuedProvisioningSchema,
    RangeInfo: RangeInfoSchema,
    RecurringTimeWindow: RecurringTimeWindowSchema,
    ReleaseChannel: ReleaseChannelSchema,
    ReleaseChannelConfig: ReleaseChannelConfigSchema,
    ReservationAffinity: ReservationAffinitySchema,
    ResourceLabels: ResourceLabelsSchema,
    ResourceLimit: ResourceLimitSchema,
    ResourceManagerTags: ResourceManagerTagsSchema,
    ResourceUsageExportConfig: ResourceUsageExportConfigSchema,
    SandboxConfig: SandboxConfigSchema,
    SecondaryBootDisk: SecondaryBootDiskSchema,
    SecurityPostureConfig: SecurityPostureConfigSchema,
    ServerConfig: ServerConfigSchema,
    ServiceExternalIPsConfig: ServiceExternalIPsConfigSchema,
    SetAddonsConfigRequest: SetAddonsConfigRequestSchema,
    SetLabelsRequest: SetLabelsRequestSchema,
    SetLegacyAbacRequest: SetLegacyAbacRequestSchema,
    SetLocationsRequest: SetLocationsRequestSchema,
    SetLoggingServiceRequest: SetLoggingServiceRequestSchema,
    SetMonitoringServiceRequest: SetMonitoringServiceRequestSchema,
    SetNodePoolAutoscalingRequest: SetNodePoolAutoscalingRequestSchema,
    SetNodePoolManagementRequest: SetNodePoolManagementRequestSchema,
    SetNodePoolSizeRequest: SetNodePoolSizeRequestSchema,
    ShieldedInstanceConfig: ShieldedInstanceConfigSchema,
    ShieldedNodes: ShieldedNodesSchema,
    SoleTenantConfig: SoleTenantConfigSchema,
    StandardRolloutPolicy: StandardRolloutPolicySchema,
    StatefulHAConfig: StatefulHAConfigSchema,
    Status: StatusSchema,
    StatusCondition: StatusConditionSchema,
    TimeWindow: TimeWindowSchema,
    TpuConfig: TpuConfigSchema,
    UpdateClusterRequest: UpdateClusterRequestSchema,
    UpdateInfo: UpdateInfoSchema,
    UpdateMasterRequest: UpdateMasterRequestSchema,
    UpdateNodePoolRequest: UpdateNodePoolRequestSchema,
    UpgradeSettings: UpgradeSettingsSchema,
    UsableSubnetwork: UsableSubnetworkSchema,
    UsableSubnetworkSecondaryRange: UsableSubnetworkSecondaryRangeSchema,
    VerticalPodAutoscaling: VerticalPodAutoscalingSchema,
    VirtualNIC: VirtualNICSchema,
    WindowsNodeConfig: WindowsNodeConfigSchema,
    WindowsVersion: WindowsVersionSchema,
    WindowsVersions: WindowsVersionsSchema,
    WorkloadALTSConfig: WorkloadALTSConfigSchema,
    WorkloadCertificates: WorkloadCertificatesSchema,
    WorkloadConfig: WorkloadConfigSchema,
    WorkloadIdentityConfig: WorkloadIdentityConfigSchema,
    WorkloadMetadataConfig: WorkloadMetadataConfigSchema,
    WorkloadPolicyConfig: WorkloadPolicyConfigSchema,
  })
  .get('/v1beta1/projects/:projectId/zones/:zone/clusters', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.containerProjectsZonesClustersListParams,
    query: V1beta1Model.containerProjectsZonesClustersListQuery,
    response: { 200: 'ListClustersResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Lists all clusters owned by a project in either the specified zone or all zones.',
      operationId: 'container.projects.zones.clusters.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/projects/:projectId/zones/:zone/clusters', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.containerProjectsZonesClustersCreateParams,
    query: V1beta1Model.containerProjectsZonesClustersCreateQuery,
    body: 'CreateClusterRequest',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        "Creates a cluster, consisting of the specified number and type of Google Compute Engine instances. By default, the cluster is created in the project's [default network](https://cloud.google.com/compute/docs/networks-and-firewalls#networks). One firewall is added for the cluster. After cluster creation, the Kubelet creates routes for each node to allow the containers on that node to communicate with all other instances in the cluster. Finally, an entry is added to the project's global metadata indicating which CIDR range the cluster is using.",
      operationId: 'container.projects.zones.clusters.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/projects/:projectId/zones/:zone/clusters/:clusterId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.containerProjectsZonesClustersGetParams,
    query: V1beta1Model.containerProjectsZonesClustersGetQuery,
    response: { 200: 'Cluster' },
    detail: {
      tags: ['projects'],
      description: 'Gets the details for a specific cluster.',
      operationId: 'container.projects.zones.clusters.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .put(
    '/v1beta1/projects/:projectId/zones/:zone/clusters/:clusterId',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V1beta1Model.containerProjectsZonesClustersUpdateParams,
      query: V1beta1Model.containerProjectsZonesClustersUpdateQuery,
      body: 'UpdateClusterRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['projects'],
        description: 'Updates the settings for a specific cluster.',
        operationId: 'container.projects.zones.clusters.update',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
        ],
      },
    },
  )
  .delete(
    '/v1beta1/projects/:projectId/zones/:zone/clusters/:clusterId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V1beta1Model.containerProjectsZonesClustersDeleteParams,
      query: V1beta1Model.containerProjectsZonesClustersDeleteQuery,
      response: { 200: 'Operation' },
      detail: {
        tags: ['projects'],
        description:
          "Deletes the cluster, including the Kubernetes endpoint and all worker nodes. Firewalls and routes that were configured during cluster creation are also deleted. Other Google Compute Engine resources that might be in use by the cluster, such as load balancer resources, are not deleted if they weren't present when the cluster was initially created.",
        operationId: 'container.projects.zones.clusters.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
        ],
      },
    },
  )
  .post(
    '/v1beta1/projects/:projectId/zones/:zone/clusters/:clusterId/addons',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V1beta1Model.containerProjectsZonesClustersAddonsParams,
      query: V1beta1Model.containerProjectsZonesClustersAddonsQuery,
      body: 'SetAddonsConfigRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['projects'],
        description: 'Sets the addons for a specific cluster.',
        operationId: 'container.projects.zones.clusters.addons',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
        ],
      },
    },
  )
  .post(
    '/v1beta1/projects/:projectId/zones/:zone/clusters/:clusterId/legacyAbac',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V1beta1Model.containerProjectsZonesClustersLegacyAbacParams,
      query: V1beta1Model.containerProjectsZonesClustersLegacyAbacQuery,
      body: 'SetLegacyAbacRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['projects'],
        description: 'Enables or disables the ABAC authorization mechanism on a cluster.',
        operationId: 'container.projects.zones.clusters.legacyAbac',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
        ],
      },
    },
  )
  .post(
    '/v1beta1/projects/:projectId/zones/:zone/clusters/:clusterId/locations',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V1beta1Model.containerProjectsZonesClustersLocationsParams,
      query: V1beta1Model.containerProjectsZonesClustersLocationsQuery,
      body: 'SetLocationsRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['projects'],
        description:
          'Sets the locations for a specific cluster. Deprecated. Use [projects.locations.clusters.update](https://cloud.google.com/kubernetes-engine/docs/reference/rest/v1beta1/projects.locations.clusters/update) instead.',
        operationId: 'container.projects.zones.clusters.locations',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
        ],
      },
    },
  )
  .post(
    '/v1beta1/projects/:projectId/zones/:zone/clusters/:clusterId/logging',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V1beta1Model.containerProjectsZonesClustersLoggingParams,
      query: V1beta1Model.containerProjectsZonesClustersLoggingQuery,
      body: 'SetLoggingServiceRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['projects'],
        description: 'Sets the logging service for a specific cluster.',
        operationId: 'container.projects.zones.clusters.logging',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
        ],
      },
    },
  )
  .post(
    '/v1beta1/projects/:projectId/zones/:zone/clusters/:clusterId/master',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V1beta1Model.containerProjectsZonesClustersMasterParams,
      query: V1beta1Model.containerProjectsZonesClustersMasterQuery,
      body: 'UpdateMasterRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['projects'],
        description: 'Updates the master for a specific cluster.',
        operationId: 'container.projects.zones.clusters.master',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
        ],
      },
    },
  )
  .post(
    '/v1beta1/projects/:projectId/zones/:zone/clusters/:clusterId/monitoring',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V1beta1Model.containerProjectsZonesClustersMonitoringParams,
      query: V1beta1Model.containerProjectsZonesClustersMonitoringQuery,
      body: 'SetMonitoringServiceRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['projects'],
        description: 'Sets the monitoring service for a specific cluster.',
        operationId: 'container.projects.zones.clusters.monitoring',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
        ],
      },
    },
  )
  .get(
    '/v1beta1/projects/:projectId/zones/:zone/clusters/:clusterId/nodePools',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V1beta1Model.containerProjectsZonesClustersNodePoolsListParams,
      query: V1beta1Model.containerProjectsZonesClustersNodePoolsListQuery,
      response: { 200: 'ListNodePoolsResponse' },
      detail: {
        tags: ['projects'],
        description: 'Lists the node pools for a cluster.',
        operationId: 'container.projects.zones.clusters.nodePools.list',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
        ],
      },
    },
  )
  .post(
    '/v1beta1/projects/:projectId/zones/:zone/clusters/:clusterId/nodePools',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V1beta1Model.containerProjectsZonesClustersNodePoolsCreateParams,
      query: V1beta1Model.containerProjectsZonesClustersNodePoolsCreateQuery,
      body: 'CreateNodePoolRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['projects'],
        description: 'Creates a node pool for a cluster.',
        operationId: 'container.projects.zones.clusters.nodePools.create',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
        ],
      },
    },
  )
  .get(
    '/v1beta1/projects/:projectId/zones/:zone/clusters/:clusterId/nodePools/:nodePoolId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V1beta1Model.containerProjectsZonesClustersNodePoolsGetParams,
      query: V1beta1Model.containerProjectsZonesClustersNodePoolsGetQuery,
      response: { 200: 'NodePool' },
      detail: {
        tags: ['projects'],
        description: 'Retrieves the requested node pool.',
        operationId: 'container.projects.zones.clusters.nodePools.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
        ],
      },
    },
  )
  .delete(
    '/v1beta1/projects/:projectId/zones/:zone/clusters/:clusterId/nodePools/:nodePoolId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V1beta1Model.containerProjectsZonesClustersNodePoolsDeleteParams,
      query: V1beta1Model.containerProjectsZonesClustersNodePoolsDeleteQuery,
      response: { 200: 'Operation' },
      detail: {
        tags: ['projects'],
        description: 'Deletes a node pool from a cluster.',
        operationId: 'container.projects.zones.clusters.nodePools.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
        ],
      },
    },
  )
  .post(
    '/v1beta1/projects/:projectId/zones/:zone/clusters/:clusterId/nodePools/:nodePoolId/autoscaling',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V1beta1Model.containerProjectsZonesClustersNodePoolsAutoscalingParams,
      query: V1beta1Model.containerProjectsZonesClustersNodePoolsAutoscalingQuery,
      body: 'SetNodePoolAutoscalingRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['projects'],
        description: 'Sets the autoscaling settings of a specific node pool.',
        operationId: 'container.projects.zones.clusters.nodePools.autoscaling',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
        ],
      },
    },
  )
  .post(
    '/v1beta1/projects/:projectId/zones/:zone/clusters/:clusterId/nodePools/:nodePoolId/setManagement',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V1beta1Model.containerProjectsZonesClustersNodePoolsSetManagementParams,
      query: V1beta1Model.containerProjectsZonesClustersNodePoolsSetManagementQuery,
      body: 'SetNodePoolManagementRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['projects'],
        description: 'Sets the NodeManagement options for a node pool.',
        operationId: 'container.projects.zones.clusters.nodePools.setManagement',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
        ],
      },
    },
  )
  .post(
    '/v1beta1/projects/:projectId/zones/:zone/clusters/:clusterId/nodePools/:nodePoolId/setSize',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V1beta1Model.containerProjectsZonesClustersNodePoolsSetSizeParams,
      query: V1beta1Model.containerProjectsZonesClustersNodePoolsSetSizeQuery,
      body: 'SetNodePoolSizeRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['projects'],
        description:
          'SetNodePoolSizeRequest sets the size of a node pool. The new size will be used for all replicas, including future replicas created by modifying NodePool.locations.',
        operationId: 'container.projects.zones.clusters.nodePools.setSize',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
        ],
      },
    },
  )
  .post(
    '/v1beta1/projects/:projectId/zones/:zone/clusters/:clusterId/nodePools/:nodePoolId/update',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V1beta1Model.containerProjectsZonesClustersNodePoolsUpdateParams,
      query: V1beta1Model.containerProjectsZonesClustersNodePoolsUpdateQuery,
      body: 'UpdateNodePoolRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['projects'],
        description: 'Updates the version and/or image type of a specific node pool.',
        operationId: 'container.projects.zones.clusters.nodePools.update',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
        ],
      },
    },
  )
  .post(
    '/v1beta1/projects/:projectId/zones/:zone/clusters/:clusterId/resourceLabels',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V1beta1Model.containerProjectsZonesClustersResourceLabelsParams,
      query: V1beta1Model.containerProjectsZonesClustersResourceLabelsQuery,
      body: 'SetLabelsRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['projects'],
        description: 'Sets labels on a cluster.',
        operationId: 'container.projects.zones.clusters.resourceLabels',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
        ],
      },
    },
  )
  .get('/v1beta1/projects/:projectId/zones/:zone/operations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.containerProjectsZonesOperationsListParams,
    query: V1beta1Model.containerProjectsZonesOperationsListQuery,
    response: { 200: 'ListOperationsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists all operations in a project in the specified zone or all zones.',
      operationId: 'container.projects.zones.operations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get(
    '/v1beta1/projects/:projectId/zones/:zone/operations/:operationId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V1beta1Model.containerProjectsZonesOperationsGetParams,
      query: V1beta1Model.containerProjectsZonesOperationsGetQuery,
      response: { 200: 'Operation' },
      detail: {
        tags: ['projects'],
        description: 'Gets the specified operation.',
        operationId: 'container.projects.zones.operations.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
        ],
      },
    },
  )
  .get('/v1beta1/projects/:projectId/zones/:zone/serverconfig', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.containerProjectsZonesGetServerconfigParams,
    query: V1beta1Model.containerProjectsZonesGetServerconfigQuery,
    response: { 200: 'ServerConfig' },
    detail: {
      tags: ['projects'],
      description: 'Returns configuration info about the Google Kubernetes Engine service.',
      operationId: 'container.projects.zones.getServerconfig',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.containerProjectsLocationsOperationsGetParams,
    query: V1beta1Model.containerProjectsLocationsOperationsGetQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Gets the specified operation.',
      operationId: 'container.projects.locations.operations.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .put('/v1beta1/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.containerProjectsLocationsClustersNodePoolsUpdateParams,
    query: V1beta1Model.containerProjectsLocationsClustersNodePoolsUpdateQuery,
    body: 'UpdateNodePoolRequest',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Updates the version and/or image type of a specific node pool.',
      operationId: 'container.projects.locations.clusters.nodePools.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v1beta1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.containerProjectsLocationsClustersNodePoolsDeleteParams,
    query: V1beta1Model.containerProjectsLocationsClustersNodePoolsDeleteQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Deletes a node pool from a cluster.',
      operationId: 'container.projects.locations.clusters.nodePools.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/serverConfig', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.containerProjectsLocationsGetServerConfigParams,
    query: V1beta1Model.containerProjectsLocationsGetServerConfigQuery,
    response: { 200: 'ServerConfig' },
    detail: {
      tags: ['projects'],
      description: 'Returns configuration info about the Google Kubernetes Engine service.',
      operationId: 'container.projects.locations.getServerConfig',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/.well-known/openid-configuration', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.containerProjectsLocationsClustersWellKnownGetOpenidConfigurationParams,
    query: V1beta1Model.containerProjectsLocationsClustersWellKnownGetOpenidConfigurationQuery,
    response: { 200: 'GetOpenIDConfigResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Gets the OIDC discovery document for the cluster. See the [OpenID Connect Discovery 1.0 specification](https://openid.net/specs/openid-connect-discovery-1_0.html) for details.',
      operationId: 'container.projects.locations.clusters.well-known.getOpenid-configuration',
    },
  })
  .get('/v1beta1/:parent/aggregated/usableSubnetworks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.containerProjectsAggregatedUsableSubnetworksListParams,
    query: V1beta1Model.containerProjectsAggregatedUsableSubnetworksListQuery,
    response: { 200: 'ListUsableSubnetworksResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists subnetworks that can be used for creating clusters in a project.',
      operationId: 'container.projects.aggregated.usableSubnetworks.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/clusters', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.containerProjectsLocationsClustersListParams,
    query: V1beta1Model.containerProjectsLocationsClustersListQuery,
    response: { 200: 'ListClustersResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Lists all clusters owned by a project in either the specified zone or all zones.',
      operationId: 'container.projects.locations.clusters.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/clusters', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.containerProjectsLocationsClustersCreateParams,
    query: V1beta1Model.containerProjectsLocationsClustersCreateQuery,
    body: 'CreateClusterRequest',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        "Creates a cluster, consisting of the specified number and type of Google Compute Engine instances. By default, the cluster is created in the project's [default network](https://cloud.google.com/compute/docs/networks-and-firewalls#networks). One firewall is added for the cluster. After cluster creation, the Kubelet creates routes for each node to allow the containers on that node to communicate with all other instances in the cluster. Finally, an entry is added to the project's global metadata indicating which CIDR range the cluster is using.",
      operationId: 'container.projects.locations.clusters.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/jwks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.containerProjectsLocationsClustersGetJwksParams,
    query: V1beta1Model.containerProjectsLocationsClustersGetJwksQuery,
    response: { 200: 'GetJSONWebKeysResponse' },
    detail: {
      tags: ['projects'],
      description: 'Gets the public component of the cluster signing keys in JSON Web Key format.',
      operationId: 'container.projects.locations.clusters.getJwks',
    },
  })
  .get('/v1beta1/:parent/locations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.containerProjectsLocationsListParams,
    query: V1beta1Model.containerProjectsLocationsListQuery,
    response: { 200: 'ListLocationsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Fetches locations that offer Google Kubernetes Engine.',
      operationId: 'container.projects.locations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/nodePools', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.containerProjectsLocationsClustersNodePoolsListParams,
    query: V1beta1Model.containerProjectsLocationsClustersNodePoolsListQuery,
    response: { 200: 'ListNodePoolsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists the node pools for a cluster.',
      operationId: 'container.projects.locations.clusters.nodePools.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/nodePools', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.containerProjectsLocationsClustersNodePoolsCreateParams,
    query: V1beta1Model.containerProjectsLocationsClustersNodePoolsCreateQuery,
    body: 'CreateNodePoolRequest',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Creates a node pool for a cluster.',
      operationId: 'container.projects.locations.clusters.nodePools.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/operations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.containerProjectsLocationsOperationsListParams,
    query: V1beta1Model.containerProjectsLocationsOperationsListQuery,
    response: { 200: 'ListOperationsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists all operations in a project in the specified zone or all zones.',
      operationId: 'container.projects.locations.operations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
