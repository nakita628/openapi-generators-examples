import { Elysia, t } from 'elysia'
import {
  AWSV4SignatureSchema,
  AcceleratorConfigSchema,
  AcceleratorTypeSchema,
  AcceleratorTypeAggregatedListSchema,
  AcceleratorTypeListSchema,
  AcceleratorTypesScopedListSchema,
  AccessConfigSchema,
  AddressSchema,
  AddressAggregatedListSchema,
  AddressListSchema,
  AddressesScopedListSchema,
  AdvancedMachineFeaturesSchema,
  AliasIpRangeSchema,
  AllocationAggregateReservationSchema,
  AllocationAggregateReservationReservedResourceInfoSchema,
  AllocationAggregateReservationReservedResourceInfoAcceleratorSchema,
  AllocationResourceStatusSchema,
  AllocationResourceStatusSpecificSKUAllocationSchema,
  AllocationSpecificSKUAllocationAllocatedInstancePropertiesReservedDiskSchema,
  AllocationSpecificSKUAllocationReservedInstancePropertiesSchema,
  AllocationSpecificSKUReservationSchema,
  AttachedDiskSchema,
  AttachedDiskInitializeParamsSchema,
  AuditConfigSchema,
  AuditLogConfigSchema,
  AuthorizationLoggingOptionsSchema,
  AutoscalerSchema,
  AutoscalerAggregatedListSchema,
  AutoscalerListSchema,
  AutoscalerStatusDetailsSchema,
  AutoscalersScopedListSchema,
  AutoscalingPolicySchema,
  AutoscalingPolicyCpuUtilizationSchema,
  AutoscalingPolicyCustomMetricUtilizationSchema,
  AutoscalingPolicyLoadBalancingUtilizationSchema,
  AutoscalingPolicyScaleInControlSchema,
  AutoscalingPolicyScalingScheduleSchema,
  BackendSchema,
  BackendBucketSchema,
  BackendBucketCdnPolicySchema,
  BackendBucketCdnPolicyBypassCacheOnRequestHeaderSchema,
  BackendBucketCdnPolicyCacheKeyPolicySchema,
  BackendBucketCdnPolicyNegativeCachingPolicySchema,
  BackendBucketListSchema,
  BackendServiceSchema,
  BackendServiceAggregatedListSchema,
  BackendServiceCdnPolicySchema,
  BackendServiceCdnPolicyBypassCacheOnRequestHeaderSchema,
  BackendServiceCdnPolicyNegativeCachingPolicySchema,
  BackendServiceConnectionTrackingPolicySchema,
  BackendServiceFailoverPolicySchema,
  BackendServiceGroupHealthSchema,
  BackendServiceIAPSchema,
  BackendServiceListSchema,
  BackendServiceListUsableSchema,
  BackendServiceLocalityLoadBalancingPolicyConfigSchema,
  BackendServiceLocalityLoadBalancingPolicyConfigCustomPolicySchema,
  BackendServiceLocalityLoadBalancingPolicyConfigPolicySchema,
  BackendServiceLogConfigSchema,
  BackendServiceReferenceSchema,
  BackendServiceUsedBySchema,
  BackendServicesScopedListSchema,
  BfdPacketSchema,
  BfdStatusSchema,
  BfdStatusPacketCountsSchema,
  BindingSchema,
  BulkInsertDiskResourceSchema,
  BulkInsertInstanceResourceSchema,
  BulkInsertInstanceResourcePerInstancePropertiesSchema,
  BulkInsertOperationStatusSchema,
  CacheInvalidationRuleSchema,
  CacheKeyPolicySchema,
  CircuitBreakersSchema,
  CommitmentSchema,
  CommitmentAggregatedListSchema,
  CommitmentListSchema,
  CommitmentsScopedListSchema,
  ConditionSchema,
  ConfidentialInstanceConfigSchema,
  ConnectionDrainingSchema,
  ConsistentHashLoadBalancerSettingsSchema,
  ConsistentHashLoadBalancerSettingsHttpCookieSchema,
  CorsPolicySchema,
  CustomerEncryptionKeySchema,
  CustomerEncryptionKeyProtectedDiskSchema,
  DeprecationStatusSchema,
  DiskSchema,
  DiskAggregatedListSchema,
  DiskAsyncReplicationSchema,
  DiskAsyncReplicationListSchema,
  DiskInstantiationConfigSchema,
  DiskListSchema,
  DiskMoveRequestSchema,
  DiskParamsSchema,
  DiskResourceStatusSchema,
  DiskResourceStatusAsyncReplicationStatusSchema,
  DiskTypeSchema,
  DiskTypeAggregatedListSchema,
  DiskTypeListSchema,
  DiskTypesScopedListSchema,
  DisksAddResourcePoliciesRequestSchema,
  DisksRemoveResourcePoliciesRequestSchema,
  DisksResizeRequestSchema,
  DisksScopedListSchema,
  DisksStartAsyncReplicationRequestSchema,
  DisksStopGroupAsyncReplicationResourceSchema,
  DisplayDeviceSchema,
  DistributionPolicySchema,
  DistributionPolicyZoneConfigurationSchema,
  DurationSchema,
  ErrorInfoSchema,
  ExchangedPeeringRouteSchema,
  ExchangedPeeringRoutesListSchema,
  ExprSchema,
  ExternalVpnGatewaySchema,
  ExternalVpnGatewayInterfaceSchema,
  ExternalVpnGatewayListSchema,
  FileContentBufferSchema,
  FirewallSchema,
  FirewallListSchema,
  FirewallLogConfigSchema,
  FirewallPolicySchema,
  FirewallPolicyAssociationSchema,
  FirewallPolicyListSchema,
  FirewallPolicyRuleSchema,
  FirewallPolicyRuleMatcherSchema,
  FirewallPolicyRuleMatcherLayer4ConfigSchema,
  FirewallPolicyRuleSecureTagSchema,
  FixedOrPercentSchema,
  ForwardingRuleSchema,
  ForwardingRuleAggregatedListSchema,
  ForwardingRuleListSchema,
  ForwardingRuleReferenceSchema,
  ForwardingRuleServiceDirectoryRegistrationSchema,
  ForwardingRulesScopedListSchema,
  GRPCHealthCheckSchema,
  GlobalAddressesMoveRequestSchema,
  GlobalNetworkEndpointGroupsAttachEndpointsRequestSchema,
  GlobalNetworkEndpointGroupsDetachEndpointsRequestSchema,
  GlobalSetLabelsRequestSchema,
  GlobalSetPolicyRequestSchema,
  GuestAttributesSchema,
  GuestAttributesEntrySchema,
  GuestAttributesValueSchema,
  GuestOsFeatureSchema,
  HTTP2HealthCheckSchema,
  HTTPHealthCheckSchema,
  HTTPSHealthCheckSchema,
  HealthCheckSchema,
  HealthCheckListSchema,
  HealthCheckLogConfigSchema,
  HealthCheckReferenceSchema,
  HealthCheckServiceSchema,
  HealthCheckServiceReferenceSchema,
  HealthCheckServicesListSchema,
  HealthChecksAggregatedListSchema,
  HealthChecksScopedListSchema,
  HealthStatusSchema,
  HealthStatusForNetworkEndpointSchema,
  HelpSchema,
  HelpLinkSchema,
  HostRuleSchema,
  HttpFaultAbortSchema,
  HttpFaultDelaySchema,
  HttpFaultInjectionSchema,
  HttpHeaderActionSchema,
  HttpHeaderMatchSchema,
  HttpHeaderOptionSchema,
  HttpHealthCheckSchema,
  HttpHealthCheckListSchema,
  HttpQueryParameterMatchSchema,
  HttpRedirectActionSchema,
  HttpRetryPolicySchema,
  HttpRouteActionSchema,
  HttpRouteRuleSchema,
  HttpRouteRuleMatchSchema,
  HttpsHealthCheckSchema,
  HttpsHealthCheckListSchema,
  ImageSchema,
  ImageFamilyViewSchema,
  ImageListSchema,
  InitialStateConfigSchema,
  InstanceSchema,
  InstanceAggregatedListSchema,
  InstanceConsumptionDataSchema,
  InstanceConsumptionInfoSchema,
  InstanceGroupSchema,
  InstanceGroupAggregatedListSchema,
  InstanceGroupListSchema,
  InstanceGroupManagerSchema,
  InstanceGroupManagerActionsSummarySchema,
  InstanceGroupManagerAggregatedListSchema,
  InstanceGroupManagerAllInstancesConfigSchema,
  InstanceGroupManagerAutoHealingPolicySchema,
  InstanceGroupManagerInstanceLifecyclePolicySchema,
  InstanceGroupManagerListSchema,
  InstanceGroupManagerStatusSchema,
  InstanceGroupManagerStatusAllInstancesConfigSchema,
  InstanceGroupManagerStatusStatefulSchema,
  InstanceGroupManagerStatusStatefulPerInstanceConfigsSchema,
  InstanceGroupManagerStatusVersionTargetSchema,
  InstanceGroupManagerUpdatePolicySchema,
  InstanceGroupManagerVersionSchema,
  InstanceGroupManagersAbandonInstancesRequestSchema,
  InstanceGroupManagersApplyUpdatesRequestSchema,
  InstanceGroupManagersCreateInstancesRequestSchema,
  InstanceGroupManagersDeleteInstancesRequestSchema,
  InstanceGroupManagersDeletePerInstanceConfigsReqSchema,
  InstanceGroupManagersListErrorsResponseSchema,
  InstanceGroupManagersListManagedInstancesResponseSchema,
  InstanceGroupManagersListPerInstanceConfigsRespSchema,
  InstanceGroupManagersPatchPerInstanceConfigsReqSchema,
  InstanceGroupManagersRecreateInstancesRequestSchema,
  InstanceGroupManagersScopedListSchema,
  InstanceGroupManagersSetInstanceTemplateRequestSchema,
  InstanceGroupManagersSetTargetPoolsRequestSchema,
  InstanceGroupManagersUpdatePerInstanceConfigsReqSchema,
  InstanceGroupsAddInstancesRequestSchema,
  InstanceGroupsListInstancesSchema,
  InstanceGroupsListInstancesRequestSchema,
  InstanceGroupsRemoveInstancesRequestSchema,
  InstanceGroupsScopedListSchema,
  InstanceGroupsSetNamedPortsRequestSchema,
  InstanceListSchema,
  InstanceListReferrersSchema,
  InstanceManagedByIgmErrorSchema,
  InstanceManagedByIgmErrorInstanceActionDetailsSchema,
  InstanceManagedByIgmErrorManagedInstanceErrorSchema,
  InstanceMoveRequestSchema,
  InstanceParamsSchema,
  InstancePropertiesSchema,
  InstancePropertiesPatchSchema,
  InstanceReferenceSchema,
  InstanceTemplateSchema,
  InstanceTemplateAggregatedListSchema,
  InstanceTemplateListSchema,
  InstanceTemplatesScopedListSchema,
  InstanceWithNamedPortsSchema,
  InstancesAddResourcePoliciesRequestSchema,
  InstancesBulkInsertOperationMetadataSchema,
  InstancesGetEffectiveFirewallsResponseSchema,
  InstancesGetEffectiveFirewallsResponseEffectiveFirewallPolicySchema,
  InstancesRemoveResourcePoliciesRequestSchema,
  InstancesScopedListSchema,
  InstancesSetLabelsRequestSchema,
  InstancesSetMachineResourcesRequestSchema,
  InstancesSetMachineTypeRequestSchema,
  InstancesSetMinCpuPlatformRequestSchema,
  InstancesSetNameRequestSchema,
  InstancesSetSecurityPolicyRequestSchema,
  InstancesSetServiceAccountRequestSchema,
  InstancesStartWithEncryptionKeyRequestSchema,
  InstantSnapshotSchema,
  InstantSnapshotAggregatedListSchema,
  InstantSnapshotListSchema,
  InstantSnapshotResourceStatusSchema,
  InstantSnapshotsScopedListSchema,
  Int64RangeMatchSchema,
  InterconnectSchema,
  InterconnectAttachmentSchema,
  InterconnectAttachmentAggregatedListSchema,
  InterconnectAttachmentConfigurationConstraintsSchema,
  InterconnectAttachmentConfigurationConstraintsBgpPeerASNRangeSchema,
  InterconnectAttachmentListSchema,
  InterconnectAttachmentPartnerMetadataSchema,
  InterconnectAttachmentPrivateInfoSchema,
  InterconnectAttachmentsScopedListSchema,
  InterconnectCircuitInfoSchema,
  InterconnectDiagnosticsSchema,
  InterconnectDiagnosticsARPEntrySchema,
  InterconnectDiagnosticsLinkLACPStatusSchema,
  InterconnectDiagnosticsLinkOpticalPowerSchema,
  InterconnectDiagnosticsLinkStatusSchema,
  InterconnectDiagnosticsMacsecStatusSchema,
  InterconnectListSchema,
  InterconnectLocationSchema,
  InterconnectLocationListSchema,
  InterconnectLocationRegionInfoSchema,
  InterconnectMacsecSchema,
  InterconnectMacsecConfigSchema,
  InterconnectMacsecConfigPreSharedKeySchema,
  InterconnectMacsecPreSharedKeySchema,
  InterconnectOutageNotificationSchema,
  InterconnectRemoteLocationSchema,
  InterconnectRemoteLocationConstraintsSchema,
  InterconnectRemoteLocationConstraintsSubnetLengthRangeSchema,
  InterconnectRemoteLocationListSchema,
  InterconnectRemoteLocationPermittedConnectionsSchema,
  InterconnectsGetDiagnosticsResponseSchema,
  InterconnectsGetMacsecConfigResponseSchema,
  LicenseSchema,
  LicenseCodeSchema,
  LicenseCodeLicenseAliasSchema,
  LicenseResourceCommitmentSchema,
  LicenseResourceRequirementsSchema,
  LicensesListResponseSchema,
  LocalDiskSchema,
  LocalizedMessageSchema,
  LocationPolicySchema,
  LocationPolicyLocationSchema,
  LocationPolicyLocationConstraintsSchema,
  LogConfigSchema,
  LogConfigCloudAuditOptionsSchema,
  LogConfigCounterOptionsSchema,
  LogConfigCounterOptionsCustomFieldSchema,
  LogConfigDataAccessOptionsSchema,
  MachineImageSchema,
  MachineImageListSchema,
  MachineTypeSchema,
  MachineTypeAggregatedListSchema,
  MachineTypeListSchema,
  MachineTypesScopedListSchema,
  ManagedInstanceSchema,
  ManagedInstanceInstanceHealthSchema,
  ManagedInstanceLastAttemptSchema,
  ManagedInstanceVersionSchema,
  MetadataSchema,
  MetadataFilterSchema,
  MetadataFilterLabelMatchSchema,
  NamedPortSchema,
  NatIpInfoSchema,
  NatIpInfoNatIpInfoMappingSchema,
  NatIpInfoResponseSchema,
  NetworkSchema,
  NetworkAttachmentSchema,
  NetworkAttachmentAggregatedListSchema,
  NetworkAttachmentConnectedEndpointSchema,
  NetworkAttachmentListSchema,
  NetworkAttachmentsScopedListSchema,
  NetworkEdgeSecurityServiceSchema,
  NetworkEdgeSecurityServiceAggregatedListSchema,
  NetworkEdgeSecurityServicesScopedListSchema,
  NetworkEndpointSchema,
  NetworkEndpointGroupSchema,
  NetworkEndpointGroupAggregatedListSchema,
  NetworkEndpointGroupAppEngineSchema,
  NetworkEndpointGroupCloudFunctionSchema,
  NetworkEndpointGroupCloudRunSchema,
  NetworkEndpointGroupListSchema,
  NetworkEndpointGroupPscDataSchema,
  NetworkEndpointGroupsAttachEndpointsRequestSchema,
  NetworkEndpointGroupsDetachEndpointsRequestSchema,
  NetworkEndpointGroupsListEndpointsRequestSchema,
  NetworkEndpointGroupsListNetworkEndpointsSchema,
  NetworkEndpointGroupsScopedListSchema,
  NetworkEndpointWithHealthStatusSchema,
  NetworkInterfaceSchema,
  NetworkListSchema,
  NetworkPeeringSchema,
  NetworkPerformanceConfigSchema,
  NetworkRoutingConfigSchema,
  NetworksAddPeeringRequestSchema,
  NetworksGetEffectiveFirewallsResponseSchema,
  NetworksGetEffectiveFirewallsResponseEffectiveFirewallPolicySchema,
  NetworksRemovePeeringRequestSchema,
  NetworksUpdatePeeringRequestSchema,
  NodeGroupSchema,
  NodeGroupAggregatedListSchema,
  NodeGroupAutoscalingPolicySchema,
  NodeGroupListSchema,
  NodeGroupMaintenanceWindowSchema,
  NodeGroupNodeSchema,
  NodeGroupsAddNodesRequestSchema,
  NodeGroupsDeleteNodesRequestSchema,
  NodeGroupsListNodesSchema,
  NodeGroupsScopedListSchema,
  NodeGroupsSetNodeTemplateRequestSchema,
  NodeGroupsSimulateMaintenanceEventRequestSchema,
  NodeTemplateSchema,
  NodeTemplateAggregatedListSchema,
  NodeTemplateListSchema,
  NodeTemplateNodeTypeFlexibilitySchema,
  NodeTemplatesScopedListSchema,
  NodeTypeSchema,
  NodeTypeAggregatedListSchema,
  NodeTypeListSchema,
  NodeTypesScopedListSchema,
  NotificationEndpointSchema,
  NotificationEndpointGrpcSettingsSchema,
  NotificationEndpointListSchema,
  OperationSchema,
  OperationAggregatedListSchema,
  OperationListSchema,
  OperationsScopedListSchema,
  OutlierDetectionSchema,
  PacketIntervalsSchema,
  PacketMirroringSchema,
  PacketMirroringAggregatedListSchema,
  PacketMirroringFilterSchema,
  PacketMirroringForwardingRuleInfoSchema,
  PacketMirroringListSchema,
  PacketMirroringMirroredResourceInfoSchema,
  PacketMirroringMirroredResourceInfoInstanceInfoSchema,
  PacketMirroringMirroredResourceInfoSubnetInfoSchema,
  PacketMirroringNetworkInfoSchema,
  PacketMirroringsScopedListSchema,
  PathMatcherSchema,
  PathRuleSchema,
  PerInstanceConfigSchema,
  PolicySchema,
  PreconfiguredWafSetSchema,
  PreservedStateSchema,
  PreservedStatePreservedDiskSchema,
  PreservedStatePreservedNetworkIpSchema,
  PreservedStatePreservedNetworkIpIpAddressSchema,
  ProjectSchema,
  ProjectsDisableXpnResourceRequestSchema,
  ProjectsEnableXpnResourceRequestSchema,
  ProjectsGetXpnResourcesSchema,
  ProjectsListXpnHostsRequestSchema,
  ProjectsSetCloudArmorTierRequestSchema,
  ProjectsSetDefaultNetworkTierRequestSchema,
  PublicAdvertisedPrefixSchema,
  PublicAdvertisedPrefixListSchema,
  PublicAdvertisedPrefixPublicDelegatedPrefixSchema,
  PublicDelegatedPrefixSchema,
  PublicDelegatedPrefixAggregatedListSchema,
  PublicDelegatedPrefixListSchema,
  PublicDelegatedPrefixPublicDelegatedSubPrefixSchema,
  PublicDelegatedPrefixesScopedListSchema,
  QuotaSchema,
  QuotaExceededInfoSchema,
  ReferenceSchema,
  RegionSchema,
  RegionAddressesMoveRequestSchema,
  RegionAutoscalerListSchema,
  RegionDiskTypeListSchema,
  RegionDisksAddResourcePoliciesRequestSchema,
  RegionDisksRemoveResourcePoliciesRequestSchema,
  RegionDisksResizeRequestSchema,
  RegionDisksStartAsyncReplicationRequestSchema,
  RegionInstanceGroupListSchema,
  RegionInstanceGroupManagerDeleteInstanceConfigReqSchema,
  RegionInstanceGroupManagerListSchema,
  RegionInstanceGroupManagerPatchInstanceConfigReqSchema,
  RegionInstanceGroupManagerUpdateInstanceConfigReqSchema,
  RegionInstanceGroupManagersAbandonInstancesRequestSchema,
  RegionInstanceGroupManagersApplyUpdatesRequestSchema,
  RegionInstanceGroupManagersCreateInstancesRequestSchema,
  RegionInstanceGroupManagersDeleteInstancesRequestSchema,
  RegionInstanceGroupManagersListErrorsResponseSchema,
  RegionInstanceGroupManagersListInstanceConfigsRespSchema,
  RegionInstanceGroupManagersListInstancesResponseSchema,
  RegionInstanceGroupManagersRecreateRequestSchema,
  RegionInstanceGroupManagersSetTargetPoolsRequestSchema,
  RegionInstanceGroupManagersSetTemplateRequestSchema,
  RegionInstanceGroupsListInstancesSchema,
  RegionInstanceGroupsListInstancesRequestSchema,
  RegionInstanceGroupsSetNamedPortsRequestSchema,
  RegionListSchema,
  RegionNetworkEndpointGroupsAttachEndpointsRequestSchema,
  RegionNetworkEndpointGroupsDetachEndpointsRequestSchema,
  RegionNetworkFirewallPoliciesGetEffectiveFirewallsResponseSchema,
  RegionNetworkFirewallPoliciesGetEffectiveFirewallsResponseEffectiveFirewallPolicySchema,
  RegionSetLabelsRequestSchema,
  RegionSetPolicyRequestSchema,
  RegionTargetHttpsProxiesSetSslCertificatesRequestSchema,
  RegionUrlMapsValidateRequestSchema,
  RequestMirrorPolicySchema,
  ReservationSchema,
  ReservationAffinitySchema,
  ReservationAggregatedListSchema,
  ReservationListSchema,
  ReservationsResizeRequestSchema,
  ReservationsScopedListSchema,
  ResourceCommitmentSchema,
  ResourceGroupReferenceSchema,
  ResourcePoliciesScopedListSchema,
  ResourcePolicySchema,
  ResourcePolicyAggregatedListSchema,
  ResourcePolicyDailyCycleSchema,
  ResourcePolicyDiskConsistencyGroupPolicySchema,
  ResourcePolicyGroupPlacementPolicySchema,
  ResourcePolicyHourlyCycleSchema,
  ResourcePolicyInstanceSchedulePolicySchema,
  ResourcePolicyInstanceSchedulePolicyScheduleSchema,
  ResourcePolicyListSchema,
  ResourcePolicyResourceStatusSchema,
  ResourcePolicyResourceStatusInstanceSchedulePolicyStatusSchema,
  ResourcePolicySnapshotSchedulePolicySchema,
  ResourcePolicySnapshotSchedulePolicyRetentionPolicySchema,
  ResourcePolicySnapshotSchedulePolicyScheduleSchema,
  ResourcePolicySnapshotSchedulePolicySnapshotPropertiesSchema,
  ResourcePolicyWeeklyCycleSchema,
  ResourcePolicyWeeklyCycleDayOfWeekSchema,
  ResourceStatusSchema,
  RouteSchema,
  RouteAsPathSchema,
  RouteListSchema,
  RouterSchema,
  RouterAdvertisedIpRangeSchema,
  RouterAggregatedListSchema,
  RouterBgpSchema,
  RouterBgpPeerSchema,
  RouterBgpPeerBfdSchema,
  RouterBgpPeerCustomLearnedIpRangeSchema,
  RouterInterfaceSchema,
  RouterListSchema,
  RouterMd5AuthenticationKeySchema,
  RouterNatSchema,
  RouterNatLogConfigSchema,
  RouterNatRuleSchema,
  RouterNatRuleActionSchema,
  RouterNatSubnetworkToNatSchema,
  RouterStatusSchema,
  RouterStatusBgpPeerStatusSchema,
  RouterStatusNatStatusSchema,
  RouterStatusNatStatusNatRuleStatusSchema,
  RouterStatusResponseSchema,
  RoutersPreviewResponseSchema,
  RoutersScopedListSchema,
  RuleSchema,
  SSLHealthCheckSchema,
  SavedAttachedDiskSchema,
  SavedDiskSchema,
  ScalingScheduleStatusSchema,
  SchedulingSchema,
  SchedulingNodeAffinitySchema,
  ScreenshotSchema,
  SecurityPoliciesAggregatedListSchema,
  SecurityPoliciesListPreconfiguredExpressionSetsResponseSchema,
  SecurityPoliciesScopedListSchema,
  SecurityPoliciesWafConfigSchema,
  SecurityPolicySchema,
  SecurityPolicyAdaptiveProtectionConfigSchema,
  SecurityPolicyAdaptiveProtectionConfigLayer7DdosDefenseConfigSchema,
  SecurityPolicyAdaptiveProtectionConfigLayer7DdosDefenseConfigThresholdConfigSchema,
  SecurityPolicyAdvancedOptionsConfigSchema,
  SecurityPolicyAdvancedOptionsConfigJsonCustomConfigSchema,
  SecurityPolicyDdosProtectionConfigSchema,
  SecurityPolicyListSchema,
  SecurityPolicyRecaptchaOptionsConfigSchema,
  SecurityPolicyReferenceSchema,
  SecurityPolicyRuleSchema,
  SecurityPolicyRuleHttpHeaderActionSchema,
  SecurityPolicyRuleHttpHeaderActionHttpHeaderOptionSchema,
  SecurityPolicyRuleMatcherSchema,
  SecurityPolicyRuleMatcherConfigSchema,
  SecurityPolicyRuleMatcherExprOptionsSchema,
  SecurityPolicyRuleMatcherExprOptionsRecaptchaOptionsSchema,
  SecurityPolicyRuleNetworkMatcherSchema,
  SecurityPolicyRuleNetworkMatcherUserDefinedFieldMatchSchema,
  SecurityPolicyRulePreconfiguredWafConfigSchema,
  SecurityPolicyRulePreconfiguredWafConfigExclusionSchema,
  SecurityPolicyRulePreconfiguredWafConfigExclusionFieldParamsSchema,
  SecurityPolicyRuleRateLimitOptionsSchema,
  SecurityPolicyRuleRateLimitOptionsEnforceOnKeyConfigSchema,
  SecurityPolicyRuleRateLimitOptionsThresholdSchema,
  SecurityPolicyRuleRedirectOptionsSchema,
  SecurityPolicyUserDefinedFieldSchema,
  SecuritySettingsSchema,
  SerialPortOutputSchema,
  ServerBindingSchema,
  ServiceAccountSchema,
  ServiceAttachmentSchema,
  ServiceAttachmentAggregatedListSchema,
  ServiceAttachmentConnectedEndpointSchema,
  ServiceAttachmentConsumerProjectLimitSchema,
  ServiceAttachmentListSchema,
  ServiceAttachmentsScopedListSchema,
  SetCommonInstanceMetadataOperationMetadataSchema,
  SetCommonInstanceMetadataOperationMetadataPerLocationOperationInfoSchema,
  ShareSettingsSchema,
  ShareSettingsProjectConfigSchema,
  ShieldedInstanceConfigSchema,
  ShieldedInstanceIdentitySchema,
  ShieldedInstanceIdentityEntrySchema,
  ShieldedInstanceIntegrityPolicySchema,
  SignedUrlKeySchema,
  SnapshotSchema,
  SnapshotListSchema,
  SnapshotSettingsSchema,
  SnapshotSettingsStorageLocationSettingsSchema,
  SnapshotSettingsStorageLocationSettingsStorageLocationPreferenceSchema,
  SourceDiskEncryptionKeySchema,
  SourceInstanceParamsSchema,
  SourceInstancePropertiesSchema,
  SslCertificateSchema,
  SslCertificateAggregatedListSchema,
  SslCertificateListSchema,
  SslCertificateManagedSslCertificateSchema,
  SslCertificateSelfManagedSslCertificateSchema,
  SslCertificatesScopedListSchema,
  SslPoliciesAggregatedListSchema,
  SslPoliciesListSchema,
  SslPoliciesListAvailableFeaturesResponseSchema,
  SslPoliciesScopedListSchema,
  SslPolicySchema,
  SslPolicyReferenceSchema,
  StatefulPolicySchema,
  StatefulPolicyPreservedStateSchema,
  StatefulPolicyPreservedStateDiskDeviceSchema,
  StatefulPolicyPreservedStateNetworkIpSchema,
  StatusSchema,
  SubnetworkSchema,
  SubnetworkAggregatedListSchema,
  SubnetworkListSchema,
  SubnetworkLogConfigSchema,
  SubnetworkSecondaryRangeSchema,
  SubnetworksExpandIpCidrRangeRequestSchema,
  SubnetworksScopedListSchema,
  SubnetworksSetPrivateIpGoogleAccessRequestSchema,
  SubsettingSchema,
  TCPHealthCheckSchema,
  TagsSchema,
  TargetGrpcProxySchema,
  TargetGrpcProxyListSchema,
  TargetHttpProxiesScopedListSchema,
  TargetHttpProxySchema,
  TargetHttpProxyAggregatedListSchema,
  TargetHttpProxyListSchema,
  TargetHttpsProxiesScopedListSchema,
  TargetHttpsProxiesSetCertificateMapRequestSchema,
  TargetHttpsProxiesSetQuicOverrideRequestSchema,
  TargetHttpsProxiesSetSslCertificatesRequestSchema,
  TargetHttpsProxySchema,
  TargetHttpsProxyAggregatedListSchema,
  TargetHttpsProxyListSchema,
  TargetInstanceSchema,
  TargetInstanceAggregatedListSchema,
  TargetInstanceListSchema,
  TargetInstancesScopedListSchema,
  TargetPoolSchema,
  TargetPoolAggregatedListSchema,
  TargetPoolInstanceHealthSchema,
  TargetPoolListSchema,
  TargetPoolsAddHealthCheckRequestSchema,
  TargetPoolsAddInstanceRequestSchema,
  TargetPoolsRemoveHealthCheckRequestSchema,
  TargetPoolsRemoveInstanceRequestSchema,
  TargetPoolsScopedListSchema,
  TargetReferenceSchema,
  TargetSslProxiesSetBackendServiceRequestSchema,
  TargetSslProxiesSetCertificateMapRequestSchema,
  TargetSslProxiesSetProxyHeaderRequestSchema,
  TargetSslProxiesSetSslCertificatesRequestSchema,
  TargetSslProxySchema,
  TargetSslProxyListSchema,
  TargetTcpProxiesScopedListSchema,
  TargetTcpProxiesSetBackendServiceRequestSchema,
  TargetTcpProxiesSetProxyHeaderRequestSchema,
  TargetTcpProxySchema,
  TargetTcpProxyAggregatedListSchema,
  TargetTcpProxyListSchema,
  TargetVpnGatewaySchema,
  TargetVpnGatewayAggregatedListSchema,
  TargetVpnGatewayListSchema,
  TargetVpnGatewaysScopedListSchema,
  TestFailureSchema,
  TestPermissionsRequestSchema,
  TestPermissionsResponseSchema,
  Uint128Schema,
  UpcomingMaintenanceSchema,
  UrlMapSchema,
  UrlMapListSchema,
  UrlMapReferenceSchema,
  UrlMapTestSchema,
  UrlMapTestHeaderSchema,
  UrlMapValidationResultSchema,
  UrlMapsAggregatedListSchema,
  UrlMapsScopedListSchema,
  UrlMapsValidateRequestSchema,
  UrlMapsValidateResponseSchema,
  UrlRewriteSchema,
  UsableSubnetworkSchema,
  UsableSubnetworkSecondaryRangeSchema,
  UsableSubnetworksAggregatedListSchema,
  UsageExportLocationSchema,
  VmEndpointNatMappingsSchema,
  VmEndpointNatMappingsInterfaceNatMappingsSchema,
  VmEndpointNatMappingsInterfaceNatMappingsNatRuleMappingsSchema,
  VmEndpointNatMappingsListSchema,
  VpnGatewaySchema,
  VpnGatewayAggregatedListSchema,
  VpnGatewayListSchema,
  VpnGatewayStatusSchema,
  VpnGatewayStatusHighAvailabilityRequirementStateSchema,
  VpnGatewayStatusTunnelSchema,
  VpnGatewayStatusVpnConnectionSchema,
  VpnGatewayVpnGatewayInterfaceSchema,
  VpnGatewaysGetStatusResponseSchema,
  VpnGatewaysScopedListSchema,
  VpnTunnelSchema,
  VpnTunnelAggregatedListSchema,
  VpnTunnelListSchema,
  VpnTunnelsScopedListSchema,
  WafExpressionSetSchema,
  WafExpressionSetExpressionSchema,
  WeightedBackendServiceSchema,
  XpnHostListSchema,
  XpnResourceIdSchema,
  ZoneSchema,
  ZoneListSchema,
  ZoneSetLabelsRequestSchema,
  ZoneSetPolicyRequestSchema,
} from '../../components/schemas'
import { ProjectsModel } from './model'

export const projects = new Elysia()
  .model({
    AWSV4Signature: AWSV4SignatureSchema,
    AcceleratorConfig: AcceleratorConfigSchema,
    AcceleratorType: AcceleratorTypeSchema,
    AcceleratorTypeAggregatedList: AcceleratorTypeAggregatedListSchema,
    AcceleratorTypeList: AcceleratorTypeListSchema,
    AcceleratorTypesScopedList: AcceleratorTypesScopedListSchema,
    AccessConfig: AccessConfigSchema,
    Address: AddressSchema,
    AddressAggregatedList: AddressAggregatedListSchema,
    AddressList: AddressListSchema,
    AddressesScopedList: AddressesScopedListSchema,
    AdvancedMachineFeatures: AdvancedMachineFeaturesSchema,
    AliasIpRange: AliasIpRangeSchema,
    AllocationAggregateReservation: AllocationAggregateReservationSchema,
    AllocationAggregateReservationReservedResourceInfo:
      AllocationAggregateReservationReservedResourceInfoSchema,
    AllocationAggregateReservationReservedResourceInfoAccelerator:
      AllocationAggregateReservationReservedResourceInfoAcceleratorSchema,
    AllocationResourceStatus: AllocationResourceStatusSchema,
    AllocationResourceStatusSpecificSKUAllocation:
      AllocationResourceStatusSpecificSKUAllocationSchema,
    AllocationSpecificSKUAllocationAllocatedInstancePropertiesReservedDisk:
      AllocationSpecificSKUAllocationAllocatedInstancePropertiesReservedDiskSchema,
    AllocationSpecificSKUAllocationReservedInstanceProperties:
      AllocationSpecificSKUAllocationReservedInstancePropertiesSchema,
    AllocationSpecificSKUReservation: AllocationSpecificSKUReservationSchema,
    AttachedDisk: AttachedDiskSchema,
    AttachedDiskInitializeParams: AttachedDiskInitializeParamsSchema,
    AuditConfig: AuditConfigSchema,
    AuditLogConfig: AuditLogConfigSchema,
    AuthorizationLoggingOptions: AuthorizationLoggingOptionsSchema,
    Autoscaler: AutoscalerSchema,
    AutoscalerAggregatedList: AutoscalerAggregatedListSchema,
    AutoscalerList: AutoscalerListSchema,
    AutoscalerStatusDetails: AutoscalerStatusDetailsSchema,
    AutoscalersScopedList: AutoscalersScopedListSchema,
    AutoscalingPolicy: AutoscalingPolicySchema,
    AutoscalingPolicyCpuUtilization: AutoscalingPolicyCpuUtilizationSchema,
    AutoscalingPolicyCustomMetricUtilization: AutoscalingPolicyCustomMetricUtilizationSchema,
    AutoscalingPolicyLoadBalancingUtilization: AutoscalingPolicyLoadBalancingUtilizationSchema,
    AutoscalingPolicyScaleInControl: AutoscalingPolicyScaleInControlSchema,
    AutoscalingPolicyScalingSchedule: AutoscalingPolicyScalingScheduleSchema,
    Backend: BackendSchema,
    BackendBucket: BackendBucketSchema,
    BackendBucketCdnPolicy: BackendBucketCdnPolicySchema,
    BackendBucketCdnPolicyBypassCacheOnRequestHeader:
      BackendBucketCdnPolicyBypassCacheOnRequestHeaderSchema,
    BackendBucketCdnPolicyCacheKeyPolicy: BackendBucketCdnPolicyCacheKeyPolicySchema,
    BackendBucketCdnPolicyNegativeCachingPolicy: BackendBucketCdnPolicyNegativeCachingPolicySchema,
    BackendBucketList: BackendBucketListSchema,
    BackendService: BackendServiceSchema,
    BackendServiceAggregatedList: BackendServiceAggregatedListSchema,
    BackendServiceCdnPolicy: BackendServiceCdnPolicySchema,
    BackendServiceCdnPolicyBypassCacheOnRequestHeader:
      BackendServiceCdnPolicyBypassCacheOnRequestHeaderSchema,
    BackendServiceCdnPolicyNegativeCachingPolicy:
      BackendServiceCdnPolicyNegativeCachingPolicySchema,
    BackendServiceConnectionTrackingPolicy: BackendServiceConnectionTrackingPolicySchema,
    BackendServiceFailoverPolicy: BackendServiceFailoverPolicySchema,
    BackendServiceGroupHealth: BackendServiceGroupHealthSchema,
    BackendServiceIAP: BackendServiceIAPSchema,
    BackendServiceList: BackendServiceListSchema,
    BackendServiceListUsable: BackendServiceListUsableSchema,
    BackendServiceLocalityLoadBalancingPolicyConfig:
      BackendServiceLocalityLoadBalancingPolicyConfigSchema,
    BackendServiceLocalityLoadBalancingPolicyConfigCustomPolicy:
      BackendServiceLocalityLoadBalancingPolicyConfigCustomPolicySchema,
    BackendServiceLocalityLoadBalancingPolicyConfigPolicy:
      BackendServiceLocalityLoadBalancingPolicyConfigPolicySchema,
    BackendServiceLogConfig: BackendServiceLogConfigSchema,
    BackendServiceReference: BackendServiceReferenceSchema,
    BackendServiceUsedBy: BackendServiceUsedBySchema,
    BackendServicesScopedList: BackendServicesScopedListSchema,
    BfdPacket: BfdPacketSchema,
    BfdStatus: BfdStatusSchema,
    BfdStatusPacketCounts: BfdStatusPacketCountsSchema,
    Binding: BindingSchema,
    BulkInsertDiskResource: BulkInsertDiskResourceSchema,
    BulkInsertInstanceResource: BulkInsertInstanceResourceSchema,
    BulkInsertInstanceResourcePerInstanceProperties:
      BulkInsertInstanceResourcePerInstancePropertiesSchema,
    BulkInsertOperationStatus: BulkInsertOperationStatusSchema,
    CacheInvalidationRule: CacheInvalidationRuleSchema,
    CacheKeyPolicy: CacheKeyPolicySchema,
    CircuitBreakers: CircuitBreakersSchema,
    Commitment: CommitmentSchema,
    CommitmentAggregatedList: CommitmentAggregatedListSchema,
    CommitmentList: CommitmentListSchema,
    CommitmentsScopedList: CommitmentsScopedListSchema,
    Condition: ConditionSchema,
    ConfidentialInstanceConfig: ConfidentialInstanceConfigSchema,
    ConnectionDraining: ConnectionDrainingSchema,
    ConsistentHashLoadBalancerSettings: ConsistentHashLoadBalancerSettingsSchema,
    ConsistentHashLoadBalancerSettingsHttpCookie:
      ConsistentHashLoadBalancerSettingsHttpCookieSchema,
    CorsPolicy: CorsPolicySchema,
    CustomerEncryptionKey: CustomerEncryptionKeySchema,
    CustomerEncryptionKeyProtectedDisk: CustomerEncryptionKeyProtectedDiskSchema,
    DeprecationStatus: DeprecationStatusSchema,
    Disk: DiskSchema,
    DiskAggregatedList: DiskAggregatedListSchema,
    DiskAsyncReplication: DiskAsyncReplicationSchema,
    DiskAsyncReplicationList: DiskAsyncReplicationListSchema,
    DiskInstantiationConfig: DiskInstantiationConfigSchema,
    DiskList: DiskListSchema,
    DiskMoveRequest: DiskMoveRequestSchema,
    DiskParams: DiskParamsSchema,
    DiskResourceStatus: DiskResourceStatusSchema,
    DiskResourceStatusAsyncReplicationStatus: DiskResourceStatusAsyncReplicationStatusSchema,
    DiskType: DiskTypeSchema,
    DiskTypeAggregatedList: DiskTypeAggregatedListSchema,
    DiskTypeList: DiskTypeListSchema,
    DiskTypesScopedList: DiskTypesScopedListSchema,
    DisksAddResourcePoliciesRequest: DisksAddResourcePoliciesRequestSchema,
    DisksRemoveResourcePoliciesRequest: DisksRemoveResourcePoliciesRequestSchema,
    DisksResizeRequest: DisksResizeRequestSchema,
    DisksScopedList: DisksScopedListSchema,
    DisksStartAsyncReplicationRequest: DisksStartAsyncReplicationRequestSchema,
    DisksStopGroupAsyncReplicationResource: DisksStopGroupAsyncReplicationResourceSchema,
    DisplayDevice: DisplayDeviceSchema,
    DistributionPolicy: DistributionPolicySchema,
    DistributionPolicyZoneConfiguration: DistributionPolicyZoneConfigurationSchema,
    Duration: DurationSchema,
    ErrorInfo: ErrorInfoSchema,
    ExchangedPeeringRoute: ExchangedPeeringRouteSchema,
    ExchangedPeeringRoutesList: ExchangedPeeringRoutesListSchema,
    Expr: ExprSchema,
    ExternalVpnGateway: ExternalVpnGatewaySchema,
    ExternalVpnGatewayInterface: ExternalVpnGatewayInterfaceSchema,
    ExternalVpnGatewayList: ExternalVpnGatewayListSchema,
    FileContentBuffer: FileContentBufferSchema,
    Firewall: FirewallSchema,
    FirewallList: FirewallListSchema,
    FirewallLogConfig: FirewallLogConfigSchema,
    FirewallPolicy: FirewallPolicySchema,
    FirewallPolicyAssociation: FirewallPolicyAssociationSchema,
    FirewallPolicyList: FirewallPolicyListSchema,
    FirewallPolicyRule: FirewallPolicyRuleSchema,
    FirewallPolicyRuleMatcher: FirewallPolicyRuleMatcherSchema,
    FirewallPolicyRuleMatcherLayer4Config: FirewallPolicyRuleMatcherLayer4ConfigSchema,
    FirewallPolicyRuleSecureTag: FirewallPolicyRuleSecureTagSchema,
    FixedOrPercent: FixedOrPercentSchema,
    ForwardingRule: ForwardingRuleSchema,
    ForwardingRuleAggregatedList: ForwardingRuleAggregatedListSchema,
    ForwardingRuleList: ForwardingRuleListSchema,
    ForwardingRuleReference: ForwardingRuleReferenceSchema,
    ForwardingRuleServiceDirectoryRegistration: ForwardingRuleServiceDirectoryRegistrationSchema,
    ForwardingRulesScopedList: ForwardingRulesScopedListSchema,
    GRPCHealthCheck: GRPCHealthCheckSchema,
    GlobalAddressesMoveRequest: GlobalAddressesMoveRequestSchema,
    GlobalNetworkEndpointGroupsAttachEndpointsRequest:
      GlobalNetworkEndpointGroupsAttachEndpointsRequestSchema,
    GlobalNetworkEndpointGroupsDetachEndpointsRequest:
      GlobalNetworkEndpointGroupsDetachEndpointsRequestSchema,
    GlobalSetLabelsRequest: GlobalSetLabelsRequestSchema,
    GlobalSetPolicyRequest: GlobalSetPolicyRequestSchema,
    GuestAttributes: GuestAttributesSchema,
    GuestAttributesEntry: GuestAttributesEntrySchema,
    GuestAttributesValue: GuestAttributesValueSchema,
    GuestOsFeature: GuestOsFeatureSchema,
    HTTP2HealthCheck: HTTP2HealthCheckSchema,
    HTTPHealthCheck: HTTPHealthCheckSchema,
    HTTPSHealthCheck: HTTPSHealthCheckSchema,
    HealthCheck: HealthCheckSchema,
    HealthCheckList: HealthCheckListSchema,
    HealthCheckLogConfig: HealthCheckLogConfigSchema,
    HealthCheckReference: HealthCheckReferenceSchema,
    HealthCheckService: HealthCheckServiceSchema,
    HealthCheckServiceReference: HealthCheckServiceReferenceSchema,
    HealthCheckServicesList: HealthCheckServicesListSchema,
    HealthChecksAggregatedList: HealthChecksAggregatedListSchema,
    HealthChecksScopedList: HealthChecksScopedListSchema,
    HealthStatus: HealthStatusSchema,
    HealthStatusForNetworkEndpoint: HealthStatusForNetworkEndpointSchema,
    Help: HelpSchema,
    HelpLink: HelpLinkSchema,
    HostRule: HostRuleSchema,
    HttpFaultAbort: HttpFaultAbortSchema,
    HttpFaultDelay: HttpFaultDelaySchema,
    HttpFaultInjection: HttpFaultInjectionSchema,
    HttpHeaderAction: HttpHeaderActionSchema,
    HttpHeaderMatch: HttpHeaderMatchSchema,
    HttpHeaderOption: HttpHeaderOptionSchema,
    HttpHealthCheck: HttpHealthCheckSchema,
    HttpHealthCheckList: HttpHealthCheckListSchema,
    HttpQueryParameterMatch: HttpQueryParameterMatchSchema,
    HttpRedirectAction: HttpRedirectActionSchema,
    HttpRetryPolicy: HttpRetryPolicySchema,
    HttpRouteAction: HttpRouteActionSchema,
    HttpRouteRule: HttpRouteRuleSchema,
    HttpRouteRuleMatch: HttpRouteRuleMatchSchema,
    HttpsHealthCheck: HttpsHealthCheckSchema,
    HttpsHealthCheckList: HttpsHealthCheckListSchema,
    Image: ImageSchema,
    ImageFamilyView: ImageFamilyViewSchema,
    ImageList: ImageListSchema,
    InitialStateConfig: InitialStateConfigSchema,
    Instance: InstanceSchema,
    InstanceAggregatedList: InstanceAggregatedListSchema,
    InstanceConsumptionData: InstanceConsumptionDataSchema,
    InstanceConsumptionInfo: InstanceConsumptionInfoSchema,
    InstanceGroup: InstanceGroupSchema,
    InstanceGroupAggregatedList: InstanceGroupAggregatedListSchema,
    InstanceGroupList: InstanceGroupListSchema,
    InstanceGroupManager: InstanceGroupManagerSchema,
    InstanceGroupManagerActionsSummary: InstanceGroupManagerActionsSummarySchema,
    InstanceGroupManagerAggregatedList: InstanceGroupManagerAggregatedListSchema,
    InstanceGroupManagerAllInstancesConfig: InstanceGroupManagerAllInstancesConfigSchema,
    InstanceGroupManagerAutoHealingPolicy: InstanceGroupManagerAutoHealingPolicySchema,
    InstanceGroupManagerInstanceLifecyclePolicy: InstanceGroupManagerInstanceLifecyclePolicySchema,
    InstanceGroupManagerList: InstanceGroupManagerListSchema,
    InstanceGroupManagerStatus: InstanceGroupManagerStatusSchema,
    InstanceGroupManagerStatusAllInstancesConfig:
      InstanceGroupManagerStatusAllInstancesConfigSchema,
    InstanceGroupManagerStatusStateful: InstanceGroupManagerStatusStatefulSchema,
    InstanceGroupManagerStatusStatefulPerInstanceConfigs:
      InstanceGroupManagerStatusStatefulPerInstanceConfigsSchema,
    InstanceGroupManagerStatusVersionTarget: InstanceGroupManagerStatusVersionTargetSchema,
    InstanceGroupManagerUpdatePolicy: InstanceGroupManagerUpdatePolicySchema,
    InstanceGroupManagerVersion: InstanceGroupManagerVersionSchema,
    InstanceGroupManagersAbandonInstancesRequest:
      InstanceGroupManagersAbandonInstancesRequestSchema,
    InstanceGroupManagersApplyUpdatesRequest: InstanceGroupManagersApplyUpdatesRequestSchema,
    InstanceGroupManagersCreateInstancesRequest: InstanceGroupManagersCreateInstancesRequestSchema,
    InstanceGroupManagersDeleteInstancesRequest: InstanceGroupManagersDeleteInstancesRequestSchema,
    InstanceGroupManagersDeletePerInstanceConfigsReq:
      InstanceGroupManagersDeletePerInstanceConfigsReqSchema,
    InstanceGroupManagersListErrorsResponse: InstanceGroupManagersListErrorsResponseSchema,
    InstanceGroupManagersListManagedInstancesResponse:
      InstanceGroupManagersListManagedInstancesResponseSchema,
    InstanceGroupManagersListPerInstanceConfigsResp:
      InstanceGroupManagersListPerInstanceConfigsRespSchema,
    InstanceGroupManagersPatchPerInstanceConfigsReq:
      InstanceGroupManagersPatchPerInstanceConfigsReqSchema,
    InstanceGroupManagersRecreateInstancesRequest:
      InstanceGroupManagersRecreateInstancesRequestSchema,
    InstanceGroupManagersScopedList: InstanceGroupManagersScopedListSchema,
    InstanceGroupManagersSetInstanceTemplateRequest:
      InstanceGroupManagersSetInstanceTemplateRequestSchema,
    InstanceGroupManagersSetTargetPoolsRequest: InstanceGroupManagersSetTargetPoolsRequestSchema,
    InstanceGroupManagersUpdatePerInstanceConfigsReq:
      InstanceGroupManagersUpdatePerInstanceConfigsReqSchema,
    InstanceGroupsAddInstancesRequest: InstanceGroupsAddInstancesRequestSchema,
    InstanceGroupsListInstances: InstanceGroupsListInstancesSchema,
    InstanceGroupsListInstancesRequest: InstanceGroupsListInstancesRequestSchema,
    InstanceGroupsRemoveInstancesRequest: InstanceGroupsRemoveInstancesRequestSchema,
    InstanceGroupsScopedList: InstanceGroupsScopedListSchema,
    InstanceGroupsSetNamedPortsRequest: InstanceGroupsSetNamedPortsRequestSchema,
    InstanceList: InstanceListSchema,
    InstanceListReferrers: InstanceListReferrersSchema,
    InstanceManagedByIgmError: InstanceManagedByIgmErrorSchema,
    InstanceManagedByIgmErrorInstanceActionDetails:
      InstanceManagedByIgmErrorInstanceActionDetailsSchema,
    InstanceManagedByIgmErrorManagedInstanceError:
      InstanceManagedByIgmErrorManagedInstanceErrorSchema,
    InstanceMoveRequest: InstanceMoveRequestSchema,
    InstanceParams: InstanceParamsSchema,
    InstanceProperties: InstancePropertiesSchema,
    InstancePropertiesPatch: InstancePropertiesPatchSchema,
    InstanceReference: InstanceReferenceSchema,
    InstanceTemplate: InstanceTemplateSchema,
    InstanceTemplateAggregatedList: InstanceTemplateAggregatedListSchema,
    InstanceTemplateList: InstanceTemplateListSchema,
    InstanceTemplatesScopedList: InstanceTemplatesScopedListSchema,
    InstanceWithNamedPorts: InstanceWithNamedPortsSchema,
    InstancesAddResourcePoliciesRequest: InstancesAddResourcePoliciesRequestSchema,
    InstancesBulkInsertOperationMetadata: InstancesBulkInsertOperationMetadataSchema,
    InstancesGetEffectiveFirewallsResponse: InstancesGetEffectiveFirewallsResponseSchema,
    InstancesGetEffectiveFirewallsResponseEffectiveFirewallPolicy:
      InstancesGetEffectiveFirewallsResponseEffectiveFirewallPolicySchema,
    InstancesRemoveResourcePoliciesRequest: InstancesRemoveResourcePoliciesRequestSchema,
    InstancesScopedList: InstancesScopedListSchema,
    InstancesSetLabelsRequest: InstancesSetLabelsRequestSchema,
    InstancesSetMachineResourcesRequest: InstancesSetMachineResourcesRequestSchema,
    InstancesSetMachineTypeRequest: InstancesSetMachineTypeRequestSchema,
    InstancesSetMinCpuPlatformRequest: InstancesSetMinCpuPlatformRequestSchema,
    InstancesSetNameRequest: InstancesSetNameRequestSchema,
    InstancesSetSecurityPolicyRequest: InstancesSetSecurityPolicyRequestSchema,
    InstancesSetServiceAccountRequest: InstancesSetServiceAccountRequestSchema,
    InstancesStartWithEncryptionKeyRequest: InstancesStartWithEncryptionKeyRequestSchema,
    InstantSnapshot: InstantSnapshotSchema,
    InstantSnapshotAggregatedList: InstantSnapshotAggregatedListSchema,
    InstantSnapshotList: InstantSnapshotListSchema,
    InstantSnapshotResourceStatus: InstantSnapshotResourceStatusSchema,
    InstantSnapshotsScopedList: InstantSnapshotsScopedListSchema,
    Int64RangeMatch: Int64RangeMatchSchema,
    Interconnect: InterconnectSchema,
    InterconnectAttachment: InterconnectAttachmentSchema,
    InterconnectAttachmentAggregatedList: InterconnectAttachmentAggregatedListSchema,
    InterconnectAttachmentConfigurationConstraints:
      InterconnectAttachmentConfigurationConstraintsSchema,
    InterconnectAttachmentConfigurationConstraintsBgpPeerASNRange:
      InterconnectAttachmentConfigurationConstraintsBgpPeerASNRangeSchema,
    InterconnectAttachmentList: InterconnectAttachmentListSchema,
    InterconnectAttachmentPartnerMetadata: InterconnectAttachmentPartnerMetadataSchema,
    InterconnectAttachmentPrivateInfo: InterconnectAttachmentPrivateInfoSchema,
    InterconnectAttachmentsScopedList: InterconnectAttachmentsScopedListSchema,
    InterconnectCircuitInfo: InterconnectCircuitInfoSchema,
    InterconnectDiagnostics: InterconnectDiagnosticsSchema,
    InterconnectDiagnosticsARPEntry: InterconnectDiagnosticsARPEntrySchema,
    InterconnectDiagnosticsLinkLACPStatus: InterconnectDiagnosticsLinkLACPStatusSchema,
    InterconnectDiagnosticsLinkOpticalPower: InterconnectDiagnosticsLinkOpticalPowerSchema,
    InterconnectDiagnosticsLinkStatus: InterconnectDiagnosticsLinkStatusSchema,
    InterconnectDiagnosticsMacsecStatus: InterconnectDiagnosticsMacsecStatusSchema,
    InterconnectList: InterconnectListSchema,
    InterconnectLocation: InterconnectLocationSchema,
    InterconnectLocationList: InterconnectLocationListSchema,
    InterconnectLocationRegionInfo: InterconnectLocationRegionInfoSchema,
    InterconnectMacsec: InterconnectMacsecSchema,
    InterconnectMacsecConfig: InterconnectMacsecConfigSchema,
    InterconnectMacsecConfigPreSharedKey: InterconnectMacsecConfigPreSharedKeySchema,
    InterconnectMacsecPreSharedKey: InterconnectMacsecPreSharedKeySchema,
    InterconnectOutageNotification: InterconnectOutageNotificationSchema,
    InterconnectRemoteLocation: InterconnectRemoteLocationSchema,
    InterconnectRemoteLocationConstraints: InterconnectRemoteLocationConstraintsSchema,
    InterconnectRemoteLocationConstraintsSubnetLengthRange:
      InterconnectRemoteLocationConstraintsSubnetLengthRangeSchema,
    InterconnectRemoteLocationList: InterconnectRemoteLocationListSchema,
    InterconnectRemoteLocationPermittedConnections:
      InterconnectRemoteLocationPermittedConnectionsSchema,
    InterconnectsGetDiagnosticsResponse: InterconnectsGetDiagnosticsResponseSchema,
    InterconnectsGetMacsecConfigResponse: InterconnectsGetMacsecConfigResponseSchema,
    License: LicenseSchema,
    LicenseCode: LicenseCodeSchema,
    LicenseCodeLicenseAlias: LicenseCodeLicenseAliasSchema,
    LicenseResourceCommitment: LicenseResourceCommitmentSchema,
    LicenseResourceRequirements: LicenseResourceRequirementsSchema,
    LicensesListResponse: LicensesListResponseSchema,
    LocalDisk: LocalDiskSchema,
    LocalizedMessage: LocalizedMessageSchema,
    LocationPolicy: LocationPolicySchema,
    LocationPolicyLocation: LocationPolicyLocationSchema,
    LocationPolicyLocationConstraints: LocationPolicyLocationConstraintsSchema,
    LogConfig: LogConfigSchema,
    LogConfigCloudAuditOptions: LogConfigCloudAuditOptionsSchema,
    LogConfigCounterOptions: LogConfigCounterOptionsSchema,
    LogConfigCounterOptionsCustomField: LogConfigCounterOptionsCustomFieldSchema,
    LogConfigDataAccessOptions: LogConfigDataAccessOptionsSchema,
    MachineImage: MachineImageSchema,
    MachineImageList: MachineImageListSchema,
    MachineType: MachineTypeSchema,
    MachineTypeAggregatedList: MachineTypeAggregatedListSchema,
    MachineTypeList: MachineTypeListSchema,
    MachineTypesScopedList: MachineTypesScopedListSchema,
    ManagedInstance: ManagedInstanceSchema,
    ManagedInstanceInstanceHealth: ManagedInstanceInstanceHealthSchema,
    ManagedInstanceLastAttempt: ManagedInstanceLastAttemptSchema,
    ManagedInstanceVersion: ManagedInstanceVersionSchema,
    Metadata: MetadataSchema,
    MetadataFilter: MetadataFilterSchema,
    MetadataFilterLabelMatch: MetadataFilterLabelMatchSchema,
    NamedPort: NamedPortSchema,
    NatIpInfo: NatIpInfoSchema,
    NatIpInfoNatIpInfoMapping: NatIpInfoNatIpInfoMappingSchema,
    NatIpInfoResponse: NatIpInfoResponseSchema,
    Network: NetworkSchema,
    NetworkAttachment: NetworkAttachmentSchema,
    NetworkAttachmentAggregatedList: NetworkAttachmentAggregatedListSchema,
    NetworkAttachmentConnectedEndpoint: NetworkAttachmentConnectedEndpointSchema,
    NetworkAttachmentList: NetworkAttachmentListSchema,
    NetworkAttachmentsScopedList: NetworkAttachmentsScopedListSchema,
    NetworkEdgeSecurityService: NetworkEdgeSecurityServiceSchema,
    NetworkEdgeSecurityServiceAggregatedList: NetworkEdgeSecurityServiceAggregatedListSchema,
    NetworkEdgeSecurityServicesScopedList: NetworkEdgeSecurityServicesScopedListSchema,
    NetworkEndpoint: NetworkEndpointSchema,
    NetworkEndpointGroup: NetworkEndpointGroupSchema,
    NetworkEndpointGroupAggregatedList: NetworkEndpointGroupAggregatedListSchema,
    NetworkEndpointGroupAppEngine: NetworkEndpointGroupAppEngineSchema,
    NetworkEndpointGroupCloudFunction: NetworkEndpointGroupCloudFunctionSchema,
    NetworkEndpointGroupCloudRun: NetworkEndpointGroupCloudRunSchema,
    NetworkEndpointGroupList: NetworkEndpointGroupListSchema,
    NetworkEndpointGroupPscData: NetworkEndpointGroupPscDataSchema,
    NetworkEndpointGroupsAttachEndpointsRequest: NetworkEndpointGroupsAttachEndpointsRequestSchema,
    NetworkEndpointGroupsDetachEndpointsRequest: NetworkEndpointGroupsDetachEndpointsRequestSchema,
    NetworkEndpointGroupsListEndpointsRequest: NetworkEndpointGroupsListEndpointsRequestSchema,
    NetworkEndpointGroupsListNetworkEndpoints: NetworkEndpointGroupsListNetworkEndpointsSchema,
    NetworkEndpointGroupsScopedList: NetworkEndpointGroupsScopedListSchema,
    NetworkEndpointWithHealthStatus: NetworkEndpointWithHealthStatusSchema,
    NetworkInterface: NetworkInterfaceSchema,
    NetworkList: NetworkListSchema,
    NetworkPeering: NetworkPeeringSchema,
    NetworkPerformanceConfig: NetworkPerformanceConfigSchema,
    NetworkRoutingConfig: NetworkRoutingConfigSchema,
    NetworksAddPeeringRequest: NetworksAddPeeringRequestSchema,
    NetworksGetEffectiveFirewallsResponse: NetworksGetEffectiveFirewallsResponseSchema,
    NetworksGetEffectiveFirewallsResponseEffectiveFirewallPolicy:
      NetworksGetEffectiveFirewallsResponseEffectiveFirewallPolicySchema,
    NetworksRemovePeeringRequest: NetworksRemovePeeringRequestSchema,
    NetworksUpdatePeeringRequest: NetworksUpdatePeeringRequestSchema,
    NodeGroup: NodeGroupSchema,
    NodeGroupAggregatedList: NodeGroupAggregatedListSchema,
    NodeGroupAutoscalingPolicy: NodeGroupAutoscalingPolicySchema,
    NodeGroupList: NodeGroupListSchema,
    NodeGroupMaintenanceWindow: NodeGroupMaintenanceWindowSchema,
    NodeGroupNode: NodeGroupNodeSchema,
    NodeGroupsAddNodesRequest: NodeGroupsAddNodesRequestSchema,
    NodeGroupsDeleteNodesRequest: NodeGroupsDeleteNodesRequestSchema,
    NodeGroupsListNodes: NodeGroupsListNodesSchema,
    NodeGroupsScopedList: NodeGroupsScopedListSchema,
    NodeGroupsSetNodeTemplateRequest: NodeGroupsSetNodeTemplateRequestSchema,
    NodeGroupsSimulateMaintenanceEventRequest: NodeGroupsSimulateMaintenanceEventRequestSchema,
    NodeTemplate: NodeTemplateSchema,
    NodeTemplateAggregatedList: NodeTemplateAggregatedListSchema,
    NodeTemplateList: NodeTemplateListSchema,
    NodeTemplateNodeTypeFlexibility: NodeTemplateNodeTypeFlexibilitySchema,
    NodeTemplatesScopedList: NodeTemplatesScopedListSchema,
    NodeType: NodeTypeSchema,
    NodeTypeAggregatedList: NodeTypeAggregatedListSchema,
    NodeTypeList: NodeTypeListSchema,
    NodeTypesScopedList: NodeTypesScopedListSchema,
    NotificationEndpoint: NotificationEndpointSchema,
    NotificationEndpointGrpcSettings: NotificationEndpointGrpcSettingsSchema,
    NotificationEndpointList: NotificationEndpointListSchema,
    Operation: OperationSchema,
    OperationAggregatedList: OperationAggregatedListSchema,
    OperationList: OperationListSchema,
    OperationsScopedList: OperationsScopedListSchema,
    OutlierDetection: OutlierDetectionSchema,
    PacketIntervals: PacketIntervalsSchema,
    PacketMirroring: PacketMirroringSchema,
    PacketMirroringAggregatedList: PacketMirroringAggregatedListSchema,
    PacketMirroringFilter: PacketMirroringFilterSchema,
    PacketMirroringForwardingRuleInfo: PacketMirroringForwardingRuleInfoSchema,
    PacketMirroringList: PacketMirroringListSchema,
    PacketMirroringMirroredResourceInfo: PacketMirroringMirroredResourceInfoSchema,
    PacketMirroringMirroredResourceInfoInstanceInfo:
      PacketMirroringMirroredResourceInfoInstanceInfoSchema,
    PacketMirroringMirroredResourceInfoSubnetInfo:
      PacketMirroringMirroredResourceInfoSubnetInfoSchema,
    PacketMirroringNetworkInfo: PacketMirroringNetworkInfoSchema,
    PacketMirroringsScopedList: PacketMirroringsScopedListSchema,
    PathMatcher: PathMatcherSchema,
    PathRule: PathRuleSchema,
    PerInstanceConfig: PerInstanceConfigSchema,
    Policy: PolicySchema,
    PreconfiguredWafSet: PreconfiguredWafSetSchema,
    PreservedState: PreservedStateSchema,
    PreservedStatePreservedDisk: PreservedStatePreservedDiskSchema,
    PreservedStatePreservedNetworkIp: PreservedStatePreservedNetworkIpSchema,
    PreservedStatePreservedNetworkIpIpAddress: PreservedStatePreservedNetworkIpIpAddressSchema,
    Project: ProjectSchema,
    ProjectsDisableXpnResourceRequest: ProjectsDisableXpnResourceRequestSchema,
    ProjectsEnableXpnResourceRequest: ProjectsEnableXpnResourceRequestSchema,
    ProjectsGetXpnResources: ProjectsGetXpnResourcesSchema,
    ProjectsListXpnHostsRequest: ProjectsListXpnHostsRequestSchema,
    ProjectsSetCloudArmorTierRequest: ProjectsSetCloudArmorTierRequestSchema,
    ProjectsSetDefaultNetworkTierRequest: ProjectsSetDefaultNetworkTierRequestSchema,
    PublicAdvertisedPrefix: PublicAdvertisedPrefixSchema,
    PublicAdvertisedPrefixList: PublicAdvertisedPrefixListSchema,
    PublicAdvertisedPrefixPublicDelegatedPrefix: PublicAdvertisedPrefixPublicDelegatedPrefixSchema,
    PublicDelegatedPrefix: PublicDelegatedPrefixSchema,
    PublicDelegatedPrefixAggregatedList: PublicDelegatedPrefixAggregatedListSchema,
    PublicDelegatedPrefixList: PublicDelegatedPrefixListSchema,
    PublicDelegatedPrefixPublicDelegatedSubPrefix:
      PublicDelegatedPrefixPublicDelegatedSubPrefixSchema,
    PublicDelegatedPrefixesScopedList: PublicDelegatedPrefixesScopedListSchema,
    Quota: QuotaSchema,
    QuotaExceededInfo: QuotaExceededInfoSchema,
    Reference: ReferenceSchema,
    Region: RegionSchema,
    RegionAddressesMoveRequest: RegionAddressesMoveRequestSchema,
    RegionAutoscalerList: RegionAutoscalerListSchema,
    RegionDiskTypeList: RegionDiskTypeListSchema,
    RegionDisksAddResourcePoliciesRequest: RegionDisksAddResourcePoliciesRequestSchema,
    RegionDisksRemoveResourcePoliciesRequest: RegionDisksRemoveResourcePoliciesRequestSchema,
    RegionDisksResizeRequest: RegionDisksResizeRequestSchema,
    RegionDisksStartAsyncReplicationRequest: RegionDisksStartAsyncReplicationRequestSchema,
    RegionInstanceGroupList: RegionInstanceGroupListSchema,
    RegionInstanceGroupManagerDeleteInstanceConfigReq:
      RegionInstanceGroupManagerDeleteInstanceConfigReqSchema,
    RegionInstanceGroupManagerList: RegionInstanceGroupManagerListSchema,
    RegionInstanceGroupManagerPatchInstanceConfigReq:
      RegionInstanceGroupManagerPatchInstanceConfigReqSchema,
    RegionInstanceGroupManagerUpdateInstanceConfigReq:
      RegionInstanceGroupManagerUpdateInstanceConfigReqSchema,
    RegionInstanceGroupManagersAbandonInstancesRequest:
      RegionInstanceGroupManagersAbandonInstancesRequestSchema,
    RegionInstanceGroupManagersApplyUpdatesRequest:
      RegionInstanceGroupManagersApplyUpdatesRequestSchema,
    RegionInstanceGroupManagersCreateInstancesRequest:
      RegionInstanceGroupManagersCreateInstancesRequestSchema,
    RegionInstanceGroupManagersDeleteInstancesRequest:
      RegionInstanceGroupManagersDeleteInstancesRequestSchema,
    RegionInstanceGroupManagersListErrorsResponse:
      RegionInstanceGroupManagersListErrorsResponseSchema,
    RegionInstanceGroupManagersListInstanceConfigsResp:
      RegionInstanceGroupManagersListInstanceConfigsRespSchema,
    RegionInstanceGroupManagersListInstancesResponse:
      RegionInstanceGroupManagersListInstancesResponseSchema,
    RegionInstanceGroupManagersRecreateRequest: RegionInstanceGroupManagersRecreateRequestSchema,
    RegionInstanceGroupManagersSetTargetPoolsRequest:
      RegionInstanceGroupManagersSetTargetPoolsRequestSchema,
    RegionInstanceGroupManagersSetTemplateRequest:
      RegionInstanceGroupManagersSetTemplateRequestSchema,
    RegionInstanceGroupsListInstances: RegionInstanceGroupsListInstancesSchema,
    RegionInstanceGroupsListInstancesRequest: RegionInstanceGroupsListInstancesRequestSchema,
    RegionInstanceGroupsSetNamedPortsRequest: RegionInstanceGroupsSetNamedPortsRequestSchema,
    RegionList: RegionListSchema,
    RegionNetworkEndpointGroupsAttachEndpointsRequest:
      RegionNetworkEndpointGroupsAttachEndpointsRequestSchema,
    RegionNetworkEndpointGroupsDetachEndpointsRequest:
      RegionNetworkEndpointGroupsDetachEndpointsRequestSchema,
    RegionNetworkFirewallPoliciesGetEffectiveFirewallsResponse:
      RegionNetworkFirewallPoliciesGetEffectiveFirewallsResponseSchema,
    RegionNetworkFirewallPoliciesGetEffectiveFirewallsResponseEffectiveFirewallPolicy:
      RegionNetworkFirewallPoliciesGetEffectiveFirewallsResponseEffectiveFirewallPolicySchema,
    RegionSetLabelsRequest: RegionSetLabelsRequestSchema,
    RegionSetPolicyRequest: RegionSetPolicyRequestSchema,
    RegionTargetHttpsProxiesSetSslCertificatesRequest:
      RegionTargetHttpsProxiesSetSslCertificatesRequestSchema,
    RegionUrlMapsValidateRequest: RegionUrlMapsValidateRequestSchema,
    RequestMirrorPolicy: RequestMirrorPolicySchema,
    Reservation: ReservationSchema,
    ReservationAffinity: ReservationAffinitySchema,
    ReservationAggregatedList: ReservationAggregatedListSchema,
    ReservationList: ReservationListSchema,
    ReservationsResizeRequest: ReservationsResizeRequestSchema,
    ReservationsScopedList: ReservationsScopedListSchema,
    ResourceCommitment: ResourceCommitmentSchema,
    ResourceGroupReference: ResourceGroupReferenceSchema,
    ResourcePoliciesScopedList: ResourcePoliciesScopedListSchema,
    ResourcePolicy: ResourcePolicySchema,
    ResourcePolicyAggregatedList: ResourcePolicyAggregatedListSchema,
    ResourcePolicyDailyCycle: ResourcePolicyDailyCycleSchema,
    ResourcePolicyDiskConsistencyGroupPolicy: ResourcePolicyDiskConsistencyGroupPolicySchema,
    ResourcePolicyGroupPlacementPolicy: ResourcePolicyGroupPlacementPolicySchema,
    ResourcePolicyHourlyCycle: ResourcePolicyHourlyCycleSchema,
    ResourcePolicyInstanceSchedulePolicy: ResourcePolicyInstanceSchedulePolicySchema,
    ResourcePolicyInstanceSchedulePolicySchedule:
      ResourcePolicyInstanceSchedulePolicyScheduleSchema,
    ResourcePolicyList: ResourcePolicyListSchema,
    ResourcePolicyResourceStatus: ResourcePolicyResourceStatusSchema,
    ResourcePolicyResourceStatusInstanceSchedulePolicyStatus:
      ResourcePolicyResourceStatusInstanceSchedulePolicyStatusSchema,
    ResourcePolicySnapshotSchedulePolicy: ResourcePolicySnapshotSchedulePolicySchema,
    ResourcePolicySnapshotSchedulePolicyRetentionPolicy:
      ResourcePolicySnapshotSchedulePolicyRetentionPolicySchema,
    ResourcePolicySnapshotSchedulePolicySchedule:
      ResourcePolicySnapshotSchedulePolicyScheduleSchema,
    ResourcePolicySnapshotSchedulePolicySnapshotProperties:
      ResourcePolicySnapshotSchedulePolicySnapshotPropertiesSchema,
    ResourcePolicyWeeklyCycle: ResourcePolicyWeeklyCycleSchema,
    ResourcePolicyWeeklyCycleDayOfWeek: ResourcePolicyWeeklyCycleDayOfWeekSchema,
    ResourceStatus: ResourceStatusSchema,
    Route: RouteSchema,
    RouteAsPath: RouteAsPathSchema,
    RouteList: RouteListSchema,
    Router: RouterSchema,
    RouterAdvertisedIpRange: RouterAdvertisedIpRangeSchema,
    RouterAggregatedList: RouterAggregatedListSchema,
    RouterBgp: RouterBgpSchema,
    RouterBgpPeer: RouterBgpPeerSchema,
    RouterBgpPeerBfd: RouterBgpPeerBfdSchema,
    RouterBgpPeerCustomLearnedIpRange: RouterBgpPeerCustomLearnedIpRangeSchema,
    RouterInterface: RouterInterfaceSchema,
    RouterList: RouterListSchema,
    RouterMd5AuthenticationKey: RouterMd5AuthenticationKeySchema,
    RouterNat: RouterNatSchema,
    RouterNatLogConfig: RouterNatLogConfigSchema,
    RouterNatRule: RouterNatRuleSchema,
    RouterNatRuleAction: RouterNatRuleActionSchema,
    RouterNatSubnetworkToNat: RouterNatSubnetworkToNatSchema,
    RouterStatus: RouterStatusSchema,
    RouterStatusBgpPeerStatus: RouterStatusBgpPeerStatusSchema,
    RouterStatusNatStatus: RouterStatusNatStatusSchema,
    RouterStatusNatStatusNatRuleStatus: RouterStatusNatStatusNatRuleStatusSchema,
    RouterStatusResponse: RouterStatusResponseSchema,
    RoutersPreviewResponse: RoutersPreviewResponseSchema,
    RoutersScopedList: RoutersScopedListSchema,
    Rule: RuleSchema,
    SSLHealthCheck: SSLHealthCheckSchema,
    SavedAttachedDisk: SavedAttachedDiskSchema,
    SavedDisk: SavedDiskSchema,
    ScalingScheduleStatus: ScalingScheduleStatusSchema,
    Scheduling: SchedulingSchema,
    SchedulingNodeAffinity: SchedulingNodeAffinitySchema,
    Screenshot: ScreenshotSchema,
    SecurityPoliciesAggregatedList: SecurityPoliciesAggregatedListSchema,
    SecurityPoliciesListPreconfiguredExpressionSetsResponse:
      SecurityPoliciesListPreconfiguredExpressionSetsResponseSchema,
    SecurityPoliciesScopedList: SecurityPoliciesScopedListSchema,
    SecurityPoliciesWafConfig: SecurityPoliciesWafConfigSchema,
    SecurityPolicy: SecurityPolicySchema,
    SecurityPolicyAdaptiveProtectionConfig: SecurityPolicyAdaptiveProtectionConfigSchema,
    SecurityPolicyAdaptiveProtectionConfigLayer7DdosDefenseConfig:
      SecurityPolicyAdaptiveProtectionConfigLayer7DdosDefenseConfigSchema,
    SecurityPolicyAdaptiveProtectionConfigLayer7DdosDefenseConfigThresholdConfig:
      SecurityPolicyAdaptiveProtectionConfigLayer7DdosDefenseConfigThresholdConfigSchema,
    SecurityPolicyAdvancedOptionsConfig: SecurityPolicyAdvancedOptionsConfigSchema,
    SecurityPolicyAdvancedOptionsConfigJsonCustomConfig:
      SecurityPolicyAdvancedOptionsConfigJsonCustomConfigSchema,
    SecurityPolicyDdosProtectionConfig: SecurityPolicyDdosProtectionConfigSchema,
    SecurityPolicyList: SecurityPolicyListSchema,
    SecurityPolicyRecaptchaOptionsConfig: SecurityPolicyRecaptchaOptionsConfigSchema,
    SecurityPolicyReference: SecurityPolicyReferenceSchema,
    SecurityPolicyRule: SecurityPolicyRuleSchema,
    SecurityPolicyRuleHttpHeaderAction: SecurityPolicyRuleHttpHeaderActionSchema,
    SecurityPolicyRuleHttpHeaderActionHttpHeaderOption:
      SecurityPolicyRuleHttpHeaderActionHttpHeaderOptionSchema,
    SecurityPolicyRuleMatcher: SecurityPolicyRuleMatcherSchema,
    SecurityPolicyRuleMatcherConfig: SecurityPolicyRuleMatcherConfigSchema,
    SecurityPolicyRuleMatcherExprOptions: SecurityPolicyRuleMatcherExprOptionsSchema,
    SecurityPolicyRuleMatcherExprOptionsRecaptchaOptions:
      SecurityPolicyRuleMatcherExprOptionsRecaptchaOptionsSchema,
    SecurityPolicyRuleNetworkMatcher: SecurityPolicyRuleNetworkMatcherSchema,
    SecurityPolicyRuleNetworkMatcherUserDefinedFieldMatch:
      SecurityPolicyRuleNetworkMatcherUserDefinedFieldMatchSchema,
    SecurityPolicyRulePreconfiguredWafConfig: SecurityPolicyRulePreconfiguredWafConfigSchema,
    SecurityPolicyRulePreconfiguredWafConfigExclusion:
      SecurityPolicyRulePreconfiguredWafConfigExclusionSchema,
    SecurityPolicyRulePreconfiguredWafConfigExclusionFieldParams:
      SecurityPolicyRulePreconfiguredWafConfigExclusionFieldParamsSchema,
    SecurityPolicyRuleRateLimitOptions: SecurityPolicyRuleRateLimitOptionsSchema,
    SecurityPolicyRuleRateLimitOptionsEnforceOnKeyConfig:
      SecurityPolicyRuleRateLimitOptionsEnforceOnKeyConfigSchema,
    SecurityPolicyRuleRateLimitOptionsThreshold: SecurityPolicyRuleRateLimitOptionsThresholdSchema,
    SecurityPolicyRuleRedirectOptions: SecurityPolicyRuleRedirectOptionsSchema,
    SecurityPolicyUserDefinedField: SecurityPolicyUserDefinedFieldSchema,
    SecuritySettings: SecuritySettingsSchema,
    SerialPortOutput: SerialPortOutputSchema,
    ServerBinding: ServerBindingSchema,
    ServiceAccount: ServiceAccountSchema,
    ServiceAttachment: ServiceAttachmentSchema,
    ServiceAttachmentAggregatedList: ServiceAttachmentAggregatedListSchema,
    ServiceAttachmentConnectedEndpoint: ServiceAttachmentConnectedEndpointSchema,
    ServiceAttachmentConsumerProjectLimit: ServiceAttachmentConsumerProjectLimitSchema,
    ServiceAttachmentList: ServiceAttachmentListSchema,
    ServiceAttachmentsScopedList: ServiceAttachmentsScopedListSchema,
    SetCommonInstanceMetadataOperationMetadata: SetCommonInstanceMetadataOperationMetadataSchema,
    SetCommonInstanceMetadataOperationMetadataPerLocationOperationInfo:
      SetCommonInstanceMetadataOperationMetadataPerLocationOperationInfoSchema,
    ShareSettings: ShareSettingsSchema,
    ShareSettingsProjectConfig: ShareSettingsProjectConfigSchema,
    ShieldedInstanceConfig: ShieldedInstanceConfigSchema,
    ShieldedInstanceIdentity: ShieldedInstanceIdentitySchema,
    ShieldedInstanceIdentityEntry: ShieldedInstanceIdentityEntrySchema,
    ShieldedInstanceIntegrityPolicy: ShieldedInstanceIntegrityPolicySchema,
    SignedUrlKey: SignedUrlKeySchema,
    Snapshot: SnapshotSchema,
    SnapshotList: SnapshotListSchema,
    SnapshotSettings: SnapshotSettingsSchema,
    SnapshotSettingsStorageLocationSettings: SnapshotSettingsStorageLocationSettingsSchema,
    SnapshotSettingsStorageLocationSettingsStorageLocationPreference:
      SnapshotSettingsStorageLocationSettingsStorageLocationPreferenceSchema,
    SourceDiskEncryptionKey: SourceDiskEncryptionKeySchema,
    SourceInstanceParams: SourceInstanceParamsSchema,
    SourceInstanceProperties: SourceInstancePropertiesSchema,
    SslCertificate: SslCertificateSchema,
    SslCertificateAggregatedList: SslCertificateAggregatedListSchema,
    SslCertificateList: SslCertificateListSchema,
    SslCertificateManagedSslCertificate: SslCertificateManagedSslCertificateSchema,
    SslCertificateSelfManagedSslCertificate: SslCertificateSelfManagedSslCertificateSchema,
    SslCertificatesScopedList: SslCertificatesScopedListSchema,
    SslPoliciesAggregatedList: SslPoliciesAggregatedListSchema,
    SslPoliciesList: SslPoliciesListSchema,
    SslPoliciesListAvailableFeaturesResponse: SslPoliciesListAvailableFeaturesResponseSchema,
    SslPoliciesScopedList: SslPoliciesScopedListSchema,
    SslPolicy: SslPolicySchema,
    SslPolicyReference: SslPolicyReferenceSchema,
    StatefulPolicy: StatefulPolicySchema,
    StatefulPolicyPreservedState: StatefulPolicyPreservedStateSchema,
    StatefulPolicyPreservedStateDiskDevice: StatefulPolicyPreservedStateDiskDeviceSchema,
    StatefulPolicyPreservedStateNetworkIp: StatefulPolicyPreservedStateNetworkIpSchema,
    Status: StatusSchema,
    Subnetwork: SubnetworkSchema,
    SubnetworkAggregatedList: SubnetworkAggregatedListSchema,
    SubnetworkList: SubnetworkListSchema,
    SubnetworkLogConfig: SubnetworkLogConfigSchema,
    SubnetworkSecondaryRange: SubnetworkSecondaryRangeSchema,
    SubnetworksExpandIpCidrRangeRequest: SubnetworksExpandIpCidrRangeRequestSchema,
    SubnetworksScopedList: SubnetworksScopedListSchema,
    SubnetworksSetPrivateIpGoogleAccessRequest: SubnetworksSetPrivateIpGoogleAccessRequestSchema,
    Subsetting: SubsettingSchema,
    TCPHealthCheck: TCPHealthCheckSchema,
    Tags: TagsSchema,
    TargetGrpcProxy: TargetGrpcProxySchema,
    TargetGrpcProxyList: TargetGrpcProxyListSchema,
    TargetHttpProxiesScopedList: TargetHttpProxiesScopedListSchema,
    TargetHttpProxy: TargetHttpProxySchema,
    TargetHttpProxyAggregatedList: TargetHttpProxyAggregatedListSchema,
    TargetHttpProxyList: TargetHttpProxyListSchema,
    TargetHttpsProxiesScopedList: TargetHttpsProxiesScopedListSchema,
    TargetHttpsProxiesSetCertificateMapRequest: TargetHttpsProxiesSetCertificateMapRequestSchema,
    TargetHttpsProxiesSetQuicOverrideRequest: TargetHttpsProxiesSetQuicOverrideRequestSchema,
    TargetHttpsProxiesSetSslCertificatesRequest: TargetHttpsProxiesSetSslCertificatesRequestSchema,
    TargetHttpsProxy: TargetHttpsProxySchema,
    TargetHttpsProxyAggregatedList: TargetHttpsProxyAggregatedListSchema,
    TargetHttpsProxyList: TargetHttpsProxyListSchema,
    TargetInstance: TargetInstanceSchema,
    TargetInstanceAggregatedList: TargetInstanceAggregatedListSchema,
    TargetInstanceList: TargetInstanceListSchema,
    TargetInstancesScopedList: TargetInstancesScopedListSchema,
    TargetPool: TargetPoolSchema,
    TargetPoolAggregatedList: TargetPoolAggregatedListSchema,
    TargetPoolInstanceHealth: TargetPoolInstanceHealthSchema,
    TargetPoolList: TargetPoolListSchema,
    TargetPoolsAddHealthCheckRequest: TargetPoolsAddHealthCheckRequestSchema,
    TargetPoolsAddInstanceRequest: TargetPoolsAddInstanceRequestSchema,
    TargetPoolsRemoveHealthCheckRequest: TargetPoolsRemoveHealthCheckRequestSchema,
    TargetPoolsRemoveInstanceRequest: TargetPoolsRemoveInstanceRequestSchema,
    TargetPoolsScopedList: TargetPoolsScopedListSchema,
    TargetReference: TargetReferenceSchema,
    TargetSslProxiesSetBackendServiceRequest: TargetSslProxiesSetBackendServiceRequestSchema,
    TargetSslProxiesSetCertificateMapRequest: TargetSslProxiesSetCertificateMapRequestSchema,
    TargetSslProxiesSetProxyHeaderRequest: TargetSslProxiesSetProxyHeaderRequestSchema,
    TargetSslProxiesSetSslCertificatesRequest: TargetSslProxiesSetSslCertificatesRequestSchema,
    TargetSslProxy: TargetSslProxySchema,
    TargetSslProxyList: TargetSslProxyListSchema,
    TargetTcpProxiesScopedList: TargetTcpProxiesScopedListSchema,
    TargetTcpProxiesSetBackendServiceRequest: TargetTcpProxiesSetBackendServiceRequestSchema,
    TargetTcpProxiesSetProxyHeaderRequest: TargetTcpProxiesSetProxyHeaderRequestSchema,
    TargetTcpProxy: TargetTcpProxySchema,
    TargetTcpProxyAggregatedList: TargetTcpProxyAggregatedListSchema,
    TargetTcpProxyList: TargetTcpProxyListSchema,
    TargetVpnGateway: TargetVpnGatewaySchema,
    TargetVpnGatewayAggregatedList: TargetVpnGatewayAggregatedListSchema,
    TargetVpnGatewayList: TargetVpnGatewayListSchema,
    TargetVpnGatewaysScopedList: TargetVpnGatewaysScopedListSchema,
    TestFailure: TestFailureSchema,
    TestPermissionsRequest: TestPermissionsRequestSchema,
    TestPermissionsResponse: TestPermissionsResponseSchema,
    Uint128: Uint128Schema,
    UpcomingMaintenance: UpcomingMaintenanceSchema,
    UrlMap: UrlMapSchema,
    UrlMapList: UrlMapListSchema,
    UrlMapReference: UrlMapReferenceSchema,
    UrlMapTest: UrlMapTestSchema,
    UrlMapTestHeader: UrlMapTestHeaderSchema,
    UrlMapValidationResult: UrlMapValidationResultSchema,
    UrlMapsAggregatedList: UrlMapsAggregatedListSchema,
    UrlMapsScopedList: UrlMapsScopedListSchema,
    UrlMapsValidateRequest: UrlMapsValidateRequestSchema,
    UrlMapsValidateResponse: UrlMapsValidateResponseSchema,
    UrlRewrite: UrlRewriteSchema,
    UsableSubnetwork: UsableSubnetworkSchema,
    UsableSubnetworkSecondaryRange: UsableSubnetworkSecondaryRangeSchema,
    UsableSubnetworksAggregatedList: UsableSubnetworksAggregatedListSchema,
    UsageExportLocation: UsageExportLocationSchema,
    VmEndpointNatMappings: VmEndpointNatMappingsSchema,
    VmEndpointNatMappingsInterfaceNatMappings: VmEndpointNatMappingsInterfaceNatMappingsSchema,
    VmEndpointNatMappingsInterfaceNatMappingsNatRuleMappings:
      VmEndpointNatMappingsInterfaceNatMappingsNatRuleMappingsSchema,
    VmEndpointNatMappingsList: VmEndpointNatMappingsListSchema,
    VpnGateway: VpnGatewaySchema,
    VpnGatewayAggregatedList: VpnGatewayAggregatedListSchema,
    VpnGatewayList: VpnGatewayListSchema,
    VpnGatewayStatus: VpnGatewayStatusSchema,
    VpnGatewayStatusHighAvailabilityRequirementState:
      VpnGatewayStatusHighAvailabilityRequirementStateSchema,
    VpnGatewayStatusTunnel: VpnGatewayStatusTunnelSchema,
    VpnGatewayStatusVpnConnection: VpnGatewayStatusVpnConnectionSchema,
    VpnGatewayVpnGatewayInterface: VpnGatewayVpnGatewayInterfaceSchema,
    VpnGatewaysGetStatusResponse: VpnGatewaysGetStatusResponseSchema,
    VpnGatewaysScopedList: VpnGatewaysScopedListSchema,
    VpnTunnel: VpnTunnelSchema,
    VpnTunnelAggregatedList: VpnTunnelAggregatedListSchema,
    VpnTunnelList: VpnTunnelListSchema,
    VpnTunnelsScopedList: VpnTunnelsScopedListSchema,
    WafExpressionSet: WafExpressionSetSchema,
    WafExpressionSetExpression: WafExpressionSetExpressionSchema,
    WeightedBackendService: WeightedBackendServiceSchema,
    XpnHostList: XpnHostListSchema,
    XpnResourceId: XpnResourceIdSchema,
    Zone: ZoneSchema,
    ZoneList: ZoneListSchema,
    ZoneSetLabelsRequest: ZoneSetLabelsRequestSchema,
    ZoneSetPolicyRequest: ZoneSetPolicyRequestSchema,
  })
  .get('/projects/:project', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeProjectsGetParams,
    query: ProjectsModel.computeProjectsGetQuery,
    response: { 200: 'Project' },
    detail: {
      tags: ['projects'],
      description:
        "Returns the specified Project resource. To decrease latency for this method, you can optionally omit any unneeded information from the response by using a field mask. This practice is especially recommended for unused quota information (the `quotas` field). To exclude one or more fields, set your request's `fields` query parameter to only include the fields you need. For example, to only include the `id` and `selfLink` fields, add the query parameter `?fields=id,selfLink` to your request.",
      operationId: 'compute.projects.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .get('/projects/:project/aggregated/acceleratorTypes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeAcceleratorTypesAggregatedListParams,
    query: ProjectsModel.computeAcceleratorTypesAggregatedListQuery,
    response: { 200: 'AcceleratorTypeAggregatedList' },
    detail: {
      tags: ['acceleratorTypes'],
      description:
        'Retrieves an aggregated list of accelerator types. To prevent failure, Google recommends that you set the `returnPartialSuccess` parameter to `true`.',
      operationId: 'compute.acceleratorTypes.aggregatedList',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .get('/projects/:project/aggregated/addresses', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeAddressesAggregatedListParams,
    query: ProjectsModel.computeAddressesAggregatedListQuery,
    response: { 200: 'AddressAggregatedList' },
    detail: {
      tags: ['addresses'],
      description:
        'Retrieves an aggregated list of addresses. To prevent failure, Google recommends that you set the `returnPartialSuccess` parameter to `true`.',
      operationId: 'compute.addresses.aggregatedList',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .get('/projects/:project/aggregated/autoscalers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeAutoscalersAggregatedListParams,
    query: ProjectsModel.computeAutoscalersAggregatedListQuery,
    response: { 200: 'AutoscalerAggregatedList' },
    detail: {
      tags: ['autoscalers'],
      description:
        'Retrieves an aggregated list of autoscalers. To prevent failure, Google recommends that you set the `returnPartialSuccess` parameter to `true`.',
      operationId: 'compute.autoscalers.aggregatedList',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .get('/projects/:project/aggregated/backendServices', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeBackendServicesAggregatedListParams,
    query: ProjectsModel.computeBackendServicesAggregatedListQuery,
    response: { 200: 'BackendServiceAggregatedList' },
    detail: {
      tags: ['backendServices'],
      description:
        'Retrieves the list of all BackendService resources, regional and global, available to the specified project. To prevent failure, Google recommends that you set the `returnPartialSuccess` parameter to `true`.',
      operationId: 'compute.backendServices.aggregatedList',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .get('/projects/:project/aggregated/commitments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeRegionCommitmentsAggregatedListParams,
    query: ProjectsModel.computeRegionCommitmentsAggregatedListQuery,
    response: { 200: 'CommitmentAggregatedList' },
    detail: {
      tags: ['regionCommitments'],
      description:
        'Retrieves an aggregated list of commitments by region. To prevent failure, Google recommends that you set the `returnPartialSuccess` parameter to `true`.',
      operationId: 'compute.regionCommitments.aggregatedList',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .get('/projects/:project/aggregated/diskTypes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeDiskTypesAggregatedListParams,
    query: ProjectsModel.computeDiskTypesAggregatedListQuery,
    response: { 200: 'DiskTypeAggregatedList' },
    detail: {
      tags: ['diskTypes'],
      description:
        'Retrieves an aggregated list of disk types. To prevent failure, Google recommends that you set the `returnPartialSuccess` parameter to `true`.',
      operationId: 'compute.diskTypes.aggregatedList',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .get('/projects/:project/aggregated/disks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeDisksAggregatedListParams,
    query: ProjectsModel.computeDisksAggregatedListQuery,
    response: { 200: 'DiskAggregatedList' },
    detail: {
      tags: ['disks'],
      description:
        'Retrieves an aggregated list of persistent disks. To prevent failure, Google recommends that you set the `returnPartialSuccess` parameter to `true`.',
      operationId: 'compute.disks.aggregatedList',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .get('/projects/:project/aggregated/forwardingRules', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeForwardingRulesAggregatedListParams,
    query: ProjectsModel.computeForwardingRulesAggregatedListQuery,
    response: { 200: 'ForwardingRuleAggregatedList' },
    detail: {
      tags: ['forwardingRules'],
      description:
        'Retrieves an aggregated list of forwarding rules. To prevent failure, Google recommends that you set the `returnPartialSuccess` parameter to `true`.',
      operationId: 'compute.forwardingRules.aggregatedList',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .get('/projects/:project/aggregated/healthChecks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeHealthChecksAggregatedListParams,
    query: ProjectsModel.computeHealthChecksAggregatedListQuery,
    response: { 200: 'HealthChecksAggregatedList' },
    detail: {
      tags: ['healthChecks'],
      description:
        'Retrieves the list of all HealthCheck resources, regional and global, available to the specified project. To prevent failure, Google recommends that you set the `returnPartialSuccess` parameter to `true`.',
      operationId: 'compute.healthChecks.aggregatedList',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .get('/projects/:project/aggregated/instanceGroupManagers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeInstanceGroupManagersAggregatedListParams,
    query: ProjectsModel.computeInstanceGroupManagersAggregatedListQuery,
    response: { 200: 'InstanceGroupManagerAggregatedList' },
    detail: {
      tags: ['instanceGroupManagers'],
      description:
        'Retrieves the list of managed instance groups and groups them by zone. To prevent failure, Google recommends that you set the `returnPartialSuccess` parameter to `true`.',
      operationId: 'compute.instanceGroupManagers.aggregatedList',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .get('/projects/:project/aggregated/instanceGroups', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeInstanceGroupsAggregatedListParams,
    query: ProjectsModel.computeInstanceGroupsAggregatedListQuery,
    response: { 200: 'InstanceGroupAggregatedList' },
    detail: {
      tags: ['instanceGroups'],
      description:
        'Retrieves the list of instance groups and sorts them by zone. To prevent failure, Google recommends that you set the `returnPartialSuccess` parameter to `true`.',
      operationId: 'compute.instanceGroups.aggregatedList',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .get('/projects/:project/aggregated/instanceTemplates', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeInstanceTemplatesAggregatedListParams,
    query: ProjectsModel.computeInstanceTemplatesAggregatedListQuery,
    response: { 200: 'InstanceTemplateAggregatedList' },
    detail: {
      tags: ['instanceTemplates'],
      description:
        'Retrieves the list of all InstanceTemplates resources, regional and global, available to the specified project. To prevent failure, Google recommends that you set the `returnPartialSuccess` parameter to `true`.',
      operationId: 'compute.instanceTemplates.aggregatedList',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .get('/projects/:project/aggregated/instances', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeInstancesAggregatedListParams,
    query: ProjectsModel.computeInstancesAggregatedListQuery,
    response: { 200: 'InstanceAggregatedList' },
    detail: {
      tags: ['instances'],
      description:
        'Retrieves an aggregated list of all of the instances in your project across all regions and zones. The performance of this method degrades when a filter is specified on a project that has a very large number of instances. To prevent failure, Google recommends that you set the `returnPartialSuccess` parameter to `true`.',
      operationId: 'compute.instances.aggregatedList',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .get('/projects/:project/aggregated/instantSnapshots', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeInstantSnapshotsAggregatedListParams,
    query: ProjectsModel.computeInstantSnapshotsAggregatedListQuery,
    response: { 200: 'InstantSnapshotAggregatedList' },
    detail: {
      tags: ['instantSnapshots'],
      description:
        'Retrieves an aggregated list of instantSnapshots. To prevent failure, Google recommends that you set the `returnPartialSuccess` parameter to `true`.',
      operationId: 'compute.instantSnapshots.aggregatedList',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .get('/projects/:project/aggregated/interconnectAttachments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeInterconnectAttachmentsAggregatedListParams,
    query: ProjectsModel.computeInterconnectAttachmentsAggregatedListQuery,
    response: { 200: 'InterconnectAttachmentAggregatedList' },
    detail: {
      tags: ['interconnectAttachments'],
      description:
        'Retrieves an aggregated list of interconnect attachments. To prevent failure, Google recommends that you set the `returnPartialSuccess` parameter to `true`.',
      operationId: 'compute.interconnectAttachments.aggregatedList',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .get('/projects/:project/aggregated/machineTypes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeMachineTypesAggregatedListParams,
    query: ProjectsModel.computeMachineTypesAggregatedListQuery,
    response: { 200: 'MachineTypeAggregatedList' },
    detail: {
      tags: ['machineTypes'],
      description:
        'Retrieves an aggregated list of machine types. To prevent failure, Google recommends that you set the `returnPartialSuccess` parameter to `true`.',
      operationId: 'compute.machineTypes.aggregatedList',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .get('/projects/:project/aggregated/networkAttachments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeNetworkAttachmentsAggregatedListParams,
    query: ProjectsModel.computeNetworkAttachmentsAggregatedListQuery,
    response: { 200: 'NetworkAttachmentAggregatedList' },
    detail: {
      tags: ['networkAttachments'],
      description:
        'Retrieves the list of all NetworkAttachment resources, regional and global, available to the specified project. To prevent failure, Google recommends that you set the `returnPartialSuccess` parameter to `true`.',
      operationId: 'compute.networkAttachments.aggregatedList',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .get('/projects/:project/aggregated/networkEdgeSecurityServices', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeNetworkEdgeSecurityServicesAggregatedListParams,
    query: ProjectsModel.computeNetworkEdgeSecurityServicesAggregatedListQuery,
    response: { 200: 'NetworkEdgeSecurityServiceAggregatedList' },
    detail: {
      tags: ['networkEdgeSecurityServices'],
      description:
        'Retrieves the list of all NetworkEdgeSecurityService resources available to the specified project. To prevent failure, Google recommends that you set the `returnPartialSuccess` parameter to `true`.',
      operationId: 'compute.networkEdgeSecurityServices.aggregatedList',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .get('/projects/:project/aggregated/networkEndpointGroups', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeNetworkEndpointGroupsAggregatedListParams,
    query: ProjectsModel.computeNetworkEndpointGroupsAggregatedListQuery,
    response: { 200: 'NetworkEndpointGroupAggregatedList' },
    detail: {
      tags: ['networkEndpointGroups'],
      description:
        'Retrieves the list of network endpoint groups and sorts them by zone. To prevent failure, Google recommends that you set the `returnPartialSuccess` parameter to `true`.',
      operationId: 'compute.networkEndpointGroups.aggregatedList',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .get('/projects/:project/aggregated/nodeGroups', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeNodeGroupsAggregatedListParams,
    query: ProjectsModel.computeNodeGroupsAggregatedListQuery,
    response: { 200: 'NodeGroupAggregatedList' },
    detail: {
      tags: ['nodeGroups'],
      description:
        'Retrieves an aggregated list of node groups. Note: use nodeGroups.listNodes for more details about each group. To prevent failure, Google recommends that you set the `returnPartialSuccess` parameter to `true`.',
      operationId: 'compute.nodeGroups.aggregatedList',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .get('/projects/:project/aggregated/nodeTemplates', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeNodeTemplatesAggregatedListParams,
    query: ProjectsModel.computeNodeTemplatesAggregatedListQuery,
    response: { 200: 'NodeTemplateAggregatedList' },
    detail: {
      tags: ['nodeTemplates'],
      description:
        'Retrieves an aggregated list of node templates. To prevent failure, Google recommends that you set the `returnPartialSuccess` parameter to `true`.',
      operationId: 'compute.nodeTemplates.aggregatedList',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .get('/projects/:project/aggregated/nodeTypes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeNodeTypesAggregatedListParams,
    query: ProjectsModel.computeNodeTypesAggregatedListQuery,
    response: { 200: 'NodeTypeAggregatedList' },
    detail: {
      tags: ['nodeTypes'],
      description:
        'Retrieves an aggregated list of node types. To prevent failure, Google recommends that you set the `returnPartialSuccess` parameter to `true`.',
      operationId: 'compute.nodeTypes.aggregatedList',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .get('/projects/:project/aggregated/operations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeGlobalOperationsAggregatedListParams,
    query: ProjectsModel.computeGlobalOperationsAggregatedListQuery,
    response: { 200: 'OperationAggregatedList' },
    detail: {
      tags: ['globalOperations'],
      description:
        'Retrieves an aggregated list of all operations. To prevent failure, Google recommends that you set the `returnPartialSuccess` parameter to `true`.',
      operationId: 'compute.globalOperations.aggregatedList',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .get('/projects/:project/aggregated/packetMirrorings', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computePacketMirroringsAggregatedListParams,
    query: ProjectsModel.computePacketMirroringsAggregatedListQuery,
    response: { 200: 'PacketMirroringAggregatedList' },
    detail: {
      tags: ['packetMirrorings'],
      description:
        'Retrieves an aggregated list of packetMirrorings. To prevent failure, Google recommends that you set the `returnPartialSuccess` parameter to `true`.',
      operationId: 'compute.packetMirrorings.aggregatedList',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .get('/projects/:project/aggregated/publicDelegatedPrefixes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computePublicDelegatedPrefixesAggregatedListParams,
    query: ProjectsModel.computePublicDelegatedPrefixesAggregatedListQuery,
    response: { 200: 'PublicDelegatedPrefixAggregatedList' },
    detail: {
      tags: ['publicDelegatedPrefixes'],
      description:
        'Lists all PublicDelegatedPrefix resources owned by the specific project across all scopes. To prevent failure, Google recommends that you set the `returnPartialSuccess` parameter to `true`.',
      operationId: 'compute.publicDelegatedPrefixes.aggregatedList',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .get('/projects/:project/aggregated/reservations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeReservationsAggregatedListParams,
    query: ProjectsModel.computeReservationsAggregatedListQuery,
    response: { 200: 'ReservationAggregatedList' },
    detail: {
      tags: ['reservations'],
      description:
        'Retrieves an aggregated list of reservations. To prevent failure, Google recommends that you set the `returnPartialSuccess` parameter to `true`.',
      operationId: 'compute.reservations.aggregatedList',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .get('/projects/:project/aggregated/resourcePolicies', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeResourcePoliciesAggregatedListParams,
    query: ProjectsModel.computeResourcePoliciesAggregatedListQuery,
    response: { 200: 'ResourcePolicyAggregatedList' },
    detail: {
      tags: ['resourcePolicies'],
      description:
        'Retrieves an aggregated list of resource policies. To prevent failure, Google recommends that you set the `returnPartialSuccess` parameter to `true`.',
      operationId: 'compute.resourcePolicies.aggregatedList',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .get('/projects/:project/aggregated/routers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeRoutersAggregatedListParams,
    query: ProjectsModel.computeRoutersAggregatedListQuery,
    response: { 200: 'RouterAggregatedList' },
    detail: {
      tags: ['routers'],
      description:
        'Retrieves an aggregated list of routers. To prevent failure, Google recommends that you set the `returnPartialSuccess` parameter to `true`.',
      operationId: 'compute.routers.aggregatedList',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .get('/projects/:project/aggregated/securityPolicies', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeSecurityPoliciesAggregatedListParams,
    query: ProjectsModel.computeSecurityPoliciesAggregatedListQuery,
    response: { 200: 'SecurityPoliciesAggregatedList' },
    detail: {
      tags: ['securityPolicies'],
      description:
        'Retrieves the list of all SecurityPolicy resources, regional and global, available to the specified project. To prevent failure, Google recommends that you set the `returnPartialSuccess` parameter to `true`.',
      operationId: 'compute.securityPolicies.aggregatedList',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .get('/projects/:project/aggregated/serviceAttachments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeServiceAttachmentsAggregatedListParams,
    query: ProjectsModel.computeServiceAttachmentsAggregatedListQuery,
    response: { 200: 'ServiceAttachmentAggregatedList' },
    detail: {
      tags: ['serviceAttachments'],
      description:
        'Retrieves the list of all ServiceAttachment resources, regional and global, available to the specified project. To prevent failure, Google recommends that you set the `returnPartialSuccess` parameter to `true`.',
      operationId: 'compute.serviceAttachments.aggregatedList',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .get('/projects/:project/aggregated/sslCertificates', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeSslCertificatesAggregatedListParams,
    query: ProjectsModel.computeSslCertificatesAggregatedListQuery,
    response: { 200: 'SslCertificateAggregatedList' },
    detail: {
      tags: ['sslCertificates'],
      description:
        'Retrieves the list of all SslCertificate resources, regional and global, available to the specified project. To prevent failure, Google recommends that you set the `returnPartialSuccess` parameter to `true`.',
      operationId: 'compute.sslCertificates.aggregatedList',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .get('/projects/:project/aggregated/sslPolicies', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeSslPoliciesAggregatedListParams,
    query: ProjectsModel.computeSslPoliciesAggregatedListQuery,
    response: { 200: 'SslPoliciesAggregatedList' },
    detail: {
      tags: ['sslPolicies'],
      description:
        'Retrieves the list of all SslPolicy resources, regional and global, available to the specified project. To prevent failure, Google recommends that you set the `returnPartialSuccess` parameter to `true`.',
      operationId: 'compute.sslPolicies.aggregatedList',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .get('/projects/:project/aggregated/subnetworks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeSubnetworksAggregatedListParams,
    query: ProjectsModel.computeSubnetworksAggregatedListQuery,
    response: { 200: 'SubnetworkAggregatedList' },
    detail: {
      tags: ['subnetworks'],
      description:
        'Retrieves an aggregated list of subnetworks. To prevent failure, Google recommends that you set the `returnPartialSuccess` parameter to `true`.',
      operationId: 'compute.subnetworks.aggregatedList',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .get('/projects/:project/aggregated/subnetworks/listUsable', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeSubnetworksListUsableParams,
    query: ProjectsModel.computeSubnetworksListUsableQuery,
    response: { 200: 'UsableSubnetworksAggregatedList' },
    detail: {
      tags: ['subnetworks'],
      description: 'Retrieves an aggregated list of all usable subnetworks in the project.',
      operationId: 'compute.subnetworks.listUsable',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .get('/projects/:project/aggregated/targetHttpProxies', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeTargetHttpProxiesAggregatedListParams,
    query: ProjectsModel.computeTargetHttpProxiesAggregatedListQuery,
    response: { 200: 'TargetHttpProxyAggregatedList' },
    detail: {
      tags: ['targetHttpProxies'],
      description:
        'Retrieves the list of all TargetHttpProxy resources, regional and global, available to the specified project. To prevent failure, Google recommends that you set the `returnPartialSuccess` parameter to `true`.',
      operationId: 'compute.targetHttpProxies.aggregatedList',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .get('/projects/:project/aggregated/targetHttpsProxies', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeTargetHttpsProxiesAggregatedListParams,
    query: ProjectsModel.computeTargetHttpsProxiesAggregatedListQuery,
    response: { 200: 'TargetHttpsProxyAggregatedList' },
    detail: {
      tags: ['targetHttpsProxies'],
      description:
        'Retrieves the list of all TargetHttpsProxy resources, regional and global, available to the specified project. To prevent failure, Google recommends that you set the `returnPartialSuccess` parameter to `true`.',
      operationId: 'compute.targetHttpsProxies.aggregatedList',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .get('/projects/:project/aggregated/targetInstances', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeTargetInstancesAggregatedListParams,
    query: ProjectsModel.computeTargetInstancesAggregatedListQuery,
    response: { 200: 'TargetInstanceAggregatedList' },
    detail: {
      tags: ['targetInstances'],
      description:
        'Retrieves an aggregated list of target instances. To prevent failure, Google recommends that you set the `returnPartialSuccess` parameter to `true`.',
      operationId: 'compute.targetInstances.aggregatedList',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .get('/projects/:project/aggregated/targetPools', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeTargetPoolsAggregatedListParams,
    query: ProjectsModel.computeTargetPoolsAggregatedListQuery,
    response: { 200: 'TargetPoolAggregatedList' },
    detail: {
      tags: ['targetPools'],
      description:
        'Retrieves an aggregated list of target pools. To prevent failure, Google recommends that you set the `returnPartialSuccess` parameter to `true`.',
      operationId: 'compute.targetPools.aggregatedList',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .get('/projects/:project/aggregated/targetTcpProxies', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeTargetTcpProxiesAggregatedListParams,
    query: ProjectsModel.computeTargetTcpProxiesAggregatedListQuery,
    response: { 200: 'TargetTcpProxyAggregatedList' },
    detail: {
      tags: ['targetTcpProxies'],
      description:
        'Retrieves the list of all TargetTcpProxy resources, regional and global, available to the specified project. To prevent failure, Google recommends that you set the `returnPartialSuccess` parameter to `true`.',
      operationId: 'compute.targetTcpProxies.aggregatedList',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .get('/projects/:project/aggregated/targetVpnGateways', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeTargetVpnGatewaysAggregatedListParams,
    query: ProjectsModel.computeTargetVpnGatewaysAggregatedListQuery,
    response: { 200: 'TargetVpnGatewayAggregatedList' },
    detail: {
      tags: ['targetVpnGateways'],
      description:
        'Retrieves an aggregated list of target VPN gateways. To prevent failure, Google recommends that you set the `returnPartialSuccess` parameter to `true`.',
      operationId: 'compute.targetVpnGateways.aggregatedList',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .get('/projects/:project/aggregated/urlMaps', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeUrlMapsAggregatedListParams,
    query: ProjectsModel.computeUrlMapsAggregatedListQuery,
    response: { 200: 'UrlMapsAggregatedList' },
    detail: {
      tags: ['urlMaps'],
      description:
        'Retrieves the list of all UrlMap resources, regional and global, available to the specified project. To prevent failure, Google recommends that you set the `returnPartialSuccess` parameter to `true`.',
      operationId: 'compute.urlMaps.aggregatedList',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .get('/projects/:project/aggregated/vpnGateways', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeVpnGatewaysAggregatedListParams,
    query: ProjectsModel.computeVpnGatewaysAggregatedListQuery,
    response: { 200: 'VpnGatewayAggregatedList' },
    detail: {
      tags: ['vpnGateways'],
      description:
        'Retrieves an aggregated list of VPN gateways. To prevent failure, Google recommends that you set the `returnPartialSuccess` parameter to `true`.',
      operationId: 'compute.vpnGateways.aggregatedList',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .get('/projects/:project/aggregated/vpnTunnels', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeVpnTunnelsAggregatedListParams,
    query: ProjectsModel.computeVpnTunnelsAggregatedListQuery,
    response: { 200: 'VpnTunnelAggregatedList' },
    detail: {
      tags: ['vpnTunnels'],
      description:
        'Retrieves an aggregated list of VPN tunnels. To prevent failure, Google recommends that you set the `returnPartialSuccess` parameter to `true`.',
      operationId: 'compute.vpnTunnels.aggregatedList',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .post('/projects/:project/disableXpnHost', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeProjectsDisableXpnHostParams,
    query: ProjectsModel.computeProjectsDisableXpnHostQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Disable this project as a shared VPC host project.',
      operationId: 'compute.projects.disableXpnHost',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .post('/projects/:project/disableXpnResource', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeProjectsDisableXpnResourceParams,
    query: ProjectsModel.computeProjectsDisableXpnResourceQuery,
    body: 'ProjectsDisableXpnResourceRequest',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        'Disable a service resource (also known as service project) associated with this host project.',
      operationId: 'compute.projects.disableXpnResource',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .post('/projects/:project/enableXpnHost', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeProjectsEnableXpnHostParams,
    query: ProjectsModel.computeProjectsEnableXpnHostQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Enable this project as a shared VPC host project.',
      operationId: 'compute.projects.enableXpnHost',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .post('/projects/:project/enableXpnResource', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeProjectsEnableXpnResourceParams,
    query: ProjectsModel.computeProjectsEnableXpnResourceQuery,
    body: 'ProjectsEnableXpnResourceRequest',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        'Enable service resource (a.k.a service project) for a host project, so that subnets in the host project can be used by instances in the service project.',
      operationId: 'compute.projects.enableXpnResource',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .get('/projects/:project/getXpnHost', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeProjectsGetXpnHostParams,
    query: ProjectsModel.computeProjectsGetXpnHostQuery,
    response: { 200: 'Project' },
    detail: {
      tags: ['projects'],
      description:
        'Gets the shared VPC host project that this project links to. May be empty if no link exists.',
      operationId: 'compute.projects.getXpnHost',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .get('/projects/:project/getXpnResources', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeProjectsGetXpnResourcesParams,
    query: ProjectsModel.computeProjectsGetXpnResourcesQuery,
    response: { 200: 'ProjectsGetXpnResources' },
    detail: {
      tags: ['projects'],
      description:
        'Gets service resources (a.k.a service project) associated with this host project.',
      operationId: 'compute.projects.getXpnResources',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .get('/projects/:project/global/addresses', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeGlobalAddressesListParams,
    query: ProjectsModel.computeGlobalAddressesListQuery,
    response: { 200: 'AddressList' },
    detail: {
      tags: ['globalAddresses'],
      description: 'Retrieves a list of global addresses.',
      operationId: 'compute.globalAddresses.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .post('/projects/:project/global/addresses', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeGlobalAddressesInsertParams,
    query: ProjectsModel.computeGlobalAddressesInsertQuery,
    body: 'Address',
    response: { 200: 'Operation' },
    detail: {
      tags: ['globalAddresses'],
      description:
        'Creates an address resource in the specified project by using the data included in the request.',
      operationId: 'compute.globalAddresses.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .get('/projects/:project/global/addresses/:resource', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeGlobalAddressesGetParams,
    query: ProjectsModel.computeGlobalAddressesGetQuery,
    response: { 200: 'Address' },
    detail: {
      tags: ['globalAddresses'],
      description: 'Returns the specified address resource.',
      operationId: 'compute.globalAddresses.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .delete('/projects/:project/global/addresses/:resource', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeGlobalAddressesDeleteParams,
    query: ProjectsModel.computeGlobalAddressesDeleteQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['globalAddresses'],
      description: 'Deletes the specified address resource.',
      operationId: 'compute.globalAddresses.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .post('/projects/:project/global/addresses/:resource/move', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeGlobalAddressesMoveParams,
    query: ProjectsModel.computeGlobalAddressesMoveQuery,
    body: 'GlobalAddressesMoveRequest',
    response: { 200: 'Operation' },
    detail: {
      tags: ['globalAddresses'],
      description: 'Moves the specified address resource from one project to another project.',
      operationId: 'compute.globalAddresses.move',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .post(
    '/projects/:project/global/addresses/:resource/setLabels',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeGlobalAddressesSetLabelsParams,
      query: ProjectsModel.computeGlobalAddressesSetLabelsQuery,
      body: 'GlobalSetLabelsRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['globalAddresses'],
        description:
          'Sets the labels on a GlobalAddress. To learn more about labels, read the Labeling Resources documentation.',
        operationId: 'compute.globalAddresses.setLabels',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .get('/projects/:project/global/backendBuckets', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeBackendBucketsListParams,
    query: ProjectsModel.computeBackendBucketsListQuery,
    response: { 200: 'BackendBucketList' },
    detail: {
      tags: ['backendBuckets'],
      description:
        'Retrieves the list of BackendBucket resources available to the specified project.',
      operationId: 'compute.backendBuckets.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .post('/projects/:project/global/backendBuckets', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeBackendBucketsInsertParams,
    query: ProjectsModel.computeBackendBucketsInsertQuery,
    body: 'BackendBucket',
    response: { 200: 'Operation' },
    detail: {
      tags: ['backendBuckets'],
      description:
        'Creates a BackendBucket resource in the specified project using the data included in the request.',
      operationId: 'compute.backendBuckets.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .get('/projects/:project/global/backendBuckets/:backendBucket', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeBackendBucketsGetParams,
    query: ProjectsModel.computeBackendBucketsGetQuery,
    response: { 200: 'BackendBucket' },
    detail: {
      tags: ['backendBuckets'],
      description: 'Returns the specified BackendBucket resource.',
      operationId: 'compute.backendBuckets.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .put('/projects/:project/global/backendBuckets/:backendBucket', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeBackendBucketsUpdateParams,
    query: ProjectsModel.computeBackendBucketsUpdateQuery,
    body: 'BackendBucket',
    response: { 200: 'Operation' },
    detail: {
      tags: ['backendBuckets'],
      description:
        'Updates the specified BackendBucket resource with the data included in the request.',
      operationId: 'compute.backendBuckets.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .delete('/projects/:project/global/backendBuckets/:backendBucket', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeBackendBucketsDeleteParams,
    query: ProjectsModel.computeBackendBucketsDeleteQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['backendBuckets'],
      description: 'Deletes the specified BackendBucket resource.',
      operationId: 'compute.backendBuckets.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .patch(
    '/projects/:project/global/backendBuckets/:backendBucket',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeBackendBucketsPatchParams,
      query: ProjectsModel.computeBackendBucketsPatchQuery,
      body: 'BackendBucket',
      response: { 200: 'Operation' },
      detail: {
        tags: ['backendBuckets'],
        description:
          'Updates the specified BackendBucket resource with the data included in the request. This method supports PATCH semantics and uses the JSON merge patch format and processing rules.',
        operationId: 'compute.backendBuckets.patch',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/global/backendBuckets/:backendBucket/addSignedUrlKey',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeBackendBucketsAddSignedUrlKeyParams,
      query: ProjectsModel.computeBackendBucketsAddSignedUrlKeyQuery,
      body: 'SignedUrlKey',
      response: { 200: 'Operation' },
      detail: {
        tags: ['backendBuckets'],
        description: 'Adds a key for validating requests with signed URLs for this backend bucket.',
        operationId: 'compute.backendBuckets.addSignedUrlKey',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/global/backendBuckets/:backendBucket/deleteSignedUrlKey',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeBackendBucketsDeleteSignedUrlKeyParams,
      query: ProjectsModel.computeBackendBucketsDeleteSignedUrlKeyQuery,
      response: { 200: 'Operation' },
      detail: {
        tags: ['backendBuckets'],
        description:
          'Deletes a key for validating requests with signed URLs for this backend bucket.',
        operationId: 'compute.backendBuckets.deleteSignedUrlKey',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/global/backendBuckets/:backendBucket/setEdgeSecurityPolicy',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeBackendBucketsSetEdgeSecurityPolicyParams,
      query: ProjectsModel.computeBackendBucketsSetEdgeSecurityPolicyQuery,
      body: 'SecurityPolicyReference',
      response: { 200: 'Operation' },
      detail: {
        tags: ['backendBuckets'],
        description: 'Sets the edge security policy for the specified backend bucket.',
        operationId: 'compute.backendBuckets.setEdgeSecurityPolicy',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .get(
    '/projects/:project/global/backendBuckets/:backendBucket/getIamPolicy',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeBackendBucketsGetIamPolicyParams,
      query: ProjectsModel.computeBackendBucketsGetIamPolicyQuery,
      response: { 200: 'Policy' },
      detail: {
        tags: ['backendBuckets'],
        description:
          'Gets the access control policy for a resource. May be empty if no such policy or resource exists.',
        operationId: 'compute.backendBuckets.getIamPolicy',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/global/backendBuckets/:backendBucket/setIamPolicy',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeBackendBucketsSetIamPolicyParams,
      query: ProjectsModel.computeBackendBucketsSetIamPolicyQuery,
      body: 'GlobalSetPolicyRequest',
      response: { 200: 'Policy' },
      detail: {
        tags: ['backendBuckets'],
        description:
          'Sets the access control policy on the specified resource. Replaces any existing policy.',
        operationId: 'compute.backendBuckets.setIamPolicy',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/global/backendBuckets/:backendBucket/testIamPermissions',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeBackendBucketsTestIamPermissionsParams,
      query: ProjectsModel.computeBackendBucketsTestIamPermissionsQuery,
      body: 'TestPermissionsRequest',
      response: { 200: 'TestPermissionsResponse' },
      detail: {
        tags: ['backendBuckets'],
        description: 'Returns permissions that a caller has on the specified resource.',
        operationId: 'compute.backendBuckets.testIamPermissions',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .get('/projects/:project/global/backendServices', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeBackendServicesListParams,
    query: ProjectsModel.computeBackendServicesListQuery,
    response: { 200: 'BackendServiceList' },
    detail: {
      tags: ['backendServices'],
      description:
        'Retrieves the list of BackendService resources available to the specified project.',
      operationId: 'compute.backendServices.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .post('/projects/:project/global/backendServices', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeBackendServicesInsertParams,
    query: ProjectsModel.computeBackendServicesInsertQuery,
    body: 'BackendService',
    response: { 200: 'Operation' },
    detail: {
      tags: ['backendServices'],
      description:
        'Creates a BackendService resource in the specified project using the data included in the request. For more information, see Backend services overview .',
      operationId: 'compute.backendServices.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .get('/projects/:project/global/backendServices/listUsable', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeBackendServicesListUsableParams,
    query: ProjectsModel.computeBackendServicesListUsableQuery,
    response: { 200: 'BackendServiceListUsable' },
    detail: {
      tags: ['backendServices'],
      description:
        'Retrieves an aggregated list of all usable backend services in the specified project.',
      operationId: 'compute.backendServices.listUsable',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .get('/projects/:project/global/backendServices/:backendService', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeBackendServicesGetParams,
    query: ProjectsModel.computeBackendServicesGetQuery,
    response: { 200: 'BackendService' },
    detail: {
      tags: ['backendServices'],
      description: 'Returns the specified BackendService resource.',
      operationId: 'compute.backendServices.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .put(
    '/projects/:project/global/backendServices/:backendService',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeBackendServicesUpdateParams,
      query: ProjectsModel.computeBackendServicesUpdateQuery,
      body: 'BackendService',
      response: { 200: 'Operation' },
      detail: {
        tags: ['backendServices'],
        description:
          'Updates the specified BackendService resource with the data included in the request. For more information, see Backend services overview.',
        operationId: 'compute.backendServices.update',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .delete('/projects/:project/global/backendServices/:backendService', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeBackendServicesDeleteParams,
    query: ProjectsModel.computeBackendServicesDeleteQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['backendServices'],
      description: 'Deletes the specified BackendService resource.',
      operationId: 'compute.backendServices.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .patch(
    '/projects/:project/global/backendServices/:backendService',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeBackendServicesPatchParams,
      query: ProjectsModel.computeBackendServicesPatchQuery,
      body: 'BackendService',
      response: { 200: 'Operation' },
      detail: {
        tags: ['backendServices'],
        description:
          'Patches the specified BackendService resource with the data included in the request. For more information, see Backend services overview. This method supports PATCH semantics and uses the JSON merge patch format and processing rules.',
        operationId: 'compute.backendServices.patch',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/global/backendServices/:backendService/addSignedUrlKey',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeBackendServicesAddSignedUrlKeyParams,
      query: ProjectsModel.computeBackendServicesAddSignedUrlKeyQuery,
      body: 'SignedUrlKey',
      response: { 200: 'Operation' },
      detail: {
        tags: ['backendServices'],
        description:
          'Adds a key for validating requests with signed URLs for this backend service.',
        operationId: 'compute.backendServices.addSignedUrlKey',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/global/backendServices/:backendService/deleteSignedUrlKey',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeBackendServicesDeleteSignedUrlKeyParams,
      query: ProjectsModel.computeBackendServicesDeleteSignedUrlKeyQuery,
      response: { 200: 'Operation' },
      detail: {
        tags: ['backendServices'],
        description:
          'Deletes a key for validating requests with signed URLs for this backend service.',
        operationId: 'compute.backendServices.deleteSignedUrlKey',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/global/backendServices/:backendService/getHealth',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeBackendServicesGetHealthParams,
      query: ProjectsModel.computeBackendServicesGetHealthQuery,
      body: 'ResourceGroupReference',
      response: { 200: 'BackendServiceGroupHealth' },
      detail: {
        tags: ['backendServices'],
        description:
          'Gets the most recent health check results for this BackendService. Example request body: { "group": "/zones/us-east1-b/instanceGroups/lb-backend-example" }',
        operationId: 'compute.backendServices.getHealth',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/global/backendServices/:backendService/setEdgeSecurityPolicy',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeBackendServicesSetEdgeSecurityPolicyParams,
      query: ProjectsModel.computeBackendServicesSetEdgeSecurityPolicyQuery,
      body: 'SecurityPolicyReference',
      response: { 200: 'Operation' },
      detail: {
        tags: ['backendServices'],
        description: 'Sets the edge security policy for the specified backend service.',
        operationId: 'compute.backendServices.setEdgeSecurityPolicy',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/global/backendServices/:backendService/setSecurityPolicy',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeBackendServicesSetSecurityPolicyParams,
      query: ProjectsModel.computeBackendServicesSetSecurityPolicyQuery,
      body: 'SecurityPolicyReference',
      response: { 200: 'Operation' },
      detail: {
        tags: ['backendServices'],
        description:
          'Sets the Google Cloud Armor security policy for the specified backend service. For more information, see Google Cloud Armor Overview',
        operationId: 'compute.backendServices.setSecurityPolicy',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .get(
    '/projects/:project/global/backendServices/:backendService/getIamPolicy',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeBackendServicesGetIamPolicyParams,
      query: ProjectsModel.computeBackendServicesGetIamPolicyQuery,
      response: { 200: 'Policy' },
      detail: {
        tags: ['backendServices'],
        description:
          'Gets the access control policy for a resource. May be empty if no such policy or resource exists.',
        operationId: 'compute.backendServices.getIamPolicy',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/global/backendServices/:backendService/setIamPolicy',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeBackendServicesSetIamPolicyParams,
      query: ProjectsModel.computeBackendServicesSetIamPolicyQuery,
      body: 'GlobalSetPolicyRequest',
      response: { 200: 'Policy' },
      detail: {
        tags: ['backendServices'],
        description:
          'Sets the access control policy on the specified resource. Replaces any existing policy.',
        operationId: 'compute.backendServices.setIamPolicy',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/global/backendServices/:backendService/testIamPermissions',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeBackendServicesTestIamPermissionsParams,
      query: ProjectsModel.computeBackendServicesTestIamPermissionsQuery,
      body: 'TestPermissionsRequest',
      response: { 200: 'TestPermissionsResponse' },
      detail: {
        tags: ['backendServices'],
        description: 'Returns permissions that a caller has on the specified resource.',
        operationId: 'compute.backendServices.testIamPermissions',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .get('/projects/:project/global/externalVpnGateways', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeExternalVpnGatewaysListParams,
    query: ProjectsModel.computeExternalVpnGatewaysListQuery,
    response: { 200: 'ExternalVpnGatewayList' },
    detail: {
      tags: ['externalVpnGateways'],
      description: 'Retrieves the list of ExternalVpnGateway available to the specified project.',
      operationId: 'compute.externalVpnGateways.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .post('/projects/:project/global/externalVpnGateways', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeExternalVpnGatewaysInsertParams,
    query: ProjectsModel.computeExternalVpnGatewaysInsertQuery,
    body: 'ExternalVpnGateway',
    response: { 200: 'Operation' },
    detail: {
      tags: ['externalVpnGateways'],
      description:
        'Creates a ExternalVpnGateway in the specified project using the data included in the request.',
      operationId: 'compute.externalVpnGateways.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .get(
    '/projects/:project/global/externalVpnGateways/:externalVpnGateway',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeExternalVpnGatewaysGetParams,
      query: ProjectsModel.computeExternalVpnGatewaysGetQuery,
      response: { 200: 'ExternalVpnGateway' },
      detail: {
        tags: ['externalVpnGateways'],
        description:
          'Returns the specified externalVpnGateway. Get a list of available externalVpnGateways by making a list() request.',
        operationId: 'compute.externalVpnGateways.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .delete(
    '/projects/:project/global/externalVpnGateways/:externalVpnGateway',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeExternalVpnGatewaysDeleteParams,
      query: ProjectsModel.computeExternalVpnGatewaysDeleteQuery,
      response: { 200: 'Operation' },
      detail: {
        tags: ['externalVpnGateways'],
        description: 'Deletes the specified externalVpnGateway.',
        operationId: 'compute.externalVpnGateways.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/global/externalVpnGateways/:externalVpnGateway/setLabels',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeExternalVpnGatewaysSetLabelsParams,
      query: ProjectsModel.computeExternalVpnGatewaysSetLabelsQuery,
      body: 'GlobalSetLabelsRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['externalVpnGateways'],
        description:
          'Sets the labels on an ExternalVpnGateway. To learn more about labels, read the Labeling Resources documentation.',
        operationId: 'compute.externalVpnGateways.setLabels',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/global/externalVpnGateways/:externalVpnGateway/testIamPermissions',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeExternalVpnGatewaysTestIamPermissionsParams,
      query: ProjectsModel.computeExternalVpnGatewaysTestIamPermissionsQuery,
      body: 'TestPermissionsRequest',
      response: { 200: 'TestPermissionsResponse' },
      detail: {
        tags: ['externalVpnGateways'],
        description: 'Returns permissions that a caller has on the specified resource.',
        operationId: 'compute.externalVpnGateways.testIamPermissions',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .get('/projects/:project/global/firewallPolicies', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeNetworkFirewallPoliciesListParams,
    query: ProjectsModel.computeNetworkFirewallPoliciesListQuery,
    response: { 200: 'FirewallPolicyList' },
    detail: {
      tags: ['networkFirewallPolicies'],
      description: 'Lists all the policies that have been configured for the specified project.',
      operationId: 'compute.networkFirewallPolicies.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .post('/projects/:project/global/firewallPolicies', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeNetworkFirewallPoliciesInsertParams,
    query: ProjectsModel.computeNetworkFirewallPoliciesInsertQuery,
    body: 'FirewallPolicy',
    response: { 200: 'Operation' },
    detail: {
      tags: ['networkFirewallPolicies'],
      description:
        'Creates a new policy in the specified project using the data included in the request.',
      operationId: 'compute.networkFirewallPolicies.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .get('/projects/:project/global/firewallPolicies/:firewallPolicy', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeNetworkFirewallPoliciesGetParams,
    query: ProjectsModel.computeNetworkFirewallPoliciesGetQuery,
    response: { 200: 'FirewallPolicy' },
    detail: {
      tags: ['networkFirewallPolicies'],
      description: 'Returns the specified network firewall policy.',
      operationId: 'compute.networkFirewallPolicies.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .delete('/projects/:project/global/firewallPolicies/:firewallPolicy', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeNetworkFirewallPoliciesDeleteParams,
    query: ProjectsModel.computeNetworkFirewallPoliciesDeleteQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['networkFirewallPolicies'],
      description: 'Deletes the specified policy.',
      operationId: 'compute.networkFirewallPolicies.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .patch(
    '/projects/:project/global/firewallPolicies/:firewallPolicy',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeNetworkFirewallPoliciesPatchParams,
      query: ProjectsModel.computeNetworkFirewallPoliciesPatchQuery,
      body: 'FirewallPolicy',
      response: { 200: 'Operation' },
      detail: {
        tags: ['networkFirewallPolicies'],
        description: 'Patches the specified policy with the data included in the request.',
        operationId: 'compute.networkFirewallPolicies.patch',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/global/firewallPolicies/:firewallPolicy/addAssociation',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeNetworkFirewallPoliciesAddAssociationParams,
      query: ProjectsModel.computeNetworkFirewallPoliciesAddAssociationQuery,
      body: 'FirewallPolicyAssociation',
      response: { 200: 'Operation' },
      detail: {
        tags: ['networkFirewallPolicies'],
        description: 'Inserts an association for the specified firewall policy.',
        operationId: 'compute.networkFirewallPolicies.addAssociation',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/global/firewallPolicies/:firewallPolicy/addRule',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeNetworkFirewallPoliciesAddRuleParams,
      query: ProjectsModel.computeNetworkFirewallPoliciesAddRuleQuery,
      body: 'FirewallPolicyRule',
      response: { 200: 'Operation' },
      detail: {
        tags: ['networkFirewallPolicies'],
        description: 'Inserts a rule into a firewall policy.',
        operationId: 'compute.networkFirewallPolicies.addRule',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/global/firewallPolicies/:firewallPolicy/cloneRules',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeNetworkFirewallPoliciesCloneRulesParams,
      query: ProjectsModel.computeNetworkFirewallPoliciesCloneRulesQuery,
      response: { 200: 'Operation' },
      detail: {
        tags: ['networkFirewallPolicies'],
        description: 'Copies rules to the specified firewall policy.',
        operationId: 'compute.networkFirewallPolicies.cloneRules',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .get(
    '/projects/:project/global/firewallPolicies/:firewallPolicy/getAssociation',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeNetworkFirewallPoliciesGetAssociationParams,
      query: ProjectsModel.computeNetworkFirewallPoliciesGetAssociationQuery,
      response: { 200: 'FirewallPolicyAssociation' },
      detail: {
        tags: ['networkFirewallPolicies'],
        description: 'Gets an association with the specified name.',
        operationId: 'compute.networkFirewallPolicies.getAssociation',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .get(
    '/projects/:project/global/firewallPolicies/:firewallPolicy/getRule',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeNetworkFirewallPoliciesGetRuleParams,
      query: ProjectsModel.computeNetworkFirewallPoliciesGetRuleQuery,
      response: { 200: 'FirewallPolicyRule' },
      detail: {
        tags: ['networkFirewallPolicies'],
        description: 'Gets a rule of the specified priority.',
        operationId: 'compute.networkFirewallPolicies.getRule',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/global/firewallPolicies/:firewallPolicy/patchRule',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeNetworkFirewallPoliciesPatchRuleParams,
      query: ProjectsModel.computeNetworkFirewallPoliciesPatchRuleQuery,
      body: 'FirewallPolicyRule',
      response: { 200: 'Operation' },
      detail: {
        tags: ['networkFirewallPolicies'],
        description: 'Patches a rule of the specified priority.',
        operationId: 'compute.networkFirewallPolicies.patchRule',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/global/firewallPolicies/:firewallPolicy/removeAssociation',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeNetworkFirewallPoliciesRemoveAssociationParams,
      query: ProjectsModel.computeNetworkFirewallPoliciesRemoveAssociationQuery,
      response: { 200: 'Operation' },
      detail: {
        tags: ['networkFirewallPolicies'],
        description: 'Removes an association for the specified firewall policy.',
        operationId: 'compute.networkFirewallPolicies.removeAssociation',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/global/firewallPolicies/:firewallPolicy/removeRule',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeNetworkFirewallPoliciesRemoveRuleParams,
      query: ProjectsModel.computeNetworkFirewallPoliciesRemoveRuleQuery,
      response: { 200: 'Operation' },
      detail: {
        tags: ['networkFirewallPolicies'],
        description: 'Deletes a rule of the specified priority.',
        operationId: 'compute.networkFirewallPolicies.removeRule',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .get(
    '/projects/:project/global/firewallPolicies/:firewallPolicy/getIamPolicy',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeNetworkFirewallPoliciesGetIamPolicyParams,
      query: ProjectsModel.computeNetworkFirewallPoliciesGetIamPolicyQuery,
      response: { 200: 'Policy' },
      detail: {
        tags: ['networkFirewallPolicies'],
        description:
          'Gets the access control policy for a resource. May be empty if no such policy or resource exists.',
        operationId: 'compute.networkFirewallPolicies.getIamPolicy',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/global/firewallPolicies/:firewallPolicy/setIamPolicy',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeNetworkFirewallPoliciesSetIamPolicyParams,
      query: ProjectsModel.computeNetworkFirewallPoliciesSetIamPolicyQuery,
      body: 'GlobalSetPolicyRequest',
      response: { 200: 'Policy' },
      detail: {
        tags: ['networkFirewallPolicies'],
        description:
          'Sets the access control policy on the specified resource. Replaces any existing policy.',
        operationId: 'compute.networkFirewallPolicies.setIamPolicy',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/global/firewallPolicies/:firewallPolicy/testIamPermissions',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeNetworkFirewallPoliciesTestIamPermissionsParams,
      query: ProjectsModel.computeNetworkFirewallPoliciesTestIamPermissionsQuery,
      body: 'TestPermissionsRequest',
      response: { 200: 'TestPermissionsResponse' },
      detail: {
        tags: ['networkFirewallPolicies'],
        description: 'Returns permissions that a caller has on the specified resource.',
        operationId: 'compute.networkFirewallPolicies.testIamPermissions',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .get('/projects/:project/global/firewalls', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeFirewallsListParams,
    query: ProjectsModel.computeFirewallsListQuery,
    response: { 200: 'FirewallList' },
    detail: {
      tags: ['firewalls'],
      description: 'Retrieves the list of firewall rules available to the specified project.',
      operationId: 'compute.firewalls.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .post('/projects/:project/global/firewalls', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeFirewallsInsertParams,
    query: ProjectsModel.computeFirewallsInsertQuery,
    body: 'Firewall',
    response: { 200: 'Operation' },
    detail: {
      tags: ['firewalls'],
      description:
        'Creates a firewall rule in the specified project using the data included in the request.',
      operationId: 'compute.firewalls.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .get('/projects/:project/global/firewalls/:firewall', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeFirewallsGetParams,
    query: ProjectsModel.computeFirewallsGetQuery,
    response: { 200: 'Firewall' },
    detail: {
      tags: ['firewalls'],
      description: 'Returns the specified firewall.',
      operationId: 'compute.firewalls.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .put('/projects/:project/global/firewalls/:firewall', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeFirewallsUpdateParams,
    query: ProjectsModel.computeFirewallsUpdateQuery,
    body: 'Firewall',
    response: { 200: 'Operation' },
    detail: {
      tags: ['firewalls'],
      description:
        'Updates the specified firewall rule with the data included in the request. Note that all fields will be updated if using PUT, even fields that are not specified. To update individual fields, please use PATCH instead.',
      operationId: 'compute.firewalls.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .delete('/projects/:project/global/firewalls/:firewall', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeFirewallsDeleteParams,
    query: ProjectsModel.computeFirewallsDeleteQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['firewalls'],
      description: 'Deletes the specified firewall.',
      operationId: 'compute.firewalls.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .patch('/projects/:project/global/firewalls/:firewall', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeFirewallsPatchParams,
    query: ProjectsModel.computeFirewallsPatchQuery,
    body: 'Firewall',
    response: { 200: 'Operation' },
    detail: {
      tags: ['firewalls'],
      description:
        'Updates the specified firewall rule with the data included in the request. This method supports PATCH semantics and uses the JSON merge patch format and processing rules.',
      operationId: 'compute.firewalls.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .get('/projects/:project/global/forwardingRules', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeGlobalForwardingRulesListParams,
    query: ProjectsModel.computeGlobalForwardingRulesListQuery,
    response: { 200: 'ForwardingRuleList' },
    detail: {
      tags: ['globalForwardingRules'],
      description:
        'Retrieves a list of GlobalForwardingRule resources available to the specified project.',
      operationId: 'compute.globalForwardingRules.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .post('/projects/:project/global/forwardingRules', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeGlobalForwardingRulesInsertParams,
    query: ProjectsModel.computeGlobalForwardingRulesInsertQuery,
    body: 'ForwardingRule',
    response: { 200: 'Operation' },
    detail: {
      tags: ['globalForwardingRules'],
      description:
        'Creates a GlobalForwardingRule resource in the specified project using the data included in the request.',
      operationId: 'compute.globalForwardingRules.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .get('/projects/:project/global/forwardingRules/:forwardingRule', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeGlobalForwardingRulesGetParams,
    query: ProjectsModel.computeGlobalForwardingRulesGetQuery,
    response: { 200: 'ForwardingRule' },
    detail: {
      tags: ['globalForwardingRules'],
      description:
        'Returns the specified GlobalForwardingRule resource. Gets a list of available forwarding rules by making a list() request.',
      operationId: 'compute.globalForwardingRules.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .delete('/projects/:project/global/forwardingRules/:forwardingRule', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeGlobalForwardingRulesDeleteParams,
    query: ProjectsModel.computeGlobalForwardingRulesDeleteQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['globalForwardingRules'],
      description: 'Deletes the specified GlobalForwardingRule resource.',
      operationId: 'compute.globalForwardingRules.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .patch(
    '/projects/:project/global/forwardingRules/:forwardingRule',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeGlobalForwardingRulesPatchParams,
      query: ProjectsModel.computeGlobalForwardingRulesPatchQuery,
      body: 'ForwardingRule',
      response: { 200: 'Operation' },
      detail: {
        tags: ['globalForwardingRules'],
        description:
          'Updates the specified forwarding rule with the data included in the request. This method supports PATCH semantics and uses the JSON merge patch format and processing rules. Currently, you can only patch the network_tier field.',
        operationId: 'compute.globalForwardingRules.patch',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/global/forwardingRules/:forwardingRule/setTarget',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeGlobalForwardingRulesSetTargetParams,
      query: ProjectsModel.computeGlobalForwardingRulesSetTargetQuery,
      body: 'TargetReference',
      response: { 200: 'Operation' },
      detail: {
        tags: ['globalForwardingRules'],
        description:
          'Changes target URL for the GlobalForwardingRule resource. The new target should be of the same type as the old target.',
        operationId: 'compute.globalForwardingRules.setTarget',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/global/forwardingRules/:forwardingRule/setLabels',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeGlobalForwardingRulesSetLabelsParams,
      query: ProjectsModel.computeGlobalForwardingRulesSetLabelsQuery,
      body: 'GlobalSetLabelsRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['globalForwardingRules'],
        description:
          'Sets the labels on the specified resource. To learn more about labels, read the Labeling resources documentation.',
        operationId: 'compute.globalForwardingRules.setLabels',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .get('/projects/:project/global/healthChecks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeHealthChecksListParams,
    query: ProjectsModel.computeHealthChecksListQuery,
    response: { 200: 'HealthCheckList' },
    detail: {
      tags: ['healthChecks'],
      description:
        'Retrieves the list of HealthCheck resources available to the specified project.',
      operationId: 'compute.healthChecks.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .post('/projects/:project/global/healthChecks', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeHealthChecksInsertParams,
    query: ProjectsModel.computeHealthChecksInsertQuery,
    body: 'HealthCheck',
    response: { 200: 'Operation' },
    detail: {
      tags: ['healthChecks'],
      description:
        'Creates a HealthCheck resource in the specified project using the data included in the request.',
      operationId: 'compute.healthChecks.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .get('/projects/:project/global/healthChecks/:healthCheck', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeHealthChecksGetParams,
    query: ProjectsModel.computeHealthChecksGetQuery,
    response: { 200: 'HealthCheck' },
    detail: {
      tags: ['healthChecks'],
      description: 'Returns the specified HealthCheck resource.',
      operationId: 'compute.healthChecks.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .put('/projects/:project/global/healthChecks/:healthCheck', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeHealthChecksUpdateParams,
    query: ProjectsModel.computeHealthChecksUpdateQuery,
    body: 'HealthCheck',
    response: { 200: 'Operation' },
    detail: {
      tags: ['healthChecks'],
      description:
        'Updates a HealthCheck resource in the specified project using the data included in the request.',
      operationId: 'compute.healthChecks.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .delete('/projects/:project/global/healthChecks/:healthCheck', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeHealthChecksDeleteParams,
    query: ProjectsModel.computeHealthChecksDeleteQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['healthChecks'],
      description: 'Deletes the specified HealthCheck resource.',
      operationId: 'compute.healthChecks.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .patch('/projects/:project/global/healthChecks/:healthCheck', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeHealthChecksPatchParams,
    query: ProjectsModel.computeHealthChecksPatchQuery,
    body: 'HealthCheck',
    response: { 200: 'Operation' },
    detail: {
      tags: ['healthChecks'],
      description:
        'Updates a HealthCheck resource in the specified project using the data included in the request. This method supports PATCH semantics and uses the JSON merge patch format and processing rules.',
      operationId: 'compute.healthChecks.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .get('/projects/:project/global/httpHealthChecks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeHttpHealthChecksListParams,
    query: ProjectsModel.computeHttpHealthChecksListQuery,
    response: { 200: 'HttpHealthCheckList' },
    detail: {
      tags: ['httpHealthChecks'],
      description:
        'Retrieves the list of HttpHealthCheck resources available to the specified project.',
      operationId: 'compute.httpHealthChecks.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .post('/projects/:project/global/httpHealthChecks', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeHttpHealthChecksInsertParams,
    query: ProjectsModel.computeHttpHealthChecksInsertQuery,
    body: 'HttpHealthCheck',
    response: { 200: 'Operation' },
    detail: {
      tags: ['httpHealthChecks'],
      description:
        'Creates a HttpHealthCheck resource in the specified project using the data included in the request.',
      operationId: 'compute.httpHealthChecks.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .get('/projects/:project/global/httpHealthChecks/:httpHealthCheck', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeHttpHealthChecksGetParams,
    query: ProjectsModel.computeHttpHealthChecksGetQuery,
    response: { 200: 'HttpHealthCheck' },
    detail: {
      tags: ['httpHealthChecks'],
      description: 'Returns the specified HttpHealthCheck resource.',
      operationId: 'compute.httpHealthChecks.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .put(
    '/projects/:project/global/httpHealthChecks/:httpHealthCheck',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeHttpHealthChecksUpdateParams,
      query: ProjectsModel.computeHttpHealthChecksUpdateQuery,
      body: 'HttpHealthCheck',
      response: { 200: 'Operation' },
      detail: {
        tags: ['httpHealthChecks'],
        description:
          'Updates a HttpHealthCheck resource in the specified project using the data included in the request.',
        operationId: 'compute.httpHealthChecks.update',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .delete(
    '/projects/:project/global/httpHealthChecks/:httpHealthCheck',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeHttpHealthChecksDeleteParams,
      query: ProjectsModel.computeHttpHealthChecksDeleteQuery,
      response: { 200: 'Operation' },
      detail: {
        tags: ['httpHealthChecks'],
        description: 'Deletes the specified HttpHealthCheck resource.',
        operationId: 'compute.httpHealthChecks.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .patch(
    '/projects/:project/global/httpHealthChecks/:httpHealthCheck',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeHttpHealthChecksPatchParams,
      query: ProjectsModel.computeHttpHealthChecksPatchQuery,
      body: 'HttpHealthCheck',
      response: { 200: 'Operation' },
      detail: {
        tags: ['httpHealthChecks'],
        description:
          'Updates a HttpHealthCheck resource in the specified project using the data included in the request. This method supports PATCH semantics and uses the JSON merge patch format and processing rules.',
        operationId: 'compute.httpHealthChecks.patch',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .get('/projects/:project/global/httpsHealthChecks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeHttpsHealthChecksListParams,
    query: ProjectsModel.computeHttpsHealthChecksListQuery,
    response: { 200: 'HttpsHealthCheckList' },
    detail: {
      tags: ['httpsHealthChecks'],
      description:
        'Retrieves the list of HttpsHealthCheck resources available to the specified project.',
      operationId: 'compute.httpsHealthChecks.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .post('/projects/:project/global/httpsHealthChecks', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeHttpsHealthChecksInsertParams,
    query: ProjectsModel.computeHttpsHealthChecksInsertQuery,
    body: 'HttpsHealthCheck',
    response: { 200: 'Operation' },
    detail: {
      tags: ['httpsHealthChecks'],
      description:
        'Creates a HttpsHealthCheck resource in the specified project using the data included in the request.',
      operationId: 'compute.httpsHealthChecks.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .get('/projects/:project/global/httpsHealthChecks/:httpsHealthCheck', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeHttpsHealthChecksGetParams,
    query: ProjectsModel.computeHttpsHealthChecksGetQuery,
    response: { 200: 'HttpsHealthCheck' },
    detail: {
      tags: ['httpsHealthChecks'],
      description: 'Returns the specified HttpsHealthCheck resource.',
      operationId: 'compute.httpsHealthChecks.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .put(
    '/projects/:project/global/httpsHealthChecks/:httpsHealthCheck',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeHttpsHealthChecksUpdateParams,
      query: ProjectsModel.computeHttpsHealthChecksUpdateQuery,
      body: 'HttpsHealthCheck',
      response: { 200: 'Operation' },
      detail: {
        tags: ['httpsHealthChecks'],
        description:
          'Updates a HttpsHealthCheck resource in the specified project using the data included in the request.',
        operationId: 'compute.httpsHealthChecks.update',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .delete(
    '/projects/:project/global/httpsHealthChecks/:httpsHealthCheck',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeHttpsHealthChecksDeleteParams,
      query: ProjectsModel.computeHttpsHealthChecksDeleteQuery,
      response: { 200: 'Operation' },
      detail: {
        tags: ['httpsHealthChecks'],
        description: 'Deletes the specified HttpsHealthCheck resource.',
        operationId: 'compute.httpsHealthChecks.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .patch(
    '/projects/:project/global/httpsHealthChecks/:httpsHealthCheck',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeHttpsHealthChecksPatchParams,
      query: ProjectsModel.computeHttpsHealthChecksPatchQuery,
      body: 'HttpsHealthCheck',
      response: { 200: 'Operation' },
      detail: {
        tags: ['httpsHealthChecks'],
        description:
          'Updates a HttpsHealthCheck resource in the specified project using the data included in the request. This method supports PATCH semantics and uses the JSON merge patch format and processing rules.',
        operationId: 'compute.httpsHealthChecks.patch',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .get('/projects/:project/global/images', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeImagesListParams,
    query: ProjectsModel.computeImagesListQuery,
    response: { 200: 'ImageList' },
    detail: {
      tags: ['images'],
      description:
        'Retrieves the list of custom images available to the specified project. Custom images are images you create that belong to your project. This method does not get any images that belong to other projects, including publicly-available images, like Debian 8. If you want to get a list of publicly-available images, use this method to make a request to the respective image project, such as debian-cloud or windows-cloud.',
      operationId: 'compute.images.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .post('/projects/:project/global/images', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeImagesInsertParams,
    query: ProjectsModel.computeImagesInsertQuery,
    body: 'Image',
    response: { 200: 'Operation' },
    detail: {
      tags: ['images'],
      description:
        'Creates an image in the specified project using the data included in the request.',
      operationId: 'compute.images.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_only'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_write'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_write'],
        },
      ],
    },
  })
  .get('/projects/:project/global/images/family/:family', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeImagesGetFromFamilyParams,
    query: ProjectsModel.computeImagesGetFromFamilyQuery,
    response: { 200: 'Image' },
    detail: {
      tags: ['images'],
      description:
        'Returns the latest image that is part of an image family and is not deprecated. For more information on image families, see Public image families documentation.',
      operationId: 'compute.images.getFromFamily',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .get('/projects/:project/global/images/:resource', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeImagesGetParams,
    query: ProjectsModel.computeImagesGetQuery,
    response: { 200: 'Image' },
    detail: {
      tags: ['images'],
      description: 'Returns the specified image.',
      operationId: 'compute.images.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .delete('/projects/:project/global/images/:resource', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeImagesDeleteParams,
    query: ProjectsModel.computeImagesDeleteQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['images'],
      description: 'Deletes the specified image.',
      operationId: 'compute.images.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .patch('/projects/:project/global/images/:resource', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeImagesPatchParams,
    query: ProjectsModel.computeImagesPatchQuery,
    body: 'Image',
    response: { 200: 'Operation' },
    detail: {
      tags: ['images'],
      description:
        'Patches the specified image with the data included in the request. Only the following fields can be modified: family, description, deprecation status.',
      operationId: 'compute.images.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .post('/projects/:project/global/images/:resource/deprecate', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeImagesDeprecateParams,
    query: ProjectsModel.computeImagesDeprecateQuery,
    body: 'DeprecationStatus',
    response: { 200: 'Operation' },
    detail: {
      tags: ['images'],
      description:
        'Sets the deprecation status of an image. If an empty request body is given, clears the deprecation status instead.',
      operationId: 'compute.images.deprecate',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .get('/projects/:project/global/images/:resource/getIamPolicy', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeImagesGetIamPolicyParams,
    query: ProjectsModel.computeImagesGetIamPolicyQuery,
    response: { 200: 'Policy' },
    detail: {
      tags: ['images'],
      description:
        'Gets the access control policy for a resource. May be empty if no such policy or resource exists.',
      operationId: 'compute.images.getIamPolicy',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .post(
    '/projects/:project/global/images/:resource/setIamPolicy',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeImagesSetIamPolicyParams,
      query: ProjectsModel.computeImagesSetIamPolicyQuery,
      body: 'GlobalSetPolicyRequest',
      response: { 200: 'Policy' },
      detail: {
        tags: ['images'],
        description:
          'Sets the access control policy on the specified resource. Replaces any existing policy.',
        operationId: 'compute.images.setIamPolicy',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post('/projects/:project/global/images/:resource/setLabels', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeImagesSetLabelsParams,
    query: ProjectsModel.computeImagesSetLabelsQuery,
    body: 'GlobalSetLabelsRequest',
    response: { 200: 'Operation' },
    detail: {
      tags: ['images'],
      description:
        'Sets the labels on an image. To learn more about labels, read the Labeling Resources documentation.',
      operationId: 'compute.images.setLabels',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .post(
    '/projects/:project/global/images/:resource/testIamPermissions',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeImagesTestIamPermissionsParams,
      query: ProjectsModel.computeImagesTestIamPermissionsQuery,
      body: 'TestPermissionsRequest',
      response: { 200: 'TestPermissionsResponse' },
      detail: {
        tags: ['images'],
        description: 'Returns permissions that a caller has on the specified resource.',
        operationId: 'compute.images.testIamPermissions',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .get('/projects/:project/global/instanceTemplates', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeInstanceTemplatesListParams,
    query: ProjectsModel.computeInstanceTemplatesListQuery,
    response: { 200: 'InstanceTemplateList' },
    detail: {
      tags: ['instanceTemplates'],
      description:
        'Retrieves a list of instance templates that are contained within the specified project.',
      operationId: 'compute.instanceTemplates.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .post('/projects/:project/global/instanceTemplates', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeInstanceTemplatesInsertParams,
    query: ProjectsModel.computeInstanceTemplatesInsertQuery,
    body: 'InstanceTemplate',
    response: { 200: 'Operation' },
    detail: {
      tags: ['instanceTemplates'],
      description:
        'Creates an instance template in the specified project using the data that is included in the request. If you are creating a new template to update an existing instance group, your new instance template must use the same network or, if applicable, the same subnetwork as the original template.',
      operationId: 'compute.instanceTemplates.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .get('/projects/:project/global/instanceTemplates/:instanceTemplate', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeInstanceTemplatesGetParams,
    query: ProjectsModel.computeInstanceTemplatesGetQuery,
    response: { 200: 'InstanceTemplate' },
    detail: {
      tags: ['instanceTemplates'],
      description: 'Returns the specified instance template.',
      operationId: 'compute.instanceTemplates.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .delete(
    '/projects/:project/global/instanceTemplates/:instanceTemplate',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeInstanceTemplatesDeleteParams,
      query: ProjectsModel.computeInstanceTemplatesDeleteQuery,
      response: { 200: 'Operation' },
      detail: {
        tags: ['instanceTemplates'],
        description:
          'Deletes the specified instance template. Deleting an instance template is permanent and cannot be undone. It is not possible to delete templates that are already in use by a managed instance group.',
        operationId: 'compute.instanceTemplates.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .get(
    '/projects/:project/global/instanceTemplates/:instanceTemplate/getIamPolicy',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeInstanceTemplatesGetIamPolicyParams,
      query: ProjectsModel.computeInstanceTemplatesGetIamPolicyQuery,
      response: { 200: 'Policy' },
      detail: {
        tags: ['instanceTemplates'],
        description:
          'Gets the access control policy for a resource. May be empty if no such policy or resource exists.',
        operationId: 'compute.instanceTemplates.getIamPolicy',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/global/instanceTemplates/:instanceTemplate/setIamPolicy',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeInstanceTemplatesSetIamPolicyParams,
      query: ProjectsModel.computeInstanceTemplatesSetIamPolicyQuery,
      body: 'GlobalSetPolicyRequest',
      response: { 200: 'Policy' },
      detail: {
        tags: ['instanceTemplates'],
        description:
          'Sets the access control policy on the specified resource. Replaces any existing policy.',
        operationId: 'compute.instanceTemplates.setIamPolicy',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/global/instanceTemplates/:instanceTemplate/testIamPermissions',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeInstanceTemplatesTestIamPermissionsParams,
      query: ProjectsModel.computeInstanceTemplatesTestIamPermissionsQuery,
      body: 'TestPermissionsRequest',
      response: { 200: 'TestPermissionsResponse' },
      detail: {
        tags: ['instanceTemplates'],
        description: 'Returns permissions that a caller has on the specified resource.',
        operationId: 'compute.instanceTemplates.testIamPermissions',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .get('/projects/:project/global/interconnectLocations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeInterconnectLocationsListParams,
    query: ProjectsModel.computeInterconnectLocationsListQuery,
    response: { 200: 'InterconnectLocationList' },
    detail: {
      tags: ['interconnectLocations'],
      description:
        'Retrieves the list of interconnect locations available to the specified project.',
      operationId: 'compute.interconnectLocations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .get(
    '/projects/:project/global/interconnectLocations/:interconnectLocation',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeInterconnectLocationsGetParams,
      query: ProjectsModel.computeInterconnectLocationsGetQuery,
      response: { 200: 'InterconnectLocation' },
      detail: {
        tags: ['interconnectLocations'],
        description:
          'Returns the details for the specified interconnect location. Gets a list of available interconnect locations by making a list() request.',
        operationId: 'compute.interconnectLocations.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .get('/projects/:project/global/interconnectRemoteLocations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeInterconnectRemoteLocationsListParams,
    query: ProjectsModel.computeInterconnectRemoteLocationsListQuery,
    response: { 200: 'InterconnectRemoteLocationList' },
    detail: {
      tags: ['interconnectRemoteLocations'],
      description:
        'Retrieves the list of interconnect remote locations available to the specified project.',
      operationId: 'compute.interconnectRemoteLocations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .get(
    '/projects/:project/global/interconnectRemoteLocations/:interconnectRemoteLocation',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeInterconnectRemoteLocationsGetParams,
      query: ProjectsModel.computeInterconnectRemoteLocationsGetQuery,
      response: { 200: 'InterconnectRemoteLocation' },
      detail: {
        tags: ['interconnectRemoteLocations'],
        description:
          'Returns the details for the specified interconnect remote location. Gets a list of available interconnect remote locations by making a list() request.',
        operationId: 'compute.interconnectRemoteLocations.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .get('/projects/:project/global/interconnects', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeInterconnectsListParams,
    query: ProjectsModel.computeInterconnectsListQuery,
    response: { 200: 'InterconnectList' },
    detail: {
      tags: ['interconnects'],
      description: 'Retrieves the list of Interconnects available to the specified project.',
      operationId: 'compute.interconnects.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .post('/projects/:project/global/interconnects', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeInterconnectsInsertParams,
    query: ProjectsModel.computeInterconnectsInsertQuery,
    body: 'Interconnect',
    response: { 200: 'Operation' },
    detail: {
      tags: ['interconnects'],
      description:
        'Creates an Interconnect in the specified project using the data included in the request.',
      operationId: 'compute.interconnects.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .get('/projects/:project/global/interconnects/:interconnect', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeInterconnectsGetParams,
    query: ProjectsModel.computeInterconnectsGetQuery,
    response: { 200: 'Interconnect' },
    detail: {
      tags: ['interconnects'],
      description:
        'Returns the specified Interconnect. Get a list of available Interconnects by making a list() request.',
      operationId: 'compute.interconnects.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .delete('/projects/:project/global/interconnects/:interconnect', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeInterconnectsDeleteParams,
    query: ProjectsModel.computeInterconnectsDeleteQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['interconnects'],
      description: 'Deletes the specified Interconnect.',
      operationId: 'compute.interconnects.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .patch('/projects/:project/global/interconnects/:interconnect', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeInterconnectsPatchParams,
    query: ProjectsModel.computeInterconnectsPatchQuery,
    body: 'Interconnect',
    response: { 200: 'Operation' },
    detail: {
      tags: ['interconnects'],
      description:
        'Updates the specified Interconnect with the data included in the request. This method supports PATCH semantics and uses the JSON merge patch format and processing rules.',
      operationId: 'compute.interconnects.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .get(
    '/projects/:project/global/interconnects/:interconnect/getDiagnostics',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeInterconnectsGetDiagnosticsParams,
      query: ProjectsModel.computeInterconnectsGetDiagnosticsQuery,
      response: { 200: 'InterconnectsGetDiagnosticsResponse' },
      detail: {
        tags: ['interconnects'],
        description:
          'Returns the interconnectDiagnostics for the specified Interconnect. In the event of a global outage, do not use this API to make decisions about where to redirect your network traffic. Unlike a VLAN attachment, which is regional, a Cloud Interconnect connection is a global resource. A global outage can prevent this API from functioning properly.',
        operationId: 'compute.interconnects.getDiagnostics',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .get(
    '/projects/:project/global/interconnects/:interconnect/getMacsecConfig',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeInterconnectsGetMacsecConfigParams,
      query: ProjectsModel.computeInterconnectsGetMacsecConfigQuery,
      response: { 200: 'InterconnectsGetMacsecConfigResponse' },
      detail: {
        tags: ['interconnects'],
        description: 'Returns the interconnectMacsecConfig for the specified Interconnect.',
        operationId: 'compute.interconnects.getMacsecConfig',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/global/interconnects/:interconnect/setLabels',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeInterconnectsSetLabelsParams,
      query: ProjectsModel.computeInterconnectsSetLabelsQuery,
      body: 'GlobalSetLabelsRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['interconnects'],
        description:
          'Sets the labels on an Interconnect. To learn more about labels, read the Labeling Resources documentation.',
        operationId: 'compute.interconnects.setLabels',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .get('/projects/:project/global/licenseCodes/:licenseCode', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeLicenseCodesGetParams,
    query: ProjectsModel.computeLicenseCodesGetQuery,
    response: { 200: 'LicenseCode' },
    detail: {
      tags: ['licenseCodes'],
      description:
        'Return a specified license code. License codes are mirrored across all projects that have permissions to read the License Code. *Caution* This resource is intended for use only by third-party partners who are creating Cloud Marketplace images. ',
      operationId: 'compute.licenseCodes.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .post(
    '/projects/:project/global/licenseCodes/:licenseCode/testIamPermissions',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeLicenseCodesTestIamPermissionsParams,
      query: ProjectsModel.computeLicenseCodesTestIamPermissionsQuery,
      body: 'TestPermissionsRequest',
      response: { 200: 'TestPermissionsResponse' },
      detail: {
        tags: ['licenseCodes'],
        description:
          'Returns permissions that a caller has on the specified resource. *Caution* This resource is intended for use only by third-party partners who are creating Cloud Marketplace images. ',
        operationId: 'compute.licenseCodes.testIamPermissions',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .get('/projects/:project/global/licenses', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeLicensesListParams,
    query: ProjectsModel.computeLicensesListQuery,
    response: { 200: 'LicensesListResponse' },
    detail: {
      tags: ['licenses'],
      description:
        'Retrieves the list of licenses available in the specified project. This method does not get any licenses that belong to other projects, including licenses attached to publicly-available images, like Debian 9. If you want to get a list of publicly-available licenses, use this method to make a request to the respective image project, such as debian-cloud or windows-cloud. *Caution* This resource is intended for use only by third-party partners who are creating Cloud Marketplace images. ',
      operationId: 'compute.licenses.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .post('/projects/:project/global/licenses', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeLicensesInsertParams,
    query: ProjectsModel.computeLicensesInsertQuery,
    body: 'License',
    response: { 200: 'Operation' },
    detail: {
      tags: ['licenses'],
      description:
        'Create a License resource in the specified project. *Caution* This resource is intended for use only by third-party partners who are creating Cloud Marketplace images. ',
      operationId: 'compute.licenses.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_only'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_write'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_write'],
        },
      ],
    },
  })
  .get('/projects/:project/global/licenses/:resource', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeLicensesGetParams,
    query: ProjectsModel.computeLicensesGetQuery,
    response: { 200: 'License' },
    detail: {
      tags: ['licenses'],
      description:
        'Returns the specified License resource. *Caution* This resource is intended for use only by third-party partners who are creating Cloud Marketplace images. ',
      operationId: 'compute.licenses.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .delete('/projects/:project/global/licenses/:resource', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeLicensesDeleteParams,
    query: ProjectsModel.computeLicensesDeleteQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['licenses'],
      description:
        'Deletes the specified license. *Caution* This resource is intended for use only by third-party partners who are creating Cloud Marketplace images. ',
      operationId: 'compute.licenses.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .get('/projects/:project/global/licenses/:resource/getIamPolicy', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeLicensesGetIamPolicyParams,
    query: ProjectsModel.computeLicensesGetIamPolicyQuery,
    response: { 200: 'Policy' },
    detail: {
      tags: ['licenses'],
      description:
        'Gets the access control policy for a resource. May be empty if no such policy or resource exists. *Caution* This resource is intended for use only by third-party partners who are creating Cloud Marketplace images. ',
      operationId: 'compute.licenses.getIamPolicy',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .post(
    '/projects/:project/global/licenses/:resource/setIamPolicy',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeLicensesSetIamPolicyParams,
      query: ProjectsModel.computeLicensesSetIamPolicyQuery,
      body: 'GlobalSetPolicyRequest',
      response: { 200: 'Policy' },
      detail: {
        tags: ['licenses'],
        description:
          'Sets the access control policy on the specified resource. Replaces any existing policy. *Caution* This resource is intended for use only by third-party partners who are creating Cloud Marketplace images. ',
        operationId: 'compute.licenses.setIamPolicy',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/global/licenses/:resource/testIamPermissions',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeLicensesTestIamPermissionsParams,
      query: ProjectsModel.computeLicensesTestIamPermissionsQuery,
      body: 'TestPermissionsRequest',
      response: { 200: 'TestPermissionsResponse' },
      detail: {
        tags: ['licenses'],
        description:
          'Returns permissions that a caller has on the specified resource. *Caution* This resource is intended for use only by third-party partners who are creating Cloud Marketplace images. ',
        operationId: 'compute.licenses.testIamPermissions',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .get('/projects/:project/global/machineImages', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeMachineImagesListParams,
    query: ProjectsModel.computeMachineImagesListQuery,
    response: { 200: 'MachineImageList' },
    detail: {
      tags: ['machineImages'],
      description:
        'Retrieves a list of machine images that are contained within the specified project.',
      operationId: 'compute.machineImages.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .post('/projects/:project/global/machineImages', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeMachineImagesInsertParams,
    query: ProjectsModel.computeMachineImagesInsertQuery,
    body: 'MachineImage',
    response: { 200: 'Operation' },
    detail: {
      tags: ['machineImages'],
      description:
        'Creates a machine image in the specified project using the data that is included in the request. If you are creating a new machine image to update an existing instance, your new machine image should use the same network or, if applicable, the same subnetwork as the original instance.',
      operationId: 'compute.machineImages.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .get('/projects/:project/global/machineImages/:machineImage', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeMachineImagesGetParams,
    query: ProjectsModel.computeMachineImagesGetQuery,
    response: { 200: 'MachineImage' },
    detail: {
      tags: ['machineImages'],
      description: 'Returns the specified machine image.',
      operationId: 'compute.machineImages.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .delete('/projects/:project/global/machineImages/:machineImage', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeMachineImagesDeleteParams,
    query: ProjectsModel.computeMachineImagesDeleteQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['machineImages'],
      description:
        'Deletes the specified machine image. Deleting a machine image is permanent and cannot be undone.',
      operationId: 'compute.machineImages.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .get(
    '/projects/:project/global/machineImages/:machineImage/getIamPolicy',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeMachineImagesGetIamPolicyParams,
      query: ProjectsModel.computeMachineImagesGetIamPolicyQuery,
      response: { 200: 'Policy' },
      detail: {
        tags: ['machineImages'],
        description:
          'Gets the access control policy for a resource. May be empty if no such policy or resource exists.',
        operationId: 'compute.machineImages.getIamPolicy',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/global/machineImages/:machineImage/setIamPolicy',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeMachineImagesSetIamPolicyParams,
      query: ProjectsModel.computeMachineImagesSetIamPolicyQuery,
      body: 'GlobalSetPolicyRequest',
      response: { 200: 'Policy' },
      detail: {
        tags: ['machineImages'],
        description:
          'Sets the access control policy on the specified resource. Replaces any existing policy.',
        operationId: 'compute.machineImages.setIamPolicy',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/global/machineImages/:machineImage/testIamPermissions',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeMachineImagesTestIamPermissionsParams,
      query: ProjectsModel.computeMachineImagesTestIamPermissionsQuery,
      body: 'TestPermissionsRequest',
      response: { 200: 'TestPermissionsResponse' },
      detail: {
        tags: ['machineImages'],
        description: 'Returns permissions that a caller has on the specified resource.',
        operationId: 'compute.machineImages.testIamPermissions',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .get('/projects/:project/global/networkEndpointGroups', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeGlobalNetworkEndpointGroupsListParams,
    query: ProjectsModel.computeGlobalNetworkEndpointGroupsListQuery,
    response: { 200: 'NetworkEndpointGroupList' },
    detail: {
      tags: ['globalNetworkEndpointGroups'],
      description:
        'Retrieves the list of network endpoint groups that are located in the specified project.',
      operationId: 'compute.globalNetworkEndpointGroups.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .post('/projects/:project/global/networkEndpointGroups', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeGlobalNetworkEndpointGroupsInsertParams,
    query: ProjectsModel.computeGlobalNetworkEndpointGroupsInsertQuery,
    body: 'NetworkEndpointGroup',
    response: { 200: 'Operation' },
    detail: {
      tags: ['globalNetworkEndpointGroups'],
      description:
        'Creates a network endpoint group in the specified project using the parameters that are included in the request.',
      operationId: 'compute.globalNetworkEndpointGroups.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .get(
    '/projects/:project/global/networkEndpointGroups/:networkEndpointGroup',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeGlobalNetworkEndpointGroupsGetParams,
      query: ProjectsModel.computeGlobalNetworkEndpointGroupsGetQuery,
      response: { 200: 'NetworkEndpointGroup' },
      detail: {
        tags: ['globalNetworkEndpointGroups'],
        description: 'Returns the specified network endpoint group.',
        operationId: 'compute.globalNetworkEndpointGroups.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .delete(
    '/projects/:project/global/networkEndpointGroups/:networkEndpointGroup',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeGlobalNetworkEndpointGroupsDeleteParams,
      query: ProjectsModel.computeGlobalNetworkEndpointGroupsDeleteQuery,
      response: { 200: 'Operation' },
      detail: {
        tags: ['globalNetworkEndpointGroups'],
        description:
          'Deletes the specified network endpoint group.Note that the NEG cannot be deleted if there are backend services referencing it.',
        operationId: 'compute.globalNetworkEndpointGroups.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/global/networkEndpointGroups/:networkEndpointGroup/attachNetworkEndpoints',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeGlobalNetworkEndpointGroupsAttachNetworkEndpointsParams,
      query: ProjectsModel.computeGlobalNetworkEndpointGroupsAttachNetworkEndpointsQuery,
      body: 'GlobalNetworkEndpointGroupsAttachEndpointsRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['globalNetworkEndpointGroups'],
        description: 'Attach a network endpoint to the specified network endpoint group.',
        operationId: 'compute.globalNetworkEndpointGroups.attachNetworkEndpoints',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/global/networkEndpointGroups/:networkEndpointGroup/detachNetworkEndpoints',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeGlobalNetworkEndpointGroupsDetachNetworkEndpointsParams,
      query: ProjectsModel.computeGlobalNetworkEndpointGroupsDetachNetworkEndpointsQuery,
      body: 'GlobalNetworkEndpointGroupsDetachEndpointsRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['globalNetworkEndpointGroups'],
        description: 'Detach the network endpoint from the specified network endpoint group.',
        operationId: 'compute.globalNetworkEndpointGroups.detachNetworkEndpoints',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/global/networkEndpointGroups/:networkEndpointGroup/listNetworkEndpoints',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeGlobalNetworkEndpointGroupsListNetworkEndpointsParams,
      query: ProjectsModel.computeGlobalNetworkEndpointGroupsListNetworkEndpointsQuery,
      response: { 200: 'NetworkEndpointGroupsListNetworkEndpoints' },
      detail: {
        tags: ['globalNetworkEndpointGroups'],
        description: 'Lists the network endpoints in the specified network endpoint group.',
        operationId: 'compute.globalNetworkEndpointGroups.listNetworkEndpoints',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .get('/projects/:project/global/networks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeNetworksListParams,
    query: ProjectsModel.computeNetworksListQuery,
    response: { 200: 'NetworkList' },
    detail: {
      tags: ['networks'],
      description: 'Retrieves the list of networks available to the specified project.',
      operationId: 'compute.networks.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .post('/projects/:project/global/networks', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeNetworksInsertParams,
    query: ProjectsModel.computeNetworksInsertQuery,
    body: 'Network',
    response: { 200: 'Operation' },
    detail: {
      tags: ['networks'],
      description:
        'Creates a network in the specified project using the data included in the request.',
      operationId: 'compute.networks.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .get('/projects/:project/global/networks/:network', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeNetworksGetParams,
    query: ProjectsModel.computeNetworksGetQuery,
    response: { 200: 'Network' },
    detail: {
      tags: ['networks'],
      description: 'Returns the specified network.',
      operationId: 'compute.networks.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .delete('/projects/:project/global/networks/:network', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeNetworksDeleteParams,
    query: ProjectsModel.computeNetworksDeleteQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['networks'],
      description: 'Deletes the specified network.',
      operationId: 'compute.networks.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .patch('/projects/:project/global/networks/:network', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeNetworksPatchParams,
    query: ProjectsModel.computeNetworksPatchQuery,
    body: 'Network',
    response: { 200: 'Operation' },
    detail: {
      tags: ['networks'],
      description:
        'Patches the specified network with the data included in the request. Only the following fields can be modified: routingConfig.routingMode.',
      operationId: 'compute.networks.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .post('/projects/:project/global/networks/:network/addPeering', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeNetworksAddPeeringParams,
    query: ProjectsModel.computeNetworksAddPeeringQuery,
    body: 'NetworksAddPeeringRequest',
    response: { 200: 'Operation' },
    detail: {
      tags: ['networks'],
      description: 'Adds a peering to the specified network.',
      operationId: 'compute.networks.addPeering',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .get(
    '/projects/:project/global/networks/:network/getEffectiveFirewalls',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeNetworksGetEffectiveFirewallsParams,
      query: ProjectsModel.computeNetworksGetEffectiveFirewallsQuery,
      response: { 200: 'NetworksGetEffectiveFirewallsResponse' },
      detail: {
        tags: ['networks'],
        description: 'Returns the effective firewalls on a given network.',
        operationId: 'compute.networks.getEffectiveFirewalls',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .get('/projects/:project/global/networks/:network/listPeeringRoutes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeNetworksListPeeringRoutesParams,
    query: ProjectsModel.computeNetworksListPeeringRoutesQuery,
    response: { 200: 'ExchangedPeeringRoutesList' },
    detail: {
      tags: ['networks'],
      description: 'Lists the peering routes exchanged over peering connection.',
      operationId: 'compute.networks.listPeeringRoutes',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .post(
    '/projects/:project/global/networks/:network/removePeering',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeNetworksRemovePeeringParams,
      query: ProjectsModel.computeNetworksRemovePeeringQuery,
      body: 'NetworksRemovePeeringRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['networks'],
        description: 'Removes a peering from the specified network.',
        operationId: 'compute.networks.removePeering',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/global/networks/:network/switchToCustomMode',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeNetworksSwitchToCustomModeParams,
      query: ProjectsModel.computeNetworksSwitchToCustomModeQuery,
      response: { 200: 'Operation' },
      detail: {
        tags: ['networks'],
        description: 'Switches the network mode from auto subnet mode to custom subnet mode.',
        operationId: 'compute.networks.switchToCustomMode',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .patch(
    '/projects/:project/global/networks/:network/updatePeering',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeNetworksUpdatePeeringParams,
      query: ProjectsModel.computeNetworksUpdatePeeringQuery,
      body: 'NetworksUpdatePeeringRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['networks'],
        description:
          'Updates the specified network peering with the data included in the request. You can only modify the NetworkPeering.export_custom_routes field and the NetworkPeering.import_custom_routes field.',
        operationId: 'compute.networks.updatePeering',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .get('/projects/:project/global/operations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeGlobalOperationsListParams,
    query: ProjectsModel.computeGlobalOperationsListQuery,
    response: { 200: 'OperationList' },
    detail: {
      tags: ['globalOperations'],
      description:
        'Retrieves a list of Operation resources contained within the specified project.',
      operationId: 'compute.globalOperations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .get('/projects/:project/global/operations/:operation', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeGlobalOperationsGetParams,
    query: ProjectsModel.computeGlobalOperationsGetQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['globalOperations'],
      description: 'Retrieves the specified Operations resource.',
      operationId: 'compute.globalOperations.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .delete('/projects/:project/global/operations/:operation', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeGlobalOperationsDeleteParams,
    query: ProjectsModel.computeGlobalOperationsDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['globalOperations'],
      description: 'Deletes the specified Operations resource.',
      operationId: 'compute.globalOperations.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .post('/projects/:project/global/operations/:operation/wait', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeGlobalOperationsWaitParams,
    query: ProjectsModel.computeGlobalOperationsWaitQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['globalOperations'],
      description:
        'Waits for the specified Operation resource to return as `DONE` or for the request to approach the 2 minute deadline, and retrieves the specified Operation resource. This method differs from the `GET` method in that it waits for no more than the default deadline (2 minutes) and then returns the current state of the operation, which might be `DONE` or still in progress. This method is called on a best-effort basis. Specifically: - In uncommon cases, when the server is overloaded, the request might return before the default deadline is reached, or might return after zero seconds. - If the default deadline is reached, there is no guarantee that the operation is actually done when the method returns. Be prepared to retry if the operation is not `DONE`. ',
      operationId: 'compute.globalOperations.wait',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .get('/projects/:project/global/publicAdvertisedPrefixes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computePublicAdvertisedPrefixesListParams,
    query: ProjectsModel.computePublicAdvertisedPrefixesListQuery,
    response: { 200: 'PublicAdvertisedPrefixList' },
    detail: {
      tags: ['publicAdvertisedPrefixes'],
      description: 'Lists the PublicAdvertisedPrefixes for a project.',
      operationId: 'compute.publicAdvertisedPrefixes.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .post('/projects/:project/global/publicAdvertisedPrefixes', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computePublicAdvertisedPrefixesInsertParams,
    query: ProjectsModel.computePublicAdvertisedPrefixesInsertQuery,
    body: 'PublicAdvertisedPrefix',
    response: { 200: 'Operation' },
    detail: {
      tags: ['publicAdvertisedPrefixes'],
      description:
        'Creates a PublicAdvertisedPrefix in the specified project using the parameters that are included in the request.',
      operationId: 'compute.publicAdvertisedPrefixes.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .get(
    '/projects/:project/global/publicAdvertisedPrefixes/:publicAdvertisedPrefix',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computePublicAdvertisedPrefixesGetParams,
      query: ProjectsModel.computePublicAdvertisedPrefixesGetQuery,
      response: { 200: 'PublicAdvertisedPrefix' },
      detail: {
        tags: ['publicAdvertisedPrefixes'],
        description: 'Returns the specified PublicAdvertisedPrefix resource.',
        operationId: 'compute.publicAdvertisedPrefixes.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .delete(
    '/projects/:project/global/publicAdvertisedPrefixes/:publicAdvertisedPrefix',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computePublicAdvertisedPrefixesDeleteParams,
      query: ProjectsModel.computePublicAdvertisedPrefixesDeleteQuery,
      response: { 200: 'Operation' },
      detail: {
        tags: ['publicAdvertisedPrefixes'],
        description: 'Deletes the specified PublicAdvertisedPrefix',
        operationId: 'compute.publicAdvertisedPrefixes.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .patch(
    '/projects/:project/global/publicAdvertisedPrefixes/:publicAdvertisedPrefix',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computePublicAdvertisedPrefixesPatchParams,
      query: ProjectsModel.computePublicAdvertisedPrefixesPatchQuery,
      body: 'PublicAdvertisedPrefix',
      response: { 200: 'Operation' },
      detail: {
        tags: ['publicAdvertisedPrefixes'],
        description:
          'Patches the specified Router resource with the data included in the request. This method supports PATCH semantics and uses JSON merge patch format and processing rules.',
        operationId: 'compute.publicAdvertisedPrefixes.patch',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/global/publicAdvertisedPrefixes/:publicAdvertisedPrefix/announce',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computePublicAdvertisedPrefixesAnnounceParams,
      query: ProjectsModel.computePublicAdvertisedPrefixesAnnounceQuery,
      response: { 200: 'Operation' },
      detail: {
        tags: ['publicAdvertisedPrefixes'],
        description: 'Announces the specified PublicAdvertisedPrefix',
        operationId: 'compute.publicAdvertisedPrefixes.announce',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/global/publicAdvertisedPrefixes/:publicAdvertisedPrefix/withdraw',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computePublicAdvertisedPrefixesWithdrawParams,
      query: ProjectsModel.computePublicAdvertisedPrefixesWithdrawQuery,
      response: { 200: 'Operation' },
      detail: {
        tags: ['publicAdvertisedPrefixes'],
        description: 'Withdraws the specified PublicAdvertisedPrefix',
        operationId: 'compute.publicAdvertisedPrefixes.withdraw',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .get('/projects/:project/global/publicDelegatedPrefixes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeGlobalPublicDelegatedPrefixesListParams,
    query: ProjectsModel.computeGlobalPublicDelegatedPrefixesListQuery,
    response: { 200: 'PublicDelegatedPrefixList' },
    detail: {
      tags: ['globalPublicDelegatedPrefixes'],
      description: 'Lists the global PublicDelegatedPrefixes for a project.',
      operationId: 'compute.globalPublicDelegatedPrefixes.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .post('/projects/:project/global/publicDelegatedPrefixes', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeGlobalPublicDelegatedPrefixesInsertParams,
    query: ProjectsModel.computeGlobalPublicDelegatedPrefixesInsertQuery,
    body: 'PublicDelegatedPrefix',
    response: { 200: 'Operation' },
    detail: {
      tags: ['globalPublicDelegatedPrefixes'],
      description:
        'Creates a global PublicDelegatedPrefix in the specified project using the parameters that are included in the request.',
      operationId: 'compute.globalPublicDelegatedPrefixes.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .get(
    '/projects/:project/global/publicDelegatedPrefixes/:publicDelegatedPrefix',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeGlobalPublicDelegatedPrefixesGetParams,
      query: ProjectsModel.computeGlobalPublicDelegatedPrefixesGetQuery,
      response: { 200: 'PublicDelegatedPrefix' },
      detail: {
        tags: ['globalPublicDelegatedPrefixes'],
        description: 'Returns the specified global PublicDelegatedPrefix resource.',
        operationId: 'compute.globalPublicDelegatedPrefixes.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .delete(
    '/projects/:project/global/publicDelegatedPrefixes/:publicDelegatedPrefix',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeGlobalPublicDelegatedPrefixesDeleteParams,
      query: ProjectsModel.computeGlobalPublicDelegatedPrefixesDeleteQuery,
      response: { 200: 'Operation' },
      detail: {
        tags: ['globalPublicDelegatedPrefixes'],
        description: 'Deletes the specified global PublicDelegatedPrefix.',
        operationId: 'compute.globalPublicDelegatedPrefixes.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .patch(
    '/projects/:project/global/publicDelegatedPrefixes/:publicDelegatedPrefix',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeGlobalPublicDelegatedPrefixesPatchParams,
      query: ProjectsModel.computeGlobalPublicDelegatedPrefixesPatchQuery,
      body: 'PublicDelegatedPrefix',
      response: { 200: 'Operation' },
      detail: {
        tags: ['globalPublicDelegatedPrefixes'],
        description:
          'Patches the specified global PublicDelegatedPrefix resource with the data included in the request. This method supports PATCH semantics and uses JSON merge patch format and processing rules.',
        operationId: 'compute.globalPublicDelegatedPrefixes.patch',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .get('/projects/:project/global/routes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeRoutesListParams,
    query: ProjectsModel.computeRoutesListQuery,
    response: { 200: 'RouteList' },
    detail: {
      tags: ['routes'],
      description: 'Retrieves the list of Route resources available to the specified project.',
      operationId: 'compute.routes.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .post('/projects/:project/global/routes', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeRoutesInsertParams,
    query: ProjectsModel.computeRoutesInsertQuery,
    body: 'Route',
    response: { 200: 'Operation' },
    detail: {
      tags: ['routes'],
      description:
        'Creates a Route resource in the specified project using the data included in the request.',
      operationId: 'compute.routes.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .get('/projects/:project/global/routes/:route', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeRoutesGetParams,
    query: ProjectsModel.computeRoutesGetQuery,
    response: { 200: 'Route' },
    detail: {
      tags: ['routes'],
      description: 'Returns the specified Route resource.',
      operationId: 'compute.routes.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .delete('/projects/:project/global/routes/:route', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeRoutesDeleteParams,
    query: ProjectsModel.computeRoutesDeleteQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['routes'],
      description: 'Deletes the specified Route resource.',
      operationId: 'compute.routes.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .get('/projects/:project/global/securityPolicies', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeSecurityPoliciesListParams,
    query: ProjectsModel.computeSecurityPoliciesListQuery,
    response: { 200: 'SecurityPolicyList' },
    detail: {
      tags: ['securityPolicies'],
      description: 'List all the policies that have been configured for the specified project.',
      operationId: 'compute.securityPolicies.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .post('/projects/:project/global/securityPolicies', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeSecurityPoliciesInsertParams,
    query: ProjectsModel.computeSecurityPoliciesInsertQuery,
    body: 'SecurityPolicy',
    response: { 200: 'Operation' },
    detail: {
      tags: ['securityPolicies'],
      description:
        'Creates a new policy in the specified project using the data included in the request.',
      operationId: 'compute.securityPolicies.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .get(
    '/projects/:project/global/securityPolicies/listPreconfiguredExpressionSets',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeSecurityPoliciesListPreconfiguredExpressionSetsParams,
      query: ProjectsModel.computeSecurityPoliciesListPreconfiguredExpressionSetsQuery,
      response: { 200: 'SecurityPoliciesListPreconfiguredExpressionSetsResponse' },
      detail: {
        tags: ['securityPolicies'],
        description:
          'Gets the current list of preconfigured Web Application Firewall (WAF) expressions.',
        operationId: 'compute.securityPolicies.listPreconfiguredExpressionSets',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/global/securityPolicies/:securityPolicy/setLabels',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeSecurityPoliciesSetLabelsParams,
      query: ProjectsModel.computeSecurityPoliciesSetLabelsQuery,
      body: 'GlobalSetLabelsRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['securityPolicies'],
        description:
          'Sets the labels on a security policy. To learn more about labels, read the Labeling Resources documentation.',
        operationId: 'compute.securityPolicies.setLabels',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .get('/projects/:project/global/securityPolicies/:securityPolicy', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeSecurityPoliciesGetParams,
    query: ProjectsModel.computeSecurityPoliciesGetQuery,
    response: { 200: 'SecurityPolicy' },
    detail: {
      tags: ['securityPolicies'],
      description: 'List all of the ordered rules present in a single specified policy.',
      operationId: 'compute.securityPolicies.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .delete('/projects/:project/global/securityPolicies/:securityPolicy', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeSecurityPoliciesDeleteParams,
    query: ProjectsModel.computeSecurityPoliciesDeleteQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['securityPolicies'],
      description: 'Deletes the specified policy.',
      operationId: 'compute.securityPolicies.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .patch(
    '/projects/:project/global/securityPolicies/:securityPolicy',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeSecurityPoliciesPatchParams,
      query: ProjectsModel.computeSecurityPoliciesPatchQuery,
      body: 'SecurityPolicy',
      response: { 200: 'Operation' },
      detail: {
        tags: ['securityPolicies'],
        description:
          'Patches the specified policy with the data included in the request. To clear fields in the policy, leave the fields empty and specify them in the updateMask. This cannot be used to be update the rules in the policy. Please use the per rule methods like addRule, patchRule, and removeRule instead.',
        operationId: 'compute.securityPolicies.patch',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/global/securityPolicies/:securityPolicy/addRule',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeSecurityPoliciesAddRuleParams,
      query: ProjectsModel.computeSecurityPoliciesAddRuleQuery,
      body: 'SecurityPolicyRule',
      response: { 200: 'Operation' },
      detail: {
        tags: ['securityPolicies'],
        description: 'Inserts a rule into a security policy.',
        operationId: 'compute.securityPolicies.addRule',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .get(
    '/projects/:project/global/securityPolicies/:securityPolicy/getRule',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeSecurityPoliciesGetRuleParams,
      query: ProjectsModel.computeSecurityPoliciesGetRuleQuery,
      response: { 200: 'SecurityPolicyRule' },
      detail: {
        tags: ['securityPolicies'],
        description: 'Gets a rule at the specified priority.',
        operationId: 'compute.securityPolicies.getRule',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/global/securityPolicies/:securityPolicy/patchRule',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeSecurityPoliciesPatchRuleParams,
      query: ProjectsModel.computeSecurityPoliciesPatchRuleQuery,
      body: 'SecurityPolicyRule',
      response: { 200: 'Operation' },
      detail: {
        tags: ['securityPolicies'],
        description:
          'Patches a rule at the specified priority. To clear fields in the rule, leave the fields empty and specify them in the updateMask.',
        operationId: 'compute.securityPolicies.patchRule',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/global/securityPolicies/:securityPolicy/removeRule',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeSecurityPoliciesRemoveRuleParams,
      query: ProjectsModel.computeSecurityPoliciesRemoveRuleQuery,
      response: { 200: 'Operation' },
      detail: {
        tags: ['securityPolicies'],
        description: 'Deletes a rule at the specified priority.',
        operationId: 'compute.securityPolicies.removeRule',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .get('/projects/:project/global/snapshotSettings', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeSnapshotSettingsGetParams,
    query: ProjectsModel.computeSnapshotSettingsGetQuery,
    response: { 200: 'SnapshotSettings' },
    detail: {
      tags: ['snapshotSettings'],
      description: 'Get snapshot settings.',
      operationId: 'compute.snapshotSettings.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .patch('/projects/:project/global/snapshotSettings', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeSnapshotSettingsPatchParams,
    query: ProjectsModel.computeSnapshotSettingsPatchQuery,
    body: 'SnapshotSettings',
    response: { 200: 'Operation' },
    detail: {
      tags: ['snapshotSettings'],
      description: 'Patch snapshot settings.',
      operationId: 'compute.snapshotSettings.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .get('/projects/:project/global/snapshots', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeSnapshotsListParams,
    query: ProjectsModel.computeSnapshotsListQuery,
    response: { 200: 'SnapshotList' },
    detail: {
      tags: ['snapshots'],
      description:
        'Retrieves the list of Snapshot resources contained within the specified project.',
      operationId: 'compute.snapshots.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .post('/projects/:project/global/snapshots', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeSnapshotsInsertParams,
    query: ProjectsModel.computeSnapshotsInsertQuery,
    body: 'Snapshot',
    response: { 200: 'Operation' },
    detail: {
      tags: ['snapshots'],
      description:
        'Creates a snapshot in the specified project using the data included in the request. For regular snapshot creation, consider using this method instead of disks.createSnapshot, as this method supports more features, such as creating snapshots in a project different from the source disk project.',
      operationId: 'compute.snapshots.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .get('/projects/:project/global/snapshots/:resource/getIamPolicy', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeSnapshotsGetIamPolicyParams,
    query: ProjectsModel.computeSnapshotsGetIamPolicyQuery,
    response: { 200: 'Policy' },
    detail: {
      tags: ['snapshots'],
      description:
        'Gets the access control policy for a resource. May be empty if no such policy or resource exists.',
      operationId: 'compute.snapshots.getIamPolicy',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .post(
    '/projects/:project/global/snapshots/:resource/setIamPolicy',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeSnapshotsSetIamPolicyParams,
      query: ProjectsModel.computeSnapshotsSetIamPolicyQuery,
      body: 'GlobalSetPolicyRequest',
      response: { 200: 'Policy' },
      detail: {
        tags: ['snapshots'],
        description:
          'Sets the access control policy on the specified resource. Replaces any existing policy.',
        operationId: 'compute.snapshots.setIamPolicy',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/global/snapshots/:resource/setLabels',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeSnapshotsSetLabelsParams,
      query: ProjectsModel.computeSnapshotsSetLabelsQuery,
      body: 'GlobalSetLabelsRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['snapshots'],
        description:
          'Sets the labels on a snapshot. To learn more about labels, read the Labeling Resources documentation.',
        operationId: 'compute.snapshots.setLabels',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/global/snapshots/:resource/testIamPermissions',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeSnapshotsTestIamPermissionsParams,
      query: ProjectsModel.computeSnapshotsTestIamPermissionsQuery,
      body: 'TestPermissionsRequest',
      response: { 200: 'TestPermissionsResponse' },
      detail: {
        tags: ['snapshots'],
        description: 'Returns permissions that a caller has on the specified resource.',
        operationId: 'compute.snapshots.testIamPermissions',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .get('/projects/:project/global/snapshots/:resource', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeSnapshotsGetParams,
    query: ProjectsModel.computeSnapshotsGetQuery,
    response: { 200: 'Snapshot' },
    detail: {
      tags: ['snapshots'],
      description: 'Returns the specified Snapshot resource.',
      operationId: 'compute.snapshots.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .delete('/projects/:project/global/snapshots/:resource', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeSnapshotsDeleteParams,
    query: ProjectsModel.computeSnapshotsDeleteQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['snapshots'],
      description:
        'Deletes the specified Snapshot resource. Keep in mind that deleting a single snapshot might not necessarily delete all the data on that snapshot. If any data on the snapshot that is marked for deletion is needed for subsequent snapshots, the data will be moved to the next corresponding snapshot. For more information, see Deleting snapshots.',
      operationId: 'compute.snapshots.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .get('/projects/:project/global/sslCertificates', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeSslCertificatesListParams,
    query: ProjectsModel.computeSslCertificatesListQuery,
    response: { 200: 'SslCertificateList' },
    detail: {
      tags: ['sslCertificates'],
      description:
        'Retrieves the list of SslCertificate resources available to the specified project.',
      operationId: 'compute.sslCertificates.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .post('/projects/:project/global/sslCertificates', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeSslCertificatesInsertParams,
    query: ProjectsModel.computeSslCertificatesInsertQuery,
    body: 'SslCertificate',
    response: { 200: 'Operation' },
    detail: {
      tags: ['sslCertificates'],
      description:
        'Creates a SslCertificate resource in the specified project using the data included in the request.',
      operationId: 'compute.sslCertificates.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .get('/projects/:project/global/sslCertificates/:sslCertificate', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeSslCertificatesGetParams,
    query: ProjectsModel.computeSslCertificatesGetQuery,
    response: { 200: 'SslCertificate' },
    detail: {
      tags: ['sslCertificates'],
      description: 'Returns the specified SslCertificate resource.',
      operationId: 'compute.sslCertificates.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .delete('/projects/:project/global/sslCertificates/:sslCertificate', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeSslCertificatesDeleteParams,
    query: ProjectsModel.computeSslCertificatesDeleteQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['sslCertificates'],
      description: 'Deletes the specified SslCertificate resource.',
      operationId: 'compute.sslCertificates.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .get('/projects/:project/global/sslPolicies', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeSslPoliciesListParams,
    query: ProjectsModel.computeSslPoliciesListQuery,
    response: { 200: 'SslPoliciesList' },
    detail: {
      tags: ['sslPolicies'],
      description:
        'Lists all the SSL policies that have been configured for the specified project.',
      operationId: 'compute.sslPolicies.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .post('/projects/:project/global/sslPolicies', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeSslPoliciesInsertParams,
    query: ProjectsModel.computeSslPoliciesInsertQuery,
    body: 'SslPolicy',
    response: { 200: 'Operation' },
    detail: {
      tags: ['sslPolicies'],
      description: 'Returns the specified SSL policy resource.',
      operationId: 'compute.sslPolicies.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .get('/projects/:project/global/sslPolicies/listAvailableFeatures', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeSslPoliciesListAvailableFeaturesParams,
    query: ProjectsModel.computeSslPoliciesListAvailableFeaturesQuery,
    response: { 200: 'SslPoliciesListAvailableFeaturesResponse' },
    detail: {
      tags: ['sslPolicies'],
      description:
        'Lists all features that can be specified in the SSL policy when using custom profile.',
      operationId: 'compute.sslPolicies.listAvailableFeatures',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .get('/projects/:project/global/sslPolicies/:sslPolicy', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeSslPoliciesGetParams,
    query: ProjectsModel.computeSslPoliciesGetQuery,
    response: { 200: 'SslPolicy' },
    detail: {
      tags: ['sslPolicies'],
      description: 'Lists all of the ordered rules present in a single specified policy.',
      operationId: 'compute.sslPolicies.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .delete('/projects/:project/global/sslPolicies/:sslPolicy', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeSslPoliciesDeleteParams,
    query: ProjectsModel.computeSslPoliciesDeleteQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['sslPolicies'],
      description:
        'Deletes the specified SSL policy. The SSL policy resource can be deleted only if it is not in use by any TargetHttpsProxy or TargetSslProxy resources.',
      operationId: 'compute.sslPolicies.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .patch('/projects/:project/global/sslPolicies/:sslPolicy', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeSslPoliciesPatchParams,
    query: ProjectsModel.computeSslPoliciesPatchQuery,
    body: 'SslPolicy',
    response: { 200: 'Operation' },
    detail: {
      tags: ['sslPolicies'],
      description: 'Patches the specified SSL policy with the data included in the request.',
      operationId: 'compute.sslPolicies.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .get('/projects/:project/global/targetGrpcProxies', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeTargetGrpcProxiesListParams,
    query: ProjectsModel.computeTargetGrpcProxiesListQuery,
    response: { 200: 'TargetGrpcProxyList' },
    detail: {
      tags: ['targetGrpcProxies'],
      description: 'Lists the TargetGrpcProxies for a project in the given scope.',
      operationId: 'compute.targetGrpcProxies.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .post('/projects/:project/global/targetGrpcProxies', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeTargetGrpcProxiesInsertParams,
    query: ProjectsModel.computeTargetGrpcProxiesInsertQuery,
    body: 'TargetGrpcProxy',
    response: { 200: 'Operation' },
    detail: {
      tags: ['targetGrpcProxies'],
      description:
        'Creates a TargetGrpcProxy in the specified project in the given scope using the parameters that are included in the request.',
      operationId: 'compute.targetGrpcProxies.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .get('/projects/:project/global/targetGrpcProxies/:targetGrpcProxy', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeTargetGrpcProxiesGetParams,
    query: ProjectsModel.computeTargetGrpcProxiesGetQuery,
    response: { 200: 'TargetGrpcProxy' },
    detail: {
      tags: ['targetGrpcProxies'],
      description: 'Returns the specified TargetGrpcProxy resource in the given scope.',
      operationId: 'compute.targetGrpcProxies.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .delete(
    '/projects/:project/global/targetGrpcProxies/:targetGrpcProxy',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeTargetGrpcProxiesDeleteParams,
      query: ProjectsModel.computeTargetGrpcProxiesDeleteQuery,
      response: { 200: 'Operation' },
      detail: {
        tags: ['targetGrpcProxies'],
        description: 'Deletes the specified TargetGrpcProxy in the given scope',
        operationId: 'compute.targetGrpcProxies.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .patch(
    '/projects/:project/global/targetGrpcProxies/:targetGrpcProxy',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeTargetGrpcProxiesPatchParams,
      query: ProjectsModel.computeTargetGrpcProxiesPatchQuery,
      body: 'TargetGrpcProxy',
      response: { 200: 'Operation' },
      detail: {
        tags: ['targetGrpcProxies'],
        description:
          'Patches the specified TargetGrpcProxy resource with the data included in the request. This method supports PATCH semantics and uses JSON merge patch format and processing rules.',
        operationId: 'compute.targetGrpcProxies.patch',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .get('/projects/:project/global/targetHttpProxies', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeTargetHttpProxiesListParams,
    query: ProjectsModel.computeTargetHttpProxiesListQuery,
    response: { 200: 'TargetHttpProxyList' },
    detail: {
      tags: ['targetHttpProxies'],
      description:
        'Retrieves the list of TargetHttpProxy resources available to the specified project.',
      operationId: 'compute.targetHttpProxies.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .post('/projects/:project/global/targetHttpProxies', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeTargetHttpProxiesInsertParams,
    query: ProjectsModel.computeTargetHttpProxiesInsertQuery,
    body: 'TargetHttpProxy',
    response: { 200: 'Operation' },
    detail: {
      tags: ['targetHttpProxies'],
      description:
        'Creates a TargetHttpProxy resource in the specified project using the data included in the request.',
      operationId: 'compute.targetHttpProxies.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .get('/projects/:project/global/targetHttpProxies/:targetHttpProxy', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeTargetHttpProxiesGetParams,
    query: ProjectsModel.computeTargetHttpProxiesGetQuery,
    response: { 200: 'TargetHttpProxy' },
    detail: {
      tags: ['targetHttpProxies'],
      description: 'Returns the specified TargetHttpProxy resource.',
      operationId: 'compute.targetHttpProxies.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .delete(
    '/projects/:project/global/targetHttpProxies/:targetHttpProxy',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeTargetHttpProxiesDeleteParams,
      query: ProjectsModel.computeTargetHttpProxiesDeleteQuery,
      response: { 200: 'Operation' },
      detail: {
        tags: ['targetHttpProxies'],
        description: 'Deletes the specified TargetHttpProxy resource.',
        operationId: 'compute.targetHttpProxies.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .patch(
    '/projects/:project/global/targetHttpProxies/:targetHttpProxy',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeTargetHttpProxiesPatchParams,
      query: ProjectsModel.computeTargetHttpProxiesPatchQuery,
      body: 'TargetHttpProxy',
      response: { 200: 'Operation' },
      detail: {
        tags: ['targetHttpProxies'],
        description:
          'Patches the specified TargetHttpProxy resource with the data included in the request. This method supports PATCH semantics and uses JSON merge patch format and processing rules.',
        operationId: 'compute.targetHttpProxies.patch',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .get('/projects/:project/global/targetHttpsProxies', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeTargetHttpsProxiesListParams,
    query: ProjectsModel.computeTargetHttpsProxiesListQuery,
    response: { 200: 'TargetHttpsProxyList' },
    detail: {
      tags: ['targetHttpsProxies'],
      description:
        'Retrieves the list of TargetHttpsProxy resources available to the specified project.',
      operationId: 'compute.targetHttpsProxies.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .post('/projects/:project/global/targetHttpsProxies', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeTargetHttpsProxiesInsertParams,
    query: ProjectsModel.computeTargetHttpsProxiesInsertQuery,
    body: 'TargetHttpsProxy',
    response: { 200: 'Operation' },
    detail: {
      tags: ['targetHttpsProxies'],
      description:
        'Creates a TargetHttpsProxy resource in the specified project using the data included in the request.',
      operationId: 'compute.targetHttpsProxies.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .get(
    '/projects/:project/global/targetHttpsProxies/:targetHttpsProxy',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeTargetHttpsProxiesGetParams,
      query: ProjectsModel.computeTargetHttpsProxiesGetQuery,
      response: { 200: 'TargetHttpsProxy' },
      detail: {
        tags: ['targetHttpsProxies'],
        description: 'Returns the specified TargetHttpsProxy resource.',
        operationId: 'compute.targetHttpsProxies.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .delete(
    '/projects/:project/global/targetHttpsProxies/:targetHttpsProxy',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeTargetHttpsProxiesDeleteParams,
      query: ProjectsModel.computeTargetHttpsProxiesDeleteQuery,
      response: { 200: 'Operation' },
      detail: {
        tags: ['targetHttpsProxies'],
        description: 'Deletes the specified TargetHttpsProxy resource.',
        operationId: 'compute.targetHttpsProxies.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .patch(
    '/projects/:project/global/targetHttpsProxies/:targetHttpsProxy',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeTargetHttpsProxiesPatchParams,
      query: ProjectsModel.computeTargetHttpsProxiesPatchQuery,
      body: 'TargetHttpsProxy',
      response: { 200: 'Operation' },
      detail: {
        tags: ['targetHttpsProxies'],
        description:
          'Patches the specified TargetHttpsProxy resource with the data included in the request. This method supports PATCH semantics and uses JSON merge patch format and processing rules.',
        operationId: 'compute.targetHttpsProxies.patch',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/global/targetHttpsProxies/:targetHttpsProxy/setCertificateMap',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeTargetHttpsProxiesSetCertificateMapParams,
      query: ProjectsModel.computeTargetHttpsProxiesSetCertificateMapQuery,
      body: 'TargetHttpsProxiesSetCertificateMapRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['targetHttpsProxies'],
        description: 'Changes the Certificate Map for TargetHttpsProxy.',
        operationId: 'compute.targetHttpsProxies.setCertificateMap',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/global/targetHttpsProxies/:targetHttpsProxy/setQuicOverride',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeTargetHttpsProxiesSetQuicOverrideParams,
      query: ProjectsModel.computeTargetHttpsProxiesSetQuicOverrideQuery,
      body: 'TargetHttpsProxiesSetQuicOverrideRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['targetHttpsProxies'],
        description: 'Sets the QUIC override policy for TargetHttpsProxy.',
        operationId: 'compute.targetHttpsProxies.setQuicOverride',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/global/targetHttpsProxies/:targetHttpsProxy/setSslPolicy',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeTargetHttpsProxiesSetSslPolicyParams,
      query: ProjectsModel.computeTargetHttpsProxiesSetSslPolicyQuery,
      body: 'SslPolicyReference',
      response: { 200: 'Operation' },
      detail: {
        tags: ['targetHttpsProxies'],
        description:
          'Sets the SSL policy for TargetHttpsProxy. The SSL policy specifies the server-side support for SSL features. This affects connections between clients and the HTTPS proxy load balancer. They do not affect the connection between the load balancer and the backends.',
        operationId: 'compute.targetHttpsProxies.setSslPolicy',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .get('/projects/:project/global/targetSslProxies', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeTargetSslProxiesListParams,
    query: ProjectsModel.computeTargetSslProxiesListQuery,
    response: { 200: 'TargetSslProxyList' },
    detail: {
      tags: ['targetSslProxies'],
      description:
        'Retrieves the list of TargetSslProxy resources available to the specified project.',
      operationId: 'compute.targetSslProxies.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .post('/projects/:project/global/targetSslProxies', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeTargetSslProxiesInsertParams,
    query: ProjectsModel.computeTargetSslProxiesInsertQuery,
    body: 'TargetSslProxy',
    response: { 200: 'Operation' },
    detail: {
      tags: ['targetSslProxies'],
      description:
        'Creates a TargetSslProxy resource in the specified project using the data included in the request.',
      operationId: 'compute.targetSslProxies.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .get('/projects/:project/global/targetSslProxies/:targetSslProxy', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeTargetSslProxiesGetParams,
    query: ProjectsModel.computeTargetSslProxiesGetQuery,
    response: { 200: 'TargetSslProxy' },
    detail: {
      tags: ['targetSslProxies'],
      description: 'Returns the specified TargetSslProxy resource.',
      operationId: 'compute.targetSslProxies.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .delete('/projects/:project/global/targetSslProxies/:targetSslProxy', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeTargetSslProxiesDeleteParams,
    query: ProjectsModel.computeTargetSslProxiesDeleteQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['targetSslProxies'],
      description: 'Deletes the specified TargetSslProxy resource.',
      operationId: 'compute.targetSslProxies.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .post(
    '/projects/:project/global/targetSslProxies/:targetSslProxy/setBackendService',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeTargetSslProxiesSetBackendServiceParams,
      query: ProjectsModel.computeTargetSslProxiesSetBackendServiceQuery,
      body: 'TargetSslProxiesSetBackendServiceRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['targetSslProxies'],
        description: 'Changes the BackendService for TargetSslProxy.',
        operationId: 'compute.targetSslProxies.setBackendService',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/global/targetSslProxies/:targetSslProxy/setCertificateMap',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeTargetSslProxiesSetCertificateMapParams,
      query: ProjectsModel.computeTargetSslProxiesSetCertificateMapQuery,
      body: 'TargetSslProxiesSetCertificateMapRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['targetSslProxies'],
        description: 'Changes the Certificate Map for TargetSslProxy.',
        operationId: 'compute.targetSslProxies.setCertificateMap',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/global/targetSslProxies/:targetSslProxy/setProxyHeader',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeTargetSslProxiesSetProxyHeaderParams,
      query: ProjectsModel.computeTargetSslProxiesSetProxyHeaderQuery,
      body: 'TargetSslProxiesSetProxyHeaderRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['targetSslProxies'],
        description: 'Changes the ProxyHeaderType for TargetSslProxy.',
        operationId: 'compute.targetSslProxies.setProxyHeader',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/global/targetSslProxies/:targetSslProxy/setSslCertificates',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeTargetSslProxiesSetSslCertificatesParams,
      query: ProjectsModel.computeTargetSslProxiesSetSslCertificatesQuery,
      body: 'TargetSslProxiesSetSslCertificatesRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['targetSslProxies'],
        description: 'Changes SslCertificates for TargetSslProxy.',
        operationId: 'compute.targetSslProxies.setSslCertificates',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/global/targetSslProxies/:targetSslProxy/setSslPolicy',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeTargetSslProxiesSetSslPolicyParams,
      query: ProjectsModel.computeTargetSslProxiesSetSslPolicyQuery,
      body: 'SslPolicyReference',
      response: { 200: 'Operation' },
      detail: {
        tags: ['targetSslProxies'],
        description:
          'Sets the SSL policy for TargetSslProxy. The SSL policy specifies the server-side support for SSL features. This affects connections between clients and the load balancer. They do not affect the connection between the load balancer and the backends.',
        operationId: 'compute.targetSslProxies.setSslPolicy',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .get('/projects/:project/global/targetTcpProxies', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeTargetTcpProxiesListParams,
    query: ProjectsModel.computeTargetTcpProxiesListQuery,
    response: { 200: 'TargetTcpProxyList' },
    detail: {
      tags: ['targetTcpProxies'],
      description:
        'Retrieves the list of TargetTcpProxy resources available to the specified project.',
      operationId: 'compute.targetTcpProxies.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .post('/projects/:project/global/targetTcpProxies', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeTargetTcpProxiesInsertParams,
    query: ProjectsModel.computeTargetTcpProxiesInsertQuery,
    body: 'TargetTcpProxy',
    response: { 200: 'Operation' },
    detail: {
      tags: ['targetTcpProxies'],
      description:
        'Creates a TargetTcpProxy resource in the specified project using the data included in the request.',
      operationId: 'compute.targetTcpProxies.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .get('/projects/:project/global/targetTcpProxies/:targetTcpProxy', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeTargetTcpProxiesGetParams,
    query: ProjectsModel.computeTargetTcpProxiesGetQuery,
    response: { 200: 'TargetTcpProxy' },
    detail: {
      tags: ['targetTcpProxies'],
      description: 'Returns the specified TargetTcpProxy resource.',
      operationId: 'compute.targetTcpProxies.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .delete('/projects/:project/global/targetTcpProxies/:targetTcpProxy', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeTargetTcpProxiesDeleteParams,
    query: ProjectsModel.computeTargetTcpProxiesDeleteQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['targetTcpProxies'],
      description: 'Deletes the specified TargetTcpProxy resource.',
      operationId: 'compute.targetTcpProxies.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .post(
    '/projects/:project/global/targetTcpProxies/:targetTcpProxy/setBackendService',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeTargetTcpProxiesSetBackendServiceParams,
      query: ProjectsModel.computeTargetTcpProxiesSetBackendServiceQuery,
      body: 'TargetTcpProxiesSetBackendServiceRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['targetTcpProxies'],
        description: 'Changes the BackendService for TargetTcpProxy.',
        operationId: 'compute.targetTcpProxies.setBackendService',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/global/targetTcpProxies/:targetTcpProxy/setProxyHeader',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeTargetTcpProxiesSetProxyHeaderParams,
      query: ProjectsModel.computeTargetTcpProxiesSetProxyHeaderQuery,
      body: 'TargetTcpProxiesSetProxyHeaderRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['targetTcpProxies'],
        description: 'Changes the ProxyHeaderType for TargetTcpProxy.',
        operationId: 'compute.targetTcpProxies.setProxyHeader',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .get('/projects/:project/global/urlMaps', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeUrlMapsListParams,
    query: ProjectsModel.computeUrlMapsListQuery,
    response: { 200: 'UrlMapList' },
    detail: {
      tags: ['urlMaps'],
      description: 'Retrieves the list of UrlMap resources available to the specified project.',
      operationId: 'compute.urlMaps.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .post('/projects/:project/global/urlMaps', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeUrlMapsInsertParams,
    query: ProjectsModel.computeUrlMapsInsertQuery,
    body: 'UrlMap',
    response: { 200: 'Operation' },
    detail: {
      tags: ['urlMaps'],
      description:
        'Creates a UrlMap resource in the specified project using the data included in the request.',
      operationId: 'compute.urlMaps.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .get('/projects/:project/global/urlMaps/:urlMap', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeUrlMapsGetParams,
    query: ProjectsModel.computeUrlMapsGetQuery,
    response: { 200: 'UrlMap' },
    detail: {
      tags: ['urlMaps'],
      description: 'Returns the specified UrlMap resource.',
      operationId: 'compute.urlMaps.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .put('/projects/:project/global/urlMaps/:urlMap', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeUrlMapsUpdateParams,
    query: ProjectsModel.computeUrlMapsUpdateQuery,
    body: 'UrlMap',
    response: { 200: 'Operation' },
    detail: {
      tags: ['urlMaps'],
      description: 'Updates the specified UrlMap resource with the data included in the request.',
      operationId: 'compute.urlMaps.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .delete('/projects/:project/global/urlMaps/:urlMap', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeUrlMapsDeleteParams,
    query: ProjectsModel.computeUrlMapsDeleteQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['urlMaps'],
      description: 'Deletes the specified UrlMap resource.',
      operationId: 'compute.urlMaps.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .patch('/projects/:project/global/urlMaps/:urlMap', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeUrlMapsPatchParams,
    query: ProjectsModel.computeUrlMapsPatchQuery,
    body: 'UrlMap',
    response: { 200: 'Operation' },
    detail: {
      tags: ['urlMaps'],
      description:
        'Patches the specified UrlMap resource with the data included in the request. This method supports PATCH semantics and uses the JSON merge patch format and processing rules.',
      operationId: 'compute.urlMaps.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .post(
    '/projects/:project/global/urlMaps/:urlMap/invalidateCache',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeUrlMapsInvalidateCacheParams,
      query: ProjectsModel.computeUrlMapsInvalidateCacheQuery,
      body: 'CacheInvalidationRule',
      response: { 200: 'Operation' },
      detail: {
        tags: ['urlMaps'],
        description:
          'Initiates a cache invalidation operation, invalidating the specified path, scoped to the specified UrlMap. For more information, see [Invalidating cached content](/cdn/docs/invalidating-cached-content).',
        operationId: 'compute.urlMaps.invalidateCache',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post('/projects/:project/global/urlMaps/:urlMap/validate', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeUrlMapsValidateParams,
    query: ProjectsModel.computeUrlMapsValidateQuery,
    body: 'UrlMapsValidateRequest',
    response: { 200: 'UrlMapsValidateResponse' },
    detail: {
      tags: ['urlMaps'],
      description:
        'Runs static validation for the UrlMap. In particular, the tests of the provided UrlMap will be run. Calling this method does NOT create the UrlMap.',
      operationId: 'compute.urlMaps.validate',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .post('/projects/:project/listXpnHosts', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeProjectsListXpnHostsParams,
    query: ProjectsModel.computeProjectsListXpnHostsQuery,
    body: 'ProjectsListXpnHostsRequest',
    response: { 200: 'XpnHostList' },
    detail: {
      tags: ['projects'],
      description: 'Lists all shared VPC host projects visible to the user in an organization.',
      operationId: 'compute.projects.listXpnHosts',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .post('/projects/:project/moveDisk', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeProjectsMoveDiskParams,
    query: ProjectsModel.computeProjectsMoveDiskQuery,
    body: 'DiskMoveRequest',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Moves a persistent disk from one zone to another.',
      operationId: 'compute.projects.moveDisk',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .post('/projects/:project/moveInstance', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeProjectsMoveInstanceParams,
    query: ProjectsModel.computeProjectsMoveInstanceQuery,
    body: 'InstanceMoveRequest',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        'Moves an instance and its attached persistent disks from one zone to another. *Note*: Moving VMs or disks by using this method might cause unexpected behavior. For more information, see the [known issue](/compute/docs/troubleshooting/known-issues#moving_vms_or_disks_using_the_moveinstance_api_or_the_causes_unexpected_behavior). [Deprecated] This method is deprecated. See [moving instance across zones](/compute/docs/instances/moving-instance-across-zones) instead.',
      operationId: 'compute.projects.moveInstance',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .get('/projects/:project/regions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeRegionsListParams,
    query: ProjectsModel.computeRegionsListQuery,
    response: { 200: 'RegionList' },
    detail: {
      tags: ['regions'],
      description:
        "Retrieves the list of region resources available to the specified project. To decrease latency for this method, you can optionally omit any unneeded information from the response by using a field mask. This practice is especially recommended for unused quota information (the `items.quotas` field). To exclude one or more fields, set your request's `fields` query parameter to only include the fields you need. For example, to only include the `id` and `selfLink` fields, add the query parameter `?fields=id,selfLink` to your request.",
      operationId: 'compute.regions.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .get('/projects/:project/regions/:region', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeRegionsGetParams,
    query: ProjectsModel.computeRegionsGetQuery,
    response: { 200: 'Region' },
    detail: {
      tags: ['regions'],
      description:
        "Returns the specified Region resource. To decrease latency for this method, you can optionally omit any unneeded information from the response by using a field mask. This practice is especially recommended for unused quota information (the `quotas` field). To exclude one or more fields, set your request's `fields` query parameter to only include the fields you need. For example, to only include the `id` and `selfLink` fields, add the query parameter `?fields=id,selfLink` to your request.",
      operationId: 'compute.regions.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .get('/projects/:project/regions/:region/addresses', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeAddressesListParams,
    query: ProjectsModel.computeAddressesListQuery,
    response: { 200: 'AddressList' },
    detail: {
      tags: ['addresses'],
      description: 'Retrieves a list of addresses contained within the specified region.',
      operationId: 'compute.addresses.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .post('/projects/:project/regions/:region/addresses', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeAddressesInsertParams,
    query: ProjectsModel.computeAddressesInsertQuery,
    body: 'Address',
    response: { 200: 'Operation' },
    detail: {
      tags: ['addresses'],
      description:
        'Creates an address resource in the specified project by using the data included in the request.',
      operationId: 'compute.addresses.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .get('/projects/:project/regions/:region/addresses/:resource', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeAddressesGetParams,
    query: ProjectsModel.computeAddressesGetQuery,
    response: { 200: 'Address' },
    detail: {
      tags: ['addresses'],
      description: 'Returns the specified address resource.',
      operationId: 'compute.addresses.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .delete('/projects/:project/regions/:region/addresses/:resource', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeAddressesDeleteParams,
    query: ProjectsModel.computeAddressesDeleteQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['addresses'],
      description: 'Deletes the specified address resource.',
      operationId: 'compute.addresses.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .post(
    '/projects/:project/regions/:region/addresses/:resource/move',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeAddressesMoveParams,
      query: ProjectsModel.computeAddressesMoveQuery,
      body: 'RegionAddressesMoveRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['addresses'],
        description: 'Moves the specified address resource.',
        operationId: 'compute.addresses.move',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/regions/:region/addresses/:resource/setLabels',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeAddressesSetLabelsParams,
      query: ProjectsModel.computeAddressesSetLabelsQuery,
      body: 'RegionSetLabelsRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['addresses'],
        description:
          'Sets the labels on an Address. To learn more about labels, read the Labeling Resources documentation.',
        operationId: 'compute.addresses.setLabels',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .get('/projects/:project/regions/:region/autoscalers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeRegionAutoscalersListParams,
    query: ProjectsModel.computeRegionAutoscalersListQuery,
    response: { 200: 'RegionAutoscalerList' },
    detail: {
      tags: ['regionAutoscalers'],
      description: 'Retrieves a list of autoscalers contained within the specified region.',
      operationId: 'compute.regionAutoscalers.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .put('/projects/:project/regions/:region/autoscalers', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeRegionAutoscalersUpdateParams,
    query: ProjectsModel.computeRegionAutoscalersUpdateQuery,
    body: 'Autoscaler',
    response: { 200: 'Operation' },
    detail: {
      tags: ['regionAutoscalers'],
      description:
        'Updates an autoscaler in the specified project using the data included in the request.',
      operationId: 'compute.regionAutoscalers.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .post('/projects/:project/regions/:region/autoscalers', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeRegionAutoscalersInsertParams,
    query: ProjectsModel.computeRegionAutoscalersInsertQuery,
    body: 'Autoscaler',
    response: { 200: 'Operation' },
    detail: {
      tags: ['regionAutoscalers'],
      description:
        'Creates an autoscaler in the specified project using the data included in the request.',
      operationId: 'compute.regionAutoscalers.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .patch('/projects/:project/regions/:region/autoscalers', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeRegionAutoscalersPatchParams,
    query: ProjectsModel.computeRegionAutoscalersPatchQuery,
    body: 'Autoscaler',
    response: { 200: 'Operation' },
    detail: {
      tags: ['regionAutoscalers'],
      description:
        'Updates an autoscaler in the specified project using the data included in the request. This method supports PATCH semantics and uses the JSON merge patch format and processing rules.',
      operationId: 'compute.regionAutoscalers.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .get('/projects/:project/regions/:region/autoscalers/:autoscaler', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeRegionAutoscalersGetParams,
    query: ProjectsModel.computeRegionAutoscalersGetQuery,
    response: { 200: 'Autoscaler' },
    detail: {
      tags: ['regionAutoscalers'],
      description: 'Returns the specified autoscaler.',
      operationId: 'compute.regionAutoscalers.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .delete('/projects/:project/regions/:region/autoscalers/:autoscaler', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeRegionAutoscalersDeleteParams,
    query: ProjectsModel.computeRegionAutoscalersDeleteQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['regionAutoscalers'],
      description: 'Deletes the specified autoscaler.',
      operationId: 'compute.regionAutoscalers.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .get('/projects/:project/regions/:region/backendServices', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeRegionBackendServicesListParams,
    query: ProjectsModel.computeRegionBackendServicesListQuery,
    response: { 200: 'BackendServiceList' },
    detail: {
      tags: ['regionBackendServices'],
      description:
        'Retrieves the list of regional BackendService resources available to the specified project in the given region.',
      operationId: 'compute.regionBackendServices.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .post('/projects/:project/regions/:region/backendServices', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeRegionBackendServicesInsertParams,
    query: ProjectsModel.computeRegionBackendServicesInsertQuery,
    body: 'BackendService',
    response: { 200: 'Operation' },
    detail: {
      tags: ['regionBackendServices'],
      description:
        'Creates a regional BackendService resource in the specified project using the data included in the request. For more information, see Backend services overview.',
      operationId: 'compute.regionBackendServices.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .get('/projects/:project/regions/:region/backendServices/listUsable', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeRegionBackendServicesListUsableParams,
    query: ProjectsModel.computeRegionBackendServicesListUsableQuery,
    response: { 200: 'BackendServiceListUsable' },
    detail: {
      tags: ['regionBackendServices'],
      description:
        'Retrieves an aggregated list of all usable backend services in the specified project in the given region.',
      operationId: 'compute.regionBackendServices.listUsable',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .get(
    '/projects/:project/regions/:region/backendServices/:backendService',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionBackendServicesGetParams,
      query: ProjectsModel.computeRegionBackendServicesGetQuery,
      response: { 200: 'BackendService' },
      detail: {
        tags: ['regionBackendServices'],
        description: 'Returns the specified regional BackendService resource.',
        operationId: 'compute.regionBackendServices.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .put(
    '/projects/:project/regions/:region/backendServices/:backendService',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionBackendServicesUpdateParams,
      query: ProjectsModel.computeRegionBackendServicesUpdateQuery,
      body: 'BackendService',
      response: { 200: 'Operation' },
      detail: {
        tags: ['regionBackendServices'],
        description:
          'Updates the specified regional BackendService resource with the data included in the request. For more information, see Backend services overview .',
        operationId: 'compute.regionBackendServices.update',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .delete(
    '/projects/:project/regions/:region/backendServices/:backendService',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionBackendServicesDeleteParams,
      query: ProjectsModel.computeRegionBackendServicesDeleteQuery,
      response: { 200: 'Operation' },
      detail: {
        tags: ['regionBackendServices'],
        description: 'Deletes the specified regional BackendService resource.',
        operationId: 'compute.regionBackendServices.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .patch(
    '/projects/:project/regions/:region/backendServices/:backendService',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionBackendServicesPatchParams,
      query: ProjectsModel.computeRegionBackendServicesPatchQuery,
      body: 'BackendService',
      response: { 200: 'Operation' },
      detail: {
        tags: ['regionBackendServices'],
        description:
          'Updates the specified regional BackendService resource with the data included in the request. For more information, see Understanding backend services This method supports PATCH semantics and uses the JSON merge patch format and processing rules.',
        operationId: 'compute.regionBackendServices.patch',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/regions/:region/backendServices/:backendService/getHealth',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionBackendServicesGetHealthParams,
      query: ProjectsModel.computeRegionBackendServicesGetHealthQuery,
      body: 'ResourceGroupReference',
      response: { 200: 'BackendServiceGroupHealth' },
      detail: {
        tags: ['regionBackendServices'],
        description: 'Gets the most recent health check results for this regional BackendService.',
        operationId: 'compute.regionBackendServices.getHealth',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/regions/:region/backendServices/:backendService/setSecurityPolicy',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionBackendServicesSetSecurityPolicyParams,
      query: ProjectsModel.computeRegionBackendServicesSetSecurityPolicyQuery,
      body: 'SecurityPolicyReference',
      response: { 200: 'Operation' },
      detail: {
        tags: ['regionBackendServices'],
        description:
          'Sets the Google Cloud Armor security policy for the specified backend service. For more information, see Google Cloud Armor Overview',
        operationId: 'compute.regionBackendServices.setSecurityPolicy',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .get(
    '/projects/:project/regions/:region/backendServices/:backendService/getIamPolicy',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionBackendServicesGetIamPolicyParams,
      query: ProjectsModel.computeRegionBackendServicesGetIamPolicyQuery,
      response: { 200: 'Policy' },
      detail: {
        tags: ['regionBackendServices'],
        description:
          'Gets the access control policy for a resource. May be empty if no such policy or resource exists.',
        operationId: 'compute.regionBackendServices.getIamPolicy',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/regions/:region/backendServices/:backendService/setIamPolicy',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionBackendServicesSetIamPolicyParams,
      query: ProjectsModel.computeRegionBackendServicesSetIamPolicyQuery,
      body: 'RegionSetPolicyRequest',
      response: { 200: 'Policy' },
      detail: {
        tags: ['regionBackendServices'],
        description:
          'Sets the access control policy on the specified resource. Replaces any existing policy.',
        operationId: 'compute.regionBackendServices.setIamPolicy',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/regions/:region/backendServices/:backendService/testIamPermissions',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionBackendServicesTestIamPermissionsParams,
      query: ProjectsModel.computeRegionBackendServicesTestIamPermissionsQuery,
      body: 'TestPermissionsRequest',
      response: { 200: 'TestPermissionsResponse' },
      detail: {
        tags: ['regionBackendServices'],
        description: 'Returns permissions that a caller has on the specified resource.',
        operationId: 'compute.regionBackendServices.testIamPermissions',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .get('/projects/:project/regions/:region/commitments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeRegionCommitmentsListParams,
    query: ProjectsModel.computeRegionCommitmentsListQuery,
    response: { 200: 'CommitmentList' },
    detail: {
      tags: ['regionCommitments'],
      description: 'Retrieves a list of commitments contained within the specified region.',
      operationId: 'compute.regionCommitments.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .post('/projects/:project/regions/:region/commitments', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeRegionCommitmentsInsertParams,
    query: ProjectsModel.computeRegionCommitmentsInsertQuery,
    body: 'Commitment',
    response: { 200: 'Operation' },
    detail: {
      tags: ['regionCommitments'],
      description:
        'Creates a commitment in the specified project using the data included in the request.',
      operationId: 'compute.regionCommitments.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .get('/projects/:project/regions/:region/commitments/:commitment', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeRegionCommitmentsGetParams,
    query: ProjectsModel.computeRegionCommitmentsGetQuery,
    response: { 200: 'Commitment' },
    detail: {
      tags: ['regionCommitments'],
      description: 'Returns the specified commitment resource.',
      operationId: 'compute.regionCommitments.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .patch(
    '/projects/:project/regions/:region/commitments/:commitment',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionCommitmentsUpdateParams,
      query: ProjectsModel.computeRegionCommitmentsUpdateQuery,
      body: 'Commitment',
      response: { 200: 'Operation' },
      detail: {
        tags: ['regionCommitments'],
        description:
          'Updates the specified commitment with the data included in the request. Update is performed only on selected fields included as part of update-mask. Only the following fields can be modified: auto_renew.',
        operationId: 'compute.regionCommitments.update',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .get('/projects/:project/regions/:region/diskTypes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeRegionDiskTypesListParams,
    query: ProjectsModel.computeRegionDiskTypesListQuery,
    response: { 200: 'RegionDiskTypeList' },
    detail: {
      tags: ['regionDiskTypes'],
      description: 'Retrieves a list of regional disk types available to the specified project.',
      operationId: 'compute.regionDiskTypes.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .get('/projects/:project/regions/:region/diskTypes/:diskType', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeRegionDiskTypesGetParams,
    query: ProjectsModel.computeRegionDiskTypesGetQuery,
    response: { 200: 'DiskType' },
    detail: {
      tags: ['regionDiskTypes'],
      description: 'Returns the specified regional disk type.',
      operationId: 'compute.regionDiskTypes.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .get('/projects/:project/regions/:region/disks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeRegionDisksListParams,
    query: ProjectsModel.computeRegionDisksListQuery,
    response: { 200: 'DiskList' },
    detail: {
      tags: ['regionDisks'],
      description: 'Retrieves the list of persistent disks contained within the specified region.',
      operationId: 'compute.regionDisks.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .post('/projects/:project/regions/:region/disks', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeRegionDisksInsertParams,
    query: ProjectsModel.computeRegionDisksInsertQuery,
    body: 'Disk',
    response: { 200: 'Operation' },
    detail: {
      tags: ['regionDisks'],
      description:
        'Creates a persistent regional disk in the specified project using the data included in the request.',
      operationId: 'compute.regionDisks.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .post('/projects/:project/regions/:region/disks/bulkInsert', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeRegionDisksBulkInsertParams,
    query: ProjectsModel.computeRegionDisksBulkInsertQuery,
    body: 'BulkInsertDiskResource',
    response: { 200: 'Operation' },
    detail: {
      tags: ['regionDisks'],
      description: 'Bulk create a set of disks.',
      operationId: 'compute.regionDisks.bulkInsert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .post(
    '/projects/:project/regions/:region/disks/stopGroupAsyncReplication',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionDisksStopGroupAsyncReplicationParams,
      query: ProjectsModel.computeRegionDisksStopGroupAsyncReplicationQuery,
      body: 'DisksStopGroupAsyncReplicationResource',
      response: { 200: 'Operation' },
      detail: {
        tags: ['regionDisks'],
        description:
          'Stops asynchronous replication for a consistency group of disks. Can be invoked either in the primary or secondary scope.',
        operationId: 'compute.regionDisks.stopGroupAsyncReplication',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .get('/projects/:project/regions/:region/disks/:resource', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeRegionDisksGetParams,
    query: ProjectsModel.computeRegionDisksGetQuery,
    response: { 200: 'Disk' },
    detail: {
      tags: ['regionDisks'],
      description: 'Returns a specified regional persistent disk.',
      operationId: 'compute.regionDisks.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .delete('/projects/:project/regions/:region/disks/:resource', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeRegionDisksDeleteParams,
    query: ProjectsModel.computeRegionDisksDeleteQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['regionDisks'],
      description:
        'Deletes the specified regional persistent disk. Deleting a regional disk removes all the replicas of its data permanently and is irreversible. However, deleting a disk does not delete any snapshots previously made from the disk. You must separately delete snapshots.',
      operationId: 'compute.regionDisks.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .patch('/projects/:project/regions/:region/disks/:resource', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeRegionDisksUpdateParams,
    query: ProjectsModel.computeRegionDisksUpdateQuery,
    body: 'Disk',
    response: { 200: 'Operation' },
    detail: {
      tags: ['regionDisks'],
      description:
        'Update the specified disk with the data included in the request. Update is performed only on selected fields included as part of update-mask. Only the following fields can be modified: user_license.',
      operationId: 'compute.regionDisks.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .post(
    '/projects/:project/regions/:region/disks/:resource/addResourcePolicies',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionDisksAddResourcePoliciesParams,
      query: ProjectsModel.computeRegionDisksAddResourcePoliciesQuery,
      body: 'RegionDisksAddResourcePoliciesRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['regionDisks'],
        description:
          'Adds existing resource policies to a regional disk. You can only add one policy which will be applied to this disk for scheduling snapshot creation.',
        operationId: 'compute.regionDisks.addResourcePolicies',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/regions/:region/disks/:resource/createSnapshot',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionDisksCreateSnapshotParams,
      query: ProjectsModel.computeRegionDisksCreateSnapshotQuery,
      body: 'Snapshot',
      response: { 200: 'Operation' },
      detail: {
        tags: ['regionDisks'],
        description:
          'Creates a snapshot of a specified persistent disk. For regular snapshot creation, consider using snapshots.insert instead, as that method supports more features, such as creating snapshots in a project different from the source disk project.',
        operationId: 'compute.regionDisks.createSnapshot',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/regions/:region/disks/:resource/removeResourcePolicies',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionDisksRemoveResourcePoliciesParams,
      query: ProjectsModel.computeRegionDisksRemoveResourcePoliciesQuery,
      body: 'RegionDisksRemoveResourcePoliciesRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['regionDisks'],
        description: 'Removes resource policies from a regional disk.',
        operationId: 'compute.regionDisks.removeResourcePolicies',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/regions/:region/disks/:resource/resize',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionDisksResizeParams,
      query: ProjectsModel.computeRegionDisksResizeQuery,
      body: 'RegionDisksResizeRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['regionDisks'],
        description: 'Resizes the specified regional persistent disk.',
        operationId: 'compute.regionDisks.resize',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/regions/:region/disks/:resource/startAsyncReplication',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionDisksStartAsyncReplicationParams,
      query: ProjectsModel.computeRegionDisksStartAsyncReplicationQuery,
      body: 'RegionDisksStartAsyncReplicationRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['regionDisks'],
        description: 'Starts asynchronous replication. Must be invoked on the primary disk.',
        operationId: 'compute.regionDisks.startAsyncReplication',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/regions/:region/disks/:resource/stopAsyncReplication',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionDisksStopAsyncReplicationParams,
      query: ProjectsModel.computeRegionDisksStopAsyncReplicationQuery,
      response: { 200: 'Operation' },
      detail: {
        tags: ['regionDisks'],
        description:
          'Stops asynchronous replication. Can be invoked either on the primary or on the secondary disk.',
        operationId: 'compute.regionDisks.stopAsyncReplication',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .get(
    '/projects/:project/regions/:region/disks/:resource/getIamPolicy',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionDisksGetIamPolicyParams,
      query: ProjectsModel.computeRegionDisksGetIamPolicyQuery,
      response: { 200: 'Policy' },
      detail: {
        tags: ['regionDisks'],
        description:
          'Gets the access control policy for a resource. May be empty if no such policy or resource exists.',
        operationId: 'compute.regionDisks.getIamPolicy',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/regions/:region/disks/:resource/setIamPolicy',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionDisksSetIamPolicyParams,
      query: ProjectsModel.computeRegionDisksSetIamPolicyQuery,
      body: 'RegionSetPolicyRequest',
      response: { 200: 'Policy' },
      detail: {
        tags: ['regionDisks'],
        description:
          'Sets the access control policy on the specified resource. Replaces any existing policy.',
        operationId: 'compute.regionDisks.setIamPolicy',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/regions/:region/disks/:resource/setLabels',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionDisksSetLabelsParams,
      query: ProjectsModel.computeRegionDisksSetLabelsQuery,
      body: 'RegionSetLabelsRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['regionDisks'],
        description: 'Sets the labels on the target regional disk.',
        operationId: 'compute.regionDisks.setLabels',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/regions/:region/disks/:resource/testIamPermissions',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionDisksTestIamPermissionsParams,
      query: ProjectsModel.computeRegionDisksTestIamPermissionsQuery,
      body: 'TestPermissionsRequest',
      response: { 200: 'TestPermissionsResponse' },
      detail: {
        tags: ['regionDisks'],
        description: 'Returns permissions that a caller has on the specified resource.',
        operationId: 'compute.regionDisks.testIamPermissions',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .get('/projects/:project/regions/:region/firewallPolicies', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeRegionNetworkFirewallPoliciesListParams,
    query: ProjectsModel.computeRegionNetworkFirewallPoliciesListQuery,
    response: { 200: 'FirewallPolicyList' },
    detail: {
      tags: ['regionNetworkFirewallPolicies'],
      description:
        'Lists all the network firewall policies that have been configured for the specified project in the given region.',
      operationId: 'compute.regionNetworkFirewallPolicies.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .post('/projects/:project/regions/:region/firewallPolicies', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeRegionNetworkFirewallPoliciesInsertParams,
    query: ProjectsModel.computeRegionNetworkFirewallPoliciesInsertQuery,
    body: 'FirewallPolicy',
    response: { 200: 'Operation' },
    detail: {
      tags: ['regionNetworkFirewallPolicies'],
      description: 'Creates a new network firewall policy in the specified project and region.',
      operationId: 'compute.regionNetworkFirewallPolicies.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .get(
    '/projects/:project/regions/:region/firewallPolicies/getEffectiveFirewalls',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionNetworkFirewallPoliciesGetEffectiveFirewallsParams,
      query: ProjectsModel.computeRegionNetworkFirewallPoliciesGetEffectiveFirewallsQuery,
      response: { 200: 'RegionNetworkFirewallPoliciesGetEffectiveFirewallsResponse' },
      detail: {
        tags: ['regionNetworkFirewallPolicies'],
        description: 'Returns the effective firewalls on a given network.',
        operationId: 'compute.regionNetworkFirewallPolicies.getEffectiveFirewalls',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .get(
    '/projects/:project/regions/:region/firewallPolicies/:firewallPolicy',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionNetworkFirewallPoliciesGetParams,
      query: ProjectsModel.computeRegionNetworkFirewallPoliciesGetQuery,
      response: { 200: 'FirewallPolicy' },
      detail: {
        tags: ['regionNetworkFirewallPolicies'],
        description: 'Returns the specified network firewall policy.',
        operationId: 'compute.regionNetworkFirewallPolicies.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .delete(
    '/projects/:project/regions/:region/firewallPolicies/:firewallPolicy',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionNetworkFirewallPoliciesDeleteParams,
      query: ProjectsModel.computeRegionNetworkFirewallPoliciesDeleteQuery,
      response: { 200: 'Operation' },
      detail: {
        tags: ['regionNetworkFirewallPolicies'],
        description: 'Deletes the specified network firewall policy.',
        operationId: 'compute.regionNetworkFirewallPolicies.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .patch(
    '/projects/:project/regions/:region/firewallPolicies/:firewallPolicy',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionNetworkFirewallPoliciesPatchParams,
      query: ProjectsModel.computeRegionNetworkFirewallPoliciesPatchQuery,
      body: 'FirewallPolicy',
      response: { 200: 'Operation' },
      detail: {
        tags: ['regionNetworkFirewallPolicies'],
        description: 'Patches the specified network firewall policy.',
        operationId: 'compute.regionNetworkFirewallPolicies.patch',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/regions/:region/firewallPolicies/:firewallPolicy/addAssociation',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionNetworkFirewallPoliciesAddAssociationParams,
      query: ProjectsModel.computeRegionNetworkFirewallPoliciesAddAssociationQuery,
      body: 'FirewallPolicyAssociation',
      response: { 200: 'Operation' },
      detail: {
        tags: ['regionNetworkFirewallPolicies'],
        description: 'Inserts an association for the specified network firewall policy.',
        operationId: 'compute.regionNetworkFirewallPolicies.addAssociation',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/regions/:region/firewallPolicies/:firewallPolicy/addRule',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionNetworkFirewallPoliciesAddRuleParams,
      query: ProjectsModel.computeRegionNetworkFirewallPoliciesAddRuleQuery,
      body: 'FirewallPolicyRule',
      response: { 200: 'Operation' },
      detail: {
        tags: ['regionNetworkFirewallPolicies'],
        description: 'Inserts a rule into a network firewall policy.',
        operationId: 'compute.regionNetworkFirewallPolicies.addRule',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/regions/:region/firewallPolicies/:firewallPolicy/cloneRules',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionNetworkFirewallPoliciesCloneRulesParams,
      query: ProjectsModel.computeRegionNetworkFirewallPoliciesCloneRulesQuery,
      response: { 200: 'Operation' },
      detail: {
        tags: ['regionNetworkFirewallPolicies'],
        description: 'Copies rules to the specified network firewall policy.',
        operationId: 'compute.regionNetworkFirewallPolicies.cloneRules',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .get(
    '/projects/:project/regions/:region/firewallPolicies/:firewallPolicy/getAssociation',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionNetworkFirewallPoliciesGetAssociationParams,
      query: ProjectsModel.computeRegionNetworkFirewallPoliciesGetAssociationQuery,
      response: { 200: 'FirewallPolicyAssociation' },
      detail: {
        tags: ['regionNetworkFirewallPolicies'],
        description: 'Gets an association with the specified name.',
        operationId: 'compute.regionNetworkFirewallPolicies.getAssociation',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .get(
    '/projects/:project/regions/:region/firewallPolicies/:firewallPolicy/getRule',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionNetworkFirewallPoliciesGetRuleParams,
      query: ProjectsModel.computeRegionNetworkFirewallPoliciesGetRuleQuery,
      response: { 200: 'FirewallPolicyRule' },
      detail: {
        tags: ['regionNetworkFirewallPolicies'],
        description: 'Gets a rule of the specified priority.',
        operationId: 'compute.regionNetworkFirewallPolicies.getRule',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/regions/:region/firewallPolicies/:firewallPolicy/patchRule',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionNetworkFirewallPoliciesPatchRuleParams,
      query: ProjectsModel.computeRegionNetworkFirewallPoliciesPatchRuleQuery,
      body: 'FirewallPolicyRule',
      response: { 200: 'Operation' },
      detail: {
        tags: ['regionNetworkFirewallPolicies'],
        description: 'Patches a rule of the specified priority.',
        operationId: 'compute.regionNetworkFirewallPolicies.patchRule',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/regions/:region/firewallPolicies/:firewallPolicy/removeAssociation',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionNetworkFirewallPoliciesRemoveAssociationParams,
      query: ProjectsModel.computeRegionNetworkFirewallPoliciesRemoveAssociationQuery,
      response: { 200: 'Operation' },
      detail: {
        tags: ['regionNetworkFirewallPolicies'],
        description: 'Removes an association for the specified network firewall policy.',
        operationId: 'compute.regionNetworkFirewallPolicies.removeAssociation',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/regions/:region/firewallPolicies/:firewallPolicy/removeRule',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionNetworkFirewallPoliciesRemoveRuleParams,
      query: ProjectsModel.computeRegionNetworkFirewallPoliciesRemoveRuleQuery,
      response: { 200: 'Operation' },
      detail: {
        tags: ['regionNetworkFirewallPolicies'],
        description: 'Deletes a rule of the specified priority.',
        operationId: 'compute.regionNetworkFirewallPolicies.removeRule',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .get(
    '/projects/:project/regions/:region/firewallPolicies/:firewallPolicy/getIamPolicy',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionNetworkFirewallPoliciesGetIamPolicyParams,
      query: ProjectsModel.computeRegionNetworkFirewallPoliciesGetIamPolicyQuery,
      response: { 200: 'Policy' },
      detail: {
        tags: ['regionNetworkFirewallPolicies'],
        description:
          'Gets the access control policy for a resource. May be empty if no such policy or resource exists.',
        operationId: 'compute.regionNetworkFirewallPolicies.getIamPolicy',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/regions/:region/firewallPolicies/:firewallPolicy/setIamPolicy',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionNetworkFirewallPoliciesSetIamPolicyParams,
      query: ProjectsModel.computeRegionNetworkFirewallPoliciesSetIamPolicyQuery,
      body: 'RegionSetPolicyRequest',
      response: { 200: 'Policy' },
      detail: {
        tags: ['regionNetworkFirewallPolicies'],
        description:
          'Sets the access control policy on the specified resource. Replaces any existing policy.',
        operationId: 'compute.regionNetworkFirewallPolicies.setIamPolicy',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/regions/:region/firewallPolicies/:firewallPolicy/testIamPermissions',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionNetworkFirewallPoliciesTestIamPermissionsParams,
      query: ProjectsModel.computeRegionNetworkFirewallPoliciesTestIamPermissionsQuery,
      body: 'TestPermissionsRequest',
      response: { 200: 'TestPermissionsResponse' },
      detail: {
        tags: ['regionNetworkFirewallPolicies'],
        description: 'Returns permissions that a caller has on the specified resource.',
        operationId: 'compute.regionNetworkFirewallPolicies.testIamPermissions',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .get('/projects/:project/regions/:region/forwardingRules', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeForwardingRulesListParams,
    query: ProjectsModel.computeForwardingRulesListQuery,
    response: { 200: 'ForwardingRuleList' },
    detail: {
      tags: ['forwardingRules'],
      description:
        'Retrieves a list of ForwardingRule resources available to the specified project and region.',
      operationId: 'compute.forwardingRules.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .post('/projects/:project/regions/:region/forwardingRules', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeForwardingRulesInsertParams,
    query: ProjectsModel.computeForwardingRulesInsertQuery,
    body: 'ForwardingRule',
    response: { 200: 'Operation' },
    detail: {
      tags: ['forwardingRules'],
      description:
        'Creates a ForwardingRule resource in the specified project and region using the data included in the request.',
      operationId: 'compute.forwardingRules.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .get(
    '/projects/:project/regions/:region/forwardingRules/:forwardingRule',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeForwardingRulesGetParams,
      query: ProjectsModel.computeForwardingRulesGetQuery,
      response: { 200: 'ForwardingRule' },
      detail: {
        tags: ['forwardingRules'],
        description: 'Returns the specified ForwardingRule resource.',
        operationId: 'compute.forwardingRules.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .delete(
    '/projects/:project/regions/:region/forwardingRules/:forwardingRule',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeForwardingRulesDeleteParams,
      query: ProjectsModel.computeForwardingRulesDeleteQuery,
      response: { 200: 'Operation' },
      detail: {
        tags: ['forwardingRules'],
        description: 'Deletes the specified ForwardingRule resource.',
        operationId: 'compute.forwardingRules.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .patch(
    '/projects/:project/regions/:region/forwardingRules/:forwardingRule',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeForwardingRulesPatchParams,
      query: ProjectsModel.computeForwardingRulesPatchQuery,
      body: 'ForwardingRule',
      response: { 200: 'Operation' },
      detail: {
        tags: ['forwardingRules'],
        description:
          'Updates the specified forwarding rule with the data included in the request. This method supports PATCH semantics and uses the JSON merge patch format and processing rules. Currently, you can only patch the network_tier field.',
        operationId: 'compute.forwardingRules.patch',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/regions/:region/forwardingRules/:forwardingRule/setTarget',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeForwardingRulesSetTargetParams,
      query: ProjectsModel.computeForwardingRulesSetTargetQuery,
      body: 'TargetReference',
      response: { 200: 'Operation' },
      detail: {
        tags: ['forwardingRules'],
        description:
          'Changes target URL for forwarding rule. The new target should be of the same type as the old target.',
        operationId: 'compute.forwardingRules.setTarget',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/regions/:region/forwardingRules/:forwardingRule/setLabels',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeForwardingRulesSetLabelsParams,
      query: ProjectsModel.computeForwardingRulesSetLabelsQuery,
      body: 'RegionSetLabelsRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['forwardingRules'],
        description:
          'Sets the labels on the specified resource. To learn more about labels, read the Labeling Resources documentation.',
        operationId: 'compute.forwardingRules.setLabels',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .get('/projects/:project/regions/:region/healthCheckServices', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeRegionHealthCheckServicesListParams,
    query: ProjectsModel.computeRegionHealthCheckServicesListQuery,
    response: { 200: 'HealthCheckServicesList' },
    detail: {
      tags: ['regionHealthCheckServices'],
      description:
        'Lists all the HealthCheckService resources that have been configured for the specified project in the given region.',
      operationId: 'compute.regionHealthCheckServices.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .post('/projects/:project/regions/:region/healthCheckServices', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeRegionHealthCheckServicesInsertParams,
    query: ProjectsModel.computeRegionHealthCheckServicesInsertQuery,
    body: 'HealthCheckService',
    response: { 200: 'Operation' },
    detail: {
      tags: ['regionHealthCheckServices'],
      description:
        'Creates a regional HealthCheckService resource in the specified project and region using the data included in the request.',
      operationId: 'compute.regionHealthCheckServices.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .get(
    '/projects/:project/regions/:region/healthCheckServices/:healthCheckService',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionHealthCheckServicesGetParams,
      query: ProjectsModel.computeRegionHealthCheckServicesGetQuery,
      response: { 200: 'HealthCheckService' },
      detail: {
        tags: ['regionHealthCheckServices'],
        description: 'Returns the specified regional HealthCheckService resource.',
        operationId: 'compute.regionHealthCheckServices.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .delete(
    '/projects/:project/regions/:region/healthCheckServices/:healthCheckService',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionHealthCheckServicesDeleteParams,
      query: ProjectsModel.computeRegionHealthCheckServicesDeleteQuery,
      response: { 200: 'Operation' },
      detail: {
        tags: ['regionHealthCheckServices'],
        description: 'Deletes the specified regional HealthCheckService.',
        operationId: 'compute.regionHealthCheckServices.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .patch(
    '/projects/:project/regions/:region/healthCheckServices/:healthCheckService',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionHealthCheckServicesPatchParams,
      query: ProjectsModel.computeRegionHealthCheckServicesPatchQuery,
      body: 'HealthCheckService',
      response: { 200: 'Operation' },
      detail: {
        tags: ['regionHealthCheckServices'],
        description:
          'Updates the specified regional HealthCheckService resource with the data included in the request. This method supports PATCH semantics and uses the JSON merge patch format and processing rules.',
        operationId: 'compute.regionHealthCheckServices.patch',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .get('/projects/:project/regions/:region/healthChecks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeRegionHealthChecksListParams,
    query: ProjectsModel.computeRegionHealthChecksListQuery,
    response: { 200: 'HealthCheckList' },
    detail: {
      tags: ['regionHealthChecks'],
      description:
        'Retrieves the list of HealthCheck resources available to the specified project.',
      operationId: 'compute.regionHealthChecks.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .post('/projects/:project/regions/:region/healthChecks', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeRegionHealthChecksInsertParams,
    query: ProjectsModel.computeRegionHealthChecksInsertQuery,
    body: 'HealthCheck',
    response: { 200: 'Operation' },
    detail: {
      tags: ['regionHealthChecks'],
      description:
        'Creates a HealthCheck resource in the specified project using the data included in the request.',
      operationId: 'compute.regionHealthChecks.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .get('/projects/:project/regions/:region/healthChecks/:healthCheck', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeRegionHealthChecksGetParams,
    query: ProjectsModel.computeRegionHealthChecksGetQuery,
    response: { 200: 'HealthCheck' },
    detail: {
      tags: ['regionHealthChecks'],
      description: 'Returns the specified HealthCheck resource.',
      operationId: 'compute.regionHealthChecks.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .put(
    '/projects/:project/regions/:region/healthChecks/:healthCheck',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionHealthChecksUpdateParams,
      query: ProjectsModel.computeRegionHealthChecksUpdateQuery,
      body: 'HealthCheck',
      response: { 200: 'Operation' },
      detail: {
        tags: ['regionHealthChecks'],
        description:
          'Updates a HealthCheck resource in the specified project using the data included in the request.',
        operationId: 'compute.regionHealthChecks.update',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .delete(
    '/projects/:project/regions/:region/healthChecks/:healthCheck',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionHealthChecksDeleteParams,
      query: ProjectsModel.computeRegionHealthChecksDeleteQuery,
      response: { 200: 'Operation' },
      detail: {
        tags: ['regionHealthChecks'],
        description: 'Deletes the specified HealthCheck resource.',
        operationId: 'compute.regionHealthChecks.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .patch(
    '/projects/:project/regions/:region/healthChecks/:healthCheck',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionHealthChecksPatchParams,
      query: ProjectsModel.computeRegionHealthChecksPatchQuery,
      body: 'HealthCheck',
      response: { 200: 'Operation' },
      detail: {
        tags: ['regionHealthChecks'],
        description:
          'Updates a HealthCheck resource in the specified project using the data included in the request. This method supports PATCH semantics and uses the JSON merge patch format and processing rules.',
        operationId: 'compute.regionHealthChecks.patch',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .get('/projects/:project/regions/:region/instanceGroupManagers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeRegionInstanceGroupManagersListParams,
    query: ProjectsModel.computeRegionInstanceGroupManagersListQuery,
    response: { 200: 'RegionInstanceGroupManagerList' },
    detail: {
      tags: ['regionInstanceGroupManagers'],
      description:
        'Retrieves the list of managed instance groups that are contained within the specified region.',
      operationId: 'compute.regionInstanceGroupManagers.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .post(
    '/projects/:project/regions/:region/instanceGroupManagers',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionInstanceGroupManagersInsertParams,
      query: ProjectsModel.computeRegionInstanceGroupManagersInsertQuery,
      body: 'InstanceGroupManager',
      response: { 200: 'Operation' },
      detail: {
        tags: ['regionInstanceGroupManagers'],
        description:
          'Creates a managed instance group using the information that you specify in the request. After the group is created, instances in the group are created using the specified instance template. This operation is marked as DONE when the group is created even if the instances in the group have not yet been created. You must separately verify the status of the individual instances with the listmanagedinstances method. A regional managed instance group can contain up to 2000 instances.',
        operationId: 'compute.regionInstanceGroupManagers.insert',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .get(
    '/projects/:project/regions/:region/instanceGroupManagers/:instanceGroupManager',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionInstanceGroupManagersGetParams,
      query: ProjectsModel.computeRegionInstanceGroupManagersGetQuery,
      response: { 200: 'InstanceGroupManager' },
      detail: {
        tags: ['regionInstanceGroupManagers'],
        description: 'Returns all of the details about the specified managed instance group.',
        operationId: 'compute.regionInstanceGroupManagers.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .delete(
    '/projects/:project/regions/:region/instanceGroupManagers/:instanceGroupManager',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionInstanceGroupManagersDeleteParams,
      query: ProjectsModel.computeRegionInstanceGroupManagersDeleteQuery,
      response: { 200: 'Operation' },
      detail: {
        tags: ['regionInstanceGroupManagers'],
        description:
          'Deletes the specified managed instance group and all of the instances in that group.',
        operationId: 'compute.regionInstanceGroupManagers.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .patch(
    '/projects/:project/regions/:region/instanceGroupManagers/:instanceGroupManager',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionInstanceGroupManagersPatchParams,
      query: ProjectsModel.computeRegionInstanceGroupManagersPatchQuery,
      body: 'InstanceGroupManager',
      response: { 200: 'Operation' },
      detail: {
        tags: ['regionInstanceGroupManagers'],
        description:
          "Updates a managed instance group using the information that you specify in the request. This operation is marked as DONE when the group is patched even if the instances in the group are still in the process of being patched. You must separately verify the status of the individual instances with the listmanagedinstances method. This method supports PATCH semantics and uses the JSON merge patch format and processing rules. If you update your group to specify a new template or instance configuration, it's possible that your intended specification for each VM in the group is different from the current state of that VM. To learn how to apply an updated configuration to the VMs in a MIG, see Updating instances in a MIG.",
        operationId: 'compute.regionInstanceGroupManagers.patch',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/regions/:region/instanceGroupManagers/:instanceGroupManager/abandonInstances',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionInstanceGroupManagersAbandonInstancesParams,
      query: ProjectsModel.computeRegionInstanceGroupManagersAbandonInstancesQuery,
      body: 'RegionInstanceGroupManagersAbandonInstancesRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['regionInstanceGroupManagers'],
        description:
          'Flags the specified instances to be immediately removed from the managed instance group. Abandoning an instance does not delete the instance, but it does remove the instance from any target pools that are applied by the managed instance group. This method reduces the targetSize of the managed instance group by the number of instances that you abandon. This operation is marked as DONE when the action is scheduled even if the instances have not yet been removed from the group. You must separately verify the status of the abandoning action with the listmanagedinstances method. If the group is part of a backend service that has enabled connection draining, it can take up to 60 seconds after the connection draining duration has elapsed before the VM instance is removed or deleted. You can specify a maximum of 1000 instances with this method per request.',
        operationId: 'compute.regionInstanceGroupManagers.abandonInstances',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/regions/:region/instanceGroupManagers/:instanceGroupManager/applyUpdatesToInstances',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionInstanceGroupManagersApplyUpdatesToInstancesParams,
      query: ProjectsModel.computeRegionInstanceGroupManagersApplyUpdatesToInstancesQuery,
      body: 'RegionInstanceGroupManagersApplyUpdatesRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['regionInstanceGroupManagers'],
        description: 'Apply updates to selected instances the managed instance group.',
        operationId: 'compute.regionInstanceGroupManagers.applyUpdatesToInstances',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/regions/:region/instanceGroupManagers/:instanceGroupManager/createInstances',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionInstanceGroupManagersCreateInstancesParams,
      query: ProjectsModel.computeRegionInstanceGroupManagersCreateInstancesQuery,
      body: 'RegionInstanceGroupManagersCreateInstancesRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['regionInstanceGroupManagers'],
        description:
          'Creates instances with per-instance configurations in this regional managed instance group. Instances are created using the current instance template. The create instances operation is marked DONE if the createInstances request is successful. The underlying actions take additional time. You must separately verify the status of the creating or actions with the listmanagedinstances method.',
        operationId: 'compute.regionInstanceGroupManagers.createInstances',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/regions/:region/instanceGroupManagers/:instanceGroupManager/deleteInstances',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionInstanceGroupManagersDeleteInstancesParams,
      query: ProjectsModel.computeRegionInstanceGroupManagersDeleteInstancesQuery,
      body: 'RegionInstanceGroupManagersDeleteInstancesRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['regionInstanceGroupManagers'],
        description:
          'Flags the specified instances in the managed instance group to be immediately deleted. The instances are also removed from any target pools of which they were a member. This method reduces the targetSize of the managed instance group by the number of instances that you delete. The deleteInstances operation is marked DONE if the deleteInstances request is successful. The underlying actions take additional time. You must separately verify the status of the deleting action with the listmanagedinstances method. If the group is part of a backend service that has enabled connection draining, it can take up to 60 seconds after the connection draining duration has elapsed before the VM instance is removed or deleted. You can specify a maximum of 1000 instances with this method per request.',
        operationId: 'compute.regionInstanceGroupManagers.deleteInstances',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/regions/:region/instanceGroupManagers/:instanceGroupManager/deletePerInstanceConfigs',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionInstanceGroupManagersDeletePerInstanceConfigsParams,
      query: ProjectsModel.computeRegionInstanceGroupManagersDeletePerInstanceConfigsQuery,
      body: 'RegionInstanceGroupManagerDeleteInstanceConfigReq',
      response: { 200: 'Operation' },
      detail: {
        tags: ['regionInstanceGroupManagers'],
        description: 'Deletes selected per-instance configurations for the managed instance group.',
        operationId: 'compute.regionInstanceGroupManagers.deletePerInstanceConfigs',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .get(
    '/projects/:project/regions/:region/instanceGroupManagers/:instanceGroupManager/listErrors',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionInstanceGroupManagersListErrorsParams,
      query: ProjectsModel.computeRegionInstanceGroupManagersListErrorsQuery,
      response: { 200: 'RegionInstanceGroupManagersListErrorsResponse' },
      detail: {
        tags: ['regionInstanceGroupManagers'],
        description:
          'Lists all errors thrown by actions on instances for a given regional managed instance group. The filter and orderBy query parameters are not supported.',
        operationId: 'compute.regionInstanceGroupManagers.listErrors',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/regions/:region/instanceGroupManagers/:instanceGroupManager/listManagedInstances',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionInstanceGroupManagersListManagedInstancesParams,
      query: ProjectsModel.computeRegionInstanceGroupManagersListManagedInstancesQuery,
      response: { 200: 'RegionInstanceGroupManagersListInstancesResponse' },
      detail: {
        tags: ['regionInstanceGroupManagers'],
        description:
          "Lists the instances in the managed instance group and instances that are scheduled to be created. The list includes any current actions that the group has scheduled for its instances. The orderBy query parameter is not supported. The `pageToken` query parameter is supported only if the group's `listManagedInstancesResults` field is set to `PAGINATED`.",
        operationId: 'compute.regionInstanceGroupManagers.listManagedInstances',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/regions/:region/instanceGroupManagers/:instanceGroupManager/listPerInstanceConfigs',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionInstanceGroupManagersListPerInstanceConfigsParams,
      query: ProjectsModel.computeRegionInstanceGroupManagersListPerInstanceConfigsQuery,
      response: { 200: 'RegionInstanceGroupManagersListInstanceConfigsResp' },
      detail: {
        tags: ['regionInstanceGroupManagers'],
        description:
          'Lists all of the per-instance configurations defined for the managed instance group. The orderBy query parameter is not supported.',
        operationId: 'compute.regionInstanceGroupManagers.listPerInstanceConfigs',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/regions/:region/instanceGroupManagers/:instanceGroupManager/patchPerInstanceConfigs',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionInstanceGroupManagersPatchPerInstanceConfigsParams,
      query: ProjectsModel.computeRegionInstanceGroupManagersPatchPerInstanceConfigsQuery,
      body: 'RegionInstanceGroupManagerPatchInstanceConfigReq',
      response: { 200: 'Operation' },
      detail: {
        tags: ['regionInstanceGroupManagers'],
        description:
          'Inserts or patches per-instance configurations for the managed instance group. perInstanceConfig.name serves as a key used to distinguish whether to perform insert or patch.',
        operationId: 'compute.regionInstanceGroupManagers.patchPerInstanceConfigs',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/regions/:region/instanceGroupManagers/:instanceGroupManager/recreateInstances',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionInstanceGroupManagersRecreateInstancesParams,
      query: ProjectsModel.computeRegionInstanceGroupManagersRecreateInstancesQuery,
      body: 'RegionInstanceGroupManagersRecreateRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['regionInstanceGroupManagers'],
        description:
          "Flags the specified VM instances in the managed instance group to be immediately recreated. Each instance is recreated using the group's current configuration. This operation is marked as DONE when the flag is set even if the instances have not yet been recreated. You must separately verify the status of each instance by checking its currentAction field; for more information, see Checking the status of managed instances. If the group is part of a backend service that has enabled connection draining, it can take up to 60 seconds after the connection draining duration has elapsed before the VM instance is removed or deleted. You can specify a maximum of 1000 instances with this method per request.",
        operationId: 'compute.regionInstanceGroupManagers.recreateInstances',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/regions/:region/instanceGroupManagers/:instanceGroupManager/resize',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionInstanceGroupManagersResizeParams,
      query: ProjectsModel.computeRegionInstanceGroupManagersResizeQuery,
      response: { 200: 'Operation' },
      detail: {
        tags: ['regionInstanceGroupManagers'],
        description:
          'Changes the intended size of the managed instance group. If you increase the size, the group creates new instances using the current instance template. If you decrease the size, the group deletes one or more instances. The resize operation is marked DONE if the resize request is successful. The underlying actions take additional time. You must separately verify the status of the creating or deleting actions with the listmanagedinstances method. If the group is part of a backend service that has enabled connection draining, it can take up to 60 seconds after the connection draining duration has elapsed before the VM instance is removed or deleted.',
        operationId: 'compute.regionInstanceGroupManagers.resize',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/regions/:region/instanceGroupManagers/:instanceGroupManager/setInstanceTemplate',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionInstanceGroupManagersSetInstanceTemplateParams,
      query: ProjectsModel.computeRegionInstanceGroupManagersSetInstanceTemplateQuery,
      body: 'RegionInstanceGroupManagersSetTemplateRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['regionInstanceGroupManagers'],
        description:
          'Sets the instance template to use when creating new instances or recreating instances in this group. Existing instances are not affected.',
        operationId: 'compute.regionInstanceGroupManagers.setInstanceTemplate',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/regions/:region/instanceGroupManagers/:instanceGroupManager/setTargetPools',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionInstanceGroupManagersSetTargetPoolsParams,
      query: ProjectsModel.computeRegionInstanceGroupManagersSetTargetPoolsQuery,
      body: 'RegionInstanceGroupManagersSetTargetPoolsRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['regionInstanceGroupManagers'],
        description:
          'Modifies the target pools to which all new instances in this group are assigned. Existing instances in the group are not affected.',
        operationId: 'compute.regionInstanceGroupManagers.setTargetPools',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/regions/:region/instanceGroupManagers/:instanceGroupManager/updatePerInstanceConfigs',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionInstanceGroupManagersUpdatePerInstanceConfigsParams,
      query: ProjectsModel.computeRegionInstanceGroupManagersUpdatePerInstanceConfigsQuery,
      body: 'RegionInstanceGroupManagerUpdateInstanceConfigReq',
      response: { 200: 'Operation' },
      detail: {
        tags: ['regionInstanceGroupManagers'],
        description:
          'Inserts or updates per-instance configurations for the managed instance group. perInstanceConfig.name serves as a key used to distinguish whether to perform insert or patch.',
        operationId: 'compute.regionInstanceGroupManagers.updatePerInstanceConfigs',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .get('/projects/:project/regions/:region/instanceGroups', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeRegionInstanceGroupsListParams,
    query: ProjectsModel.computeRegionInstanceGroupsListQuery,
    response: { 200: 'RegionInstanceGroupList' },
    detail: {
      tags: ['regionInstanceGroups'],
      description:
        'Retrieves the list of instance group resources contained within the specified region.',
      operationId: 'compute.regionInstanceGroups.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .get(
    '/projects/:project/regions/:region/instanceGroups/:instanceGroup',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionInstanceGroupsGetParams,
      query: ProjectsModel.computeRegionInstanceGroupsGetQuery,
      response: { 200: 'InstanceGroup' },
      detail: {
        tags: ['regionInstanceGroups'],
        description: 'Returns the specified instance group resource.',
        operationId: 'compute.regionInstanceGroups.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/regions/:region/instanceGroups/:instanceGroup/listInstances',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionInstanceGroupsListInstancesParams,
      query: ProjectsModel.computeRegionInstanceGroupsListInstancesQuery,
      body: 'RegionInstanceGroupsListInstancesRequest',
      response: { 200: 'RegionInstanceGroupsListInstances' },
      detail: {
        tags: ['regionInstanceGroups'],
        description:
          'Lists the instances in the specified instance group and displays information about the named ports. Depending on the specified options, this method can list all instances or only the instances that are running. The orderBy query parameter is not supported.',
        operationId: 'compute.regionInstanceGroups.listInstances',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/regions/:region/instanceGroups/:instanceGroup/setNamedPorts',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionInstanceGroupsSetNamedPortsParams,
      query: ProjectsModel.computeRegionInstanceGroupsSetNamedPortsQuery,
      body: 'RegionInstanceGroupsSetNamedPortsRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['regionInstanceGroups'],
        description: 'Sets the named ports for the specified regional instance group.',
        operationId: 'compute.regionInstanceGroups.setNamedPorts',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .get('/projects/:project/regions/:region/instanceTemplates', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeRegionInstanceTemplatesListParams,
    query: ProjectsModel.computeRegionInstanceTemplatesListQuery,
    response: { 200: 'InstanceTemplateList' },
    detail: {
      tags: ['regionInstanceTemplates'],
      description:
        'Retrieves a list of instance templates that are contained within the specified project and region.',
      operationId: 'compute.regionInstanceTemplates.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .post('/projects/:project/regions/:region/instanceTemplates', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeRegionInstanceTemplatesInsertParams,
    query: ProjectsModel.computeRegionInstanceTemplatesInsertQuery,
    body: 'InstanceTemplate',
    response: { 200: 'Operation' },
    detail: {
      tags: ['regionInstanceTemplates'],
      description:
        'Creates an instance template in the specified project and region using the global instance template whose URL is included in the request.',
      operationId: 'compute.regionInstanceTemplates.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .get(
    '/projects/:project/regions/:region/instanceTemplates/:instanceTemplate',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionInstanceTemplatesGetParams,
      query: ProjectsModel.computeRegionInstanceTemplatesGetQuery,
      response: { 200: 'InstanceTemplate' },
      detail: {
        tags: ['regionInstanceTemplates'],
        description: 'Returns the specified instance template.',
        operationId: 'compute.regionInstanceTemplates.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .delete(
    '/projects/:project/regions/:region/instanceTemplates/:instanceTemplate',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionInstanceTemplatesDeleteParams,
      query: ProjectsModel.computeRegionInstanceTemplatesDeleteQuery,
      response: { 200: 'Operation' },
      detail: {
        tags: ['regionInstanceTemplates'],
        description:
          'Deletes the specified instance template. Deleting an instance template is permanent and cannot be undone.',
        operationId: 'compute.regionInstanceTemplates.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/regions/:region/instances/bulkInsert',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionInstancesBulkInsertParams,
      query: ProjectsModel.computeRegionInstancesBulkInsertQuery,
      body: 'BulkInsertInstanceResource',
      response: { 200: 'Operation' },
      detail: {
        tags: ['regionInstances'],
        description:
          'Creates multiple instances in a given region. Count specifies the number of instances to create.',
        operationId: 'compute.regionInstances.bulkInsert',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .get('/projects/:project/regions/:region/instantSnapshots', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeRegionInstantSnapshotsListParams,
    query: ProjectsModel.computeRegionInstantSnapshotsListQuery,
    response: { 200: 'InstantSnapshotList' },
    detail: {
      tags: ['regionInstantSnapshots'],
      description:
        'Retrieves the list of InstantSnapshot resources contained within the specified region.',
      operationId: 'compute.regionInstantSnapshots.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .post('/projects/:project/regions/:region/instantSnapshots', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeRegionInstantSnapshotsInsertParams,
    query: ProjectsModel.computeRegionInstantSnapshotsInsertQuery,
    body: 'InstantSnapshot',
    response: { 200: 'Operation' },
    detail: {
      tags: ['regionInstantSnapshots'],
      description: 'Creates an instant snapshot in the specified region.',
      operationId: 'compute.regionInstantSnapshots.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .get(
    '/projects/:project/regions/:region/instantSnapshots/:instantSnapshot',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionInstantSnapshotsGetParams,
      query: ProjectsModel.computeRegionInstantSnapshotsGetQuery,
      response: { 200: 'InstantSnapshot' },
      detail: {
        tags: ['regionInstantSnapshots'],
        description: 'Returns the specified InstantSnapshot resource in the specified region.',
        operationId: 'compute.regionInstantSnapshots.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .delete(
    '/projects/:project/regions/:region/instantSnapshots/:instantSnapshot',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionInstantSnapshotsDeleteParams,
      query: ProjectsModel.computeRegionInstantSnapshotsDeleteQuery,
      response: { 200: 'Operation' },
      detail: {
        tags: ['regionInstantSnapshots'],
        description:
          'Deletes the specified InstantSnapshot resource. Keep in mind that deleting a single instantSnapshot might not necessarily delete all the data on that instantSnapshot. If any data on the instantSnapshot that is marked for deletion is needed for subsequent instantSnapshots, the data will be moved to the next corresponding instantSnapshot. For more information, see Deleting instantSnapshots.',
        operationId: 'compute.regionInstantSnapshots.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .get(
    '/projects/:project/regions/:region/instantSnapshots/:instantSnapshot/getIamPolicy',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionInstantSnapshotsGetIamPolicyParams,
      query: ProjectsModel.computeRegionInstantSnapshotsGetIamPolicyQuery,
      response: { 200: 'Policy' },
      detail: {
        tags: ['regionInstantSnapshots'],
        description:
          'Gets the access control policy for a resource. May be empty if no such policy or resource exists.',
        operationId: 'compute.regionInstantSnapshots.getIamPolicy',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/regions/:region/instantSnapshots/:instantSnapshot/setIamPolicy',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionInstantSnapshotsSetIamPolicyParams,
      query: ProjectsModel.computeRegionInstantSnapshotsSetIamPolicyQuery,
      body: 'RegionSetPolicyRequest',
      response: { 200: 'Policy' },
      detail: {
        tags: ['regionInstantSnapshots'],
        description:
          'Sets the access control policy on the specified resource. Replaces any existing policy.',
        operationId: 'compute.regionInstantSnapshots.setIamPolicy',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/regions/:region/instantSnapshots/:instantSnapshot/setLabels',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionInstantSnapshotsSetLabelsParams,
      query: ProjectsModel.computeRegionInstantSnapshotsSetLabelsQuery,
      body: 'RegionSetLabelsRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['regionInstantSnapshots'],
        description:
          'Sets the labels on a instantSnapshot in the given region. To learn more about labels, read the Labeling Resources documentation.',
        operationId: 'compute.regionInstantSnapshots.setLabels',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/regions/:region/instantSnapshots/:instantSnapshot/testIamPermissions',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionInstantSnapshotsTestIamPermissionsParams,
      query: ProjectsModel.computeRegionInstantSnapshotsTestIamPermissionsQuery,
      body: 'TestPermissionsRequest',
      response: { 200: 'TestPermissionsResponse' },
      detail: {
        tags: ['regionInstantSnapshots'],
        description: 'Returns permissions that a caller has on the specified resource.',
        operationId: 'compute.regionInstantSnapshots.testIamPermissions',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .get('/projects/:project/regions/:region/interconnectAttachments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeInterconnectAttachmentsListParams,
    query: ProjectsModel.computeInterconnectAttachmentsListQuery,
    response: { 200: 'InterconnectAttachmentList' },
    detail: {
      tags: ['interconnectAttachments'],
      description:
        'Retrieves the list of interconnect attachments contained within the specified region.',
      operationId: 'compute.interconnectAttachments.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .post(
    '/projects/:project/regions/:region/interconnectAttachments',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeInterconnectAttachmentsInsertParams,
      query: ProjectsModel.computeInterconnectAttachmentsInsertQuery,
      body: 'InterconnectAttachment',
      response: { 200: 'Operation' },
      detail: {
        tags: ['interconnectAttachments'],
        description:
          'Creates an InterconnectAttachment in the specified project using the data included in the request.',
        operationId: 'compute.interconnectAttachments.insert',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .get(
    '/projects/:project/regions/:region/interconnectAttachments/:interconnectAttachment',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeInterconnectAttachmentsGetParams,
      query: ProjectsModel.computeInterconnectAttachmentsGetQuery,
      response: { 200: 'InterconnectAttachment' },
      detail: {
        tags: ['interconnectAttachments'],
        description: 'Returns the specified interconnect attachment.',
        operationId: 'compute.interconnectAttachments.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .delete(
    '/projects/:project/regions/:region/interconnectAttachments/:interconnectAttachment',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeInterconnectAttachmentsDeleteParams,
      query: ProjectsModel.computeInterconnectAttachmentsDeleteQuery,
      response: { 200: 'Operation' },
      detail: {
        tags: ['interconnectAttachments'],
        description: 'Deletes the specified interconnect attachment.',
        operationId: 'compute.interconnectAttachments.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .patch(
    '/projects/:project/regions/:region/interconnectAttachments/:interconnectAttachment',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeInterconnectAttachmentsPatchParams,
      query: ProjectsModel.computeInterconnectAttachmentsPatchQuery,
      body: 'InterconnectAttachment',
      response: { 200: 'Operation' },
      detail: {
        tags: ['interconnectAttachments'],
        description:
          'Updates the specified interconnect attachment with the data included in the request. This method supports PATCH semantics and uses the JSON merge patch format and processing rules.',
        operationId: 'compute.interconnectAttachments.patch',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/regions/:region/interconnectAttachments/:interconnectAttachment/setLabels',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeInterconnectAttachmentsSetLabelsParams,
      query: ProjectsModel.computeInterconnectAttachmentsSetLabelsQuery,
      body: 'RegionSetLabelsRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['interconnectAttachments'],
        description:
          'Sets the labels on an InterconnectAttachment. To learn more about labels, read the Labeling Resources documentation.',
        operationId: 'compute.interconnectAttachments.setLabels',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .get('/projects/:project/regions/:region/networkAttachments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeNetworkAttachmentsListParams,
    query: ProjectsModel.computeNetworkAttachmentsListQuery,
    response: { 200: 'NetworkAttachmentList' },
    detail: {
      tags: ['networkAttachments'],
      description: 'Lists the NetworkAttachments for a project in the given scope.',
      operationId: 'compute.networkAttachments.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .post('/projects/:project/regions/:region/networkAttachments', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeNetworkAttachmentsInsertParams,
    query: ProjectsModel.computeNetworkAttachmentsInsertQuery,
    body: 'NetworkAttachment',
    response: { 200: 'Operation' },
    detail: {
      tags: ['networkAttachments'],
      description:
        'Creates a NetworkAttachment in the specified project in the given scope using the parameters that are included in the request.',
      operationId: 'compute.networkAttachments.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .get(
    '/projects/:project/regions/:region/networkAttachments/:networkAttachment',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeNetworkAttachmentsGetParams,
      query: ProjectsModel.computeNetworkAttachmentsGetQuery,
      response: { 200: 'NetworkAttachment' },
      detail: {
        tags: ['networkAttachments'],
        description: 'Returns the specified NetworkAttachment resource in the given scope.',
        operationId: 'compute.networkAttachments.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .delete(
    '/projects/:project/regions/:region/networkAttachments/:networkAttachment',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeNetworkAttachmentsDeleteParams,
      query: ProjectsModel.computeNetworkAttachmentsDeleteQuery,
      response: { 200: 'Operation' },
      detail: {
        tags: ['networkAttachments'],
        description: 'Deletes the specified NetworkAttachment in the given scope',
        operationId: 'compute.networkAttachments.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .patch(
    '/projects/:project/regions/:region/networkAttachments/:networkAttachment',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeNetworkAttachmentsPatchParams,
      query: ProjectsModel.computeNetworkAttachmentsPatchQuery,
      body: 'NetworkAttachment',
      response: { 200: 'Operation' },
      detail: {
        tags: ['networkAttachments'],
        description:
          'Patches the specified NetworkAttachment resource with the data included in the request. This method supports PATCH semantics and uses JSON merge patch format and processing rules.',
        operationId: 'compute.networkAttachments.patch',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .get(
    '/projects/:project/regions/:region/networkAttachments/:networkAttachment/getIamPolicy',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeNetworkAttachmentsGetIamPolicyParams,
      query: ProjectsModel.computeNetworkAttachmentsGetIamPolicyQuery,
      response: { 200: 'Policy' },
      detail: {
        tags: ['networkAttachments'],
        description:
          'Gets the access control policy for a resource. May be empty if no such policy or resource exists.',
        operationId: 'compute.networkAttachments.getIamPolicy',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/regions/:region/networkAttachments/:networkAttachment/setIamPolicy',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeNetworkAttachmentsSetIamPolicyParams,
      query: ProjectsModel.computeNetworkAttachmentsSetIamPolicyQuery,
      body: 'RegionSetPolicyRequest',
      response: { 200: 'Policy' },
      detail: {
        tags: ['networkAttachments'],
        description:
          'Sets the access control policy on the specified resource. Replaces any existing policy.',
        operationId: 'compute.networkAttachments.setIamPolicy',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/regions/:region/networkAttachments/:networkAttachment/testIamPermissions',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeNetworkAttachmentsTestIamPermissionsParams,
      query: ProjectsModel.computeNetworkAttachmentsTestIamPermissionsQuery,
      body: 'TestPermissionsRequest',
      response: { 200: 'TestPermissionsResponse' },
      detail: {
        tags: ['networkAttachments'],
        description: 'Returns permissions that a caller has on the specified resource.',
        operationId: 'compute.networkAttachments.testIamPermissions',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/regions/:region/networkEdgeSecurityServices',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeNetworkEdgeSecurityServicesInsertParams,
      query: ProjectsModel.computeNetworkEdgeSecurityServicesInsertQuery,
      body: 'NetworkEdgeSecurityService',
      response: { 200: 'Operation' },
      detail: {
        tags: ['networkEdgeSecurityServices'],
        description:
          'Creates a new service in the specified project using the data included in the request.',
        operationId: 'compute.networkEdgeSecurityServices.insert',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .get(
    '/projects/:project/regions/:region/networkEdgeSecurityServices/:networkEdgeSecurityService',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeNetworkEdgeSecurityServicesGetParams,
      query: ProjectsModel.computeNetworkEdgeSecurityServicesGetQuery,
      response: { 200: 'NetworkEdgeSecurityService' },
      detail: {
        tags: ['networkEdgeSecurityServices'],
        description: 'Gets a specified NetworkEdgeSecurityService.',
        operationId: 'compute.networkEdgeSecurityServices.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .delete(
    '/projects/:project/regions/:region/networkEdgeSecurityServices/:networkEdgeSecurityService',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeNetworkEdgeSecurityServicesDeleteParams,
      query: ProjectsModel.computeNetworkEdgeSecurityServicesDeleteQuery,
      response: { 200: 'Operation' },
      detail: {
        tags: ['networkEdgeSecurityServices'],
        description: 'Deletes the specified service.',
        operationId: 'compute.networkEdgeSecurityServices.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .patch(
    '/projects/:project/regions/:region/networkEdgeSecurityServices/:networkEdgeSecurityService',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeNetworkEdgeSecurityServicesPatchParams,
      query: ProjectsModel.computeNetworkEdgeSecurityServicesPatchQuery,
      body: 'NetworkEdgeSecurityService',
      response: { 200: 'Operation' },
      detail: {
        tags: ['networkEdgeSecurityServices'],
        description: 'Patches the specified policy with the data included in the request.',
        operationId: 'compute.networkEdgeSecurityServices.patch',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .get('/projects/:project/regions/:region/networkEndpointGroups', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeRegionNetworkEndpointGroupsListParams,
    query: ProjectsModel.computeRegionNetworkEndpointGroupsListQuery,
    response: { 200: 'NetworkEndpointGroupList' },
    detail: {
      tags: ['regionNetworkEndpointGroups'],
      description:
        'Retrieves the list of regional network endpoint groups available to the specified project in the given region.',
      operationId: 'compute.regionNetworkEndpointGroups.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .post(
    '/projects/:project/regions/:region/networkEndpointGroups',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionNetworkEndpointGroupsInsertParams,
      query: ProjectsModel.computeRegionNetworkEndpointGroupsInsertQuery,
      body: 'NetworkEndpointGroup',
      response: { 200: 'Operation' },
      detail: {
        tags: ['regionNetworkEndpointGroups'],
        description:
          'Creates a network endpoint group in the specified project using the parameters that are included in the request.',
        operationId: 'compute.regionNetworkEndpointGroups.insert',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .get(
    '/projects/:project/regions/:region/networkEndpointGroups/:networkEndpointGroup',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionNetworkEndpointGroupsGetParams,
      query: ProjectsModel.computeRegionNetworkEndpointGroupsGetQuery,
      response: { 200: 'NetworkEndpointGroup' },
      detail: {
        tags: ['regionNetworkEndpointGroups'],
        description: 'Returns the specified network endpoint group.',
        operationId: 'compute.regionNetworkEndpointGroups.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .delete(
    '/projects/:project/regions/:region/networkEndpointGroups/:networkEndpointGroup',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionNetworkEndpointGroupsDeleteParams,
      query: ProjectsModel.computeRegionNetworkEndpointGroupsDeleteQuery,
      response: { 200: 'Operation' },
      detail: {
        tags: ['regionNetworkEndpointGroups'],
        description:
          'Deletes the specified network endpoint group. Note that the NEG cannot be deleted if it is configured as a backend of a backend service.',
        operationId: 'compute.regionNetworkEndpointGroups.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/regions/:region/networkEndpointGroups/:networkEndpointGroup/attachNetworkEndpoints',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionNetworkEndpointGroupsAttachNetworkEndpointsParams,
      query: ProjectsModel.computeRegionNetworkEndpointGroupsAttachNetworkEndpointsQuery,
      body: 'RegionNetworkEndpointGroupsAttachEndpointsRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['regionNetworkEndpointGroups'],
        description: 'Attach a list of network endpoints to the specified network endpoint group.',
        operationId: 'compute.regionNetworkEndpointGroups.attachNetworkEndpoints',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/regions/:region/networkEndpointGroups/:networkEndpointGroup/detachNetworkEndpoints',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionNetworkEndpointGroupsDetachNetworkEndpointsParams,
      query: ProjectsModel.computeRegionNetworkEndpointGroupsDetachNetworkEndpointsQuery,
      body: 'RegionNetworkEndpointGroupsDetachEndpointsRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['regionNetworkEndpointGroups'],
        description: 'Detach the network endpoint from the specified network endpoint group.',
        operationId: 'compute.regionNetworkEndpointGroups.detachNetworkEndpoints',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/regions/:region/networkEndpointGroups/:networkEndpointGroup/listNetworkEndpoints',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionNetworkEndpointGroupsListNetworkEndpointsParams,
      query: ProjectsModel.computeRegionNetworkEndpointGroupsListNetworkEndpointsQuery,
      response: { 200: 'NetworkEndpointGroupsListNetworkEndpoints' },
      detail: {
        tags: ['regionNetworkEndpointGroups'],
        description: 'Lists the network endpoints in the specified network endpoint group.',
        operationId: 'compute.regionNetworkEndpointGroups.listNetworkEndpoints',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .get('/projects/:project/regions/:region/nodeTemplates', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeNodeTemplatesListParams,
    query: ProjectsModel.computeNodeTemplatesListQuery,
    response: { 200: 'NodeTemplateList' },
    detail: {
      tags: ['nodeTemplates'],
      description: 'Retrieves a list of node templates available to the specified project.',
      operationId: 'compute.nodeTemplates.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .post('/projects/:project/regions/:region/nodeTemplates', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeNodeTemplatesInsertParams,
    query: ProjectsModel.computeNodeTemplatesInsertQuery,
    body: 'NodeTemplate',
    response: { 200: 'Operation' },
    detail: {
      tags: ['nodeTemplates'],
      description:
        'Creates a NodeTemplate resource in the specified project using the data included in the request.',
      operationId: 'compute.nodeTemplates.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .get(
    '/projects/:project/regions/:region/nodeTemplates/:nodeTemplate',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeNodeTemplatesGetParams,
      query: ProjectsModel.computeNodeTemplatesGetQuery,
      response: { 200: 'NodeTemplate' },
      detail: {
        tags: ['nodeTemplates'],
        description: 'Returns the specified node template.',
        operationId: 'compute.nodeTemplates.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .delete(
    '/projects/:project/regions/:region/nodeTemplates/:nodeTemplate',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeNodeTemplatesDeleteParams,
      query: ProjectsModel.computeNodeTemplatesDeleteQuery,
      response: { 200: 'Operation' },
      detail: {
        tags: ['nodeTemplates'],
        description: 'Deletes the specified NodeTemplate resource.',
        operationId: 'compute.nodeTemplates.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .get(
    '/projects/:project/regions/:region/nodeTemplates/:nodeTemplate/getIamPolicy',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeNodeTemplatesGetIamPolicyParams,
      query: ProjectsModel.computeNodeTemplatesGetIamPolicyQuery,
      response: { 200: 'Policy' },
      detail: {
        tags: ['nodeTemplates'],
        description:
          'Gets the access control policy for a resource. May be empty if no such policy or resource exists.',
        operationId: 'compute.nodeTemplates.getIamPolicy',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/regions/:region/nodeTemplates/:nodeTemplate/setIamPolicy',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeNodeTemplatesSetIamPolicyParams,
      query: ProjectsModel.computeNodeTemplatesSetIamPolicyQuery,
      body: 'RegionSetPolicyRequest',
      response: { 200: 'Policy' },
      detail: {
        tags: ['nodeTemplates'],
        description:
          'Sets the access control policy on the specified resource. Replaces any existing policy.',
        operationId: 'compute.nodeTemplates.setIamPolicy',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/regions/:region/nodeTemplates/:nodeTemplate/testIamPermissions',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeNodeTemplatesTestIamPermissionsParams,
      query: ProjectsModel.computeNodeTemplatesTestIamPermissionsQuery,
      body: 'TestPermissionsRequest',
      response: { 200: 'TestPermissionsResponse' },
      detail: {
        tags: ['nodeTemplates'],
        description: 'Returns permissions that a caller has on the specified resource.',
        operationId: 'compute.nodeTemplates.testIamPermissions',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .get('/projects/:project/regions/:region/notificationEndpoints', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeRegionNotificationEndpointsListParams,
    query: ProjectsModel.computeRegionNotificationEndpointsListQuery,
    response: { 200: 'NotificationEndpointList' },
    detail: {
      tags: ['regionNotificationEndpoints'],
      description: 'Lists the NotificationEndpoints for a project in the given region.',
      operationId: 'compute.regionNotificationEndpoints.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .post(
    '/projects/:project/regions/:region/notificationEndpoints',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionNotificationEndpointsInsertParams,
      query: ProjectsModel.computeRegionNotificationEndpointsInsertQuery,
      body: 'NotificationEndpoint',
      response: { 200: 'Operation' },
      detail: {
        tags: ['regionNotificationEndpoints'],
        description:
          'Create a NotificationEndpoint in the specified project in the given region using the parameters that are included in the request.',
        operationId: 'compute.regionNotificationEndpoints.insert',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .get(
    '/projects/:project/regions/:region/notificationEndpoints/:notificationEndpoint',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionNotificationEndpointsGetParams,
      query: ProjectsModel.computeRegionNotificationEndpointsGetQuery,
      response: { 200: 'NotificationEndpoint' },
      detail: {
        tags: ['regionNotificationEndpoints'],
        description: 'Returns the specified NotificationEndpoint resource in the given region.',
        operationId: 'compute.regionNotificationEndpoints.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .delete(
    '/projects/:project/regions/:region/notificationEndpoints/:notificationEndpoint',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionNotificationEndpointsDeleteParams,
      query: ProjectsModel.computeRegionNotificationEndpointsDeleteQuery,
      response: { 200: 'Operation' },
      detail: {
        tags: ['regionNotificationEndpoints'],
        description: 'Deletes the specified NotificationEndpoint in the given region',
        operationId: 'compute.regionNotificationEndpoints.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .get('/projects/:project/regions/:region/operations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeRegionOperationsListParams,
    query: ProjectsModel.computeRegionOperationsListQuery,
    response: { 200: 'OperationList' },
    detail: {
      tags: ['regionOperations'],
      description: 'Retrieves a list of Operation resources contained within the specified region.',
      operationId: 'compute.regionOperations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .get('/projects/:project/regions/:region/operations/:operation', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeRegionOperationsGetParams,
    query: ProjectsModel.computeRegionOperationsGetQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['regionOperations'],
      description: 'Retrieves the specified region-specific Operations resource.',
      operationId: 'compute.regionOperations.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .delete('/projects/:project/regions/:region/operations/:operation', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeRegionOperationsDeleteParams,
    query: ProjectsModel.computeRegionOperationsDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['regionOperations'],
      description: 'Deletes the specified region-specific Operations resource.',
      operationId: 'compute.regionOperations.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .post(
    '/projects/:project/regions/:region/operations/:operation/wait',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionOperationsWaitParams,
      query: ProjectsModel.computeRegionOperationsWaitQuery,
      response: { 200: 'Operation' },
      detail: {
        tags: ['regionOperations'],
        description:
          'Waits for the specified Operation resource to return as `DONE` or for the request to approach the 2 minute deadline, and retrieves the specified Operation resource. This method differs from the `GET` method in that it waits for no more than the default deadline (2 minutes) and then returns the current state of the operation, which might be `DONE` or still in progress. This method is called on a best-effort basis. Specifically: - In uncommon cases, when the server is overloaded, the request might return before the default deadline is reached, or might return after zero seconds. - If the default deadline is reached, there is no guarantee that the operation is actually done when the method returns. Be prepared to retry if the operation is not `DONE`. ',
        operationId: 'compute.regionOperations.wait',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .get('/projects/:project/regions/:region/packetMirrorings', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computePacketMirroringsListParams,
    query: ProjectsModel.computePacketMirroringsListQuery,
    response: { 200: 'PacketMirroringList' },
    detail: {
      tags: ['packetMirrorings'],
      description:
        'Retrieves a list of PacketMirroring resources available to the specified project and region.',
      operationId: 'compute.packetMirrorings.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .post('/projects/:project/regions/:region/packetMirrorings', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computePacketMirroringsInsertParams,
    query: ProjectsModel.computePacketMirroringsInsertQuery,
    body: 'PacketMirroring',
    response: { 200: 'Operation' },
    detail: {
      tags: ['packetMirrorings'],
      description:
        'Creates a PacketMirroring resource in the specified project and region using the data included in the request.',
      operationId: 'compute.packetMirrorings.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .get(
    '/projects/:project/regions/:region/packetMirrorings/:packetMirroring',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computePacketMirroringsGetParams,
      query: ProjectsModel.computePacketMirroringsGetQuery,
      response: { 200: 'PacketMirroring' },
      detail: {
        tags: ['packetMirrorings'],
        description: 'Returns the specified PacketMirroring resource.',
        operationId: 'compute.packetMirrorings.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .delete(
    '/projects/:project/regions/:region/packetMirrorings/:packetMirroring',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computePacketMirroringsDeleteParams,
      query: ProjectsModel.computePacketMirroringsDeleteQuery,
      response: { 200: 'Operation' },
      detail: {
        tags: ['packetMirrorings'],
        description: 'Deletes the specified PacketMirroring resource.',
        operationId: 'compute.packetMirrorings.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .patch(
    '/projects/:project/regions/:region/packetMirrorings/:packetMirroring',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computePacketMirroringsPatchParams,
      query: ProjectsModel.computePacketMirroringsPatchQuery,
      body: 'PacketMirroring',
      response: { 200: 'Operation' },
      detail: {
        tags: ['packetMirrorings'],
        description:
          'Patches the specified PacketMirroring resource with the data included in the request. This method supports PATCH semantics and uses JSON merge patch format and processing rules.',
        operationId: 'compute.packetMirrorings.patch',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/regions/:region/packetMirrorings/:packetMirroring/testIamPermissions',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computePacketMirroringsTestIamPermissionsParams,
      query: ProjectsModel.computePacketMirroringsTestIamPermissionsQuery,
      body: 'TestPermissionsRequest',
      response: { 200: 'TestPermissionsResponse' },
      detail: {
        tags: ['packetMirrorings'],
        description: 'Returns permissions that a caller has on the specified resource.',
        operationId: 'compute.packetMirrorings.testIamPermissions',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .get('/projects/:project/regions/:region/publicDelegatedPrefixes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computePublicDelegatedPrefixesListParams,
    query: ProjectsModel.computePublicDelegatedPrefixesListQuery,
    response: { 200: 'PublicDelegatedPrefixList' },
    detail: {
      tags: ['publicDelegatedPrefixes'],
      description: 'Lists the PublicDelegatedPrefixes for a project in the given region.',
      operationId: 'compute.publicDelegatedPrefixes.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .post(
    '/projects/:project/regions/:region/publicDelegatedPrefixes',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computePublicDelegatedPrefixesInsertParams,
      query: ProjectsModel.computePublicDelegatedPrefixesInsertQuery,
      body: 'PublicDelegatedPrefix',
      response: { 200: 'Operation' },
      detail: {
        tags: ['publicDelegatedPrefixes'],
        description:
          'Creates a PublicDelegatedPrefix in the specified project in the given region using the parameters that are included in the request.',
        operationId: 'compute.publicDelegatedPrefixes.insert',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .get(
    '/projects/:project/regions/:region/publicDelegatedPrefixes/:publicDelegatedPrefix',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computePublicDelegatedPrefixesGetParams,
      query: ProjectsModel.computePublicDelegatedPrefixesGetQuery,
      response: { 200: 'PublicDelegatedPrefix' },
      detail: {
        tags: ['publicDelegatedPrefixes'],
        description: 'Returns the specified PublicDelegatedPrefix resource in the given region.',
        operationId: 'compute.publicDelegatedPrefixes.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .delete(
    '/projects/:project/regions/:region/publicDelegatedPrefixes/:publicDelegatedPrefix',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computePublicDelegatedPrefixesDeleteParams,
      query: ProjectsModel.computePublicDelegatedPrefixesDeleteQuery,
      response: { 200: 'Operation' },
      detail: {
        tags: ['publicDelegatedPrefixes'],
        description: 'Deletes the specified PublicDelegatedPrefix in the given region.',
        operationId: 'compute.publicDelegatedPrefixes.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .patch(
    '/projects/:project/regions/:region/publicDelegatedPrefixes/:publicDelegatedPrefix',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computePublicDelegatedPrefixesPatchParams,
      query: ProjectsModel.computePublicDelegatedPrefixesPatchQuery,
      body: 'PublicDelegatedPrefix',
      response: { 200: 'Operation' },
      detail: {
        tags: ['publicDelegatedPrefixes'],
        description:
          'Patches the specified PublicDelegatedPrefix resource with the data included in the request. This method supports PATCH semantics and uses JSON merge patch format and processing rules.',
        operationId: 'compute.publicDelegatedPrefixes.patch',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/regions/:region/publicDelegatedPrefixes/:publicDelegatedPrefix/announce',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computePublicDelegatedPrefixesAnnounceParams,
      query: ProjectsModel.computePublicDelegatedPrefixesAnnounceQuery,
      response: { 200: 'Operation' },
      detail: {
        tags: ['publicDelegatedPrefixes'],
        description: 'Announces the specified PublicDelegatedPrefix in the given region.',
        operationId: 'compute.publicDelegatedPrefixes.announce',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/regions/:region/publicDelegatedPrefixes/:publicDelegatedPrefix/withdraw',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computePublicDelegatedPrefixesWithdrawParams,
      query: ProjectsModel.computePublicDelegatedPrefixesWithdrawQuery,
      response: { 200: 'Operation' },
      detail: {
        tags: ['publicDelegatedPrefixes'],
        description: 'Withdraws the specified PublicDelegatedPrefix in the given region.',
        operationId: 'compute.publicDelegatedPrefixes.withdraw',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .get('/projects/:project/regions/:region/resourcePolicies', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeResourcePoliciesListParams,
    query: ProjectsModel.computeResourcePoliciesListQuery,
    response: { 200: 'ResourcePolicyList' },
    detail: {
      tags: ['resourcePolicies'],
      description:
        'A list all the resource policies that have been configured for the specified project in specified region.',
      operationId: 'compute.resourcePolicies.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .post('/projects/:project/regions/:region/resourcePolicies', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeResourcePoliciesInsertParams,
    query: ProjectsModel.computeResourcePoliciesInsertQuery,
    body: 'ResourcePolicy',
    response: { 200: 'Operation' },
    detail: {
      tags: ['resourcePolicies'],
      description: 'Creates a new resource policy.',
      operationId: 'compute.resourcePolicies.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .get(
    '/projects/:project/regions/:region/resourcePolicies/:resourcePolicy',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeResourcePoliciesGetParams,
      query: ProjectsModel.computeResourcePoliciesGetQuery,
      response: { 200: 'ResourcePolicy' },
      detail: {
        tags: ['resourcePolicies'],
        description: 'Retrieves all information of the specified resource policy.',
        operationId: 'compute.resourcePolicies.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .delete(
    '/projects/:project/regions/:region/resourcePolicies/:resourcePolicy',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeResourcePoliciesDeleteParams,
      query: ProjectsModel.computeResourcePoliciesDeleteQuery,
      response: { 200: 'Operation' },
      detail: {
        tags: ['resourcePolicies'],
        description: 'Deletes the specified resource policy.',
        operationId: 'compute.resourcePolicies.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .patch(
    '/projects/:project/regions/:region/resourcePolicies/:resourcePolicy',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeResourcePoliciesPatchParams,
      query: ProjectsModel.computeResourcePoliciesPatchQuery,
      body: 'ResourcePolicy',
      response: { 200: 'Operation' },
      detail: {
        tags: ['resourcePolicies'],
        description: 'Modify the specified resource policy.',
        operationId: 'compute.resourcePolicies.patch',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .get(
    '/projects/:project/regions/:region/resourcePolicies/:resourcePolicy/getIamPolicy',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeResourcePoliciesGetIamPolicyParams,
      query: ProjectsModel.computeResourcePoliciesGetIamPolicyQuery,
      response: { 200: 'Policy' },
      detail: {
        tags: ['resourcePolicies'],
        description:
          'Gets the access control policy for a resource. May be empty if no such policy or resource exists.',
        operationId: 'compute.resourcePolicies.getIamPolicy',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/regions/:region/resourcePolicies/:resourcePolicy/setIamPolicy',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeResourcePoliciesSetIamPolicyParams,
      query: ProjectsModel.computeResourcePoliciesSetIamPolicyQuery,
      body: 'RegionSetPolicyRequest',
      response: { 200: 'Policy' },
      detail: {
        tags: ['resourcePolicies'],
        description:
          'Sets the access control policy on the specified resource. Replaces any existing policy.',
        operationId: 'compute.resourcePolicies.setIamPolicy',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/regions/:region/resourcePolicies/:resourcePolicy/testIamPermissions',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeResourcePoliciesTestIamPermissionsParams,
      query: ProjectsModel.computeResourcePoliciesTestIamPermissionsQuery,
      body: 'TestPermissionsRequest',
      response: { 200: 'TestPermissionsResponse' },
      detail: {
        tags: ['resourcePolicies'],
        description: 'Returns permissions that a caller has on the specified resource.',
        operationId: 'compute.resourcePolicies.testIamPermissions',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .get('/projects/:project/regions/:region/routers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeRoutersListParams,
    query: ProjectsModel.computeRoutersListQuery,
    response: { 200: 'RouterList' },
    detail: {
      tags: ['routers'],
      description: 'Retrieves a list of Router resources available to the specified project.',
      operationId: 'compute.routers.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .post('/projects/:project/regions/:region/routers', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeRoutersInsertParams,
    query: ProjectsModel.computeRoutersInsertQuery,
    body: 'Router',
    response: { 200: 'Operation' },
    detail: {
      tags: ['routers'],
      description:
        'Creates a Router resource in the specified project and region using the data included in the request.',
      operationId: 'compute.routers.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .get('/projects/:project/regions/:region/routers/:router', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeRoutersGetParams,
    query: ProjectsModel.computeRoutersGetQuery,
    response: { 200: 'Router' },
    detail: {
      tags: ['routers'],
      description: 'Returns the specified Router resource.',
      operationId: 'compute.routers.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .put('/projects/:project/regions/:region/routers/:router', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeRoutersUpdateParams,
    query: ProjectsModel.computeRoutersUpdateQuery,
    body: 'Router',
    response: { 200: 'Operation' },
    detail: {
      tags: ['routers'],
      description:
        'Updates the specified Router resource with the data included in the request. This method conforms to PUT semantics, which requests that the state of the target resource be created or replaced with the state defined by the representation enclosed in the request message payload.',
      operationId: 'compute.routers.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .delete('/projects/:project/regions/:region/routers/:router', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeRoutersDeleteParams,
    query: ProjectsModel.computeRoutersDeleteQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['routers'],
      description: 'Deletes the specified Router resource.',
      operationId: 'compute.routers.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .patch('/projects/:project/regions/:region/routers/:router', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeRoutersPatchParams,
    query: ProjectsModel.computeRoutersPatchQuery,
    body: 'Router',
    response: { 200: 'Operation' },
    detail: {
      tags: ['routers'],
      description:
        'Patches the specified Router resource with the data included in the request. This method supports PATCH semantics and uses JSON merge patch format and processing rules.',
      operationId: 'compute.routers.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .get(
    '/projects/:project/regions/:region/routers/:router/getNatIpInfo',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRoutersGetNatIpInfoParams,
      query: ProjectsModel.computeRoutersGetNatIpInfoQuery,
      response: { 200: 'NatIpInfoResponse' },
      detail: {
        tags: ['routers'],
        description: 'Retrieves runtime NAT IP information.',
        operationId: 'compute.routers.getNatIpInfo',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .get(
    '/projects/:project/regions/:region/routers/:router/getNatMappingInfo',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRoutersGetNatMappingInfoParams,
      query: ProjectsModel.computeRoutersGetNatMappingInfoQuery,
      response: { 200: 'VmEndpointNatMappingsList' },
      detail: {
        tags: ['routers'],
        description: 'Retrieves runtime Nat mapping information of VM endpoints.',
        operationId: 'compute.routers.getNatMappingInfo',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .get(
    '/projects/:project/regions/:region/routers/:router/getRouterStatus',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRoutersGetRouterStatusParams,
      query: ProjectsModel.computeRoutersGetRouterStatusQuery,
      response: { 200: 'RouterStatusResponse' },
      detail: {
        tags: ['routers'],
        description: 'Retrieves runtime information of the specified router.',
        operationId: 'compute.routers.getRouterStatus',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/regions/:region/routers/:router/preview',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRoutersPreviewParams,
      query: ProjectsModel.computeRoutersPreviewQuery,
      body: 'Router',
      response: { 200: 'RoutersPreviewResponse' },
      detail: {
        tags: ['routers'],
        description:
          'Preview fields auto-generated during router create and update operations. Calling this method does NOT create or update the router.',
        operationId: 'compute.routers.preview',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .get('/projects/:project/regions/:region/securityPolicies', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeRegionSecurityPoliciesListParams,
    query: ProjectsModel.computeRegionSecurityPoliciesListQuery,
    response: { 200: 'SecurityPolicyList' },
    detail: {
      tags: ['regionSecurityPolicies'],
      description:
        'List all the policies that have been configured for the specified project and region.',
      operationId: 'compute.regionSecurityPolicies.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .post('/projects/:project/regions/:region/securityPolicies', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeRegionSecurityPoliciesInsertParams,
    query: ProjectsModel.computeRegionSecurityPoliciesInsertQuery,
    body: 'SecurityPolicy',
    response: { 200: 'Operation' },
    detail: {
      tags: ['regionSecurityPolicies'],
      description:
        'Creates a new policy in the specified project using the data included in the request.',
      operationId: 'compute.regionSecurityPolicies.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .get(
    '/projects/:project/regions/:region/securityPolicies/:securityPolicy',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionSecurityPoliciesGetParams,
      query: ProjectsModel.computeRegionSecurityPoliciesGetQuery,
      response: { 200: 'SecurityPolicy' },
      detail: {
        tags: ['regionSecurityPolicies'],
        description: 'List all of the ordered rules present in a single specified policy.',
        operationId: 'compute.regionSecurityPolicies.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .delete(
    '/projects/:project/regions/:region/securityPolicies/:securityPolicy',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionSecurityPoliciesDeleteParams,
      query: ProjectsModel.computeRegionSecurityPoliciesDeleteQuery,
      response: { 200: 'Operation' },
      detail: {
        tags: ['regionSecurityPolicies'],
        description: 'Deletes the specified policy.',
        operationId: 'compute.regionSecurityPolicies.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .patch(
    '/projects/:project/regions/:region/securityPolicies/:securityPolicy',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionSecurityPoliciesPatchParams,
      query: ProjectsModel.computeRegionSecurityPoliciesPatchQuery,
      body: 'SecurityPolicy',
      response: { 200: 'Operation' },
      detail: {
        tags: ['regionSecurityPolicies'],
        description:
          'Patches the specified policy with the data included in the request. To clear fields in the policy, leave the fields empty and specify them in the updateMask. This cannot be used to be update the rules in the policy. Please use the per rule methods like addRule, patchRule, and removeRule instead.',
        operationId: 'compute.regionSecurityPolicies.patch',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/regions/:region/securityPolicies/:securityPolicy/addRule',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionSecurityPoliciesAddRuleParams,
      query: ProjectsModel.computeRegionSecurityPoliciesAddRuleQuery,
      body: 'SecurityPolicyRule',
      response: { 200: 'Operation' },
      detail: {
        tags: ['regionSecurityPolicies'],
        description: 'Inserts a rule into a security policy.',
        operationId: 'compute.regionSecurityPolicies.addRule',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .get(
    '/projects/:project/regions/:region/securityPolicies/:securityPolicy/getRule',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionSecurityPoliciesGetRuleParams,
      query: ProjectsModel.computeRegionSecurityPoliciesGetRuleQuery,
      response: { 200: 'SecurityPolicyRule' },
      detail: {
        tags: ['regionSecurityPolicies'],
        description: 'Gets a rule at the specified priority.',
        operationId: 'compute.regionSecurityPolicies.getRule',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/regions/:region/securityPolicies/:securityPolicy/patchRule',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionSecurityPoliciesPatchRuleParams,
      query: ProjectsModel.computeRegionSecurityPoliciesPatchRuleQuery,
      body: 'SecurityPolicyRule',
      response: { 200: 'Operation' },
      detail: {
        tags: ['regionSecurityPolicies'],
        description:
          'Patches a rule at the specified priority. To clear fields in the rule, leave the fields empty and specify them in the updateMask.',
        operationId: 'compute.regionSecurityPolicies.patchRule',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/regions/:region/securityPolicies/:securityPolicy/removeRule',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionSecurityPoliciesRemoveRuleParams,
      query: ProjectsModel.computeRegionSecurityPoliciesRemoveRuleQuery,
      response: { 200: 'Operation' },
      detail: {
        tags: ['regionSecurityPolicies'],
        description: 'Deletes a rule at the specified priority.',
        operationId: 'compute.regionSecurityPolicies.removeRule',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .get('/projects/:project/regions/:region/serviceAttachments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeServiceAttachmentsListParams,
    query: ProjectsModel.computeServiceAttachmentsListQuery,
    response: { 200: 'ServiceAttachmentList' },
    detail: {
      tags: ['serviceAttachments'],
      description: 'Lists the ServiceAttachments for a project in the given scope.',
      operationId: 'compute.serviceAttachments.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .post('/projects/:project/regions/:region/serviceAttachments', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeServiceAttachmentsInsertParams,
    query: ProjectsModel.computeServiceAttachmentsInsertQuery,
    body: 'ServiceAttachment',
    response: { 200: 'Operation' },
    detail: {
      tags: ['serviceAttachments'],
      description:
        'Creates a ServiceAttachment in the specified project in the given scope using the parameters that are included in the request.',
      operationId: 'compute.serviceAttachments.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .get(
    '/projects/:project/regions/:region/serviceAttachments/:serviceAttachment/getIamPolicy',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeServiceAttachmentsGetIamPolicyParams,
      query: ProjectsModel.computeServiceAttachmentsGetIamPolicyQuery,
      response: { 200: 'Policy' },
      detail: {
        tags: ['serviceAttachments'],
        description:
          'Gets the access control policy for a resource. May be empty if no such policy or resource exists.',
        operationId: 'compute.serviceAttachments.getIamPolicy',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/regions/:region/serviceAttachments/:serviceAttachment/setIamPolicy',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeServiceAttachmentsSetIamPolicyParams,
      query: ProjectsModel.computeServiceAttachmentsSetIamPolicyQuery,
      body: 'RegionSetPolicyRequest',
      response: { 200: 'Policy' },
      detail: {
        tags: ['serviceAttachments'],
        description:
          'Sets the access control policy on the specified resource. Replaces any existing policy.',
        operationId: 'compute.serviceAttachments.setIamPolicy',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/regions/:region/serviceAttachments/:serviceAttachment/testIamPermissions',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeServiceAttachmentsTestIamPermissionsParams,
      query: ProjectsModel.computeServiceAttachmentsTestIamPermissionsQuery,
      body: 'TestPermissionsRequest',
      response: { 200: 'TestPermissionsResponse' },
      detail: {
        tags: ['serviceAttachments'],
        description: 'Returns permissions that a caller has on the specified resource.',
        operationId: 'compute.serviceAttachments.testIamPermissions',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .get(
    '/projects/:project/regions/:region/serviceAttachments/:serviceAttachment',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeServiceAttachmentsGetParams,
      query: ProjectsModel.computeServiceAttachmentsGetQuery,
      response: { 200: 'ServiceAttachment' },
      detail: {
        tags: ['serviceAttachments'],
        description: 'Returns the specified ServiceAttachment resource in the given scope.',
        operationId: 'compute.serviceAttachments.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .delete(
    '/projects/:project/regions/:region/serviceAttachments/:serviceAttachment',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeServiceAttachmentsDeleteParams,
      query: ProjectsModel.computeServiceAttachmentsDeleteQuery,
      response: { 200: 'Operation' },
      detail: {
        tags: ['serviceAttachments'],
        description: 'Deletes the specified ServiceAttachment in the given scope',
        operationId: 'compute.serviceAttachments.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .patch(
    '/projects/:project/regions/:region/serviceAttachments/:serviceAttachment',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeServiceAttachmentsPatchParams,
      query: ProjectsModel.computeServiceAttachmentsPatchQuery,
      body: 'ServiceAttachment',
      response: { 200: 'Operation' },
      detail: {
        tags: ['serviceAttachments'],
        description:
          'Patches the specified ServiceAttachment resource with the data included in the request. This method supports PATCH semantics and uses JSON merge patch format and processing rules.',
        operationId: 'compute.serviceAttachments.patch',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .get('/projects/:project/regions/:region/sslCertificates', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeRegionSslCertificatesListParams,
    query: ProjectsModel.computeRegionSslCertificatesListQuery,
    response: { 200: 'SslCertificateList' },
    detail: {
      tags: ['regionSslCertificates'],
      description:
        'Retrieves the list of SslCertificate resources available to the specified project in the specified region.',
      operationId: 'compute.regionSslCertificates.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .post('/projects/:project/regions/:region/sslCertificates', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeRegionSslCertificatesInsertParams,
    query: ProjectsModel.computeRegionSslCertificatesInsertQuery,
    body: 'SslCertificate',
    response: { 200: 'Operation' },
    detail: {
      tags: ['regionSslCertificates'],
      description:
        'Creates a SslCertificate resource in the specified project and region using the data included in the request',
      operationId: 'compute.regionSslCertificates.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .get(
    '/projects/:project/regions/:region/sslCertificates/:sslCertificate',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionSslCertificatesGetParams,
      query: ProjectsModel.computeRegionSslCertificatesGetQuery,
      response: { 200: 'SslCertificate' },
      detail: {
        tags: ['regionSslCertificates'],
        description:
          'Returns the specified SslCertificate resource in the specified region. Get a list of available SSL certificates by making a list() request.',
        operationId: 'compute.regionSslCertificates.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .delete(
    '/projects/:project/regions/:region/sslCertificates/:sslCertificate',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionSslCertificatesDeleteParams,
      query: ProjectsModel.computeRegionSslCertificatesDeleteQuery,
      response: { 200: 'Operation' },
      detail: {
        tags: ['regionSslCertificates'],
        description: 'Deletes the specified SslCertificate resource in the region.',
        operationId: 'compute.regionSslCertificates.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .get('/projects/:project/regions/:region/sslPolicies', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeRegionSslPoliciesListParams,
    query: ProjectsModel.computeRegionSslPoliciesListQuery,
    response: { 200: 'SslPoliciesList' },
    detail: {
      tags: ['regionSslPolicies'],
      description:
        'Lists all the SSL policies that have been configured for the specified project and region.',
      operationId: 'compute.regionSslPolicies.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .post('/projects/:project/regions/:region/sslPolicies', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeRegionSslPoliciesInsertParams,
    query: ProjectsModel.computeRegionSslPoliciesInsertQuery,
    body: 'SslPolicy',
    response: { 200: 'Operation' },
    detail: {
      tags: ['regionSslPolicies'],
      description:
        'Creates a new policy in the specified project and region using the data included in the request.',
      operationId: 'compute.regionSslPolicies.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .get(
    '/projects/:project/regions/:region/sslPolicies/listAvailableFeatures',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionSslPoliciesListAvailableFeaturesParams,
      query: ProjectsModel.computeRegionSslPoliciesListAvailableFeaturesQuery,
      response: { 200: 'SslPoliciesListAvailableFeaturesResponse' },
      detail: {
        tags: ['regionSslPolicies'],
        description:
          'Lists all features that can be specified in the SSL policy when using custom profile.',
        operationId: 'compute.regionSslPolicies.listAvailableFeatures',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .get('/projects/:project/regions/:region/sslPolicies/:sslPolicy', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeRegionSslPoliciesGetParams,
    query: ProjectsModel.computeRegionSslPoliciesGetQuery,
    response: { 200: 'SslPolicy' },
    detail: {
      tags: ['regionSslPolicies'],
      description: 'Lists all of the ordered rules present in a single specified policy.',
      operationId: 'compute.regionSslPolicies.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .delete('/projects/:project/regions/:region/sslPolicies/:sslPolicy', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeRegionSslPoliciesDeleteParams,
    query: ProjectsModel.computeRegionSslPoliciesDeleteQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['regionSslPolicies'],
      description:
        'Deletes the specified SSL policy. The SSL policy resource can be deleted only if it is not in use by any TargetHttpsProxy or TargetSslProxy resources.',
      operationId: 'compute.regionSslPolicies.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .patch(
    '/projects/:project/regions/:region/sslPolicies/:sslPolicy',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionSslPoliciesPatchParams,
      query: ProjectsModel.computeRegionSslPoliciesPatchQuery,
      body: 'SslPolicy',
      response: { 200: 'Operation' },
      detail: {
        tags: ['regionSslPolicies'],
        description: 'Patches the specified SSL policy with the data included in the request.',
        operationId: 'compute.regionSslPolicies.patch',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .get('/projects/:project/regions/:region/subnetworks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeSubnetworksListParams,
    query: ProjectsModel.computeSubnetworksListQuery,
    response: { 200: 'SubnetworkList' },
    detail: {
      tags: ['subnetworks'],
      description: 'Retrieves a list of subnetworks available to the specified project.',
      operationId: 'compute.subnetworks.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .post('/projects/:project/regions/:region/subnetworks', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeSubnetworksInsertParams,
    query: ProjectsModel.computeSubnetworksInsertQuery,
    body: 'Subnetwork',
    response: { 200: 'Operation' },
    detail: {
      tags: ['subnetworks'],
      description:
        'Creates a subnetwork in the specified project using the data included in the request.',
      operationId: 'compute.subnetworks.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .get(
    '/projects/:project/regions/:region/subnetworks/:subnetwork/getIamPolicy',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeSubnetworksGetIamPolicyParams,
      query: ProjectsModel.computeSubnetworksGetIamPolicyQuery,
      response: { 200: 'Policy' },
      detail: {
        tags: ['subnetworks'],
        description:
          'Gets the access control policy for a resource. May be empty if no such policy or resource exists.',
        operationId: 'compute.subnetworks.getIamPolicy',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/regions/:region/subnetworks/:subnetwork/setIamPolicy',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeSubnetworksSetIamPolicyParams,
      query: ProjectsModel.computeSubnetworksSetIamPolicyQuery,
      body: 'RegionSetPolicyRequest',
      response: { 200: 'Policy' },
      detail: {
        tags: ['subnetworks'],
        description:
          'Sets the access control policy on the specified resource. Replaces any existing policy.',
        operationId: 'compute.subnetworks.setIamPolicy',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/regions/:region/subnetworks/:subnetwork/testIamPermissions',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeSubnetworksTestIamPermissionsParams,
      query: ProjectsModel.computeSubnetworksTestIamPermissionsQuery,
      body: 'TestPermissionsRequest',
      response: { 200: 'TestPermissionsResponse' },
      detail: {
        tags: ['subnetworks'],
        description: 'Returns permissions that a caller has on the specified resource.',
        operationId: 'compute.subnetworks.testIamPermissions',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .get('/projects/:project/regions/:region/subnetworks/:subnetwork', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeSubnetworksGetParams,
    query: ProjectsModel.computeSubnetworksGetQuery,
    response: { 200: 'Subnetwork' },
    detail: {
      tags: ['subnetworks'],
      description: 'Returns the specified subnetwork.',
      operationId: 'compute.subnetworks.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .delete('/projects/:project/regions/:region/subnetworks/:subnetwork', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeSubnetworksDeleteParams,
    query: ProjectsModel.computeSubnetworksDeleteQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['subnetworks'],
      description: 'Deletes the specified subnetwork.',
      operationId: 'compute.subnetworks.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .patch(
    '/projects/:project/regions/:region/subnetworks/:subnetwork',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeSubnetworksPatchParams,
      query: ProjectsModel.computeSubnetworksPatchQuery,
      body: 'Subnetwork',
      response: { 200: 'Operation' },
      detail: {
        tags: ['subnetworks'],
        description:
          'Patches the specified subnetwork with the data included in the request. Only certain fields can be updated with a patch request as indicated in the field descriptions. You must specify the current fingerprint of the subnetwork resource being patched.',
        operationId: 'compute.subnetworks.patch',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/regions/:region/subnetworks/:subnetwork/expandIpCidrRange',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeSubnetworksExpandIpCidrRangeParams,
      query: ProjectsModel.computeSubnetworksExpandIpCidrRangeQuery,
      body: 'SubnetworksExpandIpCidrRangeRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['subnetworks'],
        description: 'Expands the IP CIDR range of the subnetwork to a specified value.',
        operationId: 'compute.subnetworks.expandIpCidrRange',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/regions/:region/subnetworks/:subnetwork/setPrivateIpGoogleAccess',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeSubnetworksSetPrivateIpGoogleAccessParams,
      query: ProjectsModel.computeSubnetworksSetPrivateIpGoogleAccessQuery,
      body: 'SubnetworksSetPrivateIpGoogleAccessRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['subnetworks'],
        description:
          'Set whether VMs in this subnet can access Google services without assigning external IP addresses through Private Google Access.',
        operationId: 'compute.subnetworks.setPrivateIpGoogleAccess',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .get('/projects/:project/regions/:region/targetHttpProxies', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeRegionTargetHttpProxiesListParams,
    query: ProjectsModel.computeRegionTargetHttpProxiesListQuery,
    response: { 200: 'TargetHttpProxyList' },
    detail: {
      tags: ['regionTargetHttpProxies'],
      description:
        'Retrieves the list of TargetHttpProxy resources available to the specified project in the specified region.',
      operationId: 'compute.regionTargetHttpProxies.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .post('/projects/:project/regions/:region/targetHttpProxies', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeRegionTargetHttpProxiesInsertParams,
    query: ProjectsModel.computeRegionTargetHttpProxiesInsertQuery,
    body: 'TargetHttpProxy',
    response: { 200: 'Operation' },
    detail: {
      tags: ['regionTargetHttpProxies'],
      description:
        'Creates a TargetHttpProxy resource in the specified project and region using the data included in the request.',
      operationId: 'compute.regionTargetHttpProxies.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .get(
    '/projects/:project/regions/:region/targetHttpProxies/:targetHttpProxy',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionTargetHttpProxiesGetParams,
      query: ProjectsModel.computeRegionTargetHttpProxiesGetQuery,
      response: { 200: 'TargetHttpProxy' },
      detail: {
        tags: ['regionTargetHttpProxies'],
        description: 'Returns the specified TargetHttpProxy resource in the specified region.',
        operationId: 'compute.regionTargetHttpProxies.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .delete(
    '/projects/:project/regions/:region/targetHttpProxies/:targetHttpProxy',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionTargetHttpProxiesDeleteParams,
      query: ProjectsModel.computeRegionTargetHttpProxiesDeleteQuery,
      response: { 200: 'Operation' },
      detail: {
        tags: ['regionTargetHttpProxies'],
        description: 'Deletes the specified TargetHttpProxy resource.',
        operationId: 'compute.regionTargetHttpProxies.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/regions/:region/targetHttpProxies/:targetHttpProxy/setUrlMap',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionTargetHttpProxiesSetUrlMapParams,
      query: ProjectsModel.computeRegionTargetHttpProxiesSetUrlMapQuery,
      body: 'UrlMapReference',
      response: { 200: 'Operation' },
      detail: {
        tags: ['regionTargetHttpProxies'],
        description: 'Changes the URL map for TargetHttpProxy.',
        operationId: 'compute.regionTargetHttpProxies.setUrlMap',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .get('/projects/:project/regions/:region/targetHttpsProxies', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeRegionTargetHttpsProxiesListParams,
    query: ProjectsModel.computeRegionTargetHttpsProxiesListQuery,
    response: { 200: 'TargetHttpsProxyList' },
    detail: {
      tags: ['regionTargetHttpsProxies'],
      description:
        'Retrieves the list of TargetHttpsProxy resources available to the specified project in the specified region.',
      operationId: 'compute.regionTargetHttpsProxies.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .post('/projects/:project/regions/:region/targetHttpsProxies', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeRegionTargetHttpsProxiesInsertParams,
    query: ProjectsModel.computeRegionTargetHttpsProxiesInsertQuery,
    body: 'TargetHttpsProxy',
    response: { 200: 'Operation' },
    detail: {
      tags: ['regionTargetHttpsProxies'],
      description:
        'Creates a TargetHttpsProxy resource in the specified project and region using the data included in the request.',
      operationId: 'compute.regionTargetHttpsProxies.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .get(
    '/projects/:project/regions/:region/targetHttpsProxies/:targetHttpsProxy',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionTargetHttpsProxiesGetParams,
      query: ProjectsModel.computeRegionTargetHttpsProxiesGetQuery,
      response: { 200: 'TargetHttpsProxy' },
      detail: {
        tags: ['regionTargetHttpsProxies'],
        description: 'Returns the specified TargetHttpsProxy resource in the specified region.',
        operationId: 'compute.regionTargetHttpsProxies.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .delete(
    '/projects/:project/regions/:region/targetHttpsProxies/:targetHttpsProxy',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionTargetHttpsProxiesDeleteParams,
      query: ProjectsModel.computeRegionTargetHttpsProxiesDeleteQuery,
      response: { 200: 'Operation' },
      detail: {
        tags: ['regionTargetHttpsProxies'],
        description: 'Deletes the specified TargetHttpsProxy resource.',
        operationId: 'compute.regionTargetHttpsProxies.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .patch(
    '/projects/:project/regions/:region/targetHttpsProxies/:targetHttpsProxy',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionTargetHttpsProxiesPatchParams,
      query: ProjectsModel.computeRegionTargetHttpsProxiesPatchQuery,
      body: 'TargetHttpsProxy',
      response: { 200: 'Operation' },
      detail: {
        tags: ['regionTargetHttpsProxies'],
        description:
          'Patches the specified regional TargetHttpsProxy resource with the data included in the request. This method supports PATCH semantics and uses JSON merge patch format and processing rules.',
        operationId: 'compute.regionTargetHttpsProxies.patch',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/regions/:region/targetHttpsProxies/:targetHttpsProxy/setSslCertificates',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionTargetHttpsProxiesSetSslCertificatesParams,
      query: ProjectsModel.computeRegionTargetHttpsProxiesSetSslCertificatesQuery,
      body: 'RegionTargetHttpsProxiesSetSslCertificatesRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['regionTargetHttpsProxies'],
        description: 'Replaces SslCertificates for TargetHttpsProxy.',
        operationId: 'compute.regionTargetHttpsProxies.setSslCertificates',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/regions/:region/targetHttpsProxies/:targetHttpsProxy/setUrlMap',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionTargetHttpsProxiesSetUrlMapParams,
      query: ProjectsModel.computeRegionTargetHttpsProxiesSetUrlMapQuery,
      body: 'UrlMapReference',
      response: { 200: 'Operation' },
      detail: {
        tags: ['regionTargetHttpsProxies'],
        description: 'Changes the URL map for TargetHttpsProxy.',
        operationId: 'compute.regionTargetHttpsProxies.setUrlMap',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .get('/projects/:project/regions/:region/targetPools', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeTargetPoolsListParams,
    query: ProjectsModel.computeTargetPoolsListQuery,
    response: { 200: 'TargetPoolList' },
    detail: {
      tags: ['targetPools'],
      description:
        'Retrieves a list of target pools available to the specified project and region.',
      operationId: 'compute.targetPools.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .post('/projects/:project/regions/:region/targetPools', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeTargetPoolsInsertParams,
    query: ProjectsModel.computeTargetPoolsInsertQuery,
    body: 'TargetPool',
    response: { 200: 'Operation' },
    detail: {
      tags: ['targetPools'],
      description:
        'Creates a target pool in the specified project and region using the data included in the request.',
      operationId: 'compute.targetPools.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .get('/projects/:project/regions/:region/targetPools/:targetPool', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeTargetPoolsGetParams,
    query: ProjectsModel.computeTargetPoolsGetQuery,
    response: { 200: 'TargetPool' },
    detail: {
      tags: ['targetPools'],
      description: 'Returns the specified target pool.',
      operationId: 'compute.targetPools.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .delete('/projects/:project/regions/:region/targetPools/:targetPool', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeTargetPoolsDeleteParams,
    query: ProjectsModel.computeTargetPoolsDeleteQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['targetPools'],
      description: 'Deletes the specified target pool.',
      operationId: 'compute.targetPools.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .post(
    '/projects/:project/regions/:region/targetPools/:targetPool/addHealthCheck',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeTargetPoolsAddHealthCheckParams,
      query: ProjectsModel.computeTargetPoolsAddHealthCheckQuery,
      body: 'TargetPoolsAddHealthCheckRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['targetPools'],
        description: 'Adds health check URLs to a target pool.',
        operationId: 'compute.targetPools.addHealthCheck',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/regions/:region/targetPools/:targetPool/addInstance',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeTargetPoolsAddInstanceParams,
      query: ProjectsModel.computeTargetPoolsAddInstanceQuery,
      body: 'TargetPoolsAddInstanceRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['targetPools'],
        description: 'Adds an instance to a target pool.',
        operationId: 'compute.targetPools.addInstance',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/regions/:region/targetPools/:targetPool/getHealth',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeTargetPoolsGetHealthParams,
      query: ProjectsModel.computeTargetPoolsGetHealthQuery,
      body: 'InstanceReference',
      response: { 200: 'TargetPoolInstanceHealth' },
      detail: {
        tags: ['targetPools'],
        description:
          'Gets the most recent health check results for each IP for the instance that is referenced by the given target pool.',
        operationId: 'compute.targetPools.getHealth',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/regions/:region/targetPools/:targetPool/removeHealthCheck',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeTargetPoolsRemoveHealthCheckParams,
      query: ProjectsModel.computeTargetPoolsRemoveHealthCheckQuery,
      body: 'TargetPoolsRemoveHealthCheckRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['targetPools'],
        description: 'Removes health check URL from a target pool.',
        operationId: 'compute.targetPools.removeHealthCheck',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/regions/:region/targetPools/:targetPool/removeInstance',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeTargetPoolsRemoveInstanceParams,
      query: ProjectsModel.computeTargetPoolsRemoveInstanceQuery,
      body: 'TargetPoolsRemoveInstanceRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['targetPools'],
        description: 'Removes instance URL from a target pool.',
        operationId: 'compute.targetPools.removeInstance',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/regions/:region/targetPools/:targetPool/setBackup',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeTargetPoolsSetBackupParams,
      query: ProjectsModel.computeTargetPoolsSetBackupQuery,
      body: 'TargetReference',
      response: { 200: 'Operation' },
      detail: {
        tags: ['targetPools'],
        description: "Changes a backup target pool's configurations.",
        operationId: 'compute.targetPools.setBackup',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/regions/:region/targetPools/:targetPool/setSecurityPolicy',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeTargetPoolsSetSecurityPolicyParams,
      query: ProjectsModel.computeTargetPoolsSetSecurityPolicyQuery,
      body: 'SecurityPolicyReference',
      response: { 200: 'Operation' },
      detail: {
        tags: ['targetPools'],
        description:
          'Sets the Google Cloud Armor security policy for the specified target pool. For more information, see Google Cloud Armor Overview',
        operationId: 'compute.targetPools.setSecurityPolicy',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .get('/projects/:project/regions/:region/targetTcpProxies', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeRegionTargetTcpProxiesListParams,
    query: ProjectsModel.computeRegionTargetTcpProxiesListQuery,
    response: { 200: 'TargetTcpProxyList' },
    detail: {
      tags: ['regionTargetTcpProxies'],
      description:
        'Retrieves a list of TargetTcpProxy resources available to the specified project in a given region.',
      operationId: 'compute.regionTargetTcpProxies.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .post('/projects/:project/regions/:region/targetTcpProxies', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeRegionTargetTcpProxiesInsertParams,
    query: ProjectsModel.computeRegionTargetTcpProxiesInsertQuery,
    body: 'TargetTcpProxy',
    response: { 200: 'Operation' },
    detail: {
      tags: ['regionTargetTcpProxies'],
      description:
        'Creates a TargetTcpProxy resource in the specified project and region using the data included in the request.',
      operationId: 'compute.regionTargetTcpProxies.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .get(
    '/projects/:project/regions/:region/targetTcpProxies/:targetTcpProxy',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionTargetTcpProxiesGetParams,
      query: ProjectsModel.computeRegionTargetTcpProxiesGetQuery,
      response: { 200: 'TargetTcpProxy' },
      detail: {
        tags: ['regionTargetTcpProxies'],
        description: 'Returns the specified TargetTcpProxy resource.',
        operationId: 'compute.regionTargetTcpProxies.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .delete(
    '/projects/:project/regions/:region/targetTcpProxies/:targetTcpProxy',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionTargetTcpProxiesDeleteParams,
      query: ProjectsModel.computeRegionTargetTcpProxiesDeleteQuery,
      response: { 200: 'Operation' },
      detail: {
        tags: ['regionTargetTcpProxies'],
        description: 'Deletes the specified TargetTcpProxy resource.',
        operationId: 'compute.regionTargetTcpProxies.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .get('/projects/:project/regions/:region/targetVpnGateways', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeTargetVpnGatewaysListParams,
    query: ProjectsModel.computeTargetVpnGatewaysListQuery,
    response: { 200: 'TargetVpnGatewayList' },
    detail: {
      tags: ['targetVpnGateways'],
      description:
        'Retrieves a list of target VPN gateways available to the specified project and region.',
      operationId: 'compute.targetVpnGateways.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .post('/projects/:project/regions/:region/targetVpnGateways', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeTargetVpnGatewaysInsertParams,
    query: ProjectsModel.computeTargetVpnGatewaysInsertQuery,
    body: 'TargetVpnGateway',
    response: { 200: 'Operation' },
    detail: {
      tags: ['targetVpnGateways'],
      description:
        'Creates a target VPN gateway in the specified project and region using the data included in the request.',
      operationId: 'compute.targetVpnGateways.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .post(
    '/projects/:project/regions/:region/targetVpnGateways/:targetVpnGateway/setLabels',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeTargetVpnGatewaysSetLabelsParams,
      query: ProjectsModel.computeTargetVpnGatewaysSetLabelsQuery,
      body: 'RegionSetLabelsRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['targetVpnGateways'],
        description:
          'Sets the labels on a TargetVpnGateway. To learn more about labels, read the Labeling Resources documentation.',
        operationId: 'compute.targetVpnGateways.setLabels',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .get(
    '/projects/:project/regions/:region/targetVpnGateways/:targetVpnGateway',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeTargetVpnGatewaysGetParams,
      query: ProjectsModel.computeTargetVpnGatewaysGetQuery,
      response: { 200: 'TargetVpnGateway' },
      detail: {
        tags: ['targetVpnGateways'],
        description: 'Returns the specified target VPN gateway.',
        operationId: 'compute.targetVpnGateways.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .delete(
    '/projects/:project/regions/:region/targetVpnGateways/:targetVpnGateway',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeTargetVpnGatewaysDeleteParams,
      query: ProjectsModel.computeTargetVpnGatewaysDeleteQuery,
      response: { 200: 'Operation' },
      detail: {
        tags: ['targetVpnGateways'],
        description: 'Deletes the specified target VPN gateway.',
        operationId: 'compute.targetVpnGateways.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .get('/projects/:project/regions/:region/urlMaps', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeRegionUrlMapsListParams,
    query: ProjectsModel.computeRegionUrlMapsListQuery,
    response: { 200: 'UrlMapList' },
    detail: {
      tags: ['regionUrlMaps'],
      description:
        'Retrieves the list of UrlMap resources available to the specified project in the specified region.',
      operationId: 'compute.regionUrlMaps.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .post('/projects/:project/regions/:region/urlMaps', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeRegionUrlMapsInsertParams,
    query: ProjectsModel.computeRegionUrlMapsInsertQuery,
    body: 'UrlMap',
    response: { 200: 'Operation' },
    detail: {
      tags: ['regionUrlMaps'],
      description:
        'Creates a UrlMap resource in the specified project using the data included in the request.',
      operationId: 'compute.regionUrlMaps.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .get('/projects/:project/regions/:region/urlMaps/:urlMap', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeRegionUrlMapsGetParams,
    query: ProjectsModel.computeRegionUrlMapsGetQuery,
    response: { 200: 'UrlMap' },
    detail: {
      tags: ['regionUrlMaps'],
      description: 'Returns the specified UrlMap resource.',
      operationId: 'compute.regionUrlMaps.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .put('/projects/:project/regions/:region/urlMaps/:urlMap', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeRegionUrlMapsUpdateParams,
    query: ProjectsModel.computeRegionUrlMapsUpdateQuery,
    body: 'UrlMap',
    response: { 200: 'Operation' },
    detail: {
      tags: ['regionUrlMaps'],
      description: 'Updates the specified UrlMap resource with the data included in the request.',
      operationId: 'compute.regionUrlMaps.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .delete('/projects/:project/regions/:region/urlMaps/:urlMap', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeRegionUrlMapsDeleteParams,
    query: ProjectsModel.computeRegionUrlMapsDeleteQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['regionUrlMaps'],
      description: 'Deletes the specified UrlMap resource.',
      operationId: 'compute.regionUrlMaps.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .patch('/projects/:project/regions/:region/urlMaps/:urlMap', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeRegionUrlMapsPatchParams,
    query: ProjectsModel.computeRegionUrlMapsPatchQuery,
    body: 'UrlMap',
    response: { 200: 'Operation' },
    detail: {
      tags: ['regionUrlMaps'],
      description:
        'Patches the specified UrlMap resource with the data included in the request. This method supports PATCH semantics and uses JSON merge patch format and processing rules.',
      operationId: 'compute.regionUrlMaps.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .post(
    '/projects/:project/regions/:region/urlMaps/:urlMap/validate',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeRegionUrlMapsValidateParams,
      query: ProjectsModel.computeRegionUrlMapsValidateQuery,
      body: 'RegionUrlMapsValidateRequest',
      response: { 200: 'UrlMapsValidateResponse' },
      detail: {
        tags: ['regionUrlMaps'],
        description:
          'Runs static validation for the UrlMap. In particular, the tests of the provided UrlMap will be run. Calling this method does NOT create the UrlMap.',
        operationId: 'compute.regionUrlMaps.validate',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .get('/projects/:project/regions/:region/vpnGateways', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeVpnGatewaysListParams,
    query: ProjectsModel.computeVpnGatewaysListQuery,
    response: { 200: 'VpnGatewayList' },
    detail: {
      tags: ['vpnGateways'],
      description:
        'Retrieves a list of VPN gateways available to the specified project and region.',
      operationId: 'compute.vpnGateways.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .post('/projects/:project/regions/:region/vpnGateways', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeVpnGatewaysInsertParams,
    query: ProjectsModel.computeVpnGatewaysInsertQuery,
    body: 'VpnGateway',
    response: { 200: 'Operation' },
    detail: {
      tags: ['vpnGateways'],
      description:
        'Creates a VPN gateway in the specified project and region using the data included in the request.',
      operationId: 'compute.vpnGateways.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .post(
    '/projects/:project/regions/:region/vpnGateways/:vpnGateway/setLabels',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeVpnGatewaysSetLabelsParams,
      query: ProjectsModel.computeVpnGatewaysSetLabelsQuery,
      body: 'RegionSetLabelsRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['vpnGateways'],
        description:
          'Sets the labels on a VpnGateway. To learn more about labels, read the Labeling Resources documentation.',
        operationId: 'compute.vpnGateways.setLabels',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/regions/:region/vpnGateways/:vpnGateway/testIamPermissions',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeVpnGatewaysTestIamPermissionsParams,
      query: ProjectsModel.computeVpnGatewaysTestIamPermissionsQuery,
      body: 'TestPermissionsRequest',
      response: { 200: 'TestPermissionsResponse' },
      detail: {
        tags: ['vpnGateways'],
        description: 'Returns permissions that a caller has on the specified resource.',
        operationId: 'compute.vpnGateways.testIamPermissions',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .get('/projects/:project/regions/:region/vpnGateways/:vpnGateway', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeVpnGatewaysGetParams,
    query: ProjectsModel.computeVpnGatewaysGetQuery,
    response: { 200: 'VpnGateway' },
    detail: {
      tags: ['vpnGateways'],
      description: 'Returns the specified VPN gateway.',
      operationId: 'compute.vpnGateways.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .delete('/projects/:project/regions/:region/vpnGateways/:vpnGateway', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeVpnGatewaysDeleteParams,
    query: ProjectsModel.computeVpnGatewaysDeleteQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['vpnGateways'],
      description: 'Deletes the specified VPN gateway.',
      operationId: 'compute.vpnGateways.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .get(
    '/projects/:project/regions/:region/vpnGateways/:vpnGateway/getStatus',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeVpnGatewaysGetStatusParams,
      query: ProjectsModel.computeVpnGatewaysGetStatusQuery,
      response: { 200: 'VpnGatewaysGetStatusResponse' },
      detail: {
        tags: ['vpnGateways'],
        description: 'Returns the status for the specified VPN gateway.',
        operationId: 'compute.vpnGateways.getStatus',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .get('/projects/:project/regions/:region/vpnTunnels', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeVpnTunnelsListParams,
    query: ProjectsModel.computeVpnTunnelsListQuery,
    response: { 200: 'VpnTunnelList' },
    detail: {
      tags: ['vpnTunnels'],
      description:
        'Retrieves a list of VpnTunnel resources contained in the specified project and region.',
      operationId: 'compute.vpnTunnels.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .post('/projects/:project/regions/:region/vpnTunnels', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeVpnTunnelsInsertParams,
    query: ProjectsModel.computeVpnTunnelsInsertQuery,
    body: 'VpnTunnel',
    response: { 200: 'Operation' },
    detail: {
      tags: ['vpnTunnels'],
      description:
        'Creates a VpnTunnel resource in the specified project and region using the data included in the request.',
      operationId: 'compute.vpnTunnels.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .post(
    '/projects/:project/regions/:region/vpnTunnels/:vpnTunnel/setLabels',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeVpnTunnelsSetLabelsParams,
      query: ProjectsModel.computeVpnTunnelsSetLabelsQuery,
      body: 'RegionSetLabelsRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['vpnTunnels'],
        description:
          'Sets the labels on a VpnTunnel. To learn more about labels, read the Labeling Resources documentation.',
        operationId: 'compute.vpnTunnels.setLabels',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .get('/projects/:project/regions/:region/vpnTunnels/:vpnTunnel', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeVpnTunnelsGetParams,
    query: ProjectsModel.computeVpnTunnelsGetQuery,
    response: { 200: 'VpnTunnel' },
    detail: {
      tags: ['vpnTunnels'],
      description: 'Returns the specified VpnTunnel resource.',
      operationId: 'compute.vpnTunnels.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .delete('/projects/:project/regions/:region/vpnTunnels/:vpnTunnel', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeVpnTunnelsDeleteParams,
    query: ProjectsModel.computeVpnTunnelsDeleteQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['vpnTunnels'],
      description: 'Deletes the specified VpnTunnel resource.',
      operationId: 'compute.vpnTunnels.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .get('/projects/:project/regions/:region/zones', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeRegionZonesListParams,
    query: ProjectsModel.computeRegionZonesListQuery,
    response: { 200: 'ZoneList' },
    detail: {
      tags: ['regionZones'],
      description:
        'Retrieves the list of Zone resources under the specific region available to the specified project.',
      operationId: 'compute.regionZones.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .post('/projects/:project/setCloudArmorTier', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeProjectsSetCloudArmorTierParams,
    query: ProjectsModel.computeProjectsSetCloudArmorTierQuery,
    body: 'ProjectsSetCloudArmorTierRequest',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        'Sets the Cloud Armor tier of the project. To set ENTERPRISE or above the billing account of the project must be subscribed to Cloud Armor Enterprise. See Subscribing to Cloud Armor Enterprise for more information.',
      operationId: 'compute.projects.setCloudArmorTier',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .post('/projects/:project/setCommonInstanceMetadata', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeProjectsSetCommonInstanceMetadataParams,
    query: ProjectsModel.computeProjectsSetCommonInstanceMetadataQuery,
    body: 'Metadata',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        'Sets metadata common to all instances within the specified project using the data included in the request.',
      operationId: 'compute.projects.setCommonInstanceMetadata',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .post('/projects/:project/setDefaultNetworkTier', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeProjectsSetDefaultNetworkTierParams,
    query: ProjectsModel.computeProjectsSetDefaultNetworkTierQuery,
    body: 'ProjectsSetDefaultNetworkTierRequest',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        'Sets the default network tier of the project. The default network tier is used when an address/forwardingRule/instance is created without specifying the network tier field.',
      operationId: 'compute.projects.setDefaultNetworkTier',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .post('/projects/:project/setUsageExportBucket', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeProjectsSetUsageExportBucketParams,
    query: ProjectsModel.computeProjectsSetUsageExportBucketQuery,
    body: 'UsageExportLocation',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        'Enables the usage export feature and sets the usage export bucket where reports are stored. If you provide an empty request body using this method, the usage export feature will be disabled.',
      operationId: 'compute.projects.setUsageExportBucket',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_only'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_write'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_write'],
        },
      ],
    },
  })
  .post(
    '/projects/:project/targetHttpProxies/:targetHttpProxy/setUrlMap',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeTargetHttpProxiesSetUrlMapParams,
      query: ProjectsModel.computeTargetHttpProxiesSetUrlMapQuery,
      body: 'UrlMapReference',
      response: { 200: 'Operation' },
      detail: {
        tags: ['targetHttpProxies'],
        description: 'Changes the URL map for TargetHttpProxy.',
        operationId: 'compute.targetHttpProxies.setUrlMap',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/targetHttpsProxies/:targetHttpsProxy/setSslCertificates',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeTargetHttpsProxiesSetSslCertificatesParams,
      query: ProjectsModel.computeTargetHttpsProxiesSetSslCertificatesQuery,
      body: 'TargetHttpsProxiesSetSslCertificatesRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['targetHttpsProxies'],
        description: 'Replaces SslCertificates for TargetHttpsProxy.',
        operationId: 'compute.targetHttpsProxies.setSslCertificates',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/targetHttpsProxies/:targetHttpsProxy/setUrlMap',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeTargetHttpsProxiesSetUrlMapParams,
      query: ProjectsModel.computeTargetHttpsProxiesSetUrlMapQuery,
      body: 'UrlMapReference',
      response: { 200: 'Operation' },
      detail: {
        tags: ['targetHttpsProxies'],
        description: 'Changes the URL map for TargetHttpsProxy.',
        operationId: 'compute.targetHttpsProxies.setUrlMap',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .get('/projects/:project/zones', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeZonesListParams,
    query: ProjectsModel.computeZonesListQuery,
    response: { 200: 'ZoneList' },
    detail: {
      tags: ['zones'],
      description: 'Retrieves the list of Zone resources available to the specified project.',
      operationId: 'compute.zones.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .get('/projects/:project/zones/:zone', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeZonesGetParams,
    query: ProjectsModel.computeZonesGetQuery,
    response: { 200: 'Zone' },
    detail: {
      tags: ['zones'],
      description: 'Returns the specified Zone resource.',
      operationId: 'compute.zones.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .get('/projects/:project/zones/:zone/acceleratorTypes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeAcceleratorTypesListParams,
    query: ProjectsModel.computeAcceleratorTypesListQuery,
    response: { 200: 'AcceleratorTypeList' },
    detail: {
      tags: ['acceleratorTypes'],
      description:
        'Retrieves a list of accelerator types that are available to the specified project.',
      operationId: 'compute.acceleratorTypes.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .get(
    '/projects/:project/zones/:zone/acceleratorTypes/:acceleratorType',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeAcceleratorTypesGetParams,
      query: ProjectsModel.computeAcceleratorTypesGetQuery,
      response: { 200: 'AcceleratorType' },
      detail: {
        tags: ['acceleratorTypes'],
        description: 'Returns the specified accelerator type.',
        operationId: 'compute.acceleratorTypes.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .get('/projects/:project/zones/:zone/autoscalers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeAutoscalersListParams,
    query: ProjectsModel.computeAutoscalersListQuery,
    response: { 200: 'AutoscalerList' },
    detail: {
      tags: ['autoscalers'],
      description: 'Retrieves a list of autoscalers contained within the specified zone.',
      operationId: 'compute.autoscalers.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .put('/projects/:project/zones/:zone/autoscalers', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeAutoscalersUpdateParams,
    query: ProjectsModel.computeAutoscalersUpdateQuery,
    body: 'Autoscaler',
    response: { 200: 'Operation' },
    detail: {
      tags: ['autoscalers'],
      description:
        'Updates an autoscaler in the specified project using the data included in the request.',
      operationId: 'compute.autoscalers.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .post('/projects/:project/zones/:zone/autoscalers', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeAutoscalersInsertParams,
    query: ProjectsModel.computeAutoscalersInsertQuery,
    body: 'Autoscaler',
    response: { 200: 'Operation' },
    detail: {
      tags: ['autoscalers'],
      description:
        'Creates an autoscaler in the specified project using the data included in the request.',
      operationId: 'compute.autoscalers.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .patch('/projects/:project/zones/:zone/autoscalers', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeAutoscalersPatchParams,
    query: ProjectsModel.computeAutoscalersPatchQuery,
    body: 'Autoscaler',
    response: { 200: 'Operation' },
    detail: {
      tags: ['autoscalers'],
      description:
        'Updates an autoscaler in the specified project using the data included in the request. This method supports PATCH semantics and uses the JSON merge patch format and processing rules.',
      operationId: 'compute.autoscalers.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .get('/projects/:project/zones/:zone/autoscalers/:autoscaler', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeAutoscalersGetParams,
    query: ProjectsModel.computeAutoscalersGetQuery,
    response: { 200: 'Autoscaler' },
    detail: {
      tags: ['autoscalers'],
      description: 'Returns the specified autoscaler resource.',
      operationId: 'compute.autoscalers.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .delete('/projects/:project/zones/:zone/autoscalers/:autoscaler', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeAutoscalersDeleteParams,
    query: ProjectsModel.computeAutoscalersDeleteQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['autoscalers'],
      description: 'Deletes the specified autoscaler.',
      operationId: 'compute.autoscalers.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .get('/projects/:project/zones/:zone/diskTypes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeDiskTypesListParams,
    query: ProjectsModel.computeDiskTypesListQuery,
    response: { 200: 'DiskTypeList' },
    detail: {
      tags: ['diskTypes'],
      description: 'Retrieves a list of disk types available to the specified project.',
      operationId: 'compute.diskTypes.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .get('/projects/:project/zones/:zone/diskTypes/:diskType', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeDiskTypesGetParams,
    query: ProjectsModel.computeDiskTypesGetQuery,
    response: { 200: 'DiskType' },
    detail: {
      tags: ['diskTypes'],
      description: 'Returns the specified disk type.',
      operationId: 'compute.diskTypes.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .get('/projects/:project/zones/:zone/disks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeDisksListParams,
    query: ProjectsModel.computeDisksListQuery,
    response: { 200: 'DiskList' },
    detail: {
      tags: ['disks'],
      description: 'Retrieves a list of persistent disks contained within the specified zone.',
      operationId: 'compute.disks.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .post('/projects/:project/zones/:zone/disks', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeDisksInsertParams,
    query: ProjectsModel.computeDisksInsertQuery,
    body: 'Disk',
    response: { 200: 'Operation' },
    detail: {
      tags: ['disks'],
      description:
        'Creates a persistent disk in the specified project using the data in the request. You can create a disk from a source (sourceImage, sourceSnapshot, or sourceDisk) or create an empty 500 GB data disk by omitting all properties. You can also create a disk that is larger than the default size by specifying the sizeGb property.',
      operationId: 'compute.disks.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .post('/projects/:project/zones/:zone/disks/bulkInsert', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeDisksBulkInsertParams,
    query: ProjectsModel.computeDisksBulkInsertQuery,
    body: 'BulkInsertDiskResource',
    response: { 200: 'Operation' },
    detail: {
      tags: ['disks'],
      description: 'Bulk create a set of disks.',
      operationId: 'compute.disks.bulkInsert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .post(
    '/projects/:project/zones/:zone/disks/stopGroupAsyncReplication',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeDisksStopGroupAsyncReplicationParams,
      query: ProjectsModel.computeDisksStopGroupAsyncReplicationQuery,
      body: 'DisksStopGroupAsyncReplicationResource',
      response: { 200: 'Operation' },
      detail: {
        tags: ['disks'],
        description:
          'Stops asynchronous replication for a consistency group of disks. Can be invoked either in the primary or secondary scope.',
        operationId: 'compute.disks.stopGroupAsyncReplication',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .get('/projects/:project/zones/:zone/disks/:resource', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeDisksGetParams,
    query: ProjectsModel.computeDisksGetQuery,
    response: { 200: 'Disk' },
    detail: {
      tags: ['disks'],
      description: 'Returns the specified persistent disk.',
      operationId: 'compute.disks.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .delete('/projects/:project/zones/:zone/disks/:resource', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeDisksDeleteParams,
    query: ProjectsModel.computeDisksDeleteQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['disks'],
      description:
        'Deletes the specified persistent disk. Deleting a disk removes its data permanently and is irreversible. However, deleting a disk does not delete any snapshots previously made from the disk. You must separately delete snapshots.',
      operationId: 'compute.disks.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .patch('/projects/:project/zones/:zone/disks/:resource', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeDisksUpdateParams,
    query: ProjectsModel.computeDisksUpdateQuery,
    body: 'Disk',
    response: { 200: 'Operation' },
    detail: {
      tags: ['disks'],
      description:
        'Updates the specified disk with the data included in the request. The update is performed only on selected fields included as part of update-mask. Only the following fields can be modified: user_license.',
      operationId: 'compute.disks.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .post(
    '/projects/:project/zones/:zone/disks/:resource/addResourcePolicies',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeDisksAddResourcePoliciesParams,
      query: ProjectsModel.computeDisksAddResourcePoliciesQuery,
      body: 'DisksAddResourcePoliciesRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['disks'],
        description:
          'Adds existing resource policies to a disk. You can only add one policy which will be applied to this disk for scheduling snapshot creation.',
        operationId: 'compute.disks.addResourcePolicies',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/zones/:zone/disks/:resource/createSnapshot',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeDisksCreateSnapshotParams,
      query: ProjectsModel.computeDisksCreateSnapshotQuery,
      body: 'Snapshot',
      response: { 200: 'Operation' },
      detail: {
        tags: ['disks'],
        description:
          'Creates a snapshot of a specified persistent disk. For regular snapshot creation, consider using snapshots.insert instead, as that method supports more features, such as creating snapshots in a project different from the source disk project.',
        operationId: 'compute.disks.createSnapshot',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/zones/:zone/disks/:resource/removeResourcePolicies',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeDisksRemoveResourcePoliciesParams,
      query: ProjectsModel.computeDisksRemoveResourcePoliciesQuery,
      body: 'DisksRemoveResourcePoliciesRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['disks'],
        description: 'Removes resource policies from a disk.',
        operationId: 'compute.disks.removeResourcePolicies',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post('/projects/:project/zones/:zone/disks/:resource/resize', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeDisksResizeParams,
    query: ProjectsModel.computeDisksResizeQuery,
    body: 'DisksResizeRequest',
    response: { 200: 'Operation' },
    detail: {
      tags: ['disks'],
      description:
        'Resizes the specified persistent disk. You can only increase the size of the disk.',
      operationId: 'compute.disks.resize',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .post(
    '/projects/:project/zones/:zone/disks/:resource/startAsyncReplication',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeDisksStartAsyncReplicationParams,
      query: ProjectsModel.computeDisksStartAsyncReplicationQuery,
      body: 'DisksStartAsyncReplicationRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['disks'],
        description: 'Starts asynchronous replication. Must be invoked on the primary disk.',
        operationId: 'compute.disks.startAsyncReplication',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/zones/:zone/disks/:resource/stopAsyncReplication',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeDisksStopAsyncReplicationParams,
      query: ProjectsModel.computeDisksStopAsyncReplicationQuery,
      response: { 200: 'Operation' },
      detail: {
        tags: ['disks'],
        description:
          'Stops asynchronous replication. Can be invoked either on the primary or on the secondary disk.',
        operationId: 'compute.disks.stopAsyncReplication',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .get('/projects/:project/zones/:zone/disks/:resource/getIamPolicy', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeDisksGetIamPolicyParams,
    query: ProjectsModel.computeDisksGetIamPolicyQuery,
    response: { 200: 'Policy' },
    detail: {
      tags: ['disks'],
      description:
        'Gets the access control policy for a resource. May be empty if no such policy or resource exists.',
      operationId: 'compute.disks.getIamPolicy',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .post(
    '/projects/:project/zones/:zone/disks/:resource/setIamPolicy',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeDisksSetIamPolicyParams,
      query: ProjectsModel.computeDisksSetIamPolicyQuery,
      body: 'ZoneSetPolicyRequest',
      response: { 200: 'Policy' },
      detail: {
        tags: ['disks'],
        description:
          'Sets the access control policy on the specified resource. Replaces any existing policy.',
        operationId: 'compute.disks.setIamPolicy',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/zones/:zone/disks/:resource/setLabels',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeDisksSetLabelsParams,
      query: ProjectsModel.computeDisksSetLabelsQuery,
      body: 'ZoneSetLabelsRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['disks'],
        description:
          'Sets the labels on a disk. To learn more about labels, read the Labeling Resources documentation.',
        operationId: 'compute.disks.setLabels',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/zones/:zone/disks/:resource/testIamPermissions',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeDisksTestIamPermissionsParams,
      query: ProjectsModel.computeDisksTestIamPermissionsQuery,
      body: 'TestPermissionsRequest',
      response: { 200: 'TestPermissionsResponse' },
      detail: {
        tags: ['disks'],
        description: 'Returns permissions that a caller has on the specified resource.',
        operationId: 'compute.disks.testIamPermissions',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .get('/projects/:project/zones/:zone/imageFamilyViews/:family', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeImageFamilyViewsGetParams,
    query: ProjectsModel.computeImageFamilyViewsGetQuery,
    response: { 200: 'ImageFamilyView' },
    detail: {
      tags: ['imageFamilyViews'],
      description:
        'Returns the latest image that is part of an image family, is not deprecated and is rolled out in the specified zone.',
      operationId: 'compute.imageFamilyViews.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .get('/projects/:project/zones/:zone/instanceGroupManagers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeInstanceGroupManagersListParams,
    query: ProjectsModel.computeInstanceGroupManagersListQuery,
    response: { 200: 'InstanceGroupManagerList' },
    detail: {
      tags: ['instanceGroupManagers'],
      description:
        'Retrieves a list of managed instance groups that are contained within the specified project and zone.',
      operationId: 'compute.instanceGroupManagers.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .post('/projects/:project/zones/:zone/instanceGroupManagers', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeInstanceGroupManagersInsertParams,
    query: ProjectsModel.computeInstanceGroupManagersInsertQuery,
    body: 'InstanceGroupManager',
    response: { 200: 'Operation' },
    detail: {
      tags: ['instanceGroupManagers'],
      description:
        'Creates a managed instance group using the information that you specify in the request. After the group is created, instances in the group are created using the specified instance template. This operation is marked as DONE when the group is created even if the instances in the group have not yet been created. You must separately verify the status of the individual instances with the listmanagedinstances method. A managed instance group can have up to 1000 VM instances per group. Please contact Cloud Support if you need an increase in this limit.',
      operationId: 'compute.instanceGroupManagers.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .get(
    '/projects/:project/zones/:zone/instanceGroupManagers/:instanceGroupManager',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeInstanceGroupManagersGetParams,
      query: ProjectsModel.computeInstanceGroupManagersGetQuery,
      response: { 200: 'InstanceGroupManager' },
      detail: {
        tags: ['instanceGroupManagers'],
        description: 'Returns all of the details about the specified managed instance group.',
        operationId: 'compute.instanceGroupManagers.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .delete(
    '/projects/:project/zones/:zone/instanceGroupManagers/:instanceGroupManager',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeInstanceGroupManagersDeleteParams,
      query: ProjectsModel.computeInstanceGroupManagersDeleteQuery,
      response: { 200: 'Operation' },
      detail: {
        tags: ['instanceGroupManagers'],
        description:
          'Deletes the specified managed instance group and all of the instances in that group. Note that the instance group must not belong to a backend service. Read Deleting an instance group for more information.',
        operationId: 'compute.instanceGroupManagers.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .patch(
    '/projects/:project/zones/:zone/instanceGroupManagers/:instanceGroupManager',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeInstanceGroupManagersPatchParams,
      query: ProjectsModel.computeInstanceGroupManagersPatchQuery,
      body: 'InstanceGroupManager',
      response: { 200: 'Operation' },
      detail: {
        tags: ['instanceGroupManagers'],
        description:
          "Updates a managed instance group using the information that you specify in the request. This operation is marked as DONE when the group is patched even if the instances in the group are still in the process of being patched. You must separately verify the status of the individual instances with the listManagedInstances method. This method supports PATCH semantics and uses the JSON merge patch format and processing rules. If you update your group to specify a new template or instance configuration, it's possible that your intended specification for each VM in the group is different from the current state of that VM. To learn how to apply an updated configuration to the VMs in a MIG, see Updating instances in a MIG.",
        operationId: 'compute.instanceGroupManagers.patch',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/zones/:zone/instanceGroupManagers/:instanceGroupManager/abandonInstances',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeInstanceGroupManagersAbandonInstancesParams,
      query: ProjectsModel.computeInstanceGroupManagersAbandonInstancesQuery,
      body: 'InstanceGroupManagersAbandonInstancesRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['instanceGroupManagers'],
        description:
          'Flags the specified instances to be removed from the managed instance group. Abandoning an instance does not delete the instance, but it does remove the instance from any target pools that are applied by the managed instance group. This method reduces the targetSize of the managed instance group by the number of instances that you abandon. This operation is marked as DONE when the action is scheduled even if the instances have not yet been removed from the group. You must separately verify the status of the abandoning action with the listmanagedinstances method. If the group is part of a backend service that has enabled connection draining, it can take up to 60 seconds after the connection draining duration has elapsed before the VM instance is removed or deleted. You can specify a maximum of 1000 instances with this method per request.',
        operationId: 'compute.instanceGroupManagers.abandonInstances',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/zones/:zone/instanceGroupManagers/:instanceGroupManager/applyUpdatesToInstances',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeInstanceGroupManagersApplyUpdatesToInstancesParams,
      query: ProjectsModel.computeInstanceGroupManagersApplyUpdatesToInstancesQuery,
      body: 'InstanceGroupManagersApplyUpdatesRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['instanceGroupManagers'],
        description:
          'Applies changes to selected instances on the managed instance group. This method can be used to apply new overrides and/or new versions.',
        operationId: 'compute.instanceGroupManagers.applyUpdatesToInstances',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/zones/:zone/instanceGroupManagers/:instanceGroupManager/createInstances',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeInstanceGroupManagersCreateInstancesParams,
      query: ProjectsModel.computeInstanceGroupManagersCreateInstancesQuery,
      body: 'InstanceGroupManagersCreateInstancesRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['instanceGroupManagers'],
        description:
          'Creates instances with per-instance configurations in this managed instance group. Instances are created using the current instance template. The create instances operation is marked DONE if the createInstances request is successful. The underlying actions take additional time. You must separately verify the status of the creating or actions with the listmanagedinstances method.',
        operationId: 'compute.instanceGroupManagers.createInstances',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/zones/:zone/instanceGroupManagers/:instanceGroupManager/deleteInstances',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeInstanceGroupManagersDeleteInstancesParams,
      query: ProjectsModel.computeInstanceGroupManagersDeleteInstancesQuery,
      body: 'InstanceGroupManagersDeleteInstancesRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['instanceGroupManagers'],
        description:
          'Flags the specified instances in the managed instance group for immediate deletion. The instances are also removed from any target pools of which they were a member. This method reduces the targetSize of the managed instance group by the number of instances that you delete. This operation is marked as DONE when the action is scheduled even if the instances are still being deleted. You must separately verify the status of the deleting action with the listmanagedinstances method. If the group is part of a backend service that has enabled connection draining, it can take up to 60 seconds after the connection draining duration has elapsed before the VM instance is removed or deleted. You can specify a maximum of 1000 instances with this method per request.',
        operationId: 'compute.instanceGroupManagers.deleteInstances',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/zones/:zone/instanceGroupManagers/:instanceGroupManager/deletePerInstanceConfigs',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeInstanceGroupManagersDeletePerInstanceConfigsParams,
      query: ProjectsModel.computeInstanceGroupManagersDeletePerInstanceConfigsQuery,
      body: 'InstanceGroupManagersDeletePerInstanceConfigsReq',
      response: { 200: 'Operation' },
      detail: {
        tags: ['instanceGroupManagers'],
        description: 'Deletes selected per-instance configurations for the managed instance group.',
        operationId: 'compute.instanceGroupManagers.deletePerInstanceConfigs',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .get(
    '/projects/:project/zones/:zone/instanceGroupManagers/:instanceGroupManager/listErrors',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeInstanceGroupManagersListErrorsParams,
      query: ProjectsModel.computeInstanceGroupManagersListErrorsQuery,
      response: { 200: 'InstanceGroupManagersListErrorsResponse' },
      detail: {
        tags: ['instanceGroupManagers'],
        description:
          'Lists all errors thrown by actions on instances for a given managed instance group. The filter and orderBy query parameters are not supported.',
        operationId: 'compute.instanceGroupManagers.listErrors',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/zones/:zone/instanceGroupManagers/:instanceGroupManager/listManagedInstances',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeInstanceGroupManagersListManagedInstancesParams,
      query: ProjectsModel.computeInstanceGroupManagersListManagedInstancesQuery,
      response: { 200: 'InstanceGroupManagersListManagedInstancesResponse' },
      detail: {
        tags: ['instanceGroupManagers'],
        description:
          "Lists all of the instances in the managed instance group. Each instance in the list has a currentAction, which indicates the action that the managed instance group is performing on the instance. For example, if the group is still creating an instance, the currentAction is CREATING. If a previous action failed, the list displays the errors for that failed action. The orderBy query parameter is not supported. The `pageToken` query parameter is supported only if the group's `listManagedInstancesResults` field is set to `PAGINATED`.",
        operationId: 'compute.instanceGroupManagers.listManagedInstances',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/zones/:zone/instanceGroupManagers/:instanceGroupManager/listPerInstanceConfigs',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeInstanceGroupManagersListPerInstanceConfigsParams,
      query: ProjectsModel.computeInstanceGroupManagersListPerInstanceConfigsQuery,
      response: { 200: 'InstanceGroupManagersListPerInstanceConfigsResp' },
      detail: {
        tags: ['instanceGroupManagers'],
        description:
          'Lists all of the per-instance configurations defined for the managed instance group. The orderBy query parameter is not supported.',
        operationId: 'compute.instanceGroupManagers.listPerInstanceConfigs',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/zones/:zone/instanceGroupManagers/:instanceGroupManager/patchPerInstanceConfigs',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeInstanceGroupManagersPatchPerInstanceConfigsParams,
      query: ProjectsModel.computeInstanceGroupManagersPatchPerInstanceConfigsQuery,
      body: 'InstanceGroupManagersPatchPerInstanceConfigsReq',
      response: { 200: 'Operation' },
      detail: {
        tags: ['instanceGroupManagers'],
        description:
          'Inserts or patches per-instance configurations for the managed instance group. perInstanceConfig.name serves as a key used to distinguish whether to perform insert or patch.',
        operationId: 'compute.instanceGroupManagers.patchPerInstanceConfigs',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/zones/:zone/instanceGroupManagers/:instanceGroupManager/recreateInstances',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeInstanceGroupManagersRecreateInstancesParams,
      query: ProjectsModel.computeInstanceGroupManagersRecreateInstancesQuery,
      body: 'InstanceGroupManagersRecreateInstancesRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['instanceGroupManagers'],
        description:
          "Flags the specified VM instances in the managed instance group to be immediately recreated. Each instance is recreated using the group's current configuration. This operation is marked as DONE when the flag is set even if the instances have not yet been recreated. You must separately verify the status of each instance by checking its currentAction field; for more information, see Checking the status of managed instances. If the group is part of a backend service that has enabled connection draining, it can take up to 60 seconds after the connection draining duration has elapsed before the VM instance is removed or deleted. You can specify a maximum of 1000 instances with this method per request.",
        operationId: 'compute.instanceGroupManagers.recreateInstances',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/zones/:zone/instanceGroupManagers/:instanceGroupManager/resize',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeInstanceGroupManagersResizeParams,
      query: ProjectsModel.computeInstanceGroupManagersResizeQuery,
      response: { 200: 'Operation' },
      detail: {
        tags: ['instanceGroupManagers'],
        description:
          'Resizes the managed instance group. If you increase the size, the group creates new instances using the current instance template. If you decrease the size, the group deletes instances. The resize operation is marked DONE when the resize actions are scheduled even if the group has not yet added or deleted any instances. You must separately verify the status of the creating or deleting actions with the listmanagedinstances method. When resizing down, the instance group arbitrarily chooses the order in which VMs are deleted. The group takes into account some VM attributes when making the selection including: + The status of the VM instance. + The health of the VM instance. + The instance template version the VM is based on. + For regional managed instance groups, the location of the VM instance. This list is subject to change. If the group is part of a backend service that has enabled connection draining, it can take up to 60 seconds after the connection draining duration has elapsed before the VM instance is removed or deleted.',
        operationId: 'compute.instanceGroupManagers.resize',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/zones/:zone/instanceGroupManagers/:instanceGroupManager/setInstanceTemplate',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeInstanceGroupManagersSetInstanceTemplateParams,
      query: ProjectsModel.computeInstanceGroupManagersSetInstanceTemplateQuery,
      body: 'InstanceGroupManagersSetInstanceTemplateRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['instanceGroupManagers'],
        description:
          "Specifies the instance template to use when creating new instances in this group. The templates for existing instances in the group do not change unless you run recreateInstances, run applyUpdatesToInstances, or set the group's updatePolicy.type to PROACTIVE.",
        operationId: 'compute.instanceGroupManagers.setInstanceTemplate',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/zones/:zone/instanceGroupManagers/:instanceGroupManager/setTargetPools',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeInstanceGroupManagersSetTargetPoolsParams,
      query: ProjectsModel.computeInstanceGroupManagersSetTargetPoolsQuery,
      body: 'InstanceGroupManagersSetTargetPoolsRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['instanceGroupManagers'],
        description:
          'Modifies the target pools to which all instances in this managed instance group are assigned. The target pools automatically apply to all of the instances in the managed instance group. This operation is marked DONE when you make the request even if the instances have not yet been added to their target pools. The change might take some time to apply to all of the instances in the group depending on the size of the group.',
        operationId: 'compute.instanceGroupManagers.setTargetPools',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/zones/:zone/instanceGroupManagers/:instanceGroupManager/updatePerInstanceConfigs',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeInstanceGroupManagersUpdatePerInstanceConfigsParams,
      query: ProjectsModel.computeInstanceGroupManagersUpdatePerInstanceConfigsQuery,
      body: 'InstanceGroupManagersUpdatePerInstanceConfigsReq',
      response: { 200: 'Operation' },
      detail: {
        tags: ['instanceGroupManagers'],
        description:
          'Inserts or updates per-instance configurations for the managed instance group. perInstanceConfig.name serves as a key used to distinguish whether to perform insert or patch.',
        operationId: 'compute.instanceGroupManagers.updatePerInstanceConfigs',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .get('/projects/:project/zones/:zone/instanceGroups', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeInstanceGroupsListParams,
    query: ProjectsModel.computeInstanceGroupsListQuery,
    response: { 200: 'InstanceGroupList' },
    detail: {
      tags: ['instanceGroups'],
      description:
        'Retrieves the list of zonal instance group resources contained within the specified zone. For managed instance groups, use the instanceGroupManagers or regionInstanceGroupManagers methods instead.',
      operationId: 'compute.instanceGroups.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .post('/projects/:project/zones/:zone/instanceGroups', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeInstanceGroupsInsertParams,
    query: ProjectsModel.computeInstanceGroupsInsertQuery,
    body: 'InstanceGroup',
    response: { 200: 'Operation' },
    detail: {
      tags: ['instanceGroups'],
      description:
        'Creates an instance group in the specified project using the parameters that are included in the request.',
      operationId: 'compute.instanceGroups.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .get('/projects/:project/zones/:zone/instanceGroups/:instanceGroup', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeInstanceGroupsGetParams,
    query: ProjectsModel.computeInstanceGroupsGetQuery,
    response: { 200: 'InstanceGroup' },
    detail: {
      tags: ['instanceGroups'],
      description:
        'Returns the specified zonal instance group. Get a list of available zonal instance groups by making a list() request. For managed instance groups, use the instanceGroupManagers or regionInstanceGroupManagers methods instead.',
      operationId: 'compute.instanceGroups.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .delete(
    '/projects/:project/zones/:zone/instanceGroups/:instanceGroup',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeInstanceGroupsDeleteParams,
      query: ProjectsModel.computeInstanceGroupsDeleteQuery,
      response: { 200: 'Operation' },
      detail: {
        tags: ['instanceGroups'],
        description:
          'Deletes the specified instance group. The instances in the group are not deleted. Note that instance group must not belong to a backend service. Read Deleting an instance group for more information.',
        operationId: 'compute.instanceGroups.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/zones/:zone/instanceGroups/:instanceGroup/addInstances',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeInstanceGroupsAddInstancesParams,
      query: ProjectsModel.computeInstanceGroupsAddInstancesQuery,
      body: 'InstanceGroupsAddInstancesRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['instanceGroups'],
        description:
          'Adds a list of instances to the specified instance group. All of the instances in the instance group must be in the same network/subnetwork. Read Adding instances for more information.',
        operationId: 'compute.instanceGroups.addInstances',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/zones/:zone/instanceGroups/:instanceGroup/listInstances',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeInstanceGroupsListInstancesParams,
      query: ProjectsModel.computeInstanceGroupsListInstancesQuery,
      body: 'InstanceGroupsListInstancesRequest',
      response: { 200: 'InstanceGroupsListInstances' },
      detail: {
        tags: ['instanceGroups'],
        description:
          'Lists the instances in the specified instance group. The orderBy query parameter is not supported. The filter query parameter is supported, but only for expressions that use `eq` (equal) or `ne` (not equal) operators.',
        operationId: 'compute.instanceGroups.listInstances',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/zones/:zone/instanceGroups/:instanceGroup/removeInstances',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeInstanceGroupsRemoveInstancesParams,
      query: ProjectsModel.computeInstanceGroupsRemoveInstancesQuery,
      body: 'InstanceGroupsRemoveInstancesRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['instanceGroups'],
        description:
          'Removes one or more instances from the specified instance group, but does not delete those instances. If the group is part of a backend service that has enabled connection draining, it can take up to 60 seconds after the connection draining duration before the VM instance is removed or deleted.',
        operationId: 'compute.instanceGroups.removeInstances',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/zones/:zone/instanceGroups/:instanceGroup/setNamedPorts',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeInstanceGroupsSetNamedPortsParams,
      query: ProjectsModel.computeInstanceGroupsSetNamedPortsQuery,
      body: 'InstanceGroupsSetNamedPortsRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['instanceGroups'],
        description: 'Sets the named ports for the specified instance group.',
        operationId: 'compute.instanceGroups.setNamedPorts',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .get('/projects/:project/zones/:zone/instances', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeInstancesListParams,
    query: ProjectsModel.computeInstancesListQuery,
    response: { 200: 'InstanceList' },
    detail: {
      tags: ['instances'],
      description: 'Retrieves the list of instances contained within the specified zone.',
      operationId: 'compute.instances.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .post('/projects/:project/zones/:zone/instances', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeInstancesInsertParams,
    query: ProjectsModel.computeInstancesInsertQuery,
    body: 'Instance',
    response: { 200: 'Operation' },
    detail: {
      tags: ['instances'],
      description:
        'Creates an instance resource in the specified project using the data included in the request.',
      operationId: 'compute.instances.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .post('/projects/:project/zones/:zone/instances/bulkInsert', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeInstancesBulkInsertParams,
    query: ProjectsModel.computeInstancesBulkInsertQuery,
    body: 'BulkInsertInstanceResource',
    response: { 200: 'Operation' },
    detail: {
      tags: ['instances'],
      description:
        'Creates multiple instances. Count specifies the number of instances to create. For more information, see About bulk creation of VMs.',
      operationId: 'compute.instances.bulkInsert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .get('/projects/:project/zones/:zone/instances/:instance', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeInstancesGetParams,
    query: ProjectsModel.computeInstancesGetQuery,
    response: { 200: 'Instance' },
    detail: {
      tags: ['instances'],
      description: 'Returns the specified Instance resource.',
      operationId: 'compute.instances.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .put('/projects/:project/zones/:zone/instances/:instance', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeInstancesUpdateParams,
    query: ProjectsModel.computeInstancesUpdateQuery,
    body: 'Instance',
    response: { 200: 'Operation' },
    detail: {
      tags: ['instances'],
      description:
        'Updates an instance only if the necessary resources are available. This method can update only a specific set of instance properties. See Updating a running instance for a list of updatable instance properties.',
      operationId: 'compute.instances.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .delete('/projects/:project/zones/:zone/instances/:instance', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeInstancesDeleteParams,
    query: ProjectsModel.computeInstancesDeleteQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['instances'],
      description:
        'Deletes the specified Instance resource. For more information, see Deleting an instance.',
      operationId: 'compute.instances.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .post(
    '/projects/:project/zones/:zone/instances/:instance/addAccessConfig',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeInstancesAddAccessConfigParams,
      query: ProjectsModel.computeInstancesAddAccessConfigQuery,
      body: 'AccessConfig',
      response: { 200: 'Operation' },
      detail: {
        tags: ['instances'],
        description: "Adds an access config to an instance's network interface.",
        operationId: 'compute.instances.addAccessConfig',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/zones/:zone/instances/:instance/addResourcePolicies',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeInstancesAddResourcePoliciesParams,
      query: ProjectsModel.computeInstancesAddResourcePoliciesQuery,
      body: 'InstancesAddResourcePoliciesRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['instances'],
        description:
          'Adds existing resource policies to an instance. You can only add one policy right now which will be applied to this instance for scheduling live migrations.',
        operationId: 'compute.instances.addResourcePolicies',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/zones/:zone/instances/:instance/attachDisk',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeInstancesAttachDiskParams,
      query: ProjectsModel.computeInstancesAttachDiskQuery,
      body: 'AttachedDisk',
      response: { 200: 'Operation' },
      detail: {
        tags: ['instances'],
        description:
          'Attaches an existing Disk resource to an instance. You must first create the disk before you can attach it. It is not possible to create and attach a disk at the same time. For more information, read Adding a persistent disk to your instance.',
        operationId: 'compute.instances.attachDisk',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/zones/:zone/instances/:instance/deleteAccessConfig',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeInstancesDeleteAccessConfigParams,
      query: ProjectsModel.computeInstancesDeleteAccessConfigQuery,
      response: { 200: 'Operation' },
      detail: {
        tags: ['instances'],
        description: "Deletes an access config from an instance's network interface.",
        operationId: 'compute.instances.deleteAccessConfig',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/zones/:zone/instances/:instance/detachDisk',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeInstancesDetachDiskParams,
      query: ProjectsModel.computeInstancesDetachDiskQuery,
      response: { 200: 'Operation' },
      detail: {
        tags: ['instances'],
        description: 'Detaches a disk from an instance.',
        operationId: 'compute.instances.detachDisk',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .get(
    '/projects/:project/zones/:zone/instances/:instance/getEffectiveFirewalls',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeInstancesGetEffectiveFirewallsParams,
      query: ProjectsModel.computeInstancesGetEffectiveFirewallsQuery,
      response: { 200: 'InstancesGetEffectiveFirewallsResponse' },
      detail: {
        tags: ['instances'],
        description: 'Returns effective firewalls applied to an interface of the instance.',
        operationId: 'compute.instances.getEffectiveFirewalls',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .get(
    '/projects/:project/zones/:zone/instances/:instance/getGuestAttributes',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeInstancesGetGuestAttributesParams,
      query: ProjectsModel.computeInstancesGetGuestAttributesQuery,
      response: { 200: 'GuestAttributes' },
      detail: {
        tags: ['instances'],
        description: 'Returns the specified guest attributes entry.',
        operationId: 'compute.instances.getGuestAttributes',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .get(
    '/projects/:project/zones/:zone/instances/:instance/getShieldedInstanceIdentity',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeInstancesGetShieldedInstanceIdentityParams,
      query: ProjectsModel.computeInstancesGetShieldedInstanceIdentityQuery,
      response: { 200: 'ShieldedInstanceIdentity' },
      detail: {
        tags: ['instances'],
        description: 'Returns the Shielded Instance Identity of an instance',
        operationId: 'compute.instances.getShieldedInstanceIdentity',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/zones/:zone/instances/:instance/performMaintenance',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeInstancesPerformMaintenanceParams,
      query: ProjectsModel.computeInstancesPerformMaintenanceQuery,
      response: { 200: 'Operation' },
      detail: {
        tags: ['instances'],
        description: 'Perform a manual maintenance on the instance.',
        operationId: 'compute.instances.performMaintenance',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .get('/projects/:project/zones/:zone/instances/:instance/referrers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeInstancesListReferrersParams,
    query: ProjectsModel.computeInstancesListReferrersQuery,
    response: { 200: 'InstanceListReferrers' },
    detail: {
      tags: ['instances'],
      description:
        'Retrieves a list of resources that refer to the VM instance specified in the request. For example, if the VM instance is part of a managed or unmanaged instance group, the referrers list includes the instance group. For more information, read Viewing referrers to VM instances.',
      operationId: 'compute.instances.listReferrers',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .post(
    '/projects/:project/zones/:zone/instances/:instance/removeResourcePolicies',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeInstancesRemoveResourcePoliciesParams,
      query: ProjectsModel.computeInstancesRemoveResourcePoliciesQuery,
      body: 'InstancesRemoveResourcePoliciesRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['instances'],
        description: 'Removes resource policies from an instance.',
        operationId: 'compute.instances.removeResourcePolicies',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post('/projects/:project/zones/:zone/instances/:instance/reset', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeInstancesResetParams,
    query: ProjectsModel.computeInstancesResetQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['instances'],
      description:
        'Performs a reset on the instance. This is a hard reset. The VM does not do a graceful shutdown. For more information, see Resetting an instance.',
      operationId: 'compute.instances.reset',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .post('/projects/:project/zones/:zone/instances/:instance/resume', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeInstancesResumeParams,
    query: ProjectsModel.computeInstancesResumeQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['instances'],
      description: 'Resumes an instance that was suspended using the instances().suspend method.',
      operationId: 'compute.instances.resume',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .get('/projects/:project/zones/:zone/instances/:instance/screenshot', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeInstancesGetScreenshotParams,
    query: ProjectsModel.computeInstancesGetScreenshotQuery,
    response: { 200: 'Screenshot' },
    detail: {
      tags: ['instances'],
      description: 'Returns the screenshot from the specified instance.',
      operationId: 'compute.instances.getScreenshot',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .post(
    '/projects/:project/zones/:zone/instances/:instance/sendDiagnosticInterrupt',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeInstancesSendDiagnosticInterruptParams,
      query: ProjectsModel.computeInstancesSendDiagnosticInterruptQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['instances'],
        description: 'Sends diagnostic interrupt to the instance.',
        operationId: 'compute.instances.sendDiagnosticInterrupt',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .get('/projects/:project/zones/:zone/instances/:instance/serialPort', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeInstancesGetSerialPortOutputParams,
    query: ProjectsModel.computeInstancesGetSerialPortOutputQuery,
    response: { 200: 'SerialPortOutput' },
    detail: {
      tags: ['instances'],
      description: 'Returns the last 1 MB of serial port output from the specified instance.',
      operationId: 'compute.instances.getSerialPortOutput',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .post(
    '/projects/:project/zones/:zone/instances/:instance/setDiskAutoDelete',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeInstancesSetDiskAutoDeleteParams,
      query: ProjectsModel.computeInstancesSetDiskAutoDeleteQuery,
      response: { 200: 'Operation' },
      detail: {
        tags: ['instances'],
        description: 'Sets the auto-delete flag for a disk attached to an instance.',
        operationId: 'compute.instances.setDiskAutoDelete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/zones/:zone/instances/:instance/setLabels',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeInstancesSetLabelsParams,
      query: ProjectsModel.computeInstancesSetLabelsQuery,
      body: 'InstancesSetLabelsRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['instances'],
        description:
          'Sets labels on an instance. To learn more about labels, read the Labeling Resources documentation.',
        operationId: 'compute.instances.setLabels',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/zones/:zone/instances/:instance/setMachineResources',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeInstancesSetMachineResourcesParams,
      query: ProjectsModel.computeInstancesSetMachineResourcesQuery,
      body: 'InstancesSetMachineResourcesRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['instances'],
        description:
          'Changes the number and/or type of accelerator for a stopped instance to the values specified in the request.',
        operationId: 'compute.instances.setMachineResources',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/zones/:zone/instances/:instance/setMachineType',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeInstancesSetMachineTypeParams,
      query: ProjectsModel.computeInstancesSetMachineTypeQuery,
      body: 'InstancesSetMachineTypeRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['instances'],
        description:
          'Changes the machine type for a stopped instance to the machine type specified in the request.',
        operationId: 'compute.instances.setMachineType',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/zones/:zone/instances/:instance/setMetadata',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeInstancesSetMetadataParams,
      query: ProjectsModel.computeInstancesSetMetadataQuery,
      body: 'Metadata',
      response: { 200: 'Operation' },
      detail: {
        tags: ['instances'],
        description:
          'Sets metadata for the specified instance to the data included in the request.',
        operationId: 'compute.instances.setMetadata',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/zones/:zone/instances/:instance/setMinCpuPlatform',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeInstancesSetMinCpuPlatformParams,
      query: ProjectsModel.computeInstancesSetMinCpuPlatformQuery,
      body: 'InstancesSetMinCpuPlatformRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['instances'],
        description:
          'Changes the minimum CPU platform that this instance should use. This method can only be called on a stopped instance. For more information, read Specifying a Minimum CPU Platform.',
        operationId: 'compute.instances.setMinCpuPlatform',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/zones/:zone/instances/:instance/setName',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeInstancesSetNameParams,
      query: ProjectsModel.computeInstancesSetNameQuery,
      body: 'InstancesSetNameRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['instances'],
        description: 'Sets name of an instance.',
        operationId: 'compute.instances.setName',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/zones/:zone/instances/:instance/setScheduling',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeInstancesSetSchedulingParams,
      query: ProjectsModel.computeInstancesSetSchedulingQuery,
      body: 'Scheduling',
      response: { 200: 'Operation' },
      detail: {
        tags: ['instances'],
        description:
          "Sets an instance's scheduling options. You can only call this method on a stopped instance, that is, a VM instance that is in a `TERMINATED` state. See Instance Life Cycle for more information on the possible instance states. For more information about setting scheduling options for a VM, see Set VM host maintenance policy.",
        operationId: 'compute.instances.setScheduling',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/zones/:zone/instances/:instance/setSecurityPolicy',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeInstancesSetSecurityPolicyParams,
      query: ProjectsModel.computeInstancesSetSecurityPolicyQuery,
      body: 'InstancesSetSecurityPolicyRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['instances'],
        description:
          'Sets the Google Cloud Armor security policy for the specified instance. For more information, see Google Cloud Armor Overview',
        operationId: 'compute.instances.setSecurityPolicy',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/zones/:zone/instances/:instance/setServiceAccount',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeInstancesSetServiceAccountParams,
      query: ProjectsModel.computeInstancesSetServiceAccountQuery,
      body: 'InstancesSetServiceAccountRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['instances'],
        description:
          'Sets the service account on the instance. For more information, read Changing the service account and access scopes for an instance.',
        operationId: 'compute.instances.setServiceAccount',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .patch(
    '/projects/:project/zones/:zone/instances/:instance/setShieldedInstanceIntegrityPolicy',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeInstancesSetShieldedInstanceIntegrityPolicyParams,
      query: ProjectsModel.computeInstancesSetShieldedInstanceIntegrityPolicyQuery,
      body: 'ShieldedInstanceIntegrityPolicy',
      response: { 200: 'Operation' },
      detail: {
        tags: ['instances'],
        description:
          'Sets the Shielded Instance integrity policy for an instance. You can only use this method on a running instance. This method supports PATCH semantics and uses the JSON merge patch format and processing rules.',
        operationId: 'compute.instances.setShieldedInstanceIntegrityPolicy',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/zones/:zone/instances/:instance/setTags',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeInstancesSetTagsParams,
      query: ProjectsModel.computeInstancesSetTagsQuery,
      body: 'Tags',
      response: { 200: 'Operation' },
      detail: {
        tags: ['instances'],
        description:
          'Sets network tags for the specified instance to the data included in the request.',
        operationId: 'compute.instances.setTags',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/zones/:zone/instances/:instance/simulateMaintenanceEvent',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeInstancesSimulateMaintenanceEventParams,
      query: ProjectsModel.computeInstancesSimulateMaintenanceEventQuery,
      response: { 200: 'Operation' },
      detail: {
        tags: ['instances'],
        description:
          'Simulates a host maintenance event on a VM. For more information, see Simulate a host maintenance event.',
        operationId: 'compute.instances.simulateMaintenanceEvent',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post('/projects/:project/zones/:zone/instances/:instance/start', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeInstancesStartParams,
    query: ProjectsModel.computeInstancesStartQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['instances'],
      description:
        'Starts an instance that was stopped using the instances().stop method. For more information, see Restart an instance.',
      operationId: 'compute.instances.start',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .post(
    '/projects/:project/zones/:zone/instances/:instance/startWithEncryptionKey',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeInstancesStartWithEncryptionKeyParams,
      query: ProjectsModel.computeInstancesStartWithEncryptionKeyQuery,
      body: 'InstancesStartWithEncryptionKeyRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['instances'],
        description:
          'Starts an instance that was stopped using the instances().stop method. For more information, see Restart an instance.',
        operationId: 'compute.instances.startWithEncryptionKey',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post('/projects/:project/zones/:zone/instances/:instance/stop', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeInstancesStopParams,
    query: ProjectsModel.computeInstancesStopQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['instances'],
      description:
        'Stops a running instance, shutting it down cleanly, and allows you to restart the instance at a later time. Stopped instances do not incur VM usage charges while they are stopped. However, resources that the VM is using, such as persistent disks and static IP addresses, will continue to be charged until they are deleted. For more information, see Stopping an instance.',
      operationId: 'compute.instances.stop',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .post('/projects/:project/zones/:zone/instances/:instance/suspend', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeInstancesSuspendParams,
    query: ProjectsModel.computeInstancesSuspendQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['instances'],
      description:
        'This method suspends a running instance, saving its state to persistent storage, and allows you to resume the instance at a later time. Suspended instances have no compute costs (cores or RAM), and incur only storage charges for the saved VM memory and localSSD data. Any charged resources the virtual machine was using, such as persistent disks and static IP addresses, will continue to be charged while the instance is suspended. For more information, see Suspending and resuming an instance.',
      operationId: 'compute.instances.suspend',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .post(
    '/projects/:project/zones/:zone/instances/:instance/updateAccessConfig',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeInstancesUpdateAccessConfigParams,
      query: ProjectsModel.computeInstancesUpdateAccessConfigQuery,
      body: 'AccessConfig',
      response: { 200: 'Operation' },
      detail: {
        tags: ['instances'],
        description:
          "Updates the specified access config from an instance's network interface with the data included in the request. This method supports PATCH semantics and uses the JSON merge patch format and processing rules.",
        operationId: 'compute.instances.updateAccessConfig',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .patch(
    '/projects/:project/zones/:zone/instances/:instance/updateDisplayDevice',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeInstancesUpdateDisplayDeviceParams,
      query: ProjectsModel.computeInstancesUpdateDisplayDeviceQuery,
      body: 'DisplayDevice',
      response: { 200: 'Operation' },
      detail: {
        tags: ['instances'],
        description:
          'Updates the Display config for a VM instance. You can only use this method on a stopped VM instance. This method supports PATCH semantics and uses the JSON merge patch format and processing rules.',
        operationId: 'compute.instances.updateDisplayDevice',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .patch(
    '/projects/:project/zones/:zone/instances/:instance/updateNetworkInterface',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeInstancesUpdateNetworkInterfaceParams,
      query: ProjectsModel.computeInstancesUpdateNetworkInterfaceQuery,
      body: 'NetworkInterface',
      response: { 200: 'Operation' },
      detail: {
        tags: ['instances'],
        description:
          "Updates an instance's network interface. This method can only update an interface's alias IP range and attached network. See Modifying alias IP ranges for an existing instance for instructions on changing alias IP ranges. See Migrating a VM between networks for instructions on migrating an interface. This method follows PATCH semantics.",
        operationId: 'compute.instances.updateNetworkInterface',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .patch(
    '/projects/:project/zones/:zone/instances/:instance/updateShieldedInstanceConfig',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeInstancesUpdateShieldedInstanceConfigParams,
      query: ProjectsModel.computeInstancesUpdateShieldedInstanceConfigQuery,
      body: 'ShieldedInstanceConfig',
      response: { 200: 'Operation' },
      detail: {
        tags: ['instances'],
        description:
          'Updates the Shielded Instance config for an instance. You can only use this method on a stopped instance. This method supports PATCH semantics and uses the JSON merge patch format and processing rules.',
        operationId: 'compute.instances.updateShieldedInstanceConfig',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .get(
    '/projects/:project/zones/:zone/instances/:instance/getIamPolicy',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeInstancesGetIamPolicyParams,
      query: ProjectsModel.computeInstancesGetIamPolicyQuery,
      response: { 200: 'Policy' },
      detail: {
        tags: ['instances'],
        description:
          'Gets the access control policy for a resource. May be empty if no such policy or resource exists.',
        operationId: 'compute.instances.getIamPolicy',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/zones/:zone/instances/:instance/setDeletionProtection',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeInstancesSetDeletionProtectionParams,
      query: ProjectsModel.computeInstancesSetDeletionProtectionQuery,
      response: { 200: 'Operation' },
      detail: {
        tags: ['instances'],
        description: 'Sets deletion protection on the instance.',
        operationId: 'compute.instances.setDeletionProtection',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/zones/:zone/instances/:instance/setIamPolicy',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeInstancesSetIamPolicyParams,
      query: ProjectsModel.computeInstancesSetIamPolicyQuery,
      body: 'ZoneSetPolicyRequest',
      response: { 200: 'Policy' },
      detail: {
        tags: ['instances'],
        description:
          'Sets the access control policy on the specified resource. Replaces any existing policy.',
        operationId: 'compute.instances.setIamPolicy',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/zones/:zone/instances/:instance/testIamPermissions',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeInstancesTestIamPermissionsParams,
      query: ProjectsModel.computeInstancesTestIamPermissionsQuery,
      body: 'TestPermissionsRequest',
      response: { 200: 'TestPermissionsResponse' },
      detail: {
        tags: ['instances'],
        description: 'Returns permissions that a caller has on the specified resource.',
        operationId: 'compute.instances.testIamPermissions',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .get('/projects/:project/zones/:zone/instantSnapshots', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeInstantSnapshotsListParams,
    query: ProjectsModel.computeInstantSnapshotsListQuery,
    response: { 200: 'InstantSnapshotList' },
    detail: {
      tags: ['instantSnapshots'],
      description:
        'Retrieves the list of InstantSnapshot resources contained within the specified zone.',
      operationId: 'compute.instantSnapshots.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .post('/projects/:project/zones/:zone/instantSnapshots', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeInstantSnapshotsInsertParams,
    query: ProjectsModel.computeInstantSnapshotsInsertQuery,
    body: 'InstantSnapshot',
    response: { 200: 'Operation' },
    detail: {
      tags: ['instantSnapshots'],
      description: 'Creates an instant snapshot in the specified zone.',
      operationId: 'compute.instantSnapshots.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .get(
    '/projects/:project/zones/:zone/instantSnapshots/:instantSnapshot',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeInstantSnapshotsGetParams,
      query: ProjectsModel.computeInstantSnapshotsGetQuery,
      response: { 200: 'InstantSnapshot' },
      detail: {
        tags: ['instantSnapshots'],
        description: 'Returns the specified InstantSnapshot resource in the specified zone.',
        operationId: 'compute.instantSnapshots.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .delete(
    '/projects/:project/zones/:zone/instantSnapshots/:instantSnapshot',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeInstantSnapshotsDeleteParams,
      query: ProjectsModel.computeInstantSnapshotsDeleteQuery,
      response: { 200: 'Operation' },
      detail: {
        tags: ['instantSnapshots'],
        description:
          'Deletes the specified InstantSnapshot resource. Keep in mind that deleting a single instantSnapshot might not necessarily delete all the data on that instantSnapshot. If any data on the instantSnapshot that is marked for deletion is needed for subsequent instantSnapshots, the data will be moved to the next corresponding instantSnapshot. For more information, see Deleting instantSnapshots.',
        operationId: 'compute.instantSnapshots.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .get(
    '/projects/:project/zones/:zone/instantSnapshots/:instantSnapshot/getIamPolicy',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeInstantSnapshotsGetIamPolicyParams,
      query: ProjectsModel.computeInstantSnapshotsGetIamPolicyQuery,
      response: { 200: 'Policy' },
      detail: {
        tags: ['instantSnapshots'],
        description:
          'Gets the access control policy for a resource. May be empty if no such policy or resource exists.',
        operationId: 'compute.instantSnapshots.getIamPolicy',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/zones/:zone/instantSnapshots/:instantSnapshot/setIamPolicy',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeInstantSnapshotsSetIamPolicyParams,
      query: ProjectsModel.computeInstantSnapshotsSetIamPolicyQuery,
      body: 'ZoneSetPolicyRequest',
      response: { 200: 'Policy' },
      detail: {
        tags: ['instantSnapshots'],
        description:
          'Sets the access control policy on the specified resource. Replaces any existing policy.',
        operationId: 'compute.instantSnapshots.setIamPolicy',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/zones/:zone/instantSnapshots/:instantSnapshot/setLabels',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeInstantSnapshotsSetLabelsParams,
      query: ProjectsModel.computeInstantSnapshotsSetLabelsQuery,
      body: 'ZoneSetLabelsRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['instantSnapshots'],
        description:
          'Sets the labels on a instantSnapshot in the given zone. To learn more about labels, read the Labeling Resources documentation.',
        operationId: 'compute.instantSnapshots.setLabels',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/zones/:zone/instantSnapshots/:instantSnapshot/testIamPermissions',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeInstantSnapshotsTestIamPermissionsParams,
      query: ProjectsModel.computeInstantSnapshotsTestIamPermissionsQuery,
      body: 'TestPermissionsRequest',
      response: { 200: 'TestPermissionsResponse' },
      detail: {
        tags: ['instantSnapshots'],
        description: 'Returns permissions that a caller has on the specified resource.',
        operationId: 'compute.instantSnapshots.testIamPermissions',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .get('/projects/:project/zones/:zone/machineTypes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeMachineTypesListParams,
    query: ProjectsModel.computeMachineTypesListQuery,
    response: { 200: 'MachineTypeList' },
    detail: {
      tags: ['machineTypes'],
      description: 'Retrieves a list of machine types available to the specified project.',
      operationId: 'compute.machineTypes.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .get('/projects/:project/zones/:zone/machineTypes/:machineType', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeMachineTypesGetParams,
    query: ProjectsModel.computeMachineTypesGetQuery,
    response: { 200: 'MachineType' },
    detail: {
      tags: ['machineTypes'],
      description: 'Returns the specified machine type.',
      operationId: 'compute.machineTypes.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .get('/projects/:project/zones/:zone/networkEndpointGroups', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeNetworkEndpointGroupsListParams,
    query: ProjectsModel.computeNetworkEndpointGroupsListQuery,
    response: { 200: 'NetworkEndpointGroupList' },
    detail: {
      tags: ['networkEndpointGroups'],
      description:
        'Retrieves the list of network endpoint groups that are located in the specified project and zone.',
      operationId: 'compute.networkEndpointGroups.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .post('/projects/:project/zones/:zone/networkEndpointGroups', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeNetworkEndpointGroupsInsertParams,
    query: ProjectsModel.computeNetworkEndpointGroupsInsertQuery,
    body: 'NetworkEndpointGroup',
    response: { 200: 'Operation' },
    detail: {
      tags: ['networkEndpointGroups'],
      description:
        'Creates a network endpoint group in the specified project using the parameters that are included in the request.',
      operationId: 'compute.networkEndpointGroups.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .get(
    '/projects/:project/zones/:zone/networkEndpointGroups/:networkEndpointGroup',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeNetworkEndpointGroupsGetParams,
      query: ProjectsModel.computeNetworkEndpointGroupsGetQuery,
      response: { 200: 'NetworkEndpointGroup' },
      detail: {
        tags: ['networkEndpointGroups'],
        description: 'Returns the specified network endpoint group.',
        operationId: 'compute.networkEndpointGroups.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .delete(
    '/projects/:project/zones/:zone/networkEndpointGroups/:networkEndpointGroup',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeNetworkEndpointGroupsDeleteParams,
      query: ProjectsModel.computeNetworkEndpointGroupsDeleteQuery,
      response: { 200: 'Operation' },
      detail: {
        tags: ['networkEndpointGroups'],
        description:
          'Deletes the specified network endpoint group. The network endpoints in the NEG and the VM instances they belong to are not terminated when the NEG is deleted. Note that the NEG cannot be deleted if there are backend services referencing it.',
        operationId: 'compute.networkEndpointGroups.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/zones/:zone/networkEndpointGroups/:networkEndpointGroup/attachNetworkEndpoints',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeNetworkEndpointGroupsAttachNetworkEndpointsParams,
      query: ProjectsModel.computeNetworkEndpointGroupsAttachNetworkEndpointsQuery,
      body: 'NetworkEndpointGroupsAttachEndpointsRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['networkEndpointGroups'],
        description: 'Attach a list of network endpoints to the specified network endpoint group.',
        operationId: 'compute.networkEndpointGroups.attachNetworkEndpoints',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/zones/:zone/networkEndpointGroups/:networkEndpointGroup/detachNetworkEndpoints',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeNetworkEndpointGroupsDetachNetworkEndpointsParams,
      query: ProjectsModel.computeNetworkEndpointGroupsDetachNetworkEndpointsQuery,
      body: 'NetworkEndpointGroupsDetachEndpointsRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['networkEndpointGroups'],
        description:
          'Detach a list of network endpoints from the specified network endpoint group.',
        operationId: 'compute.networkEndpointGroups.detachNetworkEndpoints',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/zones/:zone/networkEndpointGroups/:networkEndpointGroup/listNetworkEndpoints',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeNetworkEndpointGroupsListNetworkEndpointsParams,
      query: ProjectsModel.computeNetworkEndpointGroupsListNetworkEndpointsQuery,
      body: 'NetworkEndpointGroupsListEndpointsRequest',
      response: { 200: 'NetworkEndpointGroupsListNetworkEndpoints' },
      detail: {
        tags: ['networkEndpointGroups'],
        description: 'Lists the network endpoints in the specified network endpoint group.',
        operationId: 'compute.networkEndpointGroups.listNetworkEndpoints',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/zones/:zone/networkEndpointGroups/:networkEndpointGroup/testIamPermissions',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeNetworkEndpointGroupsTestIamPermissionsParams,
      query: ProjectsModel.computeNetworkEndpointGroupsTestIamPermissionsQuery,
      body: 'TestPermissionsRequest',
      response: { 200: 'TestPermissionsResponse' },
      detail: {
        tags: ['networkEndpointGroups'],
        description: 'Returns permissions that a caller has on the specified resource.',
        operationId: 'compute.networkEndpointGroups.testIamPermissions',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .get('/projects/:project/zones/:zone/nodeGroups', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeNodeGroupsListParams,
    query: ProjectsModel.computeNodeGroupsListQuery,
    response: { 200: 'NodeGroupList' },
    detail: {
      tags: ['nodeGroups'],
      description:
        'Retrieves a list of node groups available to the specified project. Note: use nodeGroups.listNodes for more details about each group.',
      operationId: 'compute.nodeGroups.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .post('/projects/:project/zones/:zone/nodeGroups', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeNodeGroupsInsertParams,
    query: ProjectsModel.computeNodeGroupsInsertQuery,
    body: 'NodeGroup',
    response: { 200: 'Operation' },
    detail: {
      tags: ['nodeGroups'],
      description:
        'Creates a NodeGroup resource in the specified project using the data included in the request.',
      operationId: 'compute.nodeGroups.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .get('/projects/:project/zones/:zone/nodeGroups/:nodeGroup', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeNodeGroupsGetParams,
    query: ProjectsModel.computeNodeGroupsGetQuery,
    response: { 200: 'NodeGroup' },
    detail: {
      tags: ['nodeGroups'],
      description:
        'Returns the specified NodeGroup. Get a list of available NodeGroups by making a list() request. Note: the "nodes" field should not be used. Use nodeGroups.listNodes instead.',
      operationId: 'compute.nodeGroups.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .delete('/projects/:project/zones/:zone/nodeGroups/:nodeGroup', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeNodeGroupsDeleteParams,
    query: ProjectsModel.computeNodeGroupsDeleteQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['nodeGroups'],
      description: 'Deletes the specified NodeGroup resource.',
      operationId: 'compute.nodeGroups.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .patch('/projects/:project/zones/:zone/nodeGroups/:nodeGroup', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeNodeGroupsPatchParams,
    query: ProjectsModel.computeNodeGroupsPatchQuery,
    body: 'NodeGroup',
    response: { 200: 'Operation' },
    detail: {
      tags: ['nodeGroups'],
      description: 'Updates the specified node group.',
      operationId: 'compute.nodeGroups.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .post(
    '/projects/:project/zones/:zone/nodeGroups/:nodeGroup/addNodes',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeNodeGroupsAddNodesParams,
      query: ProjectsModel.computeNodeGroupsAddNodesQuery,
      body: 'NodeGroupsAddNodesRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['nodeGroups'],
        description: 'Adds specified number of nodes to the node group.',
        operationId: 'compute.nodeGroups.addNodes',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/zones/:zone/nodeGroups/:nodeGroup/deleteNodes',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeNodeGroupsDeleteNodesParams,
      query: ProjectsModel.computeNodeGroupsDeleteNodesQuery,
      body: 'NodeGroupsDeleteNodesRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['nodeGroups'],
        description: 'Deletes specified nodes from the node group.',
        operationId: 'compute.nodeGroups.deleteNodes',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/zones/:zone/nodeGroups/:nodeGroup/listNodes',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeNodeGroupsListNodesParams,
      query: ProjectsModel.computeNodeGroupsListNodesQuery,
      response: { 200: 'NodeGroupsListNodes' },
      detail: {
        tags: ['nodeGroups'],
        description: 'Lists nodes in the node group.',
        operationId: 'compute.nodeGroups.listNodes',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/zones/:zone/nodeGroups/:nodeGroup/setNodeTemplate',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeNodeGroupsSetNodeTemplateParams,
      query: ProjectsModel.computeNodeGroupsSetNodeTemplateQuery,
      body: 'NodeGroupsSetNodeTemplateRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['nodeGroups'],
        description: 'Updates the node template of the node group.',
        operationId: 'compute.nodeGroups.setNodeTemplate',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/zones/:zone/nodeGroups/:nodeGroup/simulateMaintenanceEvent',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeNodeGroupsSimulateMaintenanceEventParams,
      query: ProjectsModel.computeNodeGroupsSimulateMaintenanceEventQuery,
      body: 'NodeGroupsSimulateMaintenanceEventRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['nodeGroups'],
        description: 'Simulates maintenance event on specified nodes from the node group.',
        operationId: 'compute.nodeGroups.simulateMaintenanceEvent',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .get(
    '/projects/:project/zones/:zone/nodeGroups/:nodeGroup/getIamPolicy',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeNodeGroupsGetIamPolicyParams,
      query: ProjectsModel.computeNodeGroupsGetIamPolicyQuery,
      response: { 200: 'Policy' },
      detail: {
        tags: ['nodeGroups'],
        description:
          'Gets the access control policy for a resource. May be empty if no such policy or resource exists.',
        operationId: 'compute.nodeGroups.getIamPolicy',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/zones/:zone/nodeGroups/:nodeGroup/setIamPolicy',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeNodeGroupsSetIamPolicyParams,
      query: ProjectsModel.computeNodeGroupsSetIamPolicyQuery,
      body: 'ZoneSetPolicyRequest',
      response: { 200: 'Policy' },
      detail: {
        tags: ['nodeGroups'],
        description:
          'Sets the access control policy on the specified resource. Replaces any existing policy.',
        operationId: 'compute.nodeGroups.setIamPolicy',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/zones/:zone/nodeGroups/:nodeGroup/testIamPermissions',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeNodeGroupsTestIamPermissionsParams,
      query: ProjectsModel.computeNodeGroupsTestIamPermissionsQuery,
      body: 'TestPermissionsRequest',
      response: { 200: 'TestPermissionsResponse' },
      detail: {
        tags: ['nodeGroups'],
        description: 'Returns permissions that a caller has on the specified resource.',
        operationId: 'compute.nodeGroups.testIamPermissions',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .get('/projects/:project/zones/:zone/nodeTypes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeNodeTypesListParams,
    query: ProjectsModel.computeNodeTypesListQuery,
    response: { 200: 'NodeTypeList' },
    detail: {
      tags: ['nodeTypes'],
      description: 'Retrieves a list of node types available to the specified project.',
      operationId: 'compute.nodeTypes.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .get('/projects/:project/zones/:zone/nodeTypes/:nodeType', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeNodeTypesGetParams,
    query: ProjectsModel.computeNodeTypesGetQuery,
    response: { 200: 'NodeType' },
    detail: {
      tags: ['nodeTypes'],
      description: 'Returns the specified node type.',
      operationId: 'compute.nodeTypes.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .get('/projects/:project/zones/:zone/operations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeZoneOperationsListParams,
    query: ProjectsModel.computeZoneOperationsListQuery,
    response: { 200: 'OperationList' },
    detail: {
      tags: ['zoneOperations'],
      description: 'Retrieves a list of Operation resources contained within the specified zone.',
      operationId: 'compute.zoneOperations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .get('/projects/:project/zones/:zone/operations/:operation', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeZoneOperationsGetParams,
    query: ProjectsModel.computeZoneOperationsGetQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['zoneOperations'],
      description: 'Retrieves the specified zone-specific Operations resource.',
      operationId: 'compute.zoneOperations.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .delete('/projects/:project/zones/:zone/operations/:operation', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeZoneOperationsDeleteParams,
    query: ProjectsModel.computeZoneOperationsDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['zoneOperations'],
      description: 'Deletes the specified zone-specific Operations resource.',
      operationId: 'compute.zoneOperations.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .post('/projects/:project/zones/:zone/operations/:operation/wait', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeZoneOperationsWaitParams,
    query: ProjectsModel.computeZoneOperationsWaitQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['zoneOperations'],
      description:
        'Waits for the specified Operation resource to return as `DONE` or for the request to approach the 2 minute deadline, and retrieves the specified Operation resource. This method waits for no more than the 2 minutes and then returns the current state of the operation, which might be `DONE` or still in progress. This method is called on a best-effort basis. Specifically: - In uncommon cases, when the server is overloaded, the request might return before the default deadline is reached, or might return after zero seconds. - If the default deadline is reached, there is no guarantee that the operation is actually done when the method returns. Be prepared to retry if the operation is not `DONE`. ',
      operationId: 'compute.zoneOperations.wait',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .get('/projects/:project/zones/:zone/reservations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeReservationsListParams,
    query: ProjectsModel.computeReservationsListQuery,
    response: { 200: 'ReservationList' },
    detail: {
      tags: ['reservations'],
      description:
        'A list of all the reservations that have been configured for the specified project in specified zone.',
      operationId: 'compute.reservations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .post('/projects/:project/zones/:zone/reservations', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeReservationsInsertParams,
    query: ProjectsModel.computeReservationsInsertQuery,
    body: 'Reservation',
    response: { 200: 'Operation' },
    detail: {
      tags: ['reservations'],
      description:
        'Creates a new reservation. For more information, read Reserving zonal resources.',
      operationId: 'compute.reservations.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .get('/projects/:project/zones/:zone/reservations/:reservation', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeReservationsGetParams,
    query: ProjectsModel.computeReservationsGetQuery,
    response: { 200: 'Reservation' },
    detail: {
      tags: ['reservations'],
      description: 'Retrieves information about the specified reservation.',
      operationId: 'compute.reservations.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .delete('/projects/:project/zones/:zone/reservations/:reservation', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeReservationsDeleteParams,
    query: ProjectsModel.computeReservationsDeleteQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['reservations'],
      description: 'Deletes the specified reservation.',
      operationId: 'compute.reservations.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .patch(
    '/projects/:project/zones/:zone/reservations/:reservation',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeReservationsUpdateParams,
      query: ProjectsModel.computeReservationsUpdateQuery,
      body: 'Reservation',
      response: { 200: 'Operation' },
      detail: {
        tags: ['reservations'],
        description: 'Update share settings of the reservation.',
        operationId: 'compute.reservations.update',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/zones/:zone/reservations/:reservation/resize',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeReservationsResizeParams,
      query: ProjectsModel.computeReservationsResizeQuery,
      body: 'ReservationsResizeRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['reservations'],
        description:
          'Resizes the reservation (applicable to standalone reservations only). For more information, read Modifying reservations.',
        operationId: 'compute.reservations.resize',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .get(
    '/projects/:project/zones/:zone/reservations/:reservation/getIamPolicy',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeReservationsGetIamPolicyParams,
      query: ProjectsModel.computeReservationsGetIamPolicyQuery,
      response: { 200: 'Policy' },
      detail: {
        tags: ['reservations'],
        description:
          'Gets the access control policy for a resource. May be empty if no such policy or resource exists.',
        operationId: 'compute.reservations.getIamPolicy',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/zones/:zone/reservations/:reservation/setIamPolicy',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeReservationsSetIamPolicyParams,
      query: ProjectsModel.computeReservationsSetIamPolicyQuery,
      body: 'ZoneSetPolicyRequest',
      response: { 200: 'Policy' },
      detail: {
        tags: ['reservations'],
        description:
          'Sets the access control policy on the specified resource. Replaces any existing policy.',
        operationId: 'compute.reservations.setIamPolicy',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/zones/:zone/reservations/:reservation/testIamPermissions',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeReservationsTestIamPermissionsParams,
      query: ProjectsModel.computeReservationsTestIamPermissionsQuery,
      body: 'TestPermissionsRequest',
      response: { 200: 'TestPermissionsResponse' },
      detail: {
        tags: ['reservations'],
        description: 'Returns permissions that a caller has on the specified resource.',
        operationId: 'compute.reservations.testIamPermissions',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .get('/projects/:project/zones/:zone/targetInstances', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeTargetInstancesListParams,
    query: ProjectsModel.computeTargetInstancesListQuery,
    response: { 200: 'TargetInstanceList' },
    detail: {
      tags: ['targetInstances'],
      description:
        'Retrieves a list of TargetInstance resources available to the specified project and zone.',
      operationId: 'compute.targetInstances.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .post('/projects/:project/zones/:zone/targetInstances', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.computeTargetInstancesInsertParams,
    query: ProjectsModel.computeTargetInstancesInsertQuery,
    body: 'TargetInstance',
    response: { 200: 'Operation' },
    detail: {
      tags: ['targetInstances'],
      description:
        'Creates a TargetInstance resource in the specified project and zone using the data included in the request.',
      operationId: 'compute.targetInstances.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .get(
    '/projects/:project/zones/:zone/targetInstances/:targetInstance',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeTargetInstancesGetParams,
      query: ProjectsModel.computeTargetInstancesGetQuery,
      response: { 200: 'TargetInstance' },
      detail: {
        tags: ['targetInstances'],
        description: 'Returns the specified TargetInstance resource.',
        operationId: 'compute.targetInstances.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .delete(
    '/projects/:project/zones/:zone/targetInstances/:targetInstance',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeTargetInstancesDeleteParams,
      query: ProjectsModel.computeTargetInstancesDeleteQuery,
      response: { 200: 'Operation' },
      detail: {
        tags: ['targetInstances'],
        description: 'Deletes the specified TargetInstance resource.',
        operationId: 'compute.targetInstances.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:project/zones/:zone/targetInstances/:targetInstance/setSecurityPolicy',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.computeTargetInstancesSetSecurityPolicyParams,
      query: ProjectsModel.computeTargetInstancesSetSecurityPolicyQuery,
      body: 'SecurityPolicyReference',
      response: { 200: 'Operation' },
      detail: {
        tags: ['targetInstances'],
        description:
          'Sets the Google Cloud Armor security policy for the specified target instance. For more information, see Google Cloud Armor Overview',
        operationId: 'compute.targetInstances.setSecurityPolicy',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
