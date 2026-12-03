import { Elysia, t } from 'elysia'
import {
  IoK8sApiAuthenticationV1BoundObjectReferenceSchema,
  IoK8sApiAuthenticationV1TokenRequestSchema,
  IoK8sApiAuthenticationV1TokenRequestSpecSchema,
  IoK8sApiAuthenticationV1TokenRequestStatusSchema,
  IoK8sApiAutoscalingV1ScaleSchema,
  IoK8sApiAutoscalingV1ScaleSpecSchema,
  IoK8sApiAutoscalingV1ScaleStatusSchema,
  IoK8sApiCoreV1AWSElasticBlockStoreVolumeSourceSchema,
  IoK8sApiCoreV1AffinitySchema,
  IoK8sApiCoreV1AppArmorProfileSchema,
  IoK8sApiCoreV1AttachedVolumeSchema,
  IoK8sApiCoreV1AzureDiskVolumeSourceSchema,
  IoK8sApiCoreV1AzureFilePersistentVolumeSourceSchema,
  IoK8sApiCoreV1AzureFileVolumeSourceSchema,
  IoK8sApiCoreV1BindingSchema,
  IoK8sApiCoreV1CSIPersistentVolumeSourceSchema,
  IoK8sApiCoreV1CSIVolumeSourceSchema,
  IoK8sApiCoreV1CapabilitiesSchema,
  IoK8sApiCoreV1CephFSPersistentVolumeSourceSchema,
  IoK8sApiCoreV1CephFSVolumeSourceSchema,
  IoK8sApiCoreV1CgroupOptionsSchema,
  IoK8sApiCoreV1CinderPersistentVolumeSourceSchema,
  IoK8sApiCoreV1CinderVolumeSourceSchema,
  IoK8sApiCoreV1ClientIPConfigSchema,
  IoK8sApiCoreV1ClusterTrustBundleProjectionSchema,
  IoK8sApiCoreV1ComponentConditionSchema,
  IoK8sApiCoreV1ComponentStatusSchema,
  IoK8sApiCoreV1ComponentStatusListSchema,
  IoK8sApiCoreV1ConfigMapSchema,
  IoK8sApiCoreV1ConfigMapEnvSourceSchema,
  IoK8sApiCoreV1ConfigMapKeySelectorSchema,
  IoK8sApiCoreV1ConfigMapListSchema,
  IoK8sApiCoreV1ConfigMapNodeConfigSourceSchema,
  IoK8sApiCoreV1ConfigMapProjectionSchema,
  IoK8sApiCoreV1ConfigMapVolumeSourceSchema,
  IoK8sApiCoreV1ContainerSchema,
  IoK8sApiCoreV1ContainerExtendedResourceRequestSchema,
  IoK8sApiCoreV1ContainerImageSchema,
  IoK8sApiCoreV1ContainerPortSchema,
  IoK8sApiCoreV1ContainerResizePolicySchema,
  IoK8sApiCoreV1ContainerRestartRuleSchema,
  IoK8sApiCoreV1ContainerRestartRuleOnExitCodesSchema,
  IoK8sApiCoreV1ContainerStateSchema,
  IoK8sApiCoreV1ContainerStateRunningSchema,
  IoK8sApiCoreV1ContainerStateTerminatedSchema,
  IoK8sApiCoreV1ContainerStateWaitingSchema,
  IoK8sApiCoreV1ContainerStatusSchema,
  IoK8sApiCoreV1ContainerUserSchema,
  IoK8sApiCoreV1DaemonEndpointSchema,
  IoK8sApiCoreV1DownwardAPIProjectionSchema,
  IoK8sApiCoreV1DownwardAPIVolumeFileSchema,
  IoK8sApiCoreV1DownwardAPIVolumeSourceSchema,
  IoK8sApiCoreV1EmptyDirVolumeSourceSchema,
  IoK8sApiCoreV1EndpointAddressSchema,
  IoK8sApiCoreV1EndpointPortSchema,
  IoK8sApiCoreV1EndpointSubsetSchema,
  IoK8sApiCoreV1EndpointsSchema,
  IoK8sApiCoreV1EndpointsListSchema,
  IoK8sApiCoreV1EnvFromSourceSchema,
  IoK8sApiCoreV1EnvVarSchema,
  IoK8sApiCoreV1EnvVarSourceSchema,
  IoK8sApiCoreV1EphemeralContainerSchema,
  IoK8sApiCoreV1EphemeralVolumeSourceSchema,
  IoK8sApiCoreV1EventSchema,
  IoK8sApiCoreV1EventListSchema,
  IoK8sApiCoreV1EventSeriesSchema,
  IoK8sApiCoreV1EventSourceSchema,
  IoK8sApiCoreV1EvictionResponderSchema,
  IoK8sApiCoreV1ExecActionSchema,
  IoK8sApiCoreV1ExtraNodeAllocatableResourceSchema,
  IoK8sApiCoreV1FCVolumeSourceSchema,
  IoK8sApiCoreV1FileKeySelectorSchema,
  IoK8sApiCoreV1FlexPersistentVolumeSourceSchema,
  IoK8sApiCoreV1FlexVolumeSourceSchema,
  IoK8sApiCoreV1FlockerVolumeSourceSchema,
  IoK8sApiCoreV1GCEPersistentDiskVolumeSourceSchema,
  IoK8sApiCoreV1GRPCActionSchema,
  IoK8sApiCoreV1GitRepoVolumeSourceSchema,
  IoK8sApiCoreV1GlusterfsPersistentVolumeSourceSchema,
  IoK8sApiCoreV1GlusterfsVolumeSourceSchema,
  IoK8sApiCoreV1HTTPGetActionSchema,
  IoK8sApiCoreV1HTTPHeaderSchema,
  IoK8sApiCoreV1HostAliasSchema,
  IoK8sApiCoreV1HostIPSchema,
  IoK8sApiCoreV1HostPathVolumeSourceSchema,
  IoK8sApiCoreV1ISCSIPersistentVolumeSourceSchema,
  IoK8sApiCoreV1ISCSIVolumeSourceSchema,
  IoK8sApiCoreV1ImageVolumeSourceSchema,
  IoK8sApiCoreV1ImageVolumeStatusSchema,
  IoK8sApiCoreV1KeyToPathSchema,
  IoK8sApiCoreV1LifecycleSchema,
  IoK8sApiCoreV1LifecycleHandlerSchema,
  IoK8sApiCoreV1LimitRangeSchema,
  IoK8sApiCoreV1LimitRangeItemSchema,
  IoK8sApiCoreV1LimitRangeListSchema,
  IoK8sApiCoreV1LimitRangeSpecSchema,
  IoK8sApiCoreV1LinuxContainerUserSchema,
  IoK8sApiCoreV1LoadBalancerIngressSchema,
  IoK8sApiCoreV1LoadBalancerStatusSchema,
  IoK8sApiCoreV1LocalObjectReferenceSchema,
  IoK8sApiCoreV1LocalVolumeSourceSchema,
  IoK8sApiCoreV1ModifyVolumeStatusSchema,
  IoK8sApiCoreV1NFSVolumeSourceSchema,
  IoK8sApiCoreV1NamespaceSchema,
  IoK8sApiCoreV1NamespaceConditionSchema,
  IoK8sApiCoreV1NamespaceListSchema,
  IoK8sApiCoreV1NamespaceSpecSchema,
  IoK8sApiCoreV1NamespaceStatusSchema,
  IoK8sApiCoreV1NodeSchema,
  IoK8sApiCoreV1NodeAddressSchema,
  IoK8sApiCoreV1NodeAffinitySchema,
  IoK8sApiCoreV1NodeConditionSchema,
  IoK8sApiCoreV1NodeConfigSourceSchema,
  IoK8sApiCoreV1NodeConfigStatusSchema,
  IoK8sApiCoreV1NodeDaemonEndpointsSchema,
  IoK8sApiCoreV1NodeFeaturesSchema,
  IoK8sApiCoreV1NodeListSchema,
  IoK8sApiCoreV1NodePodPreemptionPolicySchema,
  IoK8sApiCoreV1NodeRuntimeHandlerSchema,
  IoK8sApiCoreV1NodeRuntimeHandlerFeaturesSchema,
  IoK8sApiCoreV1NodeSelectorSchema,
  IoK8sApiCoreV1NodeSelectorRequirementSchema,
  IoK8sApiCoreV1NodeSelectorTermSchema,
  IoK8sApiCoreV1NodeSpecSchema,
  IoK8sApiCoreV1NodeStatusSchema,
  IoK8sApiCoreV1NodeSwapStatusSchema,
  IoK8sApiCoreV1NodeSystemInfoSchema,
  IoK8sApiCoreV1ObjectFieldSelectorSchema,
  IoK8sApiCoreV1ObjectReferenceSchema,
  IoK8sApiCoreV1PersistentVolumeSchema,
  IoK8sApiCoreV1PersistentVolumeClaimSchema,
  IoK8sApiCoreV1PersistentVolumeClaimConditionSchema,
  IoK8sApiCoreV1PersistentVolumeClaimListSchema,
  IoK8sApiCoreV1PersistentVolumeClaimSpecSchema,
  IoK8sApiCoreV1PersistentVolumeClaimStatusSchema,
  IoK8sApiCoreV1PersistentVolumeClaimTemplateSchema,
  IoK8sApiCoreV1PersistentVolumeClaimVolumeSourceSchema,
  IoK8sApiCoreV1PersistentVolumeListSchema,
  IoK8sApiCoreV1PersistentVolumeSpecSchema,
  IoK8sApiCoreV1PersistentVolumeStatusSchema,
  IoK8sApiCoreV1PhotonPersistentDiskVolumeSourceSchema,
  IoK8sApiCoreV1PodSchema,
  IoK8sApiCoreV1PodAffinitySchema,
  IoK8sApiCoreV1PodAffinityTermSchema,
  IoK8sApiCoreV1PodAntiAffinitySchema,
  IoK8sApiCoreV1PodCertificateProjectionSchema,
  IoK8sApiCoreV1PodConditionSchema,
  IoK8sApiCoreV1PodDNSConfigSchema,
  IoK8sApiCoreV1PodDNSConfigOptionSchema,
  IoK8sApiCoreV1PodExtendedResourceClaimStatusSchema,
  IoK8sApiCoreV1PodIPSchema,
  IoK8sApiCoreV1PodListSchema,
  IoK8sApiCoreV1PodOSSchema,
  IoK8sApiCoreV1PodReadinessGateSchema,
  IoK8sApiCoreV1PodResourceClaimSchema,
  IoK8sApiCoreV1PodResourceClaimStatusSchema,
  IoK8sApiCoreV1PodSchedulingGateSchema,
  IoK8sApiCoreV1PodSchedulingGroupSchema,
  IoK8sApiCoreV1PodSecurityContextSchema,
  IoK8sApiCoreV1PodSpecSchema,
  IoK8sApiCoreV1PodStatusSchema,
  IoK8sApiCoreV1PodTemplateSchema,
  IoK8sApiCoreV1PodTemplateListSchema,
  IoK8sApiCoreV1PodTemplateSpecSchema,
  IoK8sApiCoreV1PodVolumeStatusSchema,
  IoK8sApiCoreV1PortStatusSchema,
  IoK8sApiCoreV1PortworxVolumeSourceSchema,
  IoK8sApiCoreV1PreferredSchedulingTermSchema,
  IoK8sApiCoreV1ProbeSchema,
  IoK8sApiCoreV1ProjectedVolumeSourceSchema,
  IoK8sApiCoreV1QuobyteVolumeSourceSchema,
  IoK8sApiCoreV1RBDPersistentVolumeSourceSchema,
  IoK8sApiCoreV1RBDVolumeSourceSchema,
  IoK8sApiCoreV1ReplicationControllerSchema,
  IoK8sApiCoreV1ReplicationControllerConditionSchema,
  IoK8sApiCoreV1ReplicationControllerListSchema,
  IoK8sApiCoreV1ReplicationControllerSpecSchema,
  IoK8sApiCoreV1ReplicationControllerStatusSchema,
  IoK8sApiCoreV1ResourceClaimSchema,
  IoK8sApiCoreV1ResourceFieldSelectorSchema,
  IoK8sApiCoreV1ResourceHealthSchema,
  IoK8sApiCoreV1ResourceQuotaSchema,
  IoK8sApiCoreV1ResourceQuotaListSchema,
  IoK8sApiCoreV1ResourceQuotaSpecSchema,
  IoK8sApiCoreV1ResourceQuotaStatusSchema,
  IoK8sApiCoreV1ResourceRequirementsSchema,
  IoK8sApiCoreV1ResourceStatusSchema,
  IoK8sApiCoreV1SELinuxOptionsSchema,
  IoK8sApiCoreV1ScaleIOPersistentVolumeSourceSchema,
  IoK8sApiCoreV1ScaleIOVolumeSourceSchema,
  IoK8sApiCoreV1ScopeSelectorSchema,
  IoK8sApiCoreV1ScopedResourceSelectorRequirementSchema,
  IoK8sApiCoreV1SeccompProfileSchema,
  IoK8sApiCoreV1SecretSchema,
  IoK8sApiCoreV1SecretEnvSourceSchema,
  IoK8sApiCoreV1SecretKeySelectorSchema,
  IoK8sApiCoreV1SecretListSchema,
  IoK8sApiCoreV1SecretProjectionSchema,
  IoK8sApiCoreV1SecretReferenceSchema,
  IoK8sApiCoreV1SecretVolumeSourceSchema,
  IoK8sApiCoreV1SecurityContextSchema,
  IoK8sApiCoreV1SecurityProfileOCISchema,
  IoK8sApiCoreV1SecurityProfileOCIBaseSchema,
  IoK8sApiCoreV1ServiceSchema,
  IoK8sApiCoreV1ServiceAccountSchema,
  IoK8sApiCoreV1ServiceAccountListSchema,
  IoK8sApiCoreV1ServiceAccountTokenProjectionSchema,
  IoK8sApiCoreV1ServiceListSchema,
  IoK8sApiCoreV1ServicePortSchema,
  IoK8sApiCoreV1ServiceSpecSchema,
  IoK8sApiCoreV1ServiceStatusSchema,
  IoK8sApiCoreV1SessionAffinityConfigSchema,
  IoK8sApiCoreV1SleepActionSchema,
  IoK8sApiCoreV1StorageOSPersistentVolumeSourceSchema,
  IoK8sApiCoreV1StorageOSVolumeSourceSchema,
  IoK8sApiCoreV1SysctlSchema,
  IoK8sApiCoreV1TCPSocketActionSchema,
  IoK8sApiCoreV1TaintSchema,
  IoK8sApiCoreV1TolerationSchema,
  IoK8sApiCoreV1TopologySpreadConstraintSchema,
  IoK8sApiCoreV1TypedLocalObjectReferenceSchema,
  IoK8sApiCoreV1TypedObjectReferenceSchema,
  IoK8sApiCoreV1VolumeSchema,
  IoK8sApiCoreV1VolumeDeviceSchema,
  IoK8sApiCoreV1VolumeHealthConditionSchema,
  IoK8sApiCoreV1VolumeHealthStatusSchema,
  IoK8sApiCoreV1VolumeMountSchema,
  IoK8sApiCoreV1VolumeMountStatusSchema,
  IoK8sApiCoreV1VolumeNodeAffinitySchema,
  IoK8sApiCoreV1VolumeProjectionSchema,
  IoK8sApiCoreV1VolumeResourceRequirementsSchema,
  IoK8sApiCoreV1VolumeStatusSchema,
  IoK8sApiCoreV1VsphereVirtualDiskVolumeSourceSchema,
  IoK8sApiCoreV1WeightedPodAffinityTermSchema,
  IoK8sApiCoreV1WindowsSecurityContextOptionsSchema,
  IoK8sApiPolicyV1EvictionSchema,
  IoK8sApimachineryPkgApiResourceQuantitySchema,
  IoK8sApimachineryPkgApisMetaV1APIResourceSchema,
  IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
  IoK8sApimachineryPkgApisMetaV1ConditionSchema,
  IoK8sApimachineryPkgApisMetaV1DeleteOptionsSchema,
  IoK8sApimachineryPkgApisMetaV1FieldsV1Schema,
  IoK8sApimachineryPkgApisMetaV1LabelSelectorSchema,
  IoK8sApimachineryPkgApisMetaV1LabelSelectorRequirementSchema,
  IoK8sApimachineryPkgApisMetaV1ListMetaSchema,
  IoK8sApimachineryPkgApisMetaV1ManagedFieldsEntrySchema,
  IoK8sApimachineryPkgApisMetaV1MicroTimeSchema,
  IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema,
  IoK8sApimachineryPkgApisMetaV1OwnerReferenceSchema,
  IoK8sApimachineryPkgApisMetaV1PreconditionsSchema,
  IoK8sApimachineryPkgApisMetaV1ShardInfoSchema,
  IoK8sApimachineryPkgApisMetaV1StatusSchema,
  IoK8sApimachineryPkgApisMetaV1StatusCauseSchema,
  IoK8sApimachineryPkgApisMetaV1StatusDetailsSchema,
  IoK8sApimachineryPkgApisMetaV1TimeSchema,
  IoK8sApimachineryPkgApisMetaV1WatchEventSchema,
  IoK8sApimachineryPkgRuntimeRawExtensionSchema,
  IoK8sApimachineryPkgUtilIntstrIntOrStringSchema,
} from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({
    IoK8sApiAuthenticationV1BoundObjectReference:
      IoK8sApiAuthenticationV1BoundObjectReferenceSchema,
    IoK8sApiAuthenticationV1TokenRequest: IoK8sApiAuthenticationV1TokenRequestSchema,
    IoK8sApiAuthenticationV1TokenRequestSpec: IoK8sApiAuthenticationV1TokenRequestSpecSchema,
    IoK8sApiAuthenticationV1TokenRequestStatus: IoK8sApiAuthenticationV1TokenRequestStatusSchema,
    IoK8sApiAutoscalingV1Scale: IoK8sApiAutoscalingV1ScaleSchema,
    IoK8sApiAutoscalingV1ScaleSpec: IoK8sApiAutoscalingV1ScaleSpecSchema,
    IoK8sApiAutoscalingV1ScaleStatus: IoK8sApiAutoscalingV1ScaleStatusSchema,
    IoK8sApiCoreV1AWSElasticBlockStoreVolumeSource:
      IoK8sApiCoreV1AWSElasticBlockStoreVolumeSourceSchema,
    IoK8sApiCoreV1Affinity: IoK8sApiCoreV1AffinitySchema,
    IoK8sApiCoreV1AppArmorProfile: IoK8sApiCoreV1AppArmorProfileSchema,
    IoK8sApiCoreV1AttachedVolume: IoK8sApiCoreV1AttachedVolumeSchema,
    IoK8sApiCoreV1AzureDiskVolumeSource: IoK8sApiCoreV1AzureDiskVolumeSourceSchema,
    IoK8sApiCoreV1AzureFilePersistentVolumeSource:
      IoK8sApiCoreV1AzureFilePersistentVolumeSourceSchema,
    IoK8sApiCoreV1AzureFileVolumeSource: IoK8sApiCoreV1AzureFileVolumeSourceSchema,
    IoK8sApiCoreV1Binding: IoK8sApiCoreV1BindingSchema,
    IoK8sApiCoreV1CSIPersistentVolumeSource: IoK8sApiCoreV1CSIPersistentVolumeSourceSchema,
    IoK8sApiCoreV1CSIVolumeSource: IoK8sApiCoreV1CSIVolumeSourceSchema,
    IoK8sApiCoreV1Capabilities: IoK8sApiCoreV1CapabilitiesSchema,
    IoK8sApiCoreV1CephFSPersistentVolumeSource: IoK8sApiCoreV1CephFSPersistentVolumeSourceSchema,
    IoK8sApiCoreV1CephFSVolumeSource: IoK8sApiCoreV1CephFSVolumeSourceSchema,
    IoK8sApiCoreV1CgroupOptions: IoK8sApiCoreV1CgroupOptionsSchema,
    IoK8sApiCoreV1CinderPersistentVolumeSource: IoK8sApiCoreV1CinderPersistentVolumeSourceSchema,
    IoK8sApiCoreV1CinderVolumeSource: IoK8sApiCoreV1CinderVolumeSourceSchema,
    IoK8sApiCoreV1ClientIPConfig: IoK8sApiCoreV1ClientIPConfigSchema,
    IoK8sApiCoreV1ClusterTrustBundleProjection: IoK8sApiCoreV1ClusterTrustBundleProjectionSchema,
    IoK8sApiCoreV1ComponentCondition: IoK8sApiCoreV1ComponentConditionSchema,
    IoK8sApiCoreV1ComponentStatus: IoK8sApiCoreV1ComponentStatusSchema,
    IoK8sApiCoreV1ComponentStatusList: IoK8sApiCoreV1ComponentStatusListSchema,
    IoK8sApiCoreV1ConfigMap: IoK8sApiCoreV1ConfigMapSchema,
    IoK8sApiCoreV1ConfigMapEnvSource: IoK8sApiCoreV1ConfigMapEnvSourceSchema,
    IoK8sApiCoreV1ConfigMapKeySelector: IoK8sApiCoreV1ConfigMapKeySelectorSchema,
    IoK8sApiCoreV1ConfigMapList: IoK8sApiCoreV1ConfigMapListSchema,
    IoK8sApiCoreV1ConfigMapNodeConfigSource: IoK8sApiCoreV1ConfigMapNodeConfigSourceSchema,
    IoK8sApiCoreV1ConfigMapProjection: IoK8sApiCoreV1ConfigMapProjectionSchema,
    IoK8sApiCoreV1ConfigMapVolumeSource: IoK8sApiCoreV1ConfigMapVolumeSourceSchema,
    IoK8sApiCoreV1Container: IoK8sApiCoreV1ContainerSchema,
    IoK8sApiCoreV1ContainerExtendedResourceRequest:
      IoK8sApiCoreV1ContainerExtendedResourceRequestSchema,
    IoK8sApiCoreV1ContainerImage: IoK8sApiCoreV1ContainerImageSchema,
    IoK8sApiCoreV1ContainerPort: IoK8sApiCoreV1ContainerPortSchema,
    IoK8sApiCoreV1ContainerResizePolicy: IoK8sApiCoreV1ContainerResizePolicySchema,
    IoK8sApiCoreV1ContainerRestartRule: IoK8sApiCoreV1ContainerRestartRuleSchema,
    IoK8sApiCoreV1ContainerRestartRuleOnExitCodes:
      IoK8sApiCoreV1ContainerRestartRuleOnExitCodesSchema,
    IoK8sApiCoreV1ContainerState: IoK8sApiCoreV1ContainerStateSchema,
    IoK8sApiCoreV1ContainerStateRunning: IoK8sApiCoreV1ContainerStateRunningSchema,
    IoK8sApiCoreV1ContainerStateTerminated: IoK8sApiCoreV1ContainerStateTerminatedSchema,
    IoK8sApiCoreV1ContainerStateWaiting: IoK8sApiCoreV1ContainerStateWaitingSchema,
    IoK8sApiCoreV1ContainerStatus: IoK8sApiCoreV1ContainerStatusSchema,
    IoK8sApiCoreV1ContainerUser: IoK8sApiCoreV1ContainerUserSchema,
    IoK8sApiCoreV1DaemonEndpoint: IoK8sApiCoreV1DaemonEndpointSchema,
    IoK8sApiCoreV1DownwardAPIProjection: IoK8sApiCoreV1DownwardAPIProjectionSchema,
    IoK8sApiCoreV1DownwardAPIVolumeFile: IoK8sApiCoreV1DownwardAPIVolumeFileSchema,
    IoK8sApiCoreV1DownwardAPIVolumeSource: IoK8sApiCoreV1DownwardAPIVolumeSourceSchema,
    IoK8sApiCoreV1EmptyDirVolumeSource: IoK8sApiCoreV1EmptyDirVolumeSourceSchema,
    IoK8sApiCoreV1EndpointAddress: IoK8sApiCoreV1EndpointAddressSchema,
    IoK8sApiCoreV1EndpointPort: IoK8sApiCoreV1EndpointPortSchema,
    IoK8sApiCoreV1EndpointSubset: IoK8sApiCoreV1EndpointSubsetSchema,
    IoK8sApiCoreV1Endpoints: IoK8sApiCoreV1EndpointsSchema,
    IoK8sApiCoreV1EndpointsList: IoK8sApiCoreV1EndpointsListSchema,
    IoK8sApiCoreV1EnvFromSource: IoK8sApiCoreV1EnvFromSourceSchema,
    IoK8sApiCoreV1EnvVar: IoK8sApiCoreV1EnvVarSchema,
    IoK8sApiCoreV1EnvVarSource: IoK8sApiCoreV1EnvVarSourceSchema,
    IoK8sApiCoreV1EphemeralContainer: IoK8sApiCoreV1EphemeralContainerSchema,
    IoK8sApiCoreV1EphemeralVolumeSource: IoK8sApiCoreV1EphemeralVolumeSourceSchema,
    IoK8sApiCoreV1Event: IoK8sApiCoreV1EventSchema,
    IoK8sApiCoreV1EventList: IoK8sApiCoreV1EventListSchema,
    IoK8sApiCoreV1EventSeries: IoK8sApiCoreV1EventSeriesSchema,
    IoK8sApiCoreV1EventSource: IoK8sApiCoreV1EventSourceSchema,
    IoK8sApiCoreV1EvictionResponder: IoK8sApiCoreV1EvictionResponderSchema,
    IoK8sApiCoreV1ExecAction: IoK8sApiCoreV1ExecActionSchema,
    IoK8sApiCoreV1ExtraNodeAllocatableResource: IoK8sApiCoreV1ExtraNodeAllocatableResourceSchema,
    IoK8sApiCoreV1FCVolumeSource: IoK8sApiCoreV1FCVolumeSourceSchema,
    IoK8sApiCoreV1FileKeySelector: IoK8sApiCoreV1FileKeySelectorSchema,
    IoK8sApiCoreV1FlexPersistentVolumeSource: IoK8sApiCoreV1FlexPersistentVolumeSourceSchema,
    IoK8sApiCoreV1FlexVolumeSource: IoK8sApiCoreV1FlexVolumeSourceSchema,
    IoK8sApiCoreV1FlockerVolumeSource: IoK8sApiCoreV1FlockerVolumeSourceSchema,
    IoK8sApiCoreV1GCEPersistentDiskVolumeSource: IoK8sApiCoreV1GCEPersistentDiskVolumeSourceSchema,
    IoK8sApiCoreV1GRPCAction: IoK8sApiCoreV1GRPCActionSchema,
    IoK8sApiCoreV1GitRepoVolumeSource: IoK8sApiCoreV1GitRepoVolumeSourceSchema,
    IoK8sApiCoreV1GlusterfsPersistentVolumeSource:
      IoK8sApiCoreV1GlusterfsPersistentVolumeSourceSchema,
    IoK8sApiCoreV1GlusterfsVolumeSource: IoK8sApiCoreV1GlusterfsVolumeSourceSchema,
    IoK8sApiCoreV1HTTPGetAction: IoK8sApiCoreV1HTTPGetActionSchema,
    IoK8sApiCoreV1HTTPHeader: IoK8sApiCoreV1HTTPHeaderSchema,
    IoK8sApiCoreV1HostAlias: IoK8sApiCoreV1HostAliasSchema,
    IoK8sApiCoreV1HostIP: IoK8sApiCoreV1HostIPSchema,
    IoK8sApiCoreV1HostPathVolumeSource: IoK8sApiCoreV1HostPathVolumeSourceSchema,
    IoK8sApiCoreV1ISCSIPersistentVolumeSource: IoK8sApiCoreV1ISCSIPersistentVolumeSourceSchema,
    IoK8sApiCoreV1ISCSIVolumeSource: IoK8sApiCoreV1ISCSIVolumeSourceSchema,
    IoK8sApiCoreV1ImageVolumeSource: IoK8sApiCoreV1ImageVolumeSourceSchema,
    IoK8sApiCoreV1ImageVolumeStatus: IoK8sApiCoreV1ImageVolumeStatusSchema,
    IoK8sApiCoreV1KeyToPath: IoK8sApiCoreV1KeyToPathSchema,
    IoK8sApiCoreV1Lifecycle: IoK8sApiCoreV1LifecycleSchema,
    IoK8sApiCoreV1LifecycleHandler: IoK8sApiCoreV1LifecycleHandlerSchema,
    IoK8sApiCoreV1LimitRange: IoK8sApiCoreV1LimitRangeSchema,
    IoK8sApiCoreV1LimitRangeItem: IoK8sApiCoreV1LimitRangeItemSchema,
    IoK8sApiCoreV1LimitRangeList: IoK8sApiCoreV1LimitRangeListSchema,
    IoK8sApiCoreV1LimitRangeSpec: IoK8sApiCoreV1LimitRangeSpecSchema,
    IoK8sApiCoreV1LinuxContainerUser: IoK8sApiCoreV1LinuxContainerUserSchema,
    IoK8sApiCoreV1LoadBalancerIngress: IoK8sApiCoreV1LoadBalancerIngressSchema,
    IoK8sApiCoreV1LoadBalancerStatus: IoK8sApiCoreV1LoadBalancerStatusSchema,
    IoK8sApiCoreV1LocalObjectReference: IoK8sApiCoreV1LocalObjectReferenceSchema,
    IoK8sApiCoreV1LocalVolumeSource: IoK8sApiCoreV1LocalVolumeSourceSchema,
    IoK8sApiCoreV1ModifyVolumeStatus: IoK8sApiCoreV1ModifyVolumeStatusSchema,
    IoK8sApiCoreV1NFSVolumeSource: IoK8sApiCoreV1NFSVolumeSourceSchema,
    IoK8sApiCoreV1Namespace: IoK8sApiCoreV1NamespaceSchema,
    IoK8sApiCoreV1NamespaceCondition: IoK8sApiCoreV1NamespaceConditionSchema,
    IoK8sApiCoreV1NamespaceList: IoK8sApiCoreV1NamespaceListSchema,
    IoK8sApiCoreV1NamespaceSpec: IoK8sApiCoreV1NamespaceSpecSchema,
    IoK8sApiCoreV1NamespaceStatus: IoK8sApiCoreV1NamespaceStatusSchema,
    IoK8sApiCoreV1Node: IoK8sApiCoreV1NodeSchema,
    IoK8sApiCoreV1NodeAddress: IoK8sApiCoreV1NodeAddressSchema,
    IoK8sApiCoreV1NodeAffinity: IoK8sApiCoreV1NodeAffinitySchema,
    IoK8sApiCoreV1NodeCondition: IoK8sApiCoreV1NodeConditionSchema,
    IoK8sApiCoreV1NodeConfigSource: IoK8sApiCoreV1NodeConfigSourceSchema,
    IoK8sApiCoreV1NodeConfigStatus: IoK8sApiCoreV1NodeConfigStatusSchema,
    IoK8sApiCoreV1NodeDaemonEndpoints: IoK8sApiCoreV1NodeDaemonEndpointsSchema,
    IoK8sApiCoreV1NodeFeatures: IoK8sApiCoreV1NodeFeaturesSchema,
    IoK8sApiCoreV1NodeList: IoK8sApiCoreV1NodeListSchema,
    IoK8sApiCoreV1NodePodPreemptionPolicy: IoK8sApiCoreV1NodePodPreemptionPolicySchema,
    IoK8sApiCoreV1NodeRuntimeHandler: IoK8sApiCoreV1NodeRuntimeHandlerSchema,
    IoK8sApiCoreV1NodeRuntimeHandlerFeatures: IoK8sApiCoreV1NodeRuntimeHandlerFeaturesSchema,
    IoK8sApiCoreV1NodeSelector: IoK8sApiCoreV1NodeSelectorSchema,
    IoK8sApiCoreV1NodeSelectorRequirement: IoK8sApiCoreV1NodeSelectorRequirementSchema,
    IoK8sApiCoreV1NodeSelectorTerm: IoK8sApiCoreV1NodeSelectorTermSchema,
    IoK8sApiCoreV1NodeSpec: IoK8sApiCoreV1NodeSpecSchema,
    IoK8sApiCoreV1NodeStatus: IoK8sApiCoreV1NodeStatusSchema,
    IoK8sApiCoreV1NodeSwapStatus: IoK8sApiCoreV1NodeSwapStatusSchema,
    IoK8sApiCoreV1NodeSystemInfo: IoK8sApiCoreV1NodeSystemInfoSchema,
    IoK8sApiCoreV1ObjectFieldSelector: IoK8sApiCoreV1ObjectFieldSelectorSchema,
    IoK8sApiCoreV1ObjectReference: IoK8sApiCoreV1ObjectReferenceSchema,
    IoK8sApiCoreV1PersistentVolume: IoK8sApiCoreV1PersistentVolumeSchema,
    IoK8sApiCoreV1PersistentVolumeClaim: IoK8sApiCoreV1PersistentVolumeClaimSchema,
    IoK8sApiCoreV1PersistentVolumeClaimCondition:
      IoK8sApiCoreV1PersistentVolumeClaimConditionSchema,
    IoK8sApiCoreV1PersistentVolumeClaimList: IoK8sApiCoreV1PersistentVolumeClaimListSchema,
    IoK8sApiCoreV1PersistentVolumeClaimSpec: IoK8sApiCoreV1PersistentVolumeClaimSpecSchema,
    IoK8sApiCoreV1PersistentVolumeClaimStatus: IoK8sApiCoreV1PersistentVolumeClaimStatusSchema,
    IoK8sApiCoreV1PersistentVolumeClaimTemplate: IoK8sApiCoreV1PersistentVolumeClaimTemplateSchema,
    IoK8sApiCoreV1PersistentVolumeClaimVolumeSource:
      IoK8sApiCoreV1PersistentVolumeClaimVolumeSourceSchema,
    IoK8sApiCoreV1PersistentVolumeList: IoK8sApiCoreV1PersistentVolumeListSchema,
    IoK8sApiCoreV1PersistentVolumeSpec: IoK8sApiCoreV1PersistentVolumeSpecSchema,
    IoK8sApiCoreV1PersistentVolumeStatus: IoK8sApiCoreV1PersistentVolumeStatusSchema,
    IoK8sApiCoreV1PhotonPersistentDiskVolumeSource:
      IoK8sApiCoreV1PhotonPersistentDiskVolumeSourceSchema,
    IoK8sApiCoreV1Pod: IoK8sApiCoreV1PodSchema,
    IoK8sApiCoreV1PodAffinity: IoK8sApiCoreV1PodAffinitySchema,
    IoK8sApiCoreV1PodAffinityTerm: IoK8sApiCoreV1PodAffinityTermSchema,
    IoK8sApiCoreV1PodAntiAffinity: IoK8sApiCoreV1PodAntiAffinitySchema,
    IoK8sApiCoreV1PodCertificateProjection: IoK8sApiCoreV1PodCertificateProjectionSchema,
    IoK8sApiCoreV1PodCondition: IoK8sApiCoreV1PodConditionSchema,
    IoK8sApiCoreV1PodDNSConfig: IoK8sApiCoreV1PodDNSConfigSchema,
    IoK8sApiCoreV1PodDNSConfigOption: IoK8sApiCoreV1PodDNSConfigOptionSchema,
    IoK8sApiCoreV1PodExtendedResourceClaimStatus:
      IoK8sApiCoreV1PodExtendedResourceClaimStatusSchema,
    IoK8sApiCoreV1PodIP: IoK8sApiCoreV1PodIPSchema,
    IoK8sApiCoreV1PodList: IoK8sApiCoreV1PodListSchema,
    IoK8sApiCoreV1PodOS: IoK8sApiCoreV1PodOSSchema,
    IoK8sApiCoreV1PodReadinessGate: IoK8sApiCoreV1PodReadinessGateSchema,
    IoK8sApiCoreV1PodResourceClaim: IoK8sApiCoreV1PodResourceClaimSchema,
    IoK8sApiCoreV1PodResourceClaimStatus: IoK8sApiCoreV1PodResourceClaimStatusSchema,
    IoK8sApiCoreV1PodSchedulingGate: IoK8sApiCoreV1PodSchedulingGateSchema,
    IoK8sApiCoreV1PodSchedulingGroup: IoK8sApiCoreV1PodSchedulingGroupSchema,
    IoK8sApiCoreV1PodSecurityContext: IoK8sApiCoreV1PodSecurityContextSchema,
    IoK8sApiCoreV1PodSpec: IoK8sApiCoreV1PodSpecSchema,
    IoK8sApiCoreV1PodStatus: IoK8sApiCoreV1PodStatusSchema,
    IoK8sApiCoreV1PodTemplate: IoK8sApiCoreV1PodTemplateSchema,
    IoK8sApiCoreV1PodTemplateList: IoK8sApiCoreV1PodTemplateListSchema,
    IoK8sApiCoreV1PodTemplateSpec: IoK8sApiCoreV1PodTemplateSpecSchema,
    IoK8sApiCoreV1PodVolumeStatus: IoK8sApiCoreV1PodVolumeStatusSchema,
    IoK8sApiCoreV1PortStatus: IoK8sApiCoreV1PortStatusSchema,
    IoK8sApiCoreV1PortworxVolumeSource: IoK8sApiCoreV1PortworxVolumeSourceSchema,
    IoK8sApiCoreV1PreferredSchedulingTerm: IoK8sApiCoreV1PreferredSchedulingTermSchema,
    IoK8sApiCoreV1Probe: IoK8sApiCoreV1ProbeSchema,
    IoK8sApiCoreV1ProjectedVolumeSource: IoK8sApiCoreV1ProjectedVolumeSourceSchema,
    IoK8sApiCoreV1QuobyteVolumeSource: IoK8sApiCoreV1QuobyteVolumeSourceSchema,
    IoK8sApiCoreV1RBDPersistentVolumeSource: IoK8sApiCoreV1RBDPersistentVolumeSourceSchema,
    IoK8sApiCoreV1RBDVolumeSource: IoK8sApiCoreV1RBDVolumeSourceSchema,
    IoK8sApiCoreV1ReplicationController: IoK8sApiCoreV1ReplicationControllerSchema,
    IoK8sApiCoreV1ReplicationControllerCondition:
      IoK8sApiCoreV1ReplicationControllerConditionSchema,
    IoK8sApiCoreV1ReplicationControllerList: IoK8sApiCoreV1ReplicationControllerListSchema,
    IoK8sApiCoreV1ReplicationControllerSpec: IoK8sApiCoreV1ReplicationControllerSpecSchema,
    IoK8sApiCoreV1ReplicationControllerStatus: IoK8sApiCoreV1ReplicationControllerStatusSchema,
    IoK8sApiCoreV1ResourceClaim: IoK8sApiCoreV1ResourceClaimSchema,
    IoK8sApiCoreV1ResourceFieldSelector: IoK8sApiCoreV1ResourceFieldSelectorSchema,
    IoK8sApiCoreV1ResourceHealth: IoK8sApiCoreV1ResourceHealthSchema,
    IoK8sApiCoreV1ResourceQuota: IoK8sApiCoreV1ResourceQuotaSchema,
    IoK8sApiCoreV1ResourceQuotaList: IoK8sApiCoreV1ResourceQuotaListSchema,
    IoK8sApiCoreV1ResourceQuotaSpec: IoK8sApiCoreV1ResourceQuotaSpecSchema,
    IoK8sApiCoreV1ResourceQuotaStatus: IoK8sApiCoreV1ResourceQuotaStatusSchema,
    IoK8sApiCoreV1ResourceRequirements: IoK8sApiCoreV1ResourceRequirementsSchema,
    IoK8sApiCoreV1ResourceStatus: IoK8sApiCoreV1ResourceStatusSchema,
    IoK8sApiCoreV1SELinuxOptions: IoK8sApiCoreV1SELinuxOptionsSchema,
    IoK8sApiCoreV1ScaleIOPersistentVolumeSource: IoK8sApiCoreV1ScaleIOPersistentVolumeSourceSchema,
    IoK8sApiCoreV1ScaleIOVolumeSource: IoK8sApiCoreV1ScaleIOVolumeSourceSchema,
    IoK8sApiCoreV1ScopeSelector: IoK8sApiCoreV1ScopeSelectorSchema,
    IoK8sApiCoreV1ScopedResourceSelectorRequirement:
      IoK8sApiCoreV1ScopedResourceSelectorRequirementSchema,
    IoK8sApiCoreV1SeccompProfile: IoK8sApiCoreV1SeccompProfileSchema,
    IoK8sApiCoreV1Secret: IoK8sApiCoreV1SecretSchema,
    IoK8sApiCoreV1SecretEnvSource: IoK8sApiCoreV1SecretEnvSourceSchema,
    IoK8sApiCoreV1SecretKeySelector: IoK8sApiCoreV1SecretKeySelectorSchema,
    IoK8sApiCoreV1SecretList: IoK8sApiCoreV1SecretListSchema,
    IoK8sApiCoreV1SecretProjection: IoK8sApiCoreV1SecretProjectionSchema,
    IoK8sApiCoreV1SecretReference: IoK8sApiCoreV1SecretReferenceSchema,
    IoK8sApiCoreV1SecretVolumeSource: IoK8sApiCoreV1SecretVolumeSourceSchema,
    IoK8sApiCoreV1SecurityContext: IoK8sApiCoreV1SecurityContextSchema,
    IoK8sApiCoreV1SecurityProfileOCI: IoK8sApiCoreV1SecurityProfileOCISchema,
    IoK8sApiCoreV1SecurityProfileOCIBase: IoK8sApiCoreV1SecurityProfileOCIBaseSchema,
    IoK8sApiCoreV1Service: IoK8sApiCoreV1ServiceSchema,
    IoK8sApiCoreV1ServiceAccount: IoK8sApiCoreV1ServiceAccountSchema,
    IoK8sApiCoreV1ServiceAccountList: IoK8sApiCoreV1ServiceAccountListSchema,
    IoK8sApiCoreV1ServiceAccountTokenProjection: IoK8sApiCoreV1ServiceAccountTokenProjectionSchema,
    IoK8sApiCoreV1ServiceList: IoK8sApiCoreV1ServiceListSchema,
    IoK8sApiCoreV1ServicePort: IoK8sApiCoreV1ServicePortSchema,
    IoK8sApiCoreV1ServiceSpec: IoK8sApiCoreV1ServiceSpecSchema,
    IoK8sApiCoreV1ServiceStatus: IoK8sApiCoreV1ServiceStatusSchema,
    IoK8sApiCoreV1SessionAffinityConfig: IoK8sApiCoreV1SessionAffinityConfigSchema,
    IoK8sApiCoreV1SleepAction: IoK8sApiCoreV1SleepActionSchema,
    IoK8sApiCoreV1StorageOSPersistentVolumeSource:
      IoK8sApiCoreV1StorageOSPersistentVolumeSourceSchema,
    IoK8sApiCoreV1StorageOSVolumeSource: IoK8sApiCoreV1StorageOSVolumeSourceSchema,
    IoK8sApiCoreV1Sysctl: IoK8sApiCoreV1SysctlSchema,
    IoK8sApiCoreV1TCPSocketAction: IoK8sApiCoreV1TCPSocketActionSchema,
    IoK8sApiCoreV1Taint: IoK8sApiCoreV1TaintSchema,
    IoK8sApiCoreV1Toleration: IoK8sApiCoreV1TolerationSchema,
    IoK8sApiCoreV1TopologySpreadConstraint: IoK8sApiCoreV1TopologySpreadConstraintSchema,
    IoK8sApiCoreV1TypedLocalObjectReference: IoK8sApiCoreV1TypedLocalObjectReferenceSchema,
    IoK8sApiCoreV1TypedObjectReference: IoK8sApiCoreV1TypedObjectReferenceSchema,
    IoK8sApiCoreV1Volume: IoK8sApiCoreV1VolumeSchema,
    IoK8sApiCoreV1VolumeDevice: IoK8sApiCoreV1VolumeDeviceSchema,
    IoK8sApiCoreV1VolumeHealthCondition: IoK8sApiCoreV1VolumeHealthConditionSchema,
    IoK8sApiCoreV1VolumeHealthStatus: IoK8sApiCoreV1VolumeHealthStatusSchema,
    IoK8sApiCoreV1VolumeMount: IoK8sApiCoreV1VolumeMountSchema,
    IoK8sApiCoreV1VolumeMountStatus: IoK8sApiCoreV1VolumeMountStatusSchema,
    IoK8sApiCoreV1VolumeNodeAffinity: IoK8sApiCoreV1VolumeNodeAffinitySchema,
    IoK8sApiCoreV1VolumeProjection: IoK8sApiCoreV1VolumeProjectionSchema,
    IoK8sApiCoreV1VolumeResourceRequirements: IoK8sApiCoreV1VolumeResourceRequirementsSchema,
    IoK8sApiCoreV1VolumeStatus: IoK8sApiCoreV1VolumeStatusSchema,
    IoK8sApiCoreV1VsphereVirtualDiskVolumeSource:
      IoK8sApiCoreV1VsphereVirtualDiskVolumeSourceSchema,
    IoK8sApiCoreV1WeightedPodAffinityTerm: IoK8sApiCoreV1WeightedPodAffinityTermSchema,
    IoK8sApiCoreV1WindowsSecurityContextOptions: IoK8sApiCoreV1WindowsSecurityContextOptionsSchema,
    IoK8sApiPolicyV1Eviction: IoK8sApiPolicyV1EvictionSchema,
    IoK8sApimachineryPkgApiResourceQuantity: IoK8sApimachineryPkgApiResourceQuantitySchema,
    IoK8sApimachineryPkgApisMetaV1APIResource: IoK8sApimachineryPkgApisMetaV1APIResourceSchema,
    IoK8sApimachineryPkgApisMetaV1APIResourceList:
      IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
    IoK8sApimachineryPkgApisMetaV1Condition: IoK8sApimachineryPkgApisMetaV1ConditionSchema,
    IoK8sApimachineryPkgApisMetaV1DeleteOptions: IoK8sApimachineryPkgApisMetaV1DeleteOptionsSchema,
    IoK8sApimachineryPkgApisMetaV1FieldsV1: IoK8sApimachineryPkgApisMetaV1FieldsV1Schema,
    IoK8sApimachineryPkgApisMetaV1LabelSelector: IoK8sApimachineryPkgApisMetaV1LabelSelectorSchema,
    IoK8sApimachineryPkgApisMetaV1LabelSelectorRequirement:
      IoK8sApimachineryPkgApisMetaV1LabelSelectorRequirementSchema,
    IoK8sApimachineryPkgApisMetaV1ListMeta: IoK8sApimachineryPkgApisMetaV1ListMetaSchema,
    IoK8sApimachineryPkgApisMetaV1ManagedFieldsEntry:
      IoK8sApimachineryPkgApisMetaV1ManagedFieldsEntrySchema,
    IoK8sApimachineryPkgApisMetaV1MicroTime: IoK8sApimachineryPkgApisMetaV1MicroTimeSchema,
    IoK8sApimachineryPkgApisMetaV1ObjectMeta: IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema,
    IoK8sApimachineryPkgApisMetaV1OwnerReference:
      IoK8sApimachineryPkgApisMetaV1OwnerReferenceSchema,
    IoK8sApimachineryPkgApisMetaV1Preconditions: IoK8sApimachineryPkgApisMetaV1PreconditionsSchema,
    IoK8sApimachineryPkgApisMetaV1ShardInfo: IoK8sApimachineryPkgApisMetaV1ShardInfoSchema,
    IoK8sApimachineryPkgApisMetaV1Status: IoK8sApimachineryPkgApisMetaV1StatusSchema,
    IoK8sApimachineryPkgApisMetaV1StatusCause: IoK8sApimachineryPkgApisMetaV1StatusCauseSchema,
    IoK8sApimachineryPkgApisMetaV1StatusDetails: IoK8sApimachineryPkgApisMetaV1StatusDetailsSchema,
    IoK8sApimachineryPkgApisMetaV1Time: IoK8sApimachineryPkgApisMetaV1TimeSchema,
    IoK8sApimachineryPkgApisMetaV1WatchEvent: IoK8sApimachineryPkgApisMetaV1WatchEventSchema,
    IoK8sApimachineryPkgRuntimeRawExtension: IoK8sApimachineryPkgRuntimeRawExtensionSchema,
    IoK8sApimachineryPkgUtilIntstrIntOrString: IoK8sApimachineryPkgUtilIntstrIntOrStringSchema,
  })
  .get('/api/v1', () => { throw new Error('Not implemented') }, {
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1APIResourceList', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'get available resources',
      operationId: 'getCoreV1APIResources',
    },
  })
  .get('/api/v1/componentstatuses', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listCoreV1ComponentStatusQuery,
    response: { 200: 'IoK8sApiCoreV1ComponentStatusList', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'list objects of kind ComponentStatus',
      operationId: 'listCoreV1ComponentStatus',
    },
  })
  .get('/api/v1/componentstatuses/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.readCoreV1ComponentStatusParams,
    query: ApiModel.readCoreV1ComponentStatusQuery,
    response: { 200: 'IoK8sApiCoreV1ComponentStatus', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'read the specified ComponentStatus',
      operationId: 'readCoreV1ComponentStatus',
    },
  })
  .get('/api/v1/configmaps', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listCoreV1ConfigMapForAllNamespacesQuery,
    response: { 200: 'IoK8sApiCoreV1ConfigMapList', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'list or watch objects of kind ConfigMap',
      operationId: 'listCoreV1ConfigMapForAllNamespaces',
    },
  })
  .get('/api/v1/endpoints', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listCoreV1EndpointsForAllNamespacesQuery,
    response: { 200: 'IoK8sApiCoreV1EndpointsList', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'list or watch objects of kind Endpoints',
      operationId: 'listCoreV1EndpointsForAllNamespaces',
    },
  })
  .get('/api/v1/events', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listCoreV1EventForAllNamespacesQuery,
    response: { 200: 'IoK8sApiCoreV1EventList', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'list or watch objects of kind Event',
      operationId: 'listCoreV1EventForAllNamespaces',
    },
  })
  .get('/api/v1/limitranges', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listCoreV1LimitRangeForAllNamespacesQuery,
    response: { 200: 'IoK8sApiCoreV1LimitRangeList', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'list or watch objects of kind LimitRange',
      operationId: 'listCoreV1LimitRangeForAllNamespaces',
    },
  })
  .get('/api/v1/namespaces', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listCoreV1NamespaceQuery,
    response: { 200: 'IoK8sApiCoreV1NamespaceList', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'list or watch objects of kind Namespace',
      operationId: 'listCoreV1Namespace',
    },
  })
  .post('/api/v1/namespaces', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.createCoreV1NamespaceQuery,
    response: {
      200: 'IoK8sApiCoreV1Namespace',
      201: 'IoK8sApiCoreV1Namespace',
      202: 'IoK8sApiCoreV1Namespace',
      401: t.Void(),
    },
    detail: {
      tags: ['core_v1'],
      description: 'create a Namespace',
      operationId: 'createCoreV1Namespace',
    },
  })
  .post('/api/v1/namespaces/:namespace/bindings', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createCoreV1NamespacedBindingParams,
    query: ApiModel.createCoreV1NamespacedBindingQuery,
    response: {
      200: 'IoK8sApiCoreV1Binding',
      201: 'IoK8sApiCoreV1Binding',
      202: 'IoK8sApiCoreV1Binding',
      401: t.Void(),
    },
    detail: {
      tags: ['core_v1'],
      description: 'create a Binding',
      operationId: 'createCoreV1NamespacedBinding',
    },
  })
  .get('/api/v1/namespaces/:namespace/configmaps', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listCoreV1NamespacedConfigMapParams,
    query: ApiModel.listCoreV1NamespacedConfigMapQuery,
    response: { 200: 'IoK8sApiCoreV1ConfigMapList', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'list or watch objects of kind ConfigMap',
      operationId: 'listCoreV1NamespacedConfigMap',
    },
  })
  .post('/api/v1/namespaces/:namespace/configmaps', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createCoreV1NamespacedConfigMapParams,
    query: ApiModel.createCoreV1NamespacedConfigMapQuery,
    response: {
      200: 'IoK8sApiCoreV1ConfigMap',
      201: 'IoK8sApiCoreV1ConfigMap',
      202: 'IoK8sApiCoreV1ConfigMap',
      401: t.Void(),
    },
    detail: {
      tags: ['core_v1'],
      description: 'create a ConfigMap',
      operationId: 'createCoreV1NamespacedConfigMap',
    },
  })
  .delete('/api/v1/namespaces/:namespace/configmaps', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteCoreV1CollectionNamespacedConfigMapParams,
    query: ApiModel.deleteCoreV1CollectionNamespacedConfigMapQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1Status', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'delete collection of ConfigMap',
      operationId: 'deleteCoreV1CollectionNamespacedConfigMap',
    },
  })
  .get('/api/v1/namespaces/:namespace/configmaps/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.readCoreV1NamespacedConfigMapParams,
    query: ApiModel.readCoreV1NamespacedConfigMapQuery,
    response: { 200: 'IoK8sApiCoreV1ConfigMap', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'read the specified ConfigMap',
      operationId: 'readCoreV1NamespacedConfigMap',
    },
  })
  .put('/api/v1/namespaces/:namespace/configmaps/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.replaceCoreV1NamespacedConfigMapParams,
    query: ApiModel.replaceCoreV1NamespacedConfigMapQuery,
    response: { 200: 'IoK8sApiCoreV1ConfigMap', 201: 'IoK8sApiCoreV1ConfigMap', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'replace the specified ConfigMap',
      operationId: 'replaceCoreV1NamespacedConfigMap',
    },
  })
  .delete('/api/v1/namespaces/:namespace/configmaps/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteCoreV1NamespacedConfigMapParams,
    query: ApiModel.deleteCoreV1NamespacedConfigMapQuery,
    response: {
      200: 'IoK8sApimachineryPkgApisMetaV1Status',
      202: 'IoK8sApimachineryPkgApisMetaV1Status',
      401: t.Void(),
    },
    detail: {
      tags: ['core_v1'],
      description: 'delete a ConfigMap',
      operationId: 'deleteCoreV1NamespacedConfigMap',
    },
  })
  .patch('/api/v1/namespaces/:namespace/configmaps/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchCoreV1NamespacedConfigMapParams,
    query: ApiModel.patchCoreV1NamespacedConfigMapQuery,
    response: { 200: 'IoK8sApiCoreV1ConfigMap', 201: 'IoK8sApiCoreV1ConfigMap', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'partially update the specified ConfigMap',
      operationId: 'patchCoreV1NamespacedConfigMap',
    },
  })
  .get('/api/v1/namespaces/:namespace/endpoints', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listCoreV1NamespacedEndpointsParams,
    query: ApiModel.listCoreV1NamespacedEndpointsQuery,
    response: { 200: 'IoK8sApiCoreV1EndpointsList', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'list or watch objects of kind Endpoints',
      operationId: 'listCoreV1NamespacedEndpoints',
    },
  })
  .post('/api/v1/namespaces/:namespace/endpoints', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createCoreV1NamespacedEndpointsParams,
    query: ApiModel.createCoreV1NamespacedEndpointsQuery,
    response: {
      200: 'IoK8sApiCoreV1Endpoints',
      201: 'IoK8sApiCoreV1Endpoints',
      202: 'IoK8sApiCoreV1Endpoints',
      401: t.Void(),
    },
    detail: {
      tags: ['core_v1'],
      description: 'create Endpoints',
      operationId: 'createCoreV1NamespacedEndpoints',
    },
  })
  .delete('/api/v1/namespaces/:namespace/endpoints', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteCoreV1CollectionNamespacedEndpointsParams,
    query: ApiModel.deleteCoreV1CollectionNamespacedEndpointsQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1Status', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'delete collection of Endpoints',
      operationId: 'deleteCoreV1CollectionNamespacedEndpoints',
    },
  })
  .get('/api/v1/namespaces/:namespace/endpoints/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.readCoreV1NamespacedEndpointsParams,
    query: ApiModel.readCoreV1NamespacedEndpointsQuery,
    response: { 200: 'IoK8sApiCoreV1Endpoints', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'read the specified Endpoints',
      operationId: 'readCoreV1NamespacedEndpoints',
    },
  })
  .put('/api/v1/namespaces/:namespace/endpoints/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.replaceCoreV1NamespacedEndpointsParams,
    query: ApiModel.replaceCoreV1NamespacedEndpointsQuery,
    response: { 200: 'IoK8sApiCoreV1Endpoints', 201: 'IoK8sApiCoreV1Endpoints', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'replace the specified Endpoints',
      operationId: 'replaceCoreV1NamespacedEndpoints',
    },
  })
  .delete('/api/v1/namespaces/:namespace/endpoints/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteCoreV1NamespacedEndpointsParams,
    query: ApiModel.deleteCoreV1NamespacedEndpointsQuery,
    response: {
      200: 'IoK8sApimachineryPkgApisMetaV1Status',
      202: 'IoK8sApimachineryPkgApisMetaV1Status',
      401: t.Void(),
    },
    detail: {
      tags: ['core_v1'],
      description: 'delete Endpoints',
      operationId: 'deleteCoreV1NamespacedEndpoints',
    },
  })
  .patch('/api/v1/namespaces/:namespace/endpoints/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchCoreV1NamespacedEndpointsParams,
    query: ApiModel.patchCoreV1NamespacedEndpointsQuery,
    response: { 200: 'IoK8sApiCoreV1Endpoints', 201: 'IoK8sApiCoreV1Endpoints', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'partially update the specified Endpoints',
      operationId: 'patchCoreV1NamespacedEndpoints',
    },
  })
  .get('/api/v1/namespaces/:namespace/events', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listCoreV1NamespacedEventParams,
    query: ApiModel.listCoreV1NamespacedEventQuery,
    response: { 200: 'IoK8sApiCoreV1EventList', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'list or watch objects of kind Event',
      operationId: 'listCoreV1NamespacedEvent',
    },
  })
  .post('/api/v1/namespaces/:namespace/events', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createCoreV1NamespacedEventParams,
    query: ApiModel.createCoreV1NamespacedEventQuery,
    response: {
      200: 'IoK8sApiCoreV1Event',
      201: 'IoK8sApiCoreV1Event',
      202: 'IoK8sApiCoreV1Event',
      401: t.Void(),
    },
    detail: {
      tags: ['core_v1'],
      description: 'create an Event',
      operationId: 'createCoreV1NamespacedEvent',
    },
  })
  .delete('/api/v1/namespaces/:namespace/events', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteCoreV1CollectionNamespacedEventParams,
    query: ApiModel.deleteCoreV1CollectionNamespacedEventQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1Status', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'delete collection of Event',
      operationId: 'deleteCoreV1CollectionNamespacedEvent',
    },
  })
  .get('/api/v1/namespaces/:namespace/events/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.readCoreV1NamespacedEventParams,
    query: ApiModel.readCoreV1NamespacedEventQuery,
    response: { 200: 'IoK8sApiCoreV1Event', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'read the specified Event',
      operationId: 'readCoreV1NamespacedEvent',
    },
  })
  .put('/api/v1/namespaces/:namespace/events/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.replaceCoreV1NamespacedEventParams,
    query: ApiModel.replaceCoreV1NamespacedEventQuery,
    response: { 200: 'IoK8sApiCoreV1Event', 201: 'IoK8sApiCoreV1Event', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'replace the specified Event',
      operationId: 'replaceCoreV1NamespacedEvent',
    },
  })
  .delete('/api/v1/namespaces/:namespace/events/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteCoreV1NamespacedEventParams,
    query: ApiModel.deleteCoreV1NamespacedEventQuery,
    response: {
      200: 'IoK8sApimachineryPkgApisMetaV1Status',
      202: 'IoK8sApimachineryPkgApisMetaV1Status',
      401: t.Void(),
    },
    detail: {
      tags: ['core_v1'],
      description: 'delete an Event',
      operationId: 'deleteCoreV1NamespacedEvent',
    },
  })
  .patch('/api/v1/namespaces/:namespace/events/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchCoreV1NamespacedEventParams,
    query: ApiModel.patchCoreV1NamespacedEventQuery,
    response: { 200: 'IoK8sApiCoreV1Event', 201: 'IoK8sApiCoreV1Event', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'partially update the specified Event',
      operationId: 'patchCoreV1NamespacedEvent',
    },
  })
  .get('/api/v1/namespaces/:namespace/limitranges', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listCoreV1NamespacedLimitRangeParams,
    query: ApiModel.listCoreV1NamespacedLimitRangeQuery,
    response: { 200: 'IoK8sApiCoreV1LimitRangeList', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'list or watch objects of kind LimitRange',
      operationId: 'listCoreV1NamespacedLimitRange',
    },
  })
  .post('/api/v1/namespaces/:namespace/limitranges', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createCoreV1NamespacedLimitRangeParams,
    query: ApiModel.createCoreV1NamespacedLimitRangeQuery,
    response: {
      200: 'IoK8sApiCoreV1LimitRange',
      201: 'IoK8sApiCoreV1LimitRange',
      202: 'IoK8sApiCoreV1LimitRange',
      401: t.Void(),
    },
    detail: {
      tags: ['core_v1'],
      description: 'create a LimitRange',
      operationId: 'createCoreV1NamespacedLimitRange',
    },
  })
  .delete('/api/v1/namespaces/:namespace/limitranges', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteCoreV1CollectionNamespacedLimitRangeParams,
    query: ApiModel.deleteCoreV1CollectionNamespacedLimitRangeQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1Status', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'delete collection of LimitRange',
      operationId: 'deleteCoreV1CollectionNamespacedLimitRange',
    },
  })
  .get('/api/v1/namespaces/:namespace/limitranges/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.readCoreV1NamespacedLimitRangeParams,
    query: ApiModel.readCoreV1NamespacedLimitRangeQuery,
    response: { 200: 'IoK8sApiCoreV1LimitRange', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'read the specified LimitRange',
      operationId: 'readCoreV1NamespacedLimitRange',
    },
  })
  .put('/api/v1/namespaces/:namespace/limitranges/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.replaceCoreV1NamespacedLimitRangeParams,
    query: ApiModel.replaceCoreV1NamespacedLimitRangeQuery,
    response: { 200: 'IoK8sApiCoreV1LimitRange', 201: 'IoK8sApiCoreV1LimitRange', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'replace the specified LimitRange',
      operationId: 'replaceCoreV1NamespacedLimitRange',
    },
  })
  .delete('/api/v1/namespaces/:namespace/limitranges/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteCoreV1NamespacedLimitRangeParams,
    query: ApiModel.deleteCoreV1NamespacedLimitRangeQuery,
    response: {
      200: 'IoK8sApimachineryPkgApisMetaV1Status',
      202: 'IoK8sApimachineryPkgApisMetaV1Status',
      401: t.Void(),
    },
    detail: {
      tags: ['core_v1'],
      description: 'delete a LimitRange',
      operationId: 'deleteCoreV1NamespacedLimitRange',
    },
  })
  .patch('/api/v1/namespaces/:namespace/limitranges/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchCoreV1NamespacedLimitRangeParams,
    query: ApiModel.patchCoreV1NamespacedLimitRangeQuery,
    response: { 200: 'IoK8sApiCoreV1LimitRange', 201: 'IoK8sApiCoreV1LimitRange', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'partially update the specified LimitRange',
      operationId: 'patchCoreV1NamespacedLimitRange',
    },
  })
  .get('/api/v1/namespaces/:namespace/persistentvolumeclaims', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listCoreV1NamespacedPersistentVolumeClaimParams,
    query: ApiModel.listCoreV1NamespacedPersistentVolumeClaimQuery,
    response: { 200: 'IoK8sApiCoreV1PersistentVolumeClaimList', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'list or watch objects of kind PersistentVolumeClaim',
      operationId: 'listCoreV1NamespacedPersistentVolumeClaim',
    },
  })
  .post('/api/v1/namespaces/:namespace/persistentvolumeclaims', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createCoreV1NamespacedPersistentVolumeClaimParams,
    query: ApiModel.createCoreV1NamespacedPersistentVolumeClaimQuery,
    response: {
      200: 'IoK8sApiCoreV1PersistentVolumeClaim',
      201: 'IoK8sApiCoreV1PersistentVolumeClaim',
      202: 'IoK8sApiCoreV1PersistentVolumeClaim',
      401: t.Void(),
    },
    detail: {
      tags: ['core_v1'],
      description: 'create a PersistentVolumeClaim',
      operationId: 'createCoreV1NamespacedPersistentVolumeClaim',
    },
  })
  .delete('/api/v1/namespaces/:namespace/persistentvolumeclaims', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteCoreV1CollectionNamespacedPersistentVolumeClaimParams,
    query: ApiModel.deleteCoreV1CollectionNamespacedPersistentVolumeClaimQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1Status', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'delete collection of PersistentVolumeClaim',
      operationId: 'deleteCoreV1CollectionNamespacedPersistentVolumeClaim',
    },
  })
  .get('/api/v1/namespaces/:namespace/persistentvolumeclaims/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.readCoreV1NamespacedPersistentVolumeClaimParams,
    query: ApiModel.readCoreV1NamespacedPersistentVolumeClaimQuery,
    response: { 200: 'IoK8sApiCoreV1PersistentVolumeClaim', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'read the specified PersistentVolumeClaim',
      operationId: 'readCoreV1NamespacedPersistentVolumeClaim',
    },
  })
  .put('/api/v1/namespaces/:namespace/persistentvolumeclaims/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.replaceCoreV1NamespacedPersistentVolumeClaimParams,
    query: ApiModel.replaceCoreV1NamespacedPersistentVolumeClaimQuery,
    response: {
      200: 'IoK8sApiCoreV1PersistentVolumeClaim',
      201: 'IoK8sApiCoreV1PersistentVolumeClaim',
      401: t.Void(),
    },
    detail: {
      tags: ['core_v1'],
      description: 'replace the specified PersistentVolumeClaim',
      operationId: 'replaceCoreV1NamespacedPersistentVolumeClaim',
    },
  })
  .delete('/api/v1/namespaces/:namespace/persistentvolumeclaims/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteCoreV1NamespacedPersistentVolumeClaimParams,
    query: ApiModel.deleteCoreV1NamespacedPersistentVolumeClaimQuery,
    response: {
      200: 'IoK8sApiCoreV1PersistentVolumeClaim',
      202: 'IoK8sApiCoreV1PersistentVolumeClaim',
      401: t.Void(),
    },
    detail: {
      tags: ['core_v1'],
      description: 'delete a PersistentVolumeClaim',
      operationId: 'deleteCoreV1NamespacedPersistentVolumeClaim',
    },
  })
  .patch('/api/v1/namespaces/:namespace/persistentvolumeclaims/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchCoreV1NamespacedPersistentVolumeClaimParams,
    query: ApiModel.patchCoreV1NamespacedPersistentVolumeClaimQuery,
    response: {
      200: 'IoK8sApiCoreV1PersistentVolumeClaim',
      201: 'IoK8sApiCoreV1PersistentVolumeClaim',
      401: t.Void(),
    },
    detail: {
      tags: ['core_v1'],
      description: 'partially update the specified PersistentVolumeClaim',
      operationId: 'patchCoreV1NamespacedPersistentVolumeClaim',
    },
  })
  .get(
    '/api/v1/namespaces/:namespace/persistentvolumeclaims/:name/status',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.readCoreV1NamespacedPersistentVolumeClaimStatusParams,
      query: ApiModel.readCoreV1NamespacedPersistentVolumeClaimStatusQuery,
      response: { 200: 'IoK8sApiCoreV1PersistentVolumeClaim', 401: t.Void() },
      detail: {
        tags: ['core_v1'],
        description: 'read status of the specified PersistentVolumeClaim',
        operationId: 'readCoreV1NamespacedPersistentVolumeClaimStatus',
      },
    },
  )
  .put(
    '/api/v1/namespaces/:namespace/persistentvolumeclaims/:name/status',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.replaceCoreV1NamespacedPersistentVolumeClaimStatusParams,
      query: ApiModel.replaceCoreV1NamespacedPersistentVolumeClaimStatusQuery,
      response: {
        200: 'IoK8sApiCoreV1PersistentVolumeClaim',
        201: 'IoK8sApiCoreV1PersistentVolumeClaim',
        401: t.Void(),
      },
      detail: {
        tags: ['core_v1'],
        description: 'replace status of the specified PersistentVolumeClaim',
        operationId: 'replaceCoreV1NamespacedPersistentVolumeClaimStatus',
      },
    },
  )
  .patch(
    '/api/v1/namespaces/:namespace/persistentvolumeclaims/:name/status',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.patchCoreV1NamespacedPersistentVolumeClaimStatusParams,
      query: ApiModel.patchCoreV1NamespacedPersistentVolumeClaimStatusQuery,
      response: {
        200: 'IoK8sApiCoreV1PersistentVolumeClaim',
        201: 'IoK8sApiCoreV1PersistentVolumeClaim',
        401: t.Void(),
      },
      detail: {
        tags: ['core_v1'],
        description: 'partially update status of the specified PersistentVolumeClaim',
        operationId: 'patchCoreV1NamespacedPersistentVolumeClaimStatus',
      },
    },
  )
  .get('/api/v1/namespaces/:namespace/pods', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listCoreV1NamespacedPodParams,
    query: ApiModel.listCoreV1NamespacedPodQuery,
    response: { 200: 'IoK8sApiCoreV1PodList', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'list or watch objects of kind Pod',
      operationId: 'listCoreV1NamespacedPod',
    },
  })
  .post('/api/v1/namespaces/:namespace/pods', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createCoreV1NamespacedPodParams,
    query: ApiModel.createCoreV1NamespacedPodQuery,
    response: {
      200: 'IoK8sApiCoreV1Pod',
      201: 'IoK8sApiCoreV1Pod',
      202: 'IoK8sApiCoreV1Pod',
      401: t.Void(),
    },
    detail: {
      tags: ['core_v1'],
      description: 'create a Pod',
      operationId: 'createCoreV1NamespacedPod',
    },
  })
  .delete('/api/v1/namespaces/:namespace/pods', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteCoreV1CollectionNamespacedPodParams,
    query: ApiModel.deleteCoreV1CollectionNamespacedPodQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1Status', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'delete collection of Pod',
      operationId: 'deleteCoreV1CollectionNamespacedPod',
    },
  })
  .get('/api/v1/namespaces/:namespace/pods/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.readCoreV1NamespacedPodParams,
    query: ApiModel.readCoreV1NamespacedPodQuery,
    response: { 200: 'IoK8sApiCoreV1Pod', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'read the specified Pod',
      operationId: 'readCoreV1NamespacedPod',
    },
  })
  .put('/api/v1/namespaces/:namespace/pods/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.replaceCoreV1NamespacedPodParams,
    query: ApiModel.replaceCoreV1NamespacedPodQuery,
    response: { 200: 'IoK8sApiCoreV1Pod', 201: 'IoK8sApiCoreV1Pod', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'replace the specified Pod',
      operationId: 'replaceCoreV1NamespacedPod',
    },
  })
  .delete('/api/v1/namespaces/:namespace/pods/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteCoreV1NamespacedPodParams,
    query: ApiModel.deleteCoreV1NamespacedPodQuery,
    response: { 200: 'IoK8sApiCoreV1Pod', 202: 'IoK8sApiCoreV1Pod', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'delete a Pod',
      operationId: 'deleteCoreV1NamespacedPod',
    },
  })
  .patch('/api/v1/namespaces/:namespace/pods/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchCoreV1NamespacedPodParams,
    query: ApiModel.patchCoreV1NamespacedPodQuery,
    response: { 200: 'IoK8sApiCoreV1Pod', 201: 'IoK8sApiCoreV1Pod', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'partially update the specified Pod',
      operationId: 'patchCoreV1NamespacedPod',
    },
  })
  .get('/api/v1/namespaces/:namespace/pods/:name/attach', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.connectCoreV1GetNamespacedPodAttachParams,
    query: ApiModel.connectCoreV1GetNamespacedPodAttachQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'connect GET requests to attach of Pod',
      operationId: 'connectCoreV1GetNamespacedPodAttach',
    },
  })
  .post('/api/v1/namespaces/:namespace/pods/:name/attach', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.connectCoreV1PostNamespacedPodAttachParams,
    query: ApiModel.connectCoreV1PostNamespacedPodAttachQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'connect POST requests to attach of Pod',
      operationId: 'connectCoreV1PostNamespacedPodAttach',
    },
  })
  .post('/api/v1/namespaces/:namespace/pods/:name/binding', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createCoreV1NamespacedPodBindingParams,
    query: ApiModel.createCoreV1NamespacedPodBindingQuery,
    response: {
      200: 'IoK8sApiCoreV1Binding',
      201: 'IoK8sApiCoreV1Binding',
      202: 'IoK8sApiCoreV1Binding',
      401: t.Void(),
    },
    detail: {
      tags: ['core_v1'],
      description: 'create binding of a Pod',
      operationId: 'createCoreV1NamespacedPodBinding',
    },
  })
  .get('/api/v1/namespaces/:namespace/pods/:name/dynamic', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.readCoreV1NamespacedPodDynamicParams,
    query: ApiModel.readCoreV1NamespacedPodDynamicQuery,
    response: { 200: 'IoK8sApiCoreV1Pod', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'read dynamic of the specified Pod',
      operationId: 'readCoreV1NamespacedPodDynamic',
    },
  })
  .put('/api/v1/namespaces/:namespace/pods/:name/dynamic', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.replaceCoreV1NamespacedPodDynamicParams,
    query: ApiModel.replaceCoreV1NamespacedPodDynamicQuery,
    response: { 200: 'IoK8sApiCoreV1Pod', 201: 'IoK8sApiCoreV1Pod', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'replace dynamic of the specified Pod',
      operationId: 'replaceCoreV1NamespacedPodDynamic',
    },
  })
  .patch('/api/v1/namespaces/:namespace/pods/:name/dynamic', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchCoreV1NamespacedPodDynamicParams,
    query: ApiModel.patchCoreV1NamespacedPodDynamicQuery,
    response: { 200: 'IoK8sApiCoreV1Pod', 201: 'IoK8sApiCoreV1Pod', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'partially update dynamic of the specified Pod',
      operationId: 'patchCoreV1NamespacedPodDynamic',
    },
  })
  .get('/api/v1/namespaces/:namespace/pods/:name/ephemeralcontainers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.readCoreV1NamespacedPodEphemeralcontainersParams,
    query: ApiModel.readCoreV1NamespacedPodEphemeralcontainersQuery,
    response: { 200: 'IoK8sApiCoreV1Pod', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'read ephemeralcontainers of the specified Pod',
      operationId: 'readCoreV1NamespacedPodEphemeralcontainers',
    },
  })
  .put('/api/v1/namespaces/:namespace/pods/:name/ephemeralcontainers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.replaceCoreV1NamespacedPodEphemeralcontainersParams,
    query: ApiModel.replaceCoreV1NamespacedPodEphemeralcontainersQuery,
    response: { 200: 'IoK8sApiCoreV1Pod', 201: 'IoK8sApiCoreV1Pod', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'replace ephemeralcontainers of the specified Pod',
      operationId: 'replaceCoreV1NamespacedPodEphemeralcontainers',
    },
  })
  .patch(
    '/api/v1/namespaces/:namespace/pods/:name/ephemeralcontainers',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.patchCoreV1NamespacedPodEphemeralcontainersParams,
      query: ApiModel.patchCoreV1NamespacedPodEphemeralcontainersQuery,
      response: { 200: 'IoK8sApiCoreV1Pod', 201: 'IoK8sApiCoreV1Pod', 401: t.Void() },
      detail: {
        tags: ['core_v1'],
        description: 'partially update ephemeralcontainers of the specified Pod',
        operationId: 'patchCoreV1NamespacedPodEphemeralcontainers',
      },
    },
  )
  .post('/api/v1/namespaces/:namespace/pods/:name/eviction', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createCoreV1NamespacedPodEvictionParams,
    query: ApiModel.createCoreV1NamespacedPodEvictionQuery,
    response: {
      200: 'IoK8sApiPolicyV1Eviction',
      201: 'IoK8sApiPolicyV1Eviction',
      202: 'IoK8sApiPolicyV1Eviction',
      401: t.Void(),
    },
    detail: {
      tags: ['core_v1'],
      description: 'create eviction of a Pod',
      operationId: 'createCoreV1NamespacedPodEviction',
    },
  })
  .get('/api/v1/namespaces/:namespace/pods/:name/exec', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.connectCoreV1GetNamespacedPodExecParams,
    query: ApiModel.connectCoreV1GetNamespacedPodExecQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'connect GET requests to exec of Pod',
      operationId: 'connectCoreV1GetNamespacedPodExec',
    },
  })
  .post('/api/v1/namespaces/:namespace/pods/:name/exec', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.connectCoreV1PostNamespacedPodExecParams,
    query: ApiModel.connectCoreV1PostNamespacedPodExecQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'connect POST requests to exec of Pod',
      operationId: 'connectCoreV1PostNamespacedPodExec',
    },
  })
  .get('/api/v1/namespaces/:namespace/pods/:name/log', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.readCoreV1NamespacedPodLogParams,
    query: ApiModel.readCoreV1NamespacedPodLogQuery,
    response: { 200: ApiModel.readCoreV1NamespacedPodLogResponse200, 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'read log of the specified Pod',
      operationId: 'readCoreV1NamespacedPodLog',
    },
  })
  .get('/api/v1/namespaces/:namespace/pods/:name/portforward', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.connectCoreV1GetNamespacedPodPortforwardParams,
    query: ApiModel.connectCoreV1GetNamespacedPodPortforwardQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'connect GET requests to portforward of Pod',
      operationId: 'connectCoreV1GetNamespacedPodPortforward',
    },
  })
  .post('/api/v1/namespaces/:namespace/pods/:name/portforward', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.connectCoreV1PostNamespacedPodPortforwardParams,
    query: ApiModel.connectCoreV1PostNamespacedPodPortforwardQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'connect POST requests to portforward of Pod',
      operationId: 'connectCoreV1PostNamespacedPodPortforward',
    },
  })
  .get('/api/v1/namespaces/:namespace/pods/:name/proxy', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.connectCoreV1GetNamespacedPodProxyParams,
    query: ApiModel.connectCoreV1GetNamespacedPodProxyQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'connect GET requests to proxy of Pod',
      operationId: 'connectCoreV1GetNamespacedPodProxy',
    },
  })
  .put('/api/v1/namespaces/:namespace/pods/:name/proxy', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.connectCoreV1PutNamespacedPodProxyParams,
    query: ApiModel.connectCoreV1PutNamespacedPodProxyQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'connect PUT requests to proxy of Pod',
      operationId: 'connectCoreV1PutNamespacedPodProxy',
    },
  })
  .post('/api/v1/namespaces/:namespace/pods/:name/proxy', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.connectCoreV1PostNamespacedPodProxyParams,
    query: ApiModel.connectCoreV1PostNamespacedPodProxyQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'connect POST requests to proxy of Pod',
      operationId: 'connectCoreV1PostNamespacedPodProxy',
    },
  })
  .delete('/api/v1/namespaces/:namespace/pods/:name/proxy', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.connectCoreV1DeleteNamespacedPodProxyParams,
    query: ApiModel.connectCoreV1DeleteNamespacedPodProxyQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'connect DELETE requests to proxy of Pod',
      operationId: 'connectCoreV1DeleteNamespacedPodProxy',
    },
  })
  .options('/api/v1/namespaces/:namespace/pods/:name/proxy', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.connectCoreV1OptionsNamespacedPodProxyParams,
    query: ApiModel.connectCoreV1OptionsNamespacedPodProxyQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'connect OPTIONS requests to proxy of Pod',
      operationId: 'connectCoreV1OptionsNamespacedPodProxy',
    },
  })
  .head('/api/v1/namespaces/:namespace/pods/:name/proxy', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.connectCoreV1HeadNamespacedPodProxyParams,
    query: ApiModel.connectCoreV1HeadNamespacedPodProxyQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'connect HEAD requests to proxy of Pod',
      operationId: 'connectCoreV1HeadNamespacedPodProxy',
    },
  })
  .patch('/api/v1/namespaces/:namespace/pods/:name/proxy', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.connectCoreV1PatchNamespacedPodProxyParams,
    query: ApiModel.connectCoreV1PatchNamespacedPodProxyQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'connect PATCH requests to proxy of Pod',
      operationId: 'connectCoreV1PatchNamespacedPodProxy',
    },
  })
  .get('/api/v1/namespaces/:namespace/pods/:name/proxy/:path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.connectCoreV1GetNamespacedPodProxyWithPathParams,
    query: ApiModel.connectCoreV1GetNamespacedPodProxyWithPathQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'connect GET requests to proxy of Pod',
      operationId: 'connectCoreV1GetNamespacedPodProxyWithPath',
    },
  })
  .put('/api/v1/namespaces/:namespace/pods/:name/proxy/:path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.connectCoreV1PutNamespacedPodProxyWithPathParams,
    query: ApiModel.connectCoreV1PutNamespacedPodProxyWithPathQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'connect PUT requests to proxy of Pod',
      operationId: 'connectCoreV1PutNamespacedPodProxyWithPath',
    },
  })
  .post('/api/v1/namespaces/:namespace/pods/:name/proxy/:path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.connectCoreV1PostNamespacedPodProxyWithPathParams,
    query: ApiModel.connectCoreV1PostNamespacedPodProxyWithPathQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'connect POST requests to proxy of Pod',
      operationId: 'connectCoreV1PostNamespacedPodProxyWithPath',
    },
  })
  .delete('/api/v1/namespaces/:namespace/pods/:name/proxy/:path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.connectCoreV1DeleteNamespacedPodProxyWithPathParams,
    query: ApiModel.connectCoreV1DeleteNamespacedPodProxyWithPathQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'connect DELETE requests to proxy of Pod',
      operationId: 'connectCoreV1DeleteNamespacedPodProxyWithPath',
    },
  })
  .options('/api/v1/namespaces/:namespace/pods/:name/proxy/:path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.connectCoreV1OptionsNamespacedPodProxyWithPathParams,
    query: ApiModel.connectCoreV1OptionsNamespacedPodProxyWithPathQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'connect OPTIONS requests to proxy of Pod',
      operationId: 'connectCoreV1OptionsNamespacedPodProxyWithPath',
    },
  })
  .head('/api/v1/namespaces/:namespace/pods/:name/proxy/:path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.connectCoreV1HeadNamespacedPodProxyWithPathParams,
    query: ApiModel.connectCoreV1HeadNamespacedPodProxyWithPathQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'connect HEAD requests to proxy of Pod',
      operationId: 'connectCoreV1HeadNamespacedPodProxyWithPath',
    },
  })
  .patch('/api/v1/namespaces/:namespace/pods/:name/proxy/:path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.connectCoreV1PatchNamespacedPodProxyWithPathParams,
    query: ApiModel.connectCoreV1PatchNamespacedPodProxyWithPathQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'connect PATCH requests to proxy of Pod',
      operationId: 'connectCoreV1PatchNamespacedPodProxyWithPath',
    },
  })
  .get('/api/v1/namespaces/:namespace/pods/:name/resize', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.readCoreV1NamespacedPodResizeParams,
    query: ApiModel.readCoreV1NamespacedPodResizeQuery,
    response: { 200: 'IoK8sApiCoreV1Pod', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'read resize of the specified Pod',
      operationId: 'readCoreV1NamespacedPodResize',
    },
  })
  .put('/api/v1/namespaces/:namespace/pods/:name/resize', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.replaceCoreV1NamespacedPodResizeParams,
    query: ApiModel.replaceCoreV1NamespacedPodResizeQuery,
    response: { 200: 'IoK8sApiCoreV1Pod', 201: 'IoK8sApiCoreV1Pod', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'replace resize of the specified Pod',
      operationId: 'replaceCoreV1NamespacedPodResize',
    },
  })
  .patch('/api/v1/namespaces/:namespace/pods/:name/resize', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchCoreV1NamespacedPodResizeParams,
    query: ApiModel.patchCoreV1NamespacedPodResizeQuery,
    response: { 200: 'IoK8sApiCoreV1Pod', 201: 'IoK8sApiCoreV1Pod', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'partially update resize of the specified Pod',
      operationId: 'patchCoreV1NamespacedPodResize',
    },
  })
  .get('/api/v1/namespaces/:namespace/pods/:name/status', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.readCoreV1NamespacedPodStatusParams,
    query: ApiModel.readCoreV1NamespacedPodStatusQuery,
    response: { 200: 'IoK8sApiCoreV1Pod', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'read status of the specified Pod',
      operationId: 'readCoreV1NamespacedPodStatus',
    },
  })
  .put('/api/v1/namespaces/:namespace/pods/:name/status', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.replaceCoreV1NamespacedPodStatusParams,
    query: ApiModel.replaceCoreV1NamespacedPodStatusQuery,
    response: { 200: 'IoK8sApiCoreV1Pod', 201: 'IoK8sApiCoreV1Pod', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'replace status of the specified Pod',
      operationId: 'replaceCoreV1NamespacedPodStatus',
    },
  })
  .patch('/api/v1/namespaces/:namespace/pods/:name/status', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchCoreV1NamespacedPodStatusParams,
    query: ApiModel.patchCoreV1NamespacedPodStatusQuery,
    response: { 200: 'IoK8sApiCoreV1Pod', 201: 'IoK8sApiCoreV1Pod', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'partially update status of the specified Pod',
      operationId: 'patchCoreV1NamespacedPodStatus',
    },
  })
  .get('/api/v1/namespaces/:namespace/podtemplates', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listCoreV1NamespacedPodTemplateParams,
    query: ApiModel.listCoreV1NamespacedPodTemplateQuery,
    response: { 200: 'IoK8sApiCoreV1PodTemplateList', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'list or watch objects of kind PodTemplate',
      operationId: 'listCoreV1NamespacedPodTemplate',
    },
  })
  .post('/api/v1/namespaces/:namespace/podtemplates', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createCoreV1NamespacedPodTemplateParams,
    query: ApiModel.createCoreV1NamespacedPodTemplateQuery,
    response: {
      200: 'IoK8sApiCoreV1PodTemplate',
      201: 'IoK8sApiCoreV1PodTemplate',
      202: 'IoK8sApiCoreV1PodTemplate',
      401: t.Void(),
    },
    detail: {
      tags: ['core_v1'],
      description: 'create a PodTemplate',
      operationId: 'createCoreV1NamespacedPodTemplate',
    },
  })
  .delete('/api/v1/namespaces/:namespace/podtemplates', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteCoreV1CollectionNamespacedPodTemplateParams,
    query: ApiModel.deleteCoreV1CollectionNamespacedPodTemplateQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1Status', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'delete collection of PodTemplate',
      operationId: 'deleteCoreV1CollectionNamespacedPodTemplate',
    },
  })
  .get('/api/v1/namespaces/:namespace/podtemplates/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.readCoreV1NamespacedPodTemplateParams,
    query: ApiModel.readCoreV1NamespacedPodTemplateQuery,
    response: { 200: 'IoK8sApiCoreV1PodTemplate', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'read the specified PodTemplate',
      operationId: 'readCoreV1NamespacedPodTemplate',
    },
  })
  .put('/api/v1/namespaces/:namespace/podtemplates/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.replaceCoreV1NamespacedPodTemplateParams,
    query: ApiModel.replaceCoreV1NamespacedPodTemplateQuery,
    response: { 200: 'IoK8sApiCoreV1PodTemplate', 201: 'IoK8sApiCoreV1PodTemplate', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'replace the specified PodTemplate',
      operationId: 'replaceCoreV1NamespacedPodTemplate',
    },
  })
  .delete('/api/v1/namespaces/:namespace/podtemplates/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteCoreV1NamespacedPodTemplateParams,
    query: ApiModel.deleteCoreV1NamespacedPodTemplateQuery,
    response: { 200: 'IoK8sApiCoreV1PodTemplate', 202: 'IoK8sApiCoreV1PodTemplate', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'delete a PodTemplate',
      operationId: 'deleteCoreV1NamespacedPodTemplate',
    },
  })
  .patch('/api/v1/namespaces/:namespace/podtemplates/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchCoreV1NamespacedPodTemplateParams,
    query: ApiModel.patchCoreV1NamespacedPodTemplateQuery,
    response: { 200: 'IoK8sApiCoreV1PodTemplate', 201: 'IoK8sApiCoreV1PodTemplate', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'partially update the specified PodTemplate',
      operationId: 'patchCoreV1NamespacedPodTemplate',
    },
  })
  .get('/api/v1/namespaces/:namespace/replicationcontrollers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listCoreV1NamespacedReplicationControllerParams,
    query: ApiModel.listCoreV1NamespacedReplicationControllerQuery,
    response: { 200: 'IoK8sApiCoreV1ReplicationControllerList', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'list or watch objects of kind ReplicationController',
      operationId: 'listCoreV1NamespacedReplicationController',
    },
  })
  .post('/api/v1/namespaces/:namespace/replicationcontrollers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createCoreV1NamespacedReplicationControllerParams,
    query: ApiModel.createCoreV1NamespacedReplicationControllerQuery,
    response: {
      200: 'IoK8sApiCoreV1ReplicationController',
      201: 'IoK8sApiCoreV1ReplicationController',
      202: 'IoK8sApiCoreV1ReplicationController',
      401: t.Void(),
    },
    detail: {
      tags: ['core_v1'],
      description: 'create a ReplicationController',
      operationId: 'createCoreV1NamespacedReplicationController',
    },
  })
  .delete('/api/v1/namespaces/:namespace/replicationcontrollers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteCoreV1CollectionNamespacedReplicationControllerParams,
    query: ApiModel.deleteCoreV1CollectionNamespacedReplicationControllerQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1Status', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'delete collection of ReplicationController',
      operationId: 'deleteCoreV1CollectionNamespacedReplicationController',
    },
  })
  .get('/api/v1/namespaces/:namespace/replicationcontrollers/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.readCoreV1NamespacedReplicationControllerParams,
    query: ApiModel.readCoreV1NamespacedReplicationControllerQuery,
    response: { 200: 'IoK8sApiCoreV1ReplicationController', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'read the specified ReplicationController',
      operationId: 'readCoreV1NamespacedReplicationController',
    },
  })
  .put('/api/v1/namespaces/:namespace/replicationcontrollers/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.replaceCoreV1NamespacedReplicationControllerParams,
    query: ApiModel.replaceCoreV1NamespacedReplicationControllerQuery,
    response: {
      200: 'IoK8sApiCoreV1ReplicationController',
      201: 'IoK8sApiCoreV1ReplicationController',
      401: t.Void(),
    },
    detail: {
      tags: ['core_v1'],
      description: 'replace the specified ReplicationController',
      operationId: 'replaceCoreV1NamespacedReplicationController',
    },
  })
  .delete('/api/v1/namespaces/:namespace/replicationcontrollers/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteCoreV1NamespacedReplicationControllerParams,
    query: ApiModel.deleteCoreV1NamespacedReplicationControllerQuery,
    response: {
      200: 'IoK8sApimachineryPkgApisMetaV1Status',
      202: 'IoK8sApimachineryPkgApisMetaV1Status',
      401: t.Void(),
    },
    detail: {
      tags: ['core_v1'],
      description: 'delete a ReplicationController',
      operationId: 'deleteCoreV1NamespacedReplicationController',
    },
  })
  .patch('/api/v1/namespaces/:namespace/replicationcontrollers/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchCoreV1NamespacedReplicationControllerParams,
    query: ApiModel.patchCoreV1NamespacedReplicationControllerQuery,
    response: {
      200: 'IoK8sApiCoreV1ReplicationController',
      201: 'IoK8sApiCoreV1ReplicationController',
      401: t.Void(),
    },
    detail: {
      tags: ['core_v1'],
      description: 'partially update the specified ReplicationController',
      operationId: 'patchCoreV1NamespacedReplicationController',
    },
  })
  .get(
    '/api/v1/namespaces/:namespace/replicationcontrollers/:name/scale',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.readCoreV1NamespacedReplicationControllerScaleParams,
      query: ApiModel.readCoreV1NamespacedReplicationControllerScaleQuery,
      response: { 200: 'IoK8sApiAutoscalingV1Scale', 401: t.Void() },
      detail: {
        tags: ['core_v1'],
        description: 'read scale of the specified ReplicationController',
        operationId: 'readCoreV1NamespacedReplicationControllerScale',
      },
    },
  )
  .put(
    '/api/v1/namespaces/:namespace/replicationcontrollers/:name/scale',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.replaceCoreV1NamespacedReplicationControllerScaleParams,
      query: ApiModel.replaceCoreV1NamespacedReplicationControllerScaleQuery,
      response: {
        200: 'IoK8sApiAutoscalingV1Scale',
        201: 'IoK8sApiAutoscalingV1Scale',
        401: t.Void(),
      },
      detail: {
        tags: ['core_v1'],
        description: 'replace scale of the specified ReplicationController',
        operationId: 'replaceCoreV1NamespacedReplicationControllerScale',
      },
    },
  )
  .patch(
    '/api/v1/namespaces/:namespace/replicationcontrollers/:name/scale',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.patchCoreV1NamespacedReplicationControllerScaleParams,
      query: ApiModel.patchCoreV1NamespacedReplicationControllerScaleQuery,
      response: {
        200: 'IoK8sApiAutoscalingV1Scale',
        201: 'IoK8sApiAutoscalingV1Scale',
        401: t.Void(),
      },
      detail: {
        tags: ['core_v1'],
        description: 'partially update scale of the specified ReplicationController',
        operationId: 'patchCoreV1NamespacedReplicationControllerScale',
      },
    },
  )
  .get(
    '/api/v1/namespaces/:namespace/replicationcontrollers/:name/status',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.readCoreV1NamespacedReplicationControllerStatusParams,
      query: ApiModel.readCoreV1NamespacedReplicationControllerStatusQuery,
      response: { 200: 'IoK8sApiCoreV1ReplicationController', 401: t.Void() },
      detail: {
        tags: ['core_v1'],
        description: 'read status of the specified ReplicationController',
        operationId: 'readCoreV1NamespacedReplicationControllerStatus',
      },
    },
  )
  .put(
    '/api/v1/namespaces/:namespace/replicationcontrollers/:name/status',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.replaceCoreV1NamespacedReplicationControllerStatusParams,
      query: ApiModel.replaceCoreV1NamespacedReplicationControllerStatusQuery,
      response: {
        200: 'IoK8sApiCoreV1ReplicationController',
        201: 'IoK8sApiCoreV1ReplicationController',
        401: t.Void(),
      },
      detail: {
        tags: ['core_v1'],
        description: 'replace status of the specified ReplicationController',
        operationId: 'replaceCoreV1NamespacedReplicationControllerStatus',
      },
    },
  )
  .patch(
    '/api/v1/namespaces/:namespace/replicationcontrollers/:name/status',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.patchCoreV1NamespacedReplicationControllerStatusParams,
      query: ApiModel.patchCoreV1NamespacedReplicationControllerStatusQuery,
      response: {
        200: 'IoK8sApiCoreV1ReplicationController',
        201: 'IoK8sApiCoreV1ReplicationController',
        401: t.Void(),
      },
      detail: {
        tags: ['core_v1'],
        description: 'partially update status of the specified ReplicationController',
        operationId: 'patchCoreV1NamespacedReplicationControllerStatus',
      },
    },
  )
  .get('/api/v1/namespaces/:namespace/resourcequotas', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listCoreV1NamespacedResourceQuotaParams,
    query: ApiModel.listCoreV1NamespacedResourceQuotaQuery,
    response: { 200: 'IoK8sApiCoreV1ResourceQuotaList', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'list or watch objects of kind ResourceQuota',
      operationId: 'listCoreV1NamespacedResourceQuota',
    },
  })
  .post('/api/v1/namespaces/:namespace/resourcequotas', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createCoreV1NamespacedResourceQuotaParams,
    query: ApiModel.createCoreV1NamespacedResourceQuotaQuery,
    response: {
      200: 'IoK8sApiCoreV1ResourceQuota',
      201: 'IoK8sApiCoreV1ResourceQuota',
      202: 'IoK8sApiCoreV1ResourceQuota',
      401: t.Void(),
    },
    detail: {
      tags: ['core_v1'],
      description: 'create a ResourceQuota',
      operationId: 'createCoreV1NamespacedResourceQuota',
    },
  })
  .delete('/api/v1/namespaces/:namespace/resourcequotas', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteCoreV1CollectionNamespacedResourceQuotaParams,
    query: ApiModel.deleteCoreV1CollectionNamespacedResourceQuotaQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1Status', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'delete collection of ResourceQuota',
      operationId: 'deleteCoreV1CollectionNamespacedResourceQuota',
    },
  })
  .get('/api/v1/namespaces/:namespace/resourcequotas/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.readCoreV1NamespacedResourceQuotaParams,
    query: ApiModel.readCoreV1NamespacedResourceQuotaQuery,
    response: { 200: 'IoK8sApiCoreV1ResourceQuota', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'read the specified ResourceQuota',
      operationId: 'readCoreV1NamespacedResourceQuota',
    },
  })
  .put('/api/v1/namespaces/:namespace/resourcequotas/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.replaceCoreV1NamespacedResourceQuotaParams,
    query: ApiModel.replaceCoreV1NamespacedResourceQuotaQuery,
    response: {
      200: 'IoK8sApiCoreV1ResourceQuota',
      201: 'IoK8sApiCoreV1ResourceQuota',
      401: t.Void(),
    },
    detail: {
      tags: ['core_v1'],
      description: 'replace the specified ResourceQuota',
      operationId: 'replaceCoreV1NamespacedResourceQuota',
    },
  })
  .delete('/api/v1/namespaces/:namespace/resourcequotas/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteCoreV1NamespacedResourceQuotaParams,
    query: ApiModel.deleteCoreV1NamespacedResourceQuotaQuery,
    response: {
      200: 'IoK8sApiCoreV1ResourceQuota',
      202: 'IoK8sApiCoreV1ResourceQuota',
      401: t.Void(),
    },
    detail: {
      tags: ['core_v1'],
      description: 'delete a ResourceQuota',
      operationId: 'deleteCoreV1NamespacedResourceQuota',
    },
  })
  .patch('/api/v1/namespaces/:namespace/resourcequotas/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchCoreV1NamespacedResourceQuotaParams,
    query: ApiModel.patchCoreV1NamespacedResourceQuotaQuery,
    response: {
      200: 'IoK8sApiCoreV1ResourceQuota',
      201: 'IoK8sApiCoreV1ResourceQuota',
      401: t.Void(),
    },
    detail: {
      tags: ['core_v1'],
      description: 'partially update the specified ResourceQuota',
      operationId: 'patchCoreV1NamespacedResourceQuota',
    },
  })
  .get('/api/v1/namespaces/:namespace/resourcequotas/:name/status', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.readCoreV1NamespacedResourceQuotaStatusParams,
    query: ApiModel.readCoreV1NamespacedResourceQuotaStatusQuery,
    response: { 200: 'IoK8sApiCoreV1ResourceQuota', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'read status of the specified ResourceQuota',
      operationId: 'readCoreV1NamespacedResourceQuotaStatus',
    },
  })
  .put('/api/v1/namespaces/:namespace/resourcequotas/:name/status', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.replaceCoreV1NamespacedResourceQuotaStatusParams,
    query: ApiModel.replaceCoreV1NamespacedResourceQuotaStatusQuery,
    response: {
      200: 'IoK8sApiCoreV1ResourceQuota',
      201: 'IoK8sApiCoreV1ResourceQuota',
      401: t.Void(),
    },
    detail: {
      tags: ['core_v1'],
      description: 'replace status of the specified ResourceQuota',
      operationId: 'replaceCoreV1NamespacedResourceQuotaStatus',
    },
  })
  .patch('/api/v1/namespaces/:namespace/resourcequotas/:name/status', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchCoreV1NamespacedResourceQuotaStatusParams,
    query: ApiModel.patchCoreV1NamespacedResourceQuotaStatusQuery,
    response: {
      200: 'IoK8sApiCoreV1ResourceQuota',
      201: 'IoK8sApiCoreV1ResourceQuota',
      401: t.Void(),
    },
    detail: {
      tags: ['core_v1'],
      description: 'partially update status of the specified ResourceQuota',
      operationId: 'patchCoreV1NamespacedResourceQuotaStatus',
    },
  })
  .get('/api/v1/namespaces/:namespace/secrets', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listCoreV1NamespacedSecretParams,
    query: ApiModel.listCoreV1NamespacedSecretQuery,
    response: { 200: 'IoK8sApiCoreV1SecretList', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'list or watch objects of kind Secret',
      operationId: 'listCoreV1NamespacedSecret',
    },
  })
  .post('/api/v1/namespaces/:namespace/secrets', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createCoreV1NamespacedSecretParams,
    query: ApiModel.createCoreV1NamespacedSecretQuery,
    response: {
      200: 'IoK8sApiCoreV1Secret',
      201: 'IoK8sApiCoreV1Secret',
      202: 'IoK8sApiCoreV1Secret',
      401: t.Void(),
    },
    detail: {
      tags: ['core_v1'],
      description: 'create a Secret',
      operationId: 'createCoreV1NamespacedSecret',
    },
  })
  .delete('/api/v1/namespaces/:namespace/secrets', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteCoreV1CollectionNamespacedSecretParams,
    query: ApiModel.deleteCoreV1CollectionNamespacedSecretQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1Status', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'delete collection of Secret',
      operationId: 'deleteCoreV1CollectionNamespacedSecret',
    },
  })
  .get('/api/v1/namespaces/:namespace/secrets/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.readCoreV1NamespacedSecretParams,
    query: ApiModel.readCoreV1NamespacedSecretQuery,
    response: { 200: 'IoK8sApiCoreV1Secret', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'read the specified Secret',
      operationId: 'readCoreV1NamespacedSecret',
    },
  })
  .put('/api/v1/namespaces/:namespace/secrets/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.replaceCoreV1NamespacedSecretParams,
    query: ApiModel.replaceCoreV1NamespacedSecretQuery,
    response: { 200: 'IoK8sApiCoreV1Secret', 201: 'IoK8sApiCoreV1Secret', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'replace the specified Secret',
      operationId: 'replaceCoreV1NamespacedSecret',
    },
  })
  .delete('/api/v1/namespaces/:namespace/secrets/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteCoreV1NamespacedSecretParams,
    query: ApiModel.deleteCoreV1NamespacedSecretQuery,
    response: {
      200: 'IoK8sApimachineryPkgApisMetaV1Status',
      202: 'IoK8sApimachineryPkgApisMetaV1Status',
      401: t.Void(),
    },
    detail: {
      tags: ['core_v1'],
      description: 'delete a Secret',
      operationId: 'deleteCoreV1NamespacedSecret',
    },
  })
  .patch('/api/v1/namespaces/:namespace/secrets/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchCoreV1NamespacedSecretParams,
    query: ApiModel.patchCoreV1NamespacedSecretQuery,
    response: { 200: 'IoK8sApiCoreV1Secret', 201: 'IoK8sApiCoreV1Secret', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'partially update the specified Secret',
      operationId: 'patchCoreV1NamespacedSecret',
    },
  })
  .get('/api/v1/namespaces/:namespace/serviceaccounts', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listCoreV1NamespacedServiceAccountParams,
    query: ApiModel.listCoreV1NamespacedServiceAccountQuery,
    response: { 200: 'IoK8sApiCoreV1ServiceAccountList', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'list or watch objects of kind ServiceAccount',
      operationId: 'listCoreV1NamespacedServiceAccount',
    },
  })
  .post('/api/v1/namespaces/:namespace/serviceaccounts', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createCoreV1NamespacedServiceAccountParams,
    query: ApiModel.createCoreV1NamespacedServiceAccountQuery,
    response: {
      200: 'IoK8sApiCoreV1ServiceAccount',
      201: 'IoK8sApiCoreV1ServiceAccount',
      202: 'IoK8sApiCoreV1ServiceAccount',
      401: t.Void(),
    },
    detail: {
      tags: ['core_v1'],
      description: 'create a ServiceAccount',
      operationId: 'createCoreV1NamespacedServiceAccount',
    },
  })
  .delete('/api/v1/namespaces/:namespace/serviceaccounts', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteCoreV1CollectionNamespacedServiceAccountParams,
    query: ApiModel.deleteCoreV1CollectionNamespacedServiceAccountQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1Status', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'delete collection of ServiceAccount',
      operationId: 'deleteCoreV1CollectionNamespacedServiceAccount',
    },
  })
  .get('/api/v1/namespaces/:namespace/serviceaccounts/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.readCoreV1NamespacedServiceAccountParams,
    query: ApiModel.readCoreV1NamespacedServiceAccountQuery,
    response: { 200: 'IoK8sApiCoreV1ServiceAccount', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'read the specified ServiceAccount',
      operationId: 'readCoreV1NamespacedServiceAccount',
    },
  })
  .put('/api/v1/namespaces/:namespace/serviceaccounts/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.replaceCoreV1NamespacedServiceAccountParams,
    query: ApiModel.replaceCoreV1NamespacedServiceAccountQuery,
    response: {
      200: 'IoK8sApiCoreV1ServiceAccount',
      201: 'IoK8sApiCoreV1ServiceAccount',
      401: t.Void(),
    },
    detail: {
      tags: ['core_v1'],
      description: 'replace the specified ServiceAccount',
      operationId: 'replaceCoreV1NamespacedServiceAccount',
    },
  })
  .delete('/api/v1/namespaces/:namespace/serviceaccounts/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteCoreV1NamespacedServiceAccountParams,
    query: ApiModel.deleteCoreV1NamespacedServiceAccountQuery,
    response: {
      200: 'IoK8sApiCoreV1ServiceAccount',
      202: 'IoK8sApiCoreV1ServiceAccount',
      401: t.Void(),
    },
    detail: {
      tags: ['core_v1'],
      description: 'delete a ServiceAccount',
      operationId: 'deleteCoreV1NamespacedServiceAccount',
    },
  })
  .patch('/api/v1/namespaces/:namespace/serviceaccounts/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchCoreV1NamespacedServiceAccountParams,
    query: ApiModel.patchCoreV1NamespacedServiceAccountQuery,
    response: {
      200: 'IoK8sApiCoreV1ServiceAccount',
      201: 'IoK8sApiCoreV1ServiceAccount',
      401: t.Void(),
    },
    detail: {
      tags: ['core_v1'],
      description: 'partially update the specified ServiceAccount',
      operationId: 'patchCoreV1NamespacedServiceAccount',
    },
  })
  .post('/api/v1/namespaces/:namespace/serviceaccounts/:name/token', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createCoreV1NamespacedServiceAccountTokenParams,
    query: ApiModel.createCoreV1NamespacedServiceAccountTokenQuery,
    response: {
      200: 'IoK8sApiAuthenticationV1TokenRequest',
      201: 'IoK8sApiAuthenticationV1TokenRequest',
      202: 'IoK8sApiAuthenticationV1TokenRequest',
      401: t.Void(),
    },
    detail: {
      tags: ['core_v1'],
      description: 'create token of a ServiceAccount',
      operationId: 'createCoreV1NamespacedServiceAccountToken',
    },
  })
  .get('/api/v1/namespaces/:namespace/services', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listCoreV1NamespacedServiceParams,
    query: ApiModel.listCoreV1NamespacedServiceQuery,
    response: { 200: 'IoK8sApiCoreV1ServiceList', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'list or watch objects of kind Service',
      operationId: 'listCoreV1NamespacedService',
    },
  })
  .post('/api/v1/namespaces/:namespace/services', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createCoreV1NamespacedServiceParams,
    query: ApiModel.createCoreV1NamespacedServiceQuery,
    response: {
      200: 'IoK8sApiCoreV1Service',
      201: 'IoK8sApiCoreV1Service',
      202: 'IoK8sApiCoreV1Service',
      401: t.Void(),
    },
    detail: {
      tags: ['core_v1'],
      description: 'create a Service',
      operationId: 'createCoreV1NamespacedService',
    },
  })
  .delete('/api/v1/namespaces/:namespace/services', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteCoreV1CollectionNamespacedServiceParams,
    query: ApiModel.deleteCoreV1CollectionNamespacedServiceQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1Status', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'delete collection of Service',
      operationId: 'deleteCoreV1CollectionNamespacedService',
    },
  })
  .get('/api/v1/namespaces/:namespace/services/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.readCoreV1NamespacedServiceParams,
    query: ApiModel.readCoreV1NamespacedServiceQuery,
    response: { 200: 'IoK8sApiCoreV1Service', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'read the specified Service',
      operationId: 'readCoreV1NamespacedService',
    },
  })
  .put('/api/v1/namespaces/:namespace/services/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.replaceCoreV1NamespacedServiceParams,
    query: ApiModel.replaceCoreV1NamespacedServiceQuery,
    response: { 200: 'IoK8sApiCoreV1Service', 201: 'IoK8sApiCoreV1Service', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'replace the specified Service',
      operationId: 'replaceCoreV1NamespacedService',
    },
  })
  .delete('/api/v1/namespaces/:namespace/services/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteCoreV1NamespacedServiceParams,
    query: ApiModel.deleteCoreV1NamespacedServiceQuery,
    response: { 200: 'IoK8sApiCoreV1Service', 202: 'IoK8sApiCoreV1Service', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'delete a Service',
      operationId: 'deleteCoreV1NamespacedService',
    },
  })
  .patch('/api/v1/namespaces/:namespace/services/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchCoreV1NamespacedServiceParams,
    query: ApiModel.patchCoreV1NamespacedServiceQuery,
    response: { 200: 'IoK8sApiCoreV1Service', 201: 'IoK8sApiCoreV1Service', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'partially update the specified Service',
      operationId: 'patchCoreV1NamespacedService',
    },
  })
  .get('/api/v1/namespaces/:namespace/services/:name/proxy', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.connectCoreV1GetNamespacedServiceProxyParams,
    query: ApiModel.connectCoreV1GetNamespacedServiceProxyQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'connect GET requests to proxy of Service',
      operationId: 'connectCoreV1GetNamespacedServiceProxy',
    },
  })
  .put('/api/v1/namespaces/:namespace/services/:name/proxy', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.connectCoreV1PutNamespacedServiceProxyParams,
    query: ApiModel.connectCoreV1PutNamespacedServiceProxyQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'connect PUT requests to proxy of Service',
      operationId: 'connectCoreV1PutNamespacedServiceProxy',
    },
  })
  .post('/api/v1/namespaces/:namespace/services/:name/proxy', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.connectCoreV1PostNamespacedServiceProxyParams,
    query: ApiModel.connectCoreV1PostNamespacedServiceProxyQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'connect POST requests to proxy of Service',
      operationId: 'connectCoreV1PostNamespacedServiceProxy',
    },
  })
  .delete('/api/v1/namespaces/:namespace/services/:name/proxy', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.connectCoreV1DeleteNamespacedServiceProxyParams,
    query: ApiModel.connectCoreV1DeleteNamespacedServiceProxyQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'connect DELETE requests to proxy of Service',
      operationId: 'connectCoreV1DeleteNamespacedServiceProxy',
    },
  })
  .options('/api/v1/namespaces/:namespace/services/:name/proxy', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.connectCoreV1OptionsNamespacedServiceProxyParams,
    query: ApiModel.connectCoreV1OptionsNamespacedServiceProxyQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'connect OPTIONS requests to proxy of Service',
      operationId: 'connectCoreV1OptionsNamespacedServiceProxy',
    },
  })
  .head('/api/v1/namespaces/:namespace/services/:name/proxy', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.connectCoreV1HeadNamespacedServiceProxyParams,
    query: ApiModel.connectCoreV1HeadNamespacedServiceProxyQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'connect HEAD requests to proxy of Service',
      operationId: 'connectCoreV1HeadNamespacedServiceProxy',
    },
  })
  .patch('/api/v1/namespaces/:namespace/services/:name/proxy', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.connectCoreV1PatchNamespacedServiceProxyParams,
    query: ApiModel.connectCoreV1PatchNamespacedServiceProxyQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'connect PATCH requests to proxy of Service',
      operationId: 'connectCoreV1PatchNamespacedServiceProxy',
    },
  })
  .get('/api/v1/namespaces/:namespace/services/:name/proxy/:path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.connectCoreV1GetNamespacedServiceProxyWithPathParams,
    query: ApiModel.connectCoreV1GetNamespacedServiceProxyWithPathQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'connect GET requests to proxy of Service',
      operationId: 'connectCoreV1GetNamespacedServiceProxyWithPath',
    },
  })
  .put('/api/v1/namespaces/:namespace/services/:name/proxy/:path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.connectCoreV1PutNamespacedServiceProxyWithPathParams,
    query: ApiModel.connectCoreV1PutNamespacedServiceProxyWithPathQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'connect PUT requests to proxy of Service',
      operationId: 'connectCoreV1PutNamespacedServiceProxyWithPath',
    },
  })
  .post('/api/v1/namespaces/:namespace/services/:name/proxy/:path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.connectCoreV1PostNamespacedServiceProxyWithPathParams,
    query: ApiModel.connectCoreV1PostNamespacedServiceProxyWithPathQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'connect POST requests to proxy of Service',
      operationId: 'connectCoreV1PostNamespacedServiceProxyWithPath',
    },
  })
  .delete('/api/v1/namespaces/:namespace/services/:name/proxy/:path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.connectCoreV1DeleteNamespacedServiceProxyWithPathParams,
    query: ApiModel.connectCoreV1DeleteNamespacedServiceProxyWithPathQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'connect DELETE requests to proxy of Service',
      operationId: 'connectCoreV1DeleteNamespacedServiceProxyWithPath',
    },
  })
  .options('/api/v1/namespaces/:namespace/services/:name/proxy/:path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.connectCoreV1OptionsNamespacedServiceProxyWithPathParams,
    query: ApiModel.connectCoreV1OptionsNamespacedServiceProxyWithPathQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'connect OPTIONS requests to proxy of Service',
      operationId: 'connectCoreV1OptionsNamespacedServiceProxyWithPath',
    },
  })
  .head('/api/v1/namespaces/:namespace/services/:name/proxy/:path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.connectCoreV1HeadNamespacedServiceProxyWithPathParams,
    query: ApiModel.connectCoreV1HeadNamespacedServiceProxyWithPathQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'connect HEAD requests to proxy of Service',
      operationId: 'connectCoreV1HeadNamespacedServiceProxyWithPath',
    },
  })
  .patch('/api/v1/namespaces/:namespace/services/:name/proxy/:path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.connectCoreV1PatchNamespacedServiceProxyWithPathParams,
    query: ApiModel.connectCoreV1PatchNamespacedServiceProxyWithPathQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'connect PATCH requests to proxy of Service',
      operationId: 'connectCoreV1PatchNamespacedServiceProxyWithPath',
    },
  })
  .get('/api/v1/namespaces/:namespace/services/:name/status', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.readCoreV1NamespacedServiceStatusParams,
    query: ApiModel.readCoreV1NamespacedServiceStatusQuery,
    response: { 200: 'IoK8sApiCoreV1Service', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'read status of the specified Service',
      operationId: 'readCoreV1NamespacedServiceStatus',
    },
  })
  .put('/api/v1/namespaces/:namespace/services/:name/status', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.replaceCoreV1NamespacedServiceStatusParams,
    query: ApiModel.replaceCoreV1NamespacedServiceStatusQuery,
    response: { 200: 'IoK8sApiCoreV1Service', 201: 'IoK8sApiCoreV1Service', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'replace status of the specified Service',
      operationId: 'replaceCoreV1NamespacedServiceStatus',
    },
  })
  .patch('/api/v1/namespaces/:namespace/services/:name/status', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchCoreV1NamespacedServiceStatusParams,
    query: ApiModel.patchCoreV1NamespacedServiceStatusQuery,
    response: { 200: 'IoK8sApiCoreV1Service', 201: 'IoK8sApiCoreV1Service', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'partially update status of the specified Service',
      operationId: 'patchCoreV1NamespacedServiceStatus',
    },
  })
  .get('/api/v1/namespaces/:namespace', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.readCoreV1NamespaceParams,
    query: ApiModel.readCoreV1NamespaceQuery,
    response: { 200: 'IoK8sApiCoreV1Namespace', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'read the specified Namespace',
      operationId: 'readCoreV1Namespace',
    },
  })
  .put('/api/v1/namespaces/:namespace', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.replaceCoreV1NamespaceParams,
    query: ApiModel.replaceCoreV1NamespaceQuery,
    response: { 200: 'IoK8sApiCoreV1Namespace', 201: 'IoK8sApiCoreV1Namespace', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'replace the specified Namespace',
      operationId: 'replaceCoreV1Namespace',
    },
  })
  .delete('/api/v1/namespaces/:namespace', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteCoreV1NamespaceParams,
    query: ApiModel.deleteCoreV1NamespaceQuery,
    response: {
      200: 'IoK8sApimachineryPkgApisMetaV1Status',
      202: 'IoK8sApimachineryPkgApisMetaV1Status',
      401: t.Void(),
    },
    detail: {
      tags: ['core_v1'],
      description: 'delete a Namespace',
      operationId: 'deleteCoreV1Namespace',
    },
  })
  .patch('/api/v1/namespaces/:namespace', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchCoreV1NamespaceParams,
    query: ApiModel.patchCoreV1NamespaceQuery,
    response: { 200: 'IoK8sApiCoreV1Namespace', 201: 'IoK8sApiCoreV1Namespace', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'partially update the specified Namespace',
      operationId: 'patchCoreV1Namespace',
    },
  })
  .put('/api/v1/namespaces/:namespace/finalize', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.replaceCoreV1NamespaceFinalizeParams,
    query: ApiModel.replaceCoreV1NamespaceFinalizeQuery,
    response: { 200: 'IoK8sApiCoreV1Namespace', 201: 'IoK8sApiCoreV1Namespace', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'replace finalize of the specified Namespace',
      operationId: 'replaceCoreV1NamespaceFinalize',
    },
  })
  .get('/api/v1/namespaces/:namespace/status', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.readCoreV1NamespaceStatusParams,
    query: ApiModel.readCoreV1NamespaceStatusQuery,
    response: { 200: 'IoK8sApiCoreV1Namespace', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'read status of the specified Namespace',
      operationId: 'readCoreV1NamespaceStatus',
    },
  })
  .put('/api/v1/namespaces/:namespace/status', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.replaceCoreV1NamespaceStatusParams,
    query: ApiModel.replaceCoreV1NamespaceStatusQuery,
    response: { 200: 'IoK8sApiCoreV1Namespace', 201: 'IoK8sApiCoreV1Namespace', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'replace status of the specified Namespace',
      operationId: 'replaceCoreV1NamespaceStatus',
    },
  })
  .patch('/api/v1/namespaces/:namespace/status', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchCoreV1NamespaceStatusParams,
    query: ApiModel.patchCoreV1NamespaceStatusQuery,
    response: { 200: 'IoK8sApiCoreV1Namespace', 201: 'IoK8sApiCoreV1Namespace', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'partially update status of the specified Namespace',
      operationId: 'patchCoreV1NamespaceStatus',
    },
  })
  .get('/api/v1/nodes', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listCoreV1NodeQuery,
    response: { 200: 'IoK8sApiCoreV1NodeList', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'list or watch objects of kind Node',
      operationId: 'listCoreV1Node',
    },
  })
  .post('/api/v1/nodes', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.createCoreV1NodeQuery,
    response: {
      200: 'IoK8sApiCoreV1Node',
      201: 'IoK8sApiCoreV1Node',
      202: 'IoK8sApiCoreV1Node',
      401: t.Void(),
    },
    detail: { tags: ['core_v1'], description: 'create a Node', operationId: 'createCoreV1Node' },
  })
  .delete('/api/v1/nodes', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.deleteCoreV1CollectionNodeQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1Status', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'delete collection of Node',
      operationId: 'deleteCoreV1CollectionNode',
    },
  })
  .get('/api/v1/nodes/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.readCoreV1NodeParams,
    query: ApiModel.readCoreV1NodeQuery,
    response: { 200: 'IoK8sApiCoreV1Node', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'read the specified Node',
      operationId: 'readCoreV1Node',
    },
  })
  .put('/api/v1/nodes/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.replaceCoreV1NodeParams,
    query: ApiModel.replaceCoreV1NodeQuery,
    response: { 200: 'IoK8sApiCoreV1Node', 201: 'IoK8sApiCoreV1Node', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'replace the specified Node',
      operationId: 'replaceCoreV1Node',
    },
  })
  .delete('/api/v1/nodes/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteCoreV1NodeParams,
    query: ApiModel.deleteCoreV1NodeQuery,
    response: {
      200: 'IoK8sApimachineryPkgApisMetaV1Status',
      202: 'IoK8sApimachineryPkgApisMetaV1Status',
      401: t.Void(),
    },
    detail: { tags: ['core_v1'], description: 'delete a Node', operationId: 'deleteCoreV1Node' },
  })
  .patch('/api/v1/nodes/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchCoreV1NodeParams,
    query: ApiModel.patchCoreV1NodeQuery,
    response: { 200: 'IoK8sApiCoreV1Node', 201: 'IoK8sApiCoreV1Node', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'partially update the specified Node',
      operationId: 'patchCoreV1Node',
    },
  })
  .get('/api/v1/nodes/:name/proxy', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.connectCoreV1GetNodeProxyParams,
    query: ApiModel.connectCoreV1GetNodeProxyQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'connect GET requests to proxy of Node',
      operationId: 'connectCoreV1GetNodeProxy',
    },
  })
  .put('/api/v1/nodes/:name/proxy', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.connectCoreV1PutNodeProxyParams,
    query: ApiModel.connectCoreV1PutNodeProxyQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'connect PUT requests to proxy of Node',
      operationId: 'connectCoreV1PutNodeProxy',
    },
  })
  .post('/api/v1/nodes/:name/proxy', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.connectCoreV1PostNodeProxyParams,
    query: ApiModel.connectCoreV1PostNodeProxyQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'connect POST requests to proxy of Node',
      operationId: 'connectCoreV1PostNodeProxy',
    },
  })
  .delete('/api/v1/nodes/:name/proxy', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.connectCoreV1DeleteNodeProxyParams,
    query: ApiModel.connectCoreV1DeleteNodeProxyQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'connect DELETE requests to proxy of Node',
      operationId: 'connectCoreV1DeleteNodeProxy',
    },
  })
  .options('/api/v1/nodes/:name/proxy', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.connectCoreV1OptionsNodeProxyParams,
    query: ApiModel.connectCoreV1OptionsNodeProxyQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'connect OPTIONS requests to proxy of Node',
      operationId: 'connectCoreV1OptionsNodeProxy',
    },
  })
  .head('/api/v1/nodes/:name/proxy', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.connectCoreV1HeadNodeProxyParams,
    query: ApiModel.connectCoreV1HeadNodeProxyQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'connect HEAD requests to proxy of Node',
      operationId: 'connectCoreV1HeadNodeProxy',
    },
  })
  .patch('/api/v1/nodes/:name/proxy', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.connectCoreV1PatchNodeProxyParams,
    query: ApiModel.connectCoreV1PatchNodeProxyQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'connect PATCH requests to proxy of Node',
      operationId: 'connectCoreV1PatchNodeProxy',
    },
  })
  .get('/api/v1/nodes/:name/proxy/:path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.connectCoreV1GetNodeProxyWithPathParams,
    query: ApiModel.connectCoreV1GetNodeProxyWithPathQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'connect GET requests to proxy of Node',
      operationId: 'connectCoreV1GetNodeProxyWithPath',
    },
  })
  .put('/api/v1/nodes/:name/proxy/:path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.connectCoreV1PutNodeProxyWithPathParams,
    query: ApiModel.connectCoreV1PutNodeProxyWithPathQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'connect PUT requests to proxy of Node',
      operationId: 'connectCoreV1PutNodeProxyWithPath',
    },
  })
  .post('/api/v1/nodes/:name/proxy/:path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.connectCoreV1PostNodeProxyWithPathParams,
    query: ApiModel.connectCoreV1PostNodeProxyWithPathQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'connect POST requests to proxy of Node',
      operationId: 'connectCoreV1PostNodeProxyWithPath',
    },
  })
  .delete('/api/v1/nodes/:name/proxy/:path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.connectCoreV1DeleteNodeProxyWithPathParams,
    query: ApiModel.connectCoreV1DeleteNodeProxyWithPathQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'connect DELETE requests to proxy of Node',
      operationId: 'connectCoreV1DeleteNodeProxyWithPath',
    },
  })
  .options('/api/v1/nodes/:name/proxy/:path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.connectCoreV1OptionsNodeProxyWithPathParams,
    query: ApiModel.connectCoreV1OptionsNodeProxyWithPathQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'connect OPTIONS requests to proxy of Node',
      operationId: 'connectCoreV1OptionsNodeProxyWithPath',
    },
  })
  .head('/api/v1/nodes/:name/proxy/:path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.connectCoreV1HeadNodeProxyWithPathParams,
    query: ApiModel.connectCoreV1HeadNodeProxyWithPathQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'connect HEAD requests to proxy of Node',
      operationId: 'connectCoreV1HeadNodeProxyWithPath',
    },
  })
  .patch('/api/v1/nodes/:name/proxy/:path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.connectCoreV1PatchNodeProxyWithPathParams,
    query: ApiModel.connectCoreV1PatchNodeProxyWithPathQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'connect PATCH requests to proxy of Node',
      operationId: 'connectCoreV1PatchNodeProxyWithPath',
    },
  })
  .get('/api/v1/nodes/:name/status', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.readCoreV1NodeStatusParams,
    query: ApiModel.readCoreV1NodeStatusQuery,
    response: { 200: 'IoK8sApiCoreV1Node', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'read status of the specified Node',
      operationId: 'readCoreV1NodeStatus',
    },
  })
  .put('/api/v1/nodes/:name/status', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.replaceCoreV1NodeStatusParams,
    query: ApiModel.replaceCoreV1NodeStatusQuery,
    response: { 200: 'IoK8sApiCoreV1Node', 201: 'IoK8sApiCoreV1Node', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'replace status of the specified Node',
      operationId: 'replaceCoreV1NodeStatus',
    },
  })
  .patch('/api/v1/nodes/:name/status', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchCoreV1NodeStatusParams,
    query: ApiModel.patchCoreV1NodeStatusQuery,
    response: { 200: 'IoK8sApiCoreV1Node', 201: 'IoK8sApiCoreV1Node', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'partially update status of the specified Node',
      operationId: 'patchCoreV1NodeStatus',
    },
  })
  .get('/api/v1/persistentvolumeclaims', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listCoreV1PersistentVolumeClaimForAllNamespacesQuery,
    response: { 200: 'IoK8sApiCoreV1PersistentVolumeClaimList', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'list or watch objects of kind PersistentVolumeClaim',
      operationId: 'listCoreV1PersistentVolumeClaimForAllNamespaces',
    },
  })
  .get('/api/v1/persistentvolumes', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listCoreV1PersistentVolumeQuery,
    response: { 200: 'IoK8sApiCoreV1PersistentVolumeList', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'list or watch objects of kind PersistentVolume',
      operationId: 'listCoreV1PersistentVolume',
    },
  })
  .post('/api/v1/persistentvolumes', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.createCoreV1PersistentVolumeQuery,
    response: {
      200: 'IoK8sApiCoreV1PersistentVolume',
      201: 'IoK8sApiCoreV1PersistentVolume',
      202: 'IoK8sApiCoreV1PersistentVolume',
      401: t.Void(),
    },
    detail: {
      tags: ['core_v1'],
      description: 'create a PersistentVolume',
      operationId: 'createCoreV1PersistentVolume',
    },
  })
  .delete('/api/v1/persistentvolumes', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.deleteCoreV1CollectionPersistentVolumeQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1Status', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'delete collection of PersistentVolume',
      operationId: 'deleteCoreV1CollectionPersistentVolume',
    },
  })
  .get('/api/v1/persistentvolumes/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.readCoreV1PersistentVolumeParams,
    query: ApiModel.readCoreV1PersistentVolumeQuery,
    response: { 200: 'IoK8sApiCoreV1PersistentVolume', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'read the specified PersistentVolume',
      operationId: 'readCoreV1PersistentVolume',
    },
  })
  .put('/api/v1/persistentvolumes/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.replaceCoreV1PersistentVolumeParams,
    query: ApiModel.replaceCoreV1PersistentVolumeQuery,
    response: {
      200: 'IoK8sApiCoreV1PersistentVolume',
      201: 'IoK8sApiCoreV1PersistentVolume',
      401: t.Void(),
    },
    detail: {
      tags: ['core_v1'],
      description: 'replace the specified PersistentVolume',
      operationId: 'replaceCoreV1PersistentVolume',
    },
  })
  .delete('/api/v1/persistentvolumes/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteCoreV1PersistentVolumeParams,
    query: ApiModel.deleteCoreV1PersistentVolumeQuery,
    response: {
      200: 'IoK8sApiCoreV1PersistentVolume',
      202: 'IoK8sApiCoreV1PersistentVolume',
      401: t.Void(),
    },
    detail: {
      tags: ['core_v1'],
      description: 'delete a PersistentVolume',
      operationId: 'deleteCoreV1PersistentVolume',
    },
  })
  .patch('/api/v1/persistentvolumes/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchCoreV1PersistentVolumeParams,
    query: ApiModel.patchCoreV1PersistentVolumeQuery,
    response: {
      200: 'IoK8sApiCoreV1PersistentVolume',
      201: 'IoK8sApiCoreV1PersistentVolume',
      401: t.Void(),
    },
    detail: {
      tags: ['core_v1'],
      description: 'partially update the specified PersistentVolume',
      operationId: 'patchCoreV1PersistentVolume',
    },
  })
  .get('/api/v1/persistentvolumes/:name/status', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.readCoreV1PersistentVolumeStatusParams,
    query: ApiModel.readCoreV1PersistentVolumeStatusQuery,
    response: { 200: 'IoK8sApiCoreV1PersistentVolume', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'read status of the specified PersistentVolume',
      operationId: 'readCoreV1PersistentVolumeStatus',
    },
  })
  .put('/api/v1/persistentvolumes/:name/status', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.replaceCoreV1PersistentVolumeStatusParams,
    query: ApiModel.replaceCoreV1PersistentVolumeStatusQuery,
    response: {
      200: 'IoK8sApiCoreV1PersistentVolume',
      201: 'IoK8sApiCoreV1PersistentVolume',
      401: t.Void(),
    },
    detail: {
      tags: ['core_v1'],
      description: 'replace status of the specified PersistentVolume',
      operationId: 'replaceCoreV1PersistentVolumeStatus',
    },
  })
  .patch('/api/v1/persistentvolumes/:name/status', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchCoreV1PersistentVolumeStatusParams,
    query: ApiModel.patchCoreV1PersistentVolumeStatusQuery,
    response: {
      200: 'IoK8sApiCoreV1PersistentVolume',
      201: 'IoK8sApiCoreV1PersistentVolume',
      401: t.Void(),
    },
    detail: {
      tags: ['core_v1'],
      description: 'partially update status of the specified PersistentVolume',
      operationId: 'patchCoreV1PersistentVolumeStatus',
    },
  })
  .get('/api/v1/pods', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listCoreV1PodForAllNamespacesQuery,
    response: { 200: 'IoK8sApiCoreV1PodList', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'list or watch objects of kind Pod',
      operationId: 'listCoreV1PodForAllNamespaces',
    },
  })
  .get('/api/v1/podtemplates', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listCoreV1PodTemplateForAllNamespacesQuery,
    response: { 200: 'IoK8sApiCoreV1PodTemplateList', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'list or watch objects of kind PodTemplate',
      operationId: 'listCoreV1PodTemplateForAllNamespaces',
    },
  })
  .get('/api/v1/replicationcontrollers', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listCoreV1ReplicationControllerForAllNamespacesQuery,
    response: { 200: 'IoK8sApiCoreV1ReplicationControllerList', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'list or watch objects of kind ReplicationController',
      operationId: 'listCoreV1ReplicationControllerForAllNamespaces',
    },
  })
  .get('/api/v1/resourcequotas', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listCoreV1ResourceQuotaForAllNamespacesQuery,
    response: { 200: 'IoK8sApiCoreV1ResourceQuotaList', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'list or watch objects of kind ResourceQuota',
      operationId: 'listCoreV1ResourceQuotaForAllNamespaces',
    },
  })
  .get('/api/v1/secrets', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listCoreV1SecretForAllNamespacesQuery,
    response: { 200: 'IoK8sApiCoreV1SecretList', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'list or watch objects of kind Secret',
      operationId: 'listCoreV1SecretForAllNamespaces',
    },
  })
  .get('/api/v1/serviceaccounts', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listCoreV1ServiceAccountForAllNamespacesQuery,
    response: { 200: 'IoK8sApiCoreV1ServiceAccountList', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'list or watch objects of kind ServiceAccount',
      operationId: 'listCoreV1ServiceAccountForAllNamespaces',
    },
  })
  .get('/api/v1/services', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listCoreV1ServiceForAllNamespacesQuery,
    response: { 200: 'IoK8sApiCoreV1ServiceList', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description: 'list or watch objects of kind Service',
      operationId: 'listCoreV1ServiceForAllNamespaces',
    },
  })
  .get('/api/v1/watch/configmaps', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.watchCoreV1ConfigMapListForAllNamespacesQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description:
        "watch individual changes to a list of ConfigMap. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchCoreV1ConfigMapListForAllNamespaces',
    },
  })
  .get('/api/v1/watch/endpoints', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.watchCoreV1EndpointsListForAllNamespacesQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description:
        "watch individual changes to a list of Endpoints. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchCoreV1EndpointsListForAllNamespaces',
    },
  })
  .get('/api/v1/watch/events', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.watchCoreV1EventListForAllNamespacesQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description:
        "watch individual changes to a list of Event. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchCoreV1EventListForAllNamespaces',
    },
  })
  .get('/api/v1/watch/limitranges', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.watchCoreV1LimitRangeListForAllNamespacesQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description:
        "watch individual changes to a list of LimitRange. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchCoreV1LimitRangeListForAllNamespaces',
    },
  })
  .get('/api/v1/watch/namespaces', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.watchCoreV1NamespaceListQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description:
        "watch individual changes to a list of Namespace. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchCoreV1NamespaceList',
    },
  })
  .get('/api/v1/watch/namespaces/:namespace/configmaps', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.watchCoreV1NamespacedConfigMapListParams,
    query: ApiModel.watchCoreV1NamespacedConfigMapListQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description:
        "watch individual changes to a list of ConfigMap. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchCoreV1NamespacedConfigMapList',
    },
  })
  .get('/api/v1/watch/namespaces/:namespace/configmaps/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.watchCoreV1NamespacedConfigMapParams,
    query: ApiModel.watchCoreV1NamespacedConfigMapQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description:
        "watch changes to an object of kind ConfigMap. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
      operationId: 'watchCoreV1NamespacedConfigMap',
    },
  })
  .get('/api/v1/watch/namespaces/:namespace/endpoints', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.watchCoreV1NamespacedEndpointsListParams,
    query: ApiModel.watchCoreV1NamespacedEndpointsListQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description:
        "watch individual changes to a list of Endpoints. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchCoreV1NamespacedEndpointsList',
    },
  })
  .get('/api/v1/watch/namespaces/:namespace/endpoints/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.watchCoreV1NamespacedEndpointsParams,
    query: ApiModel.watchCoreV1NamespacedEndpointsQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description:
        "watch changes to an object of kind Endpoints. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
      operationId: 'watchCoreV1NamespacedEndpoints',
    },
  })
  .get('/api/v1/watch/namespaces/:namespace/events', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.watchCoreV1NamespacedEventListParams,
    query: ApiModel.watchCoreV1NamespacedEventListQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description:
        "watch individual changes to a list of Event. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchCoreV1NamespacedEventList',
    },
  })
  .get('/api/v1/watch/namespaces/:namespace/events/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.watchCoreV1NamespacedEventParams,
    query: ApiModel.watchCoreV1NamespacedEventQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description:
        "watch changes to an object of kind Event. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
      operationId: 'watchCoreV1NamespacedEvent',
    },
  })
  .get('/api/v1/watch/namespaces/:namespace/limitranges', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.watchCoreV1NamespacedLimitRangeListParams,
    query: ApiModel.watchCoreV1NamespacedLimitRangeListQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description:
        "watch individual changes to a list of LimitRange. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchCoreV1NamespacedLimitRangeList',
    },
  })
  .get('/api/v1/watch/namespaces/:namespace/limitranges/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.watchCoreV1NamespacedLimitRangeParams,
    query: ApiModel.watchCoreV1NamespacedLimitRangeQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description:
        "watch changes to an object of kind LimitRange. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
      operationId: 'watchCoreV1NamespacedLimitRange',
    },
  })
  .get('/api/v1/watch/namespaces/:namespace/persistentvolumeclaims', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.watchCoreV1NamespacedPersistentVolumeClaimListParams,
    query: ApiModel.watchCoreV1NamespacedPersistentVolumeClaimListQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description:
        "watch individual changes to a list of PersistentVolumeClaim. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchCoreV1NamespacedPersistentVolumeClaimList',
    },
  })
  .get(
    '/api/v1/watch/namespaces/:namespace/persistentvolumeclaims/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.watchCoreV1NamespacedPersistentVolumeClaimParams,
      query: ApiModel.watchCoreV1NamespacedPersistentVolumeClaimQuery,
      response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
      detail: {
        tags: ['core_v1'],
        description:
          "watch changes to an object of kind PersistentVolumeClaim. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
        operationId: 'watchCoreV1NamespacedPersistentVolumeClaim',
      },
    },
  )
  .get('/api/v1/watch/namespaces/:namespace/pods', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.watchCoreV1NamespacedPodListParams,
    query: ApiModel.watchCoreV1NamespacedPodListQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description:
        "watch individual changes to a list of Pod. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchCoreV1NamespacedPodList',
    },
  })
  .get('/api/v1/watch/namespaces/:namespace/pods/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.watchCoreV1NamespacedPodParams,
    query: ApiModel.watchCoreV1NamespacedPodQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description:
        "watch changes to an object of kind Pod. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
      operationId: 'watchCoreV1NamespacedPod',
    },
  })
  .get('/api/v1/watch/namespaces/:namespace/podtemplates', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.watchCoreV1NamespacedPodTemplateListParams,
    query: ApiModel.watchCoreV1NamespacedPodTemplateListQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description:
        "watch individual changes to a list of PodTemplate. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchCoreV1NamespacedPodTemplateList',
    },
  })
  .get('/api/v1/watch/namespaces/:namespace/podtemplates/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.watchCoreV1NamespacedPodTemplateParams,
    query: ApiModel.watchCoreV1NamespacedPodTemplateQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description:
        "watch changes to an object of kind PodTemplate. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
      operationId: 'watchCoreV1NamespacedPodTemplate',
    },
  })
  .get('/api/v1/watch/namespaces/:namespace/replicationcontrollers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.watchCoreV1NamespacedReplicationControllerListParams,
    query: ApiModel.watchCoreV1NamespacedReplicationControllerListQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description:
        "watch individual changes to a list of ReplicationController. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchCoreV1NamespacedReplicationControllerList',
    },
  })
  .get(
    '/api/v1/watch/namespaces/:namespace/replicationcontrollers/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.watchCoreV1NamespacedReplicationControllerParams,
      query: ApiModel.watchCoreV1NamespacedReplicationControllerQuery,
      response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
      detail: {
        tags: ['core_v1'],
        description:
          "watch changes to an object of kind ReplicationController. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
        operationId: 'watchCoreV1NamespacedReplicationController',
      },
    },
  )
  .get('/api/v1/watch/namespaces/:namespace/resourcequotas', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.watchCoreV1NamespacedResourceQuotaListParams,
    query: ApiModel.watchCoreV1NamespacedResourceQuotaListQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description:
        "watch individual changes to a list of ResourceQuota. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchCoreV1NamespacedResourceQuotaList',
    },
  })
  .get('/api/v1/watch/namespaces/:namespace/resourcequotas/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.watchCoreV1NamespacedResourceQuotaParams,
    query: ApiModel.watchCoreV1NamespacedResourceQuotaQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description:
        "watch changes to an object of kind ResourceQuota. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
      operationId: 'watchCoreV1NamespacedResourceQuota',
    },
  })
  .get('/api/v1/watch/namespaces/:namespace/secrets', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.watchCoreV1NamespacedSecretListParams,
    query: ApiModel.watchCoreV1NamespacedSecretListQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description:
        "watch individual changes to a list of Secret. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchCoreV1NamespacedSecretList',
    },
  })
  .get('/api/v1/watch/namespaces/:namespace/secrets/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.watchCoreV1NamespacedSecretParams,
    query: ApiModel.watchCoreV1NamespacedSecretQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description:
        "watch changes to an object of kind Secret. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
      operationId: 'watchCoreV1NamespacedSecret',
    },
  })
  .get('/api/v1/watch/namespaces/:namespace/serviceaccounts', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.watchCoreV1NamespacedServiceAccountListParams,
    query: ApiModel.watchCoreV1NamespacedServiceAccountListQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description:
        "watch individual changes to a list of ServiceAccount. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchCoreV1NamespacedServiceAccountList',
    },
  })
  .get('/api/v1/watch/namespaces/:namespace/serviceaccounts/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.watchCoreV1NamespacedServiceAccountParams,
    query: ApiModel.watchCoreV1NamespacedServiceAccountQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description:
        "watch changes to an object of kind ServiceAccount. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
      operationId: 'watchCoreV1NamespacedServiceAccount',
    },
  })
  .get('/api/v1/watch/namespaces/:namespace/services', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.watchCoreV1NamespacedServiceListParams,
    query: ApiModel.watchCoreV1NamespacedServiceListQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description:
        "watch individual changes to a list of Service. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchCoreV1NamespacedServiceList',
    },
  })
  .get('/api/v1/watch/namespaces/:namespace/services/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.watchCoreV1NamespacedServiceParams,
    query: ApiModel.watchCoreV1NamespacedServiceQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description:
        "watch changes to an object of kind Service. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
      operationId: 'watchCoreV1NamespacedService',
    },
  })
  .get('/api/v1/watch/namespaces/:namespace', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.watchCoreV1NamespaceParams,
    query: ApiModel.watchCoreV1NamespaceQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description:
        "watch changes to an object of kind Namespace. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
      operationId: 'watchCoreV1Namespace',
    },
  })
  .get('/api/v1/watch/nodes', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.watchCoreV1NodeListQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description:
        "watch individual changes to a list of Node. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchCoreV1NodeList',
    },
  })
  .get('/api/v1/watch/nodes/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.watchCoreV1NodeParams,
    query: ApiModel.watchCoreV1NodeQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description:
        "watch changes to an object of kind Node. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
      operationId: 'watchCoreV1Node',
    },
  })
  .get('/api/v1/watch/persistentvolumeclaims', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.watchCoreV1PersistentVolumeClaimListForAllNamespacesQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description:
        "watch individual changes to a list of PersistentVolumeClaim. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchCoreV1PersistentVolumeClaimListForAllNamespaces',
    },
  })
  .get('/api/v1/watch/persistentvolumes', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.watchCoreV1PersistentVolumeListQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description:
        "watch individual changes to a list of PersistentVolume. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchCoreV1PersistentVolumeList',
    },
  })
  .get('/api/v1/watch/persistentvolumes/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.watchCoreV1PersistentVolumeParams,
    query: ApiModel.watchCoreV1PersistentVolumeQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description:
        "watch changes to an object of kind PersistentVolume. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
      operationId: 'watchCoreV1PersistentVolume',
    },
  })
  .get('/api/v1/watch/pods', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.watchCoreV1PodListForAllNamespacesQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description:
        "watch individual changes to a list of Pod. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchCoreV1PodListForAllNamespaces',
    },
  })
  .get('/api/v1/watch/podtemplates', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.watchCoreV1PodTemplateListForAllNamespacesQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description:
        "watch individual changes to a list of PodTemplate. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchCoreV1PodTemplateListForAllNamespaces',
    },
  })
  .get('/api/v1/watch/replicationcontrollers', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.watchCoreV1ReplicationControllerListForAllNamespacesQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description:
        "watch individual changes to a list of ReplicationController. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchCoreV1ReplicationControllerListForAllNamespaces',
    },
  })
  .get('/api/v1/watch/resourcequotas', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.watchCoreV1ResourceQuotaListForAllNamespacesQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description:
        "watch individual changes to a list of ResourceQuota. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchCoreV1ResourceQuotaListForAllNamespaces',
    },
  })
  .get('/api/v1/watch/secrets', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.watchCoreV1SecretListForAllNamespacesQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description:
        "watch individual changes to a list of Secret. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchCoreV1SecretListForAllNamespaces',
    },
  })
  .get('/api/v1/watch/serviceaccounts', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.watchCoreV1ServiceAccountListForAllNamespacesQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description:
        "watch individual changes to a list of ServiceAccount. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchCoreV1ServiceAccountListForAllNamespaces',
    },
  })
  .get('/api/v1/watch/services', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.watchCoreV1ServiceListForAllNamespacesQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['core_v1'],
      description:
        "watch individual changes to a list of Service. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchCoreV1ServiceListForAllNamespaces',
    },
  })
