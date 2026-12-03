import { Elysia, t } from 'elysia'
import {
  IntstrIntOrStringSchema,
  IntstrTypeSchema,
  K8sIoApiCoreV1ConditionStatusSchema,
  K8sIoApiCoreV1HTTPHeaderSchema,
  K8sIoApiCoreV1LocalObjectReferenceSchema,
  K8sIoApiCoreV1ObjectReferenceSchema,
  K8sIoApiCoreV1ResourceClaimSchema,
  K8sIoApiRbacV1SubjectSchema,
  KubernetesConfigurationSchema,
  KubernetesCustomResourceMetadataSchema,
  KubernetesIngressRuleSchema,
  KubernetesK8sApplicationSchema,
  KubernetesK8sApplicationResourceSchema,
  KubernetesK8sClusterRoleSchema,
  KubernetesK8sClusterRoleBindingSchema,
  KubernetesK8sConfigMapSchema,
  KubernetesK8sConfigMapWriteRequestSchema,
  KubernetesK8sConfigurationOwnerResourceSchema,
  KubernetesK8sContainerSchema,
  KubernetesK8sContainerPortSchema,
  KubernetesK8sCronJobSchema,
  KubernetesK8sCronJobDeleteRequestsSchema,
  KubernetesK8sDashboardSchema,
  KubernetesK8sDeploymentPatchRequestSchema,
  KubernetesK8sDeploymentRollbackRequestSchema,
  KubernetesK8sDeploymentScaleRequestSchema,
  KubernetesK8sDeploymentWriteRequestSchema,
  KubernetesK8sEnvVarSchema,
  KubernetesK8sEventSchema,
  KubernetesK8sEventInvolvedObjectSchema,
  KubernetesK8sIngressClassSchema,
  KubernetesK8sIngressControllerSchema,
  KubernetesK8sIngressDeleteRequestsSchema,
  KubernetesK8sIngressInfoSchema,
  KubernetesK8sIngressPathSchema,
  KubernetesK8sIngressTLSSchema,
  KubernetesK8sJobSchema,
  KubernetesK8sJobDeleteRequestsSchema,
  KubernetesK8sNamespaceDetailsSchema,
  KubernetesK8sPVCResizeRequestSchema,
  KubernetesK8sPVReclaimPolicyRequestSchema,
  KubernetesK8sPersistentVolumeSchema,
  KubernetesK8sPersistentVolumeClaimSchema,
  KubernetesK8sPersistentVolumeClaimCreateRequestSchema,
  KubernetesK8sPodTemplateSchema,
  KubernetesK8sPodVolumeSchema,
  KubernetesK8sResourceQuotaSchema,
  KubernetesK8sResourceRequirementsSchema,
  KubernetesK8sRoleSchema,
  KubernetesK8sRoleBindingSchema,
  KubernetesK8sRoleBindingDeleteRequestsSchema,
  KubernetesK8sRoleDeleteRequestsSchema,
  KubernetesK8sSecretSchema,
  KubernetesK8sSecretKeyRefSchema,
  KubernetesK8sSecretWriteRequestSchema,
  KubernetesK8sServiceAccountSchema,
  KubernetesK8sServiceAccountDeleteRequestsSchema,
  KubernetesK8sServiceAccountImagePullSecretsUpdatePayloadSchema,
  KubernetesK8sServiceDeleteRequestsSchema,
  KubernetesK8sServiceInfoSchema,
  KubernetesK8sServiceIngressSchema,
  KubernetesK8sServicePortSchema,
  KubernetesK8sStorageClassSchema,
  KubernetesK8sVolumeDeleteRequestSchema,
  KubernetesK8sVolumeInfoSchema,
  KubernetesK8sVolumeMountSchema,
  KubernetesKubernetesCreateNamespaceResponseSchema,
  KubernetesKubernetesDeploymentListResponseSchema,
  KubernetesKubernetesDeploymentResponseSchema,
  KubernetesKubernetesNodeResponseSchema,
  KubernetesKubernetesPodListResponseSchema,
  KubernetesKubernetesReplicaSetListResponseSchema,
  KubernetesKubernetesResourceQuotaListResponseSchema,
  KubernetesMetadataSchema,
  KubernetesPodSchema,
  KubernetesPublishedPortSchema,
  KubernetesTLSInfoSchema,
  KubernetesDescribeResourceResponseSchema,
  KubernetesDrainNodePayloadSchema,
  KubernetesKubernetesVersionResponseSchema,
  KubernetesManifestDryRunPayloadSchema,
  KubernetesManifestDryRunResponseSchema,
  KubernetesManifestDryRunResultSchema,
  KubernetesNamespacesToggleSystemPayloadSchema,
  PortainerK8sNamespaceInfoSchema,
  PortainerK8sNodeLimitsSchema,
  PortainerK8sNodesLimitsSchema,
  ResourceQuantitySchema,
  V1AWSElasticBlockStoreVolumeSourceSchema,
  V1AffinitySchema,
  V1AppArmorProfileSchema,
  V1AppArmorProfileTypeSchema,
  V1AttachedVolumeSchema,
  V1AzureDataDiskCachingModeSchema,
  V1AzureDataDiskKindSchema,
  V1AzureDiskVolumeSourceSchema,
  V1AzureFileVolumeSourceSchema,
  V1CSIPersistentVolumeSourceSchema,
  V1CSIVolumeSourceSchema,
  V1CapabilitiesSchema,
  V1CephFSVolumeSourceSchema,
  V1CinderVolumeSourceSchema,
  V1ClusterTrustBundleProjectionSchema,
  V1ConfigMapEnvSourceSchema,
  V1ConfigMapKeySelectorSchema,
  V1ConfigMapNodeConfigSourceSchema,
  V1ConfigMapProjectionSchema,
  V1ConfigMapVolumeSourceSchema,
  V1ContainerSchema,
  V1ContainerExtendedResourceRequestSchema,
  V1ContainerImageSchema,
  V1ContainerPortSchema,
  V1ContainerResizePolicySchema,
  V1ContainerRestartPolicySchema,
  V1ContainerRestartRuleSchema,
  V1ContainerRestartRuleActionSchema,
  V1ContainerRestartRuleOnExitCodesSchema,
  V1ContainerRestartRuleOnExitCodesOperatorSchema,
  V1ContainerStateSchema,
  V1ContainerStateRunningSchema,
  V1ContainerStateTerminatedSchema,
  V1ContainerStateWaitingSchema,
  V1ContainerStatusSchema,
  V1ContainerUserSchema,
  V1DNSPolicySchema,
  V1DaemonEndpointSchema,
  V1DeploymentSchema,
  V1DeploymentConditionSchema,
  V1DeploymentConditionTypeSchema,
  V1DeploymentSpecSchema,
  V1DeploymentStatusSchema,
  V1DeploymentStrategySchema,
  V1DeploymentStrategyTypeSchema,
  V1DownwardAPIProjectionSchema,
  V1DownwardAPIVolumeFileSchema,
  V1DownwardAPIVolumeSourceSchema,
  V1EmptyDirVolumeSourceSchema,
  V1EnvFromSourceSchema,
  V1EnvVarSchema,
  V1EnvVarSourceSchema,
  V1EphemeralContainerSchema,
  V1EphemeralVolumeSourceSchema,
  V1ExecActionSchema,
  V1FCVolumeSourceSchema,
  V1FieldsV1Schema,
  V1FileKeySelectorSchema,
  V1FinalizerNameSchema,
  V1FlexVolumeSourceSchema,
  V1FlockerVolumeSourceSchema,
  V1GCEPersistentDiskVolumeSourceSchema,
  V1GRPCActionSchema,
  V1GitRepoVolumeSourceSchema,
  V1GlusterfsVolumeSourceSchema,
  V1HTTPGetActionSchema,
  V1HostAliasSchema,
  V1HostIPSchema,
  V1HostPathTypeSchema,
  V1HostPathVolumeSourceSchema,
  V1ISCSIVolumeSourceSchema,
  V1ImageVolumeSourceSchema,
  V1KeyToPathSchema,
  V1LabelSelectorSchema,
  V1LabelSelectorOperatorSchema,
  V1LabelSelectorRequirementSchema,
  V1LifecycleSchema,
  V1LifecycleHandlerSchema,
  V1LinuxContainerUserSchema,
  V1ListMetaSchema,
  V1ManagedFieldsEntrySchema,
  V1ManagedFieldsOperationTypeSchema,
  V1MountPropagationModeSchema,
  V1NFSVolumeSourceSchema,
  V1NamespaceConditionSchema,
  V1NamespaceConditionTypeSchema,
  V1NamespacePhaseSchema,
  V1NamespaceSpecSchema,
  V1NamespaceStatusSchema,
  V1NodeAddressSchema,
  V1NodeAddressTypeSchema,
  V1NodeAffinitySchema,
  V1NodeConditionSchema,
  V1NodeConditionTypeSchema,
  V1NodeConfigSourceSchema,
  V1NodeConfigStatusSchema,
  V1NodeDaemonEndpointsSchema,
  V1NodeFeaturesSchema,
  V1NodeInclusionPolicySchema,
  V1NodePhaseSchema,
  V1NodeRuntimeHandlerSchema,
  V1NodeRuntimeHandlerFeaturesSchema,
  V1NodeSelectorSchema,
  V1NodeSelectorOperatorSchema,
  V1NodeSelectorRequirementSchema,
  V1NodeSelectorTermSchema,
  V1NodeSpecSchema,
  V1NodeStatusSchema,
  V1NodeSwapStatusSchema,
  V1NodeSystemInfoSchema,
  V1OSNameSchema,
  V1ObjectFieldSelectorSchema,
  V1ObjectMetaSchema,
  V1OwnerReferenceSchema,
  V1PersistentVolumeAccessModeSchema,
  V1PersistentVolumeClaimPhaseSchema,
  V1PersistentVolumeClaimSpecSchema,
  V1PersistentVolumeClaimTemplateSchema,
  V1PersistentVolumeClaimVolumeSourceSchema,
  V1PersistentVolumeModeSchema,
  V1PersistentVolumePhaseSchema,
  V1PersistentVolumeReclaimPolicySchema,
  V1PhotonPersistentDiskVolumeSourceSchema,
  V1PodSchema,
  V1PodAffinitySchema,
  V1PodAffinityTermSchema,
  V1PodAntiAffinitySchema,
  V1PodCertificateProjectionSchema,
  V1PodConditionSchema,
  V1PodConditionTypeSchema,
  V1PodDNSConfigSchema,
  V1PodDNSConfigOptionSchema,
  V1PodExtendedResourceClaimStatusSchema,
  V1PodFSGroupChangePolicySchema,
  V1PodIPSchema,
  V1PodOSSchema,
  V1PodPhaseSchema,
  V1PodQOSClassSchema,
  V1PodReadinessGateSchema,
  V1PodResizeStatusSchema,
  V1PodResourceClaimSchema,
  V1PodResourceClaimStatusSchema,
  V1PodSELinuxChangePolicySchema,
  V1PodSchedulingGateSchema,
  V1PodSecurityContextSchema,
  V1PodSpecSchema,
  V1PodStatusSchema,
  V1PodTemplateSpecSchema,
  V1PortworxVolumeSourceSchema,
  V1PreemptionPolicySchema,
  V1PreferredSchedulingTermSchema,
  V1ProbeSchema,
  V1ProcMountTypeSchema,
  V1ProjectedVolumeSourceSchema,
  V1ProtocolSchema,
  V1PullPolicySchema,
  V1QuobyteVolumeSourceSchema,
  V1RBDVolumeSourceSchema,
  V1RecursiveReadOnlyModeSchema,
  V1ReplicaSetSchema,
  V1ReplicaSetConditionSchema,
  V1ReplicaSetConditionTypeSchema,
  V1ReplicaSetSpecSchema,
  V1ReplicaSetStatusSchema,
  V1ResourceFieldSelectorSchema,
  V1ResourceHealthSchema,
  V1ResourceHealthStatusSchema,
  V1ResourceListSchema,
  V1ResourceNameSchema,
  V1ResourceQuotaSchema,
  V1ResourceQuotaScopeSchema,
  V1ResourceQuotaSpecSchema,
  V1ResourceQuotaStatusSchema,
  V1ResourceRequirementsSchema,
  V1ResourceResizeRestartPolicySchema,
  V1ResourceStatusSchema,
  V1RestartPolicySchema,
  V1RoleRefSchema,
  V1RollingUpdateDeploymentSchema,
  V1SELinuxOptionsSchema,
  V1ScaleIOVolumeSourceSchema,
  V1ScopeSelectorSchema,
  V1ScopeSelectorOperatorSchema,
  V1ScopedResourceSelectorRequirementSchema,
  V1SeccompProfileSchema,
  V1SeccompProfileTypeSchema,
  V1SecretEnvSourceSchema,
  V1SecretKeySelectorSchema,
  V1SecretProjectionSchema,
  V1SecretReferenceSchema,
  V1SecretVolumeSourceSchema,
  V1SecurityContextSchema,
  V1ServiceAccountTokenProjectionSchema,
  V1SignalSchema,
  V1SleepActionSchema,
  V1StorageMediumSchema,
  V1StorageOSVolumeSourceSchema,
  V1SupplementalGroupsPolicySchema,
  V1SysctlSchema,
  V1TCPSocketActionSchema,
  V1TaintSchema,
  V1TaintEffectSchema,
  V1TerminationMessagePolicySchema,
  V1TolerationSchema,
  V1TolerationOperatorSchema,
  V1TopologySpreadConstraintSchema,
  V1TypedLocalObjectReferenceSchema,
  V1TypedObjectReferenceSchema,
  V1URISchemeSchema,
  V1UnsatisfiableConstraintActionSchema,
  V1VolumeSchema,
  V1VolumeDeviceSchema,
  V1VolumeMountSchema,
  V1VolumeMountStatusSchema,
  V1VolumeProjectionSchema,
  V1VolumeResourceRequirementsSchema,
  V1VsphereVirtualDiskVolumeSourceSchema,
  V1WeightedPodAffinityTermSchema,
  V1WindowsSecurityContextOptionsSchema,
  V1WorkloadReferenceSchema,
  V1beta1ContainerMetricsSchema,
  V1beta1NodeMetricsSchema,
  V1beta1NodeMetricsListSchema,
  V1beta1PodMetricsSchema,
  V1beta1PodMetricsListSchema,
} from '../../components/schemas'
import { KubernetesModel } from './model'

export const kubernetes = new Elysia()
  .model({
    IntstrIntOrString: IntstrIntOrStringSchema,
    IntstrType: IntstrTypeSchema,
    K8sIoApiCoreV1ConditionStatus: K8sIoApiCoreV1ConditionStatusSchema,
    K8sIoApiCoreV1HTTPHeader: K8sIoApiCoreV1HTTPHeaderSchema,
    K8sIoApiCoreV1LocalObjectReference: K8sIoApiCoreV1LocalObjectReferenceSchema,
    K8sIoApiCoreV1ObjectReference: K8sIoApiCoreV1ObjectReferenceSchema,
    K8sIoApiCoreV1ResourceClaim: K8sIoApiCoreV1ResourceClaimSchema,
    K8sIoApiRbacV1Subject: K8sIoApiRbacV1SubjectSchema,
    KubernetesConfiguration: KubernetesConfigurationSchema,
    KubernetesCustomResourceMetadata: KubernetesCustomResourceMetadataSchema,
    KubernetesIngressRule: KubernetesIngressRuleSchema,
    KubernetesK8sApplication: KubernetesK8sApplicationSchema,
    KubernetesK8sApplicationResource: KubernetesK8sApplicationResourceSchema,
    KubernetesK8sClusterRole: KubernetesK8sClusterRoleSchema,
    KubernetesK8sClusterRoleBinding: KubernetesK8sClusterRoleBindingSchema,
    KubernetesK8sConfigMap: KubernetesK8sConfigMapSchema,
    KubernetesK8sConfigMapWriteRequest: KubernetesK8sConfigMapWriteRequestSchema,
    KubernetesK8sConfigurationOwnerResource: KubernetesK8sConfigurationOwnerResourceSchema,
    KubernetesK8sContainer: KubernetesK8sContainerSchema,
    KubernetesK8sContainerPort: KubernetesK8sContainerPortSchema,
    KubernetesK8sCronJob: KubernetesK8sCronJobSchema,
    KubernetesK8sCronJobDeleteRequests: KubernetesK8sCronJobDeleteRequestsSchema,
    KubernetesK8sDashboard: KubernetesK8sDashboardSchema,
    KubernetesK8sDeploymentPatchRequest: KubernetesK8sDeploymentPatchRequestSchema,
    KubernetesK8sDeploymentRollbackRequest: KubernetesK8sDeploymentRollbackRequestSchema,
    KubernetesK8sDeploymentScaleRequest: KubernetesK8sDeploymentScaleRequestSchema,
    KubernetesK8sDeploymentWriteRequest: KubernetesK8sDeploymentWriteRequestSchema,
    KubernetesK8sEnvVar: KubernetesK8sEnvVarSchema,
    KubernetesK8sEvent: KubernetesK8sEventSchema,
    KubernetesK8sEventInvolvedObject: KubernetesK8sEventInvolvedObjectSchema,
    KubernetesK8sIngressClass: KubernetesK8sIngressClassSchema,
    KubernetesK8sIngressController: KubernetesK8sIngressControllerSchema,
    KubernetesK8sIngressDeleteRequests: KubernetesK8sIngressDeleteRequestsSchema,
    KubernetesK8sIngressInfo: KubernetesK8sIngressInfoSchema,
    KubernetesK8sIngressPath: KubernetesK8sIngressPathSchema,
    KubernetesK8sIngressTLS: KubernetesK8sIngressTLSSchema,
    KubernetesK8sJob: KubernetesK8sJobSchema,
    KubernetesK8sJobDeleteRequests: KubernetesK8sJobDeleteRequestsSchema,
    KubernetesK8sNamespaceDetails: KubernetesK8sNamespaceDetailsSchema,
    KubernetesK8sPVCResizeRequest: KubernetesK8sPVCResizeRequestSchema,
    KubernetesK8sPVReclaimPolicyRequest: KubernetesK8sPVReclaimPolicyRequestSchema,
    KubernetesK8sPersistentVolume: KubernetesK8sPersistentVolumeSchema,
    KubernetesK8sPersistentVolumeClaim: KubernetesK8sPersistentVolumeClaimSchema,
    KubernetesK8sPersistentVolumeClaimCreateRequest:
      KubernetesK8sPersistentVolumeClaimCreateRequestSchema,
    KubernetesK8sPodTemplate: KubernetesK8sPodTemplateSchema,
    KubernetesK8sPodVolume: KubernetesK8sPodVolumeSchema,
    KubernetesK8sResourceQuota: KubernetesK8sResourceQuotaSchema,
    KubernetesK8sResourceRequirements: KubernetesK8sResourceRequirementsSchema,
    KubernetesK8sRole: KubernetesK8sRoleSchema,
    KubernetesK8sRoleBinding: KubernetesK8sRoleBindingSchema,
    KubernetesK8sRoleBindingDeleteRequests: KubernetesK8sRoleBindingDeleteRequestsSchema,
    KubernetesK8sRoleDeleteRequests: KubernetesK8sRoleDeleteRequestsSchema,
    KubernetesK8sSecret: KubernetesK8sSecretSchema,
    KubernetesK8sSecretKeyRef: KubernetesK8sSecretKeyRefSchema,
    KubernetesK8sSecretWriteRequest: KubernetesK8sSecretWriteRequestSchema,
    KubernetesK8sServiceAccount: KubernetesK8sServiceAccountSchema,
    KubernetesK8sServiceAccountDeleteRequests: KubernetesK8sServiceAccountDeleteRequestsSchema,
    KubernetesK8sServiceAccountImagePullSecretsUpdatePayload:
      KubernetesK8sServiceAccountImagePullSecretsUpdatePayloadSchema,
    KubernetesK8sServiceDeleteRequests: KubernetesK8sServiceDeleteRequestsSchema,
    KubernetesK8sServiceInfo: KubernetesK8sServiceInfoSchema,
    KubernetesK8sServiceIngress: KubernetesK8sServiceIngressSchema,
    KubernetesK8sServicePort: KubernetesK8sServicePortSchema,
    KubernetesK8sStorageClass: KubernetesK8sStorageClassSchema,
    KubernetesK8sVolumeDeleteRequest: KubernetesK8sVolumeDeleteRequestSchema,
    KubernetesK8sVolumeInfo: KubernetesK8sVolumeInfoSchema,
    KubernetesK8sVolumeMount: KubernetesK8sVolumeMountSchema,
    KubernetesKubernetesCreateNamespaceResponse: KubernetesKubernetesCreateNamespaceResponseSchema,
    KubernetesKubernetesDeploymentListResponse: KubernetesKubernetesDeploymentListResponseSchema,
    KubernetesKubernetesDeploymentResponse: KubernetesKubernetesDeploymentResponseSchema,
    KubernetesKubernetesNodeResponse: KubernetesKubernetesNodeResponseSchema,
    KubernetesKubernetesPodListResponse: KubernetesKubernetesPodListResponseSchema,
    KubernetesKubernetesReplicaSetListResponse: KubernetesKubernetesReplicaSetListResponseSchema,
    KubernetesKubernetesResourceQuotaListResponse:
      KubernetesKubernetesResourceQuotaListResponseSchema,
    KubernetesMetadata: KubernetesMetadataSchema,
    KubernetesPod: KubernetesPodSchema,
    KubernetesPublishedPort: KubernetesPublishedPortSchema,
    KubernetesTLSInfo: KubernetesTLSInfoSchema,
    KubernetesDescribeResourceResponse: KubernetesDescribeResourceResponseSchema,
    KubernetesDrainNodePayload: KubernetesDrainNodePayloadSchema,
    KubernetesKubernetesVersionResponse: KubernetesKubernetesVersionResponseSchema,
    KubernetesManifestDryRunPayload: KubernetesManifestDryRunPayloadSchema,
    KubernetesManifestDryRunResponse: KubernetesManifestDryRunResponseSchema,
    KubernetesManifestDryRunResult: KubernetesManifestDryRunResultSchema,
    KubernetesNamespacesToggleSystemPayload: KubernetesNamespacesToggleSystemPayloadSchema,
    PortainerK8sNamespaceInfo: PortainerK8sNamespaceInfoSchema,
    PortainerK8sNodeLimits: PortainerK8sNodeLimitsSchema,
    PortainerK8sNodesLimits: PortainerK8sNodesLimitsSchema,
    ResourceQuantity: ResourceQuantitySchema,
    V1AWSElasticBlockStoreVolumeSource: V1AWSElasticBlockStoreVolumeSourceSchema,
    V1Affinity: V1AffinitySchema,
    V1AppArmorProfile: V1AppArmorProfileSchema,
    V1AppArmorProfileType: V1AppArmorProfileTypeSchema,
    V1AttachedVolume: V1AttachedVolumeSchema,
    V1AzureDataDiskCachingMode: V1AzureDataDiskCachingModeSchema,
    V1AzureDataDiskKind: V1AzureDataDiskKindSchema,
    V1AzureDiskVolumeSource: V1AzureDiskVolumeSourceSchema,
    V1AzureFileVolumeSource: V1AzureFileVolumeSourceSchema,
    V1CSIPersistentVolumeSource: V1CSIPersistentVolumeSourceSchema,
    V1CSIVolumeSource: V1CSIVolumeSourceSchema,
    V1Capabilities: V1CapabilitiesSchema,
    V1CephFSVolumeSource: V1CephFSVolumeSourceSchema,
    V1CinderVolumeSource: V1CinderVolumeSourceSchema,
    V1ClusterTrustBundleProjection: V1ClusterTrustBundleProjectionSchema,
    V1ConfigMapEnvSource: V1ConfigMapEnvSourceSchema,
    V1ConfigMapKeySelector: V1ConfigMapKeySelectorSchema,
    V1ConfigMapNodeConfigSource: V1ConfigMapNodeConfigSourceSchema,
    V1ConfigMapProjection: V1ConfigMapProjectionSchema,
    V1ConfigMapVolumeSource: V1ConfigMapVolumeSourceSchema,
    V1Container: V1ContainerSchema,
    V1ContainerExtendedResourceRequest: V1ContainerExtendedResourceRequestSchema,
    V1ContainerImage: V1ContainerImageSchema,
    V1ContainerPort: V1ContainerPortSchema,
    V1ContainerResizePolicy: V1ContainerResizePolicySchema,
    V1ContainerRestartPolicy: V1ContainerRestartPolicySchema,
    V1ContainerRestartRule: V1ContainerRestartRuleSchema,
    V1ContainerRestartRuleAction: V1ContainerRestartRuleActionSchema,
    V1ContainerRestartRuleOnExitCodes: V1ContainerRestartRuleOnExitCodesSchema,
    V1ContainerRestartRuleOnExitCodesOperator: V1ContainerRestartRuleOnExitCodesOperatorSchema,
    V1ContainerState: V1ContainerStateSchema,
    V1ContainerStateRunning: V1ContainerStateRunningSchema,
    V1ContainerStateTerminated: V1ContainerStateTerminatedSchema,
    V1ContainerStateWaiting: V1ContainerStateWaitingSchema,
    V1ContainerStatus: V1ContainerStatusSchema,
    V1ContainerUser: V1ContainerUserSchema,
    V1DNSPolicy: V1DNSPolicySchema,
    V1DaemonEndpoint: V1DaemonEndpointSchema,
    V1Deployment: V1DeploymentSchema,
    V1DeploymentCondition: V1DeploymentConditionSchema,
    V1DeploymentConditionType: V1DeploymentConditionTypeSchema,
    V1DeploymentSpec: V1DeploymentSpecSchema,
    V1DeploymentStatus: V1DeploymentStatusSchema,
    V1DeploymentStrategy: V1DeploymentStrategySchema,
    V1DeploymentStrategyType: V1DeploymentStrategyTypeSchema,
    V1DownwardAPIProjection: V1DownwardAPIProjectionSchema,
    V1DownwardAPIVolumeFile: V1DownwardAPIVolumeFileSchema,
    V1DownwardAPIVolumeSource: V1DownwardAPIVolumeSourceSchema,
    V1EmptyDirVolumeSource: V1EmptyDirVolumeSourceSchema,
    V1EnvFromSource: V1EnvFromSourceSchema,
    V1EnvVar: V1EnvVarSchema,
    V1EnvVarSource: V1EnvVarSourceSchema,
    V1EphemeralContainer: V1EphemeralContainerSchema,
    V1EphemeralVolumeSource: V1EphemeralVolumeSourceSchema,
    V1ExecAction: V1ExecActionSchema,
    V1FCVolumeSource: V1FCVolumeSourceSchema,
    V1FieldsV1: V1FieldsV1Schema,
    V1FileKeySelector: V1FileKeySelectorSchema,
    V1FinalizerName: V1FinalizerNameSchema,
    V1FlexVolumeSource: V1FlexVolumeSourceSchema,
    V1FlockerVolumeSource: V1FlockerVolumeSourceSchema,
    V1GCEPersistentDiskVolumeSource: V1GCEPersistentDiskVolumeSourceSchema,
    V1GRPCAction: V1GRPCActionSchema,
    V1GitRepoVolumeSource: V1GitRepoVolumeSourceSchema,
    V1GlusterfsVolumeSource: V1GlusterfsVolumeSourceSchema,
    V1HTTPGetAction: V1HTTPGetActionSchema,
    V1HostAlias: V1HostAliasSchema,
    V1HostIP: V1HostIPSchema,
    V1HostPathType: V1HostPathTypeSchema,
    V1HostPathVolumeSource: V1HostPathVolumeSourceSchema,
    V1ISCSIVolumeSource: V1ISCSIVolumeSourceSchema,
    V1ImageVolumeSource: V1ImageVolumeSourceSchema,
    V1KeyToPath: V1KeyToPathSchema,
    V1LabelSelector: V1LabelSelectorSchema,
    V1LabelSelectorOperator: V1LabelSelectorOperatorSchema,
    V1LabelSelectorRequirement: V1LabelSelectorRequirementSchema,
    V1Lifecycle: V1LifecycleSchema,
    V1LifecycleHandler: V1LifecycleHandlerSchema,
    V1LinuxContainerUser: V1LinuxContainerUserSchema,
    V1ListMeta: V1ListMetaSchema,
    V1ManagedFieldsEntry: V1ManagedFieldsEntrySchema,
    V1ManagedFieldsOperationType: V1ManagedFieldsOperationTypeSchema,
    V1MountPropagationMode: V1MountPropagationModeSchema,
    V1NFSVolumeSource: V1NFSVolumeSourceSchema,
    V1NamespaceCondition: V1NamespaceConditionSchema,
    V1NamespaceConditionType: V1NamespaceConditionTypeSchema,
    V1NamespacePhase: V1NamespacePhaseSchema,
    V1NamespaceSpec: V1NamespaceSpecSchema,
    V1NamespaceStatus: V1NamespaceStatusSchema,
    V1NodeAddress: V1NodeAddressSchema,
    V1NodeAddressType: V1NodeAddressTypeSchema,
    V1NodeAffinity: V1NodeAffinitySchema,
    V1NodeCondition: V1NodeConditionSchema,
    V1NodeConditionType: V1NodeConditionTypeSchema,
    V1NodeConfigSource: V1NodeConfigSourceSchema,
    V1NodeConfigStatus: V1NodeConfigStatusSchema,
    V1NodeDaemonEndpoints: V1NodeDaemonEndpointsSchema,
    V1NodeFeatures: V1NodeFeaturesSchema,
    V1NodeInclusionPolicy: V1NodeInclusionPolicySchema,
    V1NodePhase: V1NodePhaseSchema,
    V1NodeRuntimeHandler: V1NodeRuntimeHandlerSchema,
    V1NodeRuntimeHandlerFeatures: V1NodeRuntimeHandlerFeaturesSchema,
    V1NodeSelector: V1NodeSelectorSchema,
    V1NodeSelectorOperator: V1NodeSelectorOperatorSchema,
    V1NodeSelectorRequirement: V1NodeSelectorRequirementSchema,
    V1NodeSelectorTerm: V1NodeSelectorTermSchema,
    V1NodeSpec: V1NodeSpecSchema,
    V1NodeStatus: V1NodeStatusSchema,
    V1NodeSwapStatus: V1NodeSwapStatusSchema,
    V1NodeSystemInfo: V1NodeSystemInfoSchema,
    V1OSName: V1OSNameSchema,
    V1ObjectFieldSelector: V1ObjectFieldSelectorSchema,
    V1ObjectMeta: V1ObjectMetaSchema,
    V1OwnerReference: V1OwnerReferenceSchema,
    V1PersistentVolumeAccessMode: V1PersistentVolumeAccessModeSchema,
    V1PersistentVolumeClaimPhase: V1PersistentVolumeClaimPhaseSchema,
    V1PersistentVolumeClaimSpec: V1PersistentVolumeClaimSpecSchema,
    V1PersistentVolumeClaimTemplate: V1PersistentVolumeClaimTemplateSchema,
    V1PersistentVolumeClaimVolumeSource: V1PersistentVolumeClaimVolumeSourceSchema,
    V1PersistentVolumeMode: V1PersistentVolumeModeSchema,
    V1PersistentVolumePhase: V1PersistentVolumePhaseSchema,
    V1PersistentVolumeReclaimPolicy: V1PersistentVolumeReclaimPolicySchema,
    V1PhotonPersistentDiskVolumeSource: V1PhotonPersistentDiskVolumeSourceSchema,
    V1Pod: V1PodSchema,
    V1PodAffinity: V1PodAffinitySchema,
    V1PodAffinityTerm: V1PodAffinityTermSchema,
    V1PodAntiAffinity: V1PodAntiAffinitySchema,
    V1PodCertificateProjection: V1PodCertificateProjectionSchema,
    V1PodCondition: V1PodConditionSchema,
    V1PodConditionType: V1PodConditionTypeSchema,
    V1PodDNSConfig: V1PodDNSConfigSchema,
    V1PodDNSConfigOption: V1PodDNSConfigOptionSchema,
    V1PodExtendedResourceClaimStatus: V1PodExtendedResourceClaimStatusSchema,
    V1PodFSGroupChangePolicy: V1PodFSGroupChangePolicySchema,
    V1PodIP: V1PodIPSchema,
    V1PodOS: V1PodOSSchema,
    V1PodPhase: V1PodPhaseSchema,
    V1PodQOSClass: V1PodQOSClassSchema,
    V1PodReadinessGate: V1PodReadinessGateSchema,
    V1PodResizeStatus: V1PodResizeStatusSchema,
    V1PodResourceClaim: V1PodResourceClaimSchema,
    V1PodResourceClaimStatus: V1PodResourceClaimStatusSchema,
    V1PodSELinuxChangePolicy: V1PodSELinuxChangePolicySchema,
    V1PodSchedulingGate: V1PodSchedulingGateSchema,
    V1PodSecurityContext: V1PodSecurityContextSchema,
    V1PodSpec: V1PodSpecSchema,
    V1PodStatus: V1PodStatusSchema,
    V1PodTemplateSpec: V1PodTemplateSpecSchema,
    V1PortworxVolumeSource: V1PortworxVolumeSourceSchema,
    V1PreemptionPolicy: V1PreemptionPolicySchema,
    V1PreferredSchedulingTerm: V1PreferredSchedulingTermSchema,
    V1Probe: V1ProbeSchema,
    V1ProcMountType: V1ProcMountTypeSchema,
    V1ProjectedVolumeSource: V1ProjectedVolumeSourceSchema,
    V1Protocol: V1ProtocolSchema,
    V1PullPolicy: V1PullPolicySchema,
    V1QuobyteVolumeSource: V1QuobyteVolumeSourceSchema,
    V1RBDVolumeSource: V1RBDVolumeSourceSchema,
    V1RecursiveReadOnlyMode: V1RecursiveReadOnlyModeSchema,
    V1ReplicaSet: V1ReplicaSetSchema,
    V1ReplicaSetCondition: V1ReplicaSetConditionSchema,
    V1ReplicaSetConditionType: V1ReplicaSetConditionTypeSchema,
    V1ReplicaSetSpec: V1ReplicaSetSpecSchema,
    V1ReplicaSetStatus: V1ReplicaSetStatusSchema,
    V1ResourceFieldSelector: V1ResourceFieldSelectorSchema,
    V1ResourceHealth: V1ResourceHealthSchema,
    V1ResourceHealthStatus: V1ResourceHealthStatusSchema,
    V1ResourceList: V1ResourceListSchema,
    V1ResourceName: V1ResourceNameSchema,
    V1ResourceQuota: V1ResourceQuotaSchema,
    V1ResourceQuotaScope: V1ResourceQuotaScopeSchema,
    V1ResourceQuotaSpec: V1ResourceQuotaSpecSchema,
    V1ResourceQuotaStatus: V1ResourceQuotaStatusSchema,
    V1ResourceRequirements: V1ResourceRequirementsSchema,
    V1ResourceResizeRestartPolicy: V1ResourceResizeRestartPolicySchema,
    V1ResourceStatus: V1ResourceStatusSchema,
    V1RestartPolicy: V1RestartPolicySchema,
    V1RoleRef: V1RoleRefSchema,
    V1RollingUpdateDeployment: V1RollingUpdateDeploymentSchema,
    V1SELinuxOptions: V1SELinuxOptionsSchema,
    V1ScaleIOVolumeSource: V1ScaleIOVolumeSourceSchema,
    V1ScopeSelector: V1ScopeSelectorSchema,
    V1ScopeSelectorOperator: V1ScopeSelectorOperatorSchema,
    V1ScopedResourceSelectorRequirement: V1ScopedResourceSelectorRequirementSchema,
    V1SeccompProfile: V1SeccompProfileSchema,
    V1SeccompProfileType: V1SeccompProfileTypeSchema,
    V1SecretEnvSource: V1SecretEnvSourceSchema,
    V1SecretKeySelector: V1SecretKeySelectorSchema,
    V1SecretProjection: V1SecretProjectionSchema,
    V1SecretReference: V1SecretReferenceSchema,
    V1SecretVolumeSource: V1SecretVolumeSourceSchema,
    V1SecurityContext: V1SecurityContextSchema,
    V1ServiceAccountTokenProjection: V1ServiceAccountTokenProjectionSchema,
    V1Signal: V1SignalSchema,
    V1SleepAction: V1SleepActionSchema,
    V1StorageMedium: V1StorageMediumSchema,
    V1StorageOSVolumeSource: V1StorageOSVolumeSourceSchema,
    V1SupplementalGroupsPolicy: V1SupplementalGroupsPolicySchema,
    V1Sysctl: V1SysctlSchema,
    V1TCPSocketAction: V1TCPSocketActionSchema,
    V1Taint: V1TaintSchema,
    V1TaintEffect: V1TaintEffectSchema,
    V1TerminationMessagePolicy: V1TerminationMessagePolicySchema,
    V1Toleration: V1TolerationSchema,
    V1TolerationOperator: V1TolerationOperatorSchema,
    V1TopologySpreadConstraint: V1TopologySpreadConstraintSchema,
    V1TypedLocalObjectReference: V1TypedLocalObjectReferenceSchema,
    V1TypedObjectReference: V1TypedObjectReferenceSchema,
    V1URIScheme: V1URISchemeSchema,
    V1UnsatisfiableConstraintAction: V1UnsatisfiableConstraintActionSchema,
    V1Volume: V1VolumeSchema,
    V1VolumeDevice: V1VolumeDeviceSchema,
    V1VolumeMount: V1VolumeMountSchema,
    V1VolumeMountStatus: V1VolumeMountStatusSchema,
    V1VolumeProjection: V1VolumeProjectionSchema,
    V1VolumeResourceRequirements: V1VolumeResourceRequirementsSchema,
    V1VsphereVirtualDiskVolumeSource: V1VsphereVirtualDiskVolumeSourceSchema,
    V1WeightedPodAffinityTerm: V1WeightedPodAffinityTermSchema,
    V1WindowsSecurityContextOptions: V1WindowsSecurityContextOptionsSchema,
    V1WorkloadReference: V1WorkloadReferenceSchema,
    V1beta1ContainerMetrics: V1beta1ContainerMetricsSchema,
    V1beta1NodeMetrics: V1beta1NodeMetricsSchema,
    V1beta1NodeMetricsList: V1beta1NodeMetricsListSchema,
    V1beta1PodMetrics: V1beta1PodMetricsSchema,
    V1beta1PodMetricsList: V1beta1PodMetricsListSchema,
  })
  .get('/kubernetes/:id/applications', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.GetAllKubernetesApplicationsParams,
    query: KubernetesModel.GetAllKubernetesApplicationsQuery,
    response: {
      200: KubernetesModel.GetAllKubernetesApplicationsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary:
        'Get a list of applications across all namespaces in the cluster. If the nodeName is provided, it will return the applications running on that node.',
      description:
        'Get a list of applications across all namespaces in the cluster. If the nodeName is provided, it will return the applications running on that node.\n**Access policy**: authenticated',
      operationId: 'GetAllKubernetesApplications',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .get('/kubernetes/:id/applications/count', ({ params }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.GetAllKubernetesApplicationsCountParams,
    response: {
      200: KubernetesModel.GetAllKubernetesApplicationsCountResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary: 'Get Applications count',
      description:
        'Get the count of Applications across all namespaces in the cluster. If the nodeName is provided, it will return the count of applications running on that node.\n**Access policy**: Authenticated user.',
      operationId: 'GetAllKubernetesApplicationsCount',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .post('/kubernetes/:id/cluster_role_bindings/delete', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.DeleteClusterRoleBindingsParams,
    body: KubernetesModel.DeleteClusterRoleBindingsBody,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary: 'Delete cluster role bindings',
      description:
        'Delete the provided list of cluster role bindings.\n**Access policy**: Authenticated user.',
      operationId: 'DeleteClusterRoleBindings',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .post('/kubernetes/:id/cluster_roles/delete', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.DeleteClusterRolesParams,
    body: KubernetesModel.DeleteClusterRolesBody,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary: 'Delete cluster roles',
      description:
        'Delete the provided list of cluster roles.\n**Access policy**: Authenticated user.',
      operationId: 'DeleteClusterRoles',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .get('/kubernetes/:id/clusterrolebindings', ({ params }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.GetAllKubernetesClusterRoleBindingsParams,
    response: {
      200: KubernetesModel.GetAllKubernetesClusterRoleBindingsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary: 'Get a list of kubernetes cluster role bindings',
      description:
        'Get a list of kubernetes cluster role bindings within the given environment at the cluster level.\n**Access policy**: Authenticated user.',
      operationId: 'GetAllKubernetesClusterRoleBindings',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .get('/kubernetes/:id/clusterroles', ({ params }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.GetAllKubernetesClusterRolesParams,
    response: {
      200: KubernetesModel.GetAllKubernetesClusterRolesResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary: 'Get a list of kubernetes cluster roles',
      description:
        'Get a list of kubernetes cluster roles within the given environment at the cluster level.\n**Access policy**: Authenticated user.',
      operationId: 'GetAllKubernetesClusterRoles',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .get('/kubernetes/:id/configmaps', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.GetAllKubernetesConfigMapsParams,
    query: KubernetesModel.GetAllKubernetesConfigMapsQuery,
    response: {
      200: KubernetesModel.GetAllKubernetesConfigMapsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary: 'Get a list of ConfigMaps',
      description:
        'Get a list of ConfigMaps across all namespaces in the cluster. For non-admin users, it will only return ConfigMaps based on the namespaces that they have access to.\n**Access policy**: Authenticated user.',
      operationId: 'GetAllKubernetesConfigMaps',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .get('/kubernetes/:id/configmaps/count', ({ params }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.GetAllKubernetesConfigMapsCountParams,
    response: {
      200: KubernetesModel.GetAllKubernetesConfigMapsCountResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary: 'Get ConfigMaps count',
      description:
        'Get the count of ConfigMaps across all namespaces in the cluster. For non-admin users, it will only return the count of ConfigMaps based on the namespaces that they have access to.\n**Access policy**: Authenticated user.',
      operationId: 'GetAllKubernetesConfigMapsCount',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .get('/kubernetes/:id/cron_jobs', ({ params }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.GetKubernetesCronJobsParams,
    response: {
      200: KubernetesModel.GetKubernetesCronJobsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary: 'Get a list of kubernetes Cron Jobs',
      description:
        'Get a list of kubernetes Cron Jobs that the user has access to.\n**Access policy**: Authenticated user.',
      operationId: 'GetKubernetesCronJobs',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .post('/kubernetes/:id/cron_jobs/delete', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.DeleteCronJobsParams,
    body: 'KubernetesK8sCronJobDeleteRequests',
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary: 'Delete Cron Jobs',
      description: 'Delete the provided list of Cron Jobs.\n**Access policy**: Authenticated user.',
      operationId: 'DeleteCronJobs',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .get('/kubernetes/:id/dashboard', ({ params }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.GetKubernetesDashboardParams,
    response: {
      200: KubernetesModel.GetKubernetesDashboardResponse200,
      400: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary: 'Get the dashboard summary data',
      description:
        'Get the dashboard summary data which is simply a count of a range of different commonly used kubernetes resources.\n**Access policy**: Authenticated user.',
      operationId: 'GetKubernetesDashboard',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .get('/kubernetes/:id/deployments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.getAllKubernetesDeploymentsParams,
    query: KubernetesModel.getAllKubernetesDeploymentsQuery,
    response: {
      200: 'KubernetesKubernetesDeploymentListResponse',
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary: 'Get Kubernetes deployments',
      description:
        'Get the list of Kubernetes deployments across all namespaces the user can access.\n**Access policy**: Authenticated user.',
      operationId: 'getAllKubernetesDeployments',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .get('/kubernetes/:id/describe', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.DescribeResourceParams,
    query: KubernetesModel.DescribeResourceQuery,
    response: {
      200: 'KubernetesDescribeResourceResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary: 'Get a description of a kubernetes resource',
      description:
        'Get a description of a kubernetes resource.\n**Access policy**: Authenticated user.',
      operationId: 'DescribeResource',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .get('/kubernetes/:id/events', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.getAllKubernetesEventsParams,
    query: KubernetesModel.getAllKubernetesEventsQuery,
    response: {
      200: KubernetesModel.getAllKubernetesEventsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary: 'Gets kubernetes events',
      description: 'Get events by query param resourceId\n**Access policy**: Authenticated user.',
      operationId: 'getAllKubernetesEvents',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .get('/kubernetes/:id/ingressclasses', ({ params }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.getKubernetesIngressClassesParams,
    response: {
      200: KubernetesModel.getKubernetesIngressClassesResponse200,
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary: 'Get Kubernetes ingress classes',
      description:
        'Get the list of Kubernetes ingress classes (cluster-scoped), as read\nmodels, distinct from the ingress controllers returned by /ingresscontrollers.\n**Access policy**: Authenticated user.',
      operationId: 'getKubernetesIngressClasses',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .get('/kubernetes/:id/ingresscontrollers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.GetAllKubernetesIngressControllersParams,
    query: KubernetesModel.GetAllKubernetesIngressControllersQuery,
    response: {
      200: KubernetesModel.GetAllKubernetesIngressControllersResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary: 'Get a list of ingress controllers',
      description:
        "Get a list of ingress controllers for the given environment. If the allowedOnly query parameter is set, only ingress controllers that are allowed by the environment's ingress configuration will be returned.\n**Access policy**: Authenticated user.",
      operationId: 'GetAllKubernetesIngressControllers',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .put('/kubernetes/:id/ingresscontrollers', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.UpdateKubernetesIngressControllersParams,
    body: KubernetesModel.UpdateKubernetesIngressControllersBody,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary: 'Update (block/unblock) ingress controllers',
      description:
        'Update (block/unblock) ingress controllers for the provided environment.\n**Access policy**: Authenticated user.',
      operationId: 'UpdateKubernetesIngressControllers',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .get('/kubernetes/:id/ingresses', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.GetAllKubernetesClusterIngressesParams,
    query: KubernetesModel.GetAllKubernetesClusterIngressesQuery,
    response: {
      200: KubernetesModel.GetAllKubernetesClusterIngressesResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary: 'Get kubernetes ingresses at the cluster level',
      description:
        'Get kubernetes ingresses at the cluster level for the provided environment.\n**Access policy**: Authenticated user.',
      operationId: 'GetAllKubernetesClusterIngresses',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .get('/kubernetes/:id/ingresses/count', ({ params }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.GetAllKubernetesClusterIngressesCountParams,
    response: {
      200: KubernetesModel.GetAllKubernetesClusterIngressesCountResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary: 'Get Ingresses count',
      description:
        'Get the number of kubernetes ingresses within the given environment.\n**Access policy**: Authenticated user.',
      operationId: 'GetAllKubernetesClusterIngressesCount',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .post('/kubernetes/:id/ingresses/delete', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.DeleteKubernetesIngressesParams,
    body: 'KubernetesK8sIngressDeleteRequests',
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary: 'Delete one or more Ingresses',
      description:
        'Delete one or more Ingresses in the provided environment.\n**Access policy**: Authenticated user.',
      operationId: 'DeleteKubernetesIngresses',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .get('/kubernetes/:id/jobs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.GetKubernetesJobsParams,
    query: KubernetesModel.GetKubernetesJobsQuery,
    response: {
      200: KubernetesModel.GetKubernetesJobsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary: 'Get a list of kubernetes Jobs',
      description:
        'Get a list of kubernetes Jobs that the user has access to.\n**Access policy**: Authenticated user.',
      operationId: 'GetKubernetesJobs',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .post('/kubernetes/:id/jobs/delete', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.DeleteJobsParams,
    body: 'KubernetesK8sJobDeleteRequests',
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary: 'Delete Jobs',
      description: 'Delete the provided list of Jobs.\n**Access policy**: Authenticated user.',
      operationId: 'DeleteJobs',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .post('/kubernetes/:id/manifests/dry_run', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.DryRunKubernetesManifestsParams,
    body: 'KubernetesManifestDryRunPayload',
    response: {
      200: 'KubernetesManifestDryRunResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary: 'Validate Kubernetes manifests without applying them',
      description:
        'Validate Kubernetes manifests against the cluster with a server-side dry-run apply, without persisting anything.\nEach resource is reported on its own, so a rejected resource does not hide the outcome of the others.\nThe dry-run runs with the permissions of the requesting user, so it also surfaces missing permissions.\nA resource living in a namespace created by another manifest of the same request is reported as failed, because the dry-run never persists that namespace.\n**Access policy**: authenticated',
      operationId: 'DryRunKubernetesManifests',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .get('/kubernetes/:id/max_resource_limits', ({ params }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.GetKubernetesMaxResourceLimitsParams,
    response: {
      200: 'PortainerK8sNodesLimits',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary: 'Get max CPU and memory limits of all nodes within k8s cluster',
      description:
        'Get max CPU and memory limits (unused resources) of all nodes within k8s cluster.\n**Access policy**: Authenticated user.',
      operationId: 'GetKubernetesMaxResourceLimits',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .get('/kubernetes/:id/metrics/applications_resources', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.GetApplicationsResourcesParams,
    query: KubernetesModel.GetApplicationsResourcesQuery,
    response: {
      200: 'KubernetesK8sApplicationResource',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary: 'Get the total resource requests and limits of all applications',
      description:
        'Get the total CPU (cores) and memory (bytes) requests and limits of all applications across all namespaces.\n**Access policy**: Authenticated user.',
      operationId: 'GetApplicationsResources',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .get('/kubernetes/:id/metrics/nodes', ({ params }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.GetKubernetesMetricsForAllNodesParams,
    response: { 200: 'V1beta1NodeMetricsList', 401: t.Void(), 500: t.Void() },
    detail: {
      tags: ['kubernetes'],
      summary: 'Get a list of nodes with their live metrics',
      description:
        'Get a list of metrics associated with all nodes of a cluster.\n**Access policy**: Authenticated user.',
      operationId: 'GetKubernetesMetricsForAllNodes',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .get('/kubernetes/:id/metrics/nodes/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.GetKubernetesMetricsForNodeParams,
    response: { 200: 'V1beta1NodeMetrics', 400: t.Void(), 401: t.Void(), 500: t.Void() },
    detail: {
      tags: ['kubernetes'],
      summary: 'Get live metrics for a node',
      description:
        'Get live metrics for the specified node.\n**Access policy**: Authenticated user.',
      operationId: 'GetKubernetesMetricsForNode',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .get('/kubernetes/:id/metrics/pods/:namespace/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.GetKubernetesMetricsForPodParams,
    response: { 200: 'V1beta1PodMetrics', 400: t.Void(), 401: t.Void(), 500: t.Void() },
    detail: {
      tags: ['kubernetes'],
      summary: 'Get live metrics for a pod',
      description:
        'Get live metrics for the specified pod.\n**Access policy**: Authenticated user.',
      operationId: 'GetKubernetesMetricsForPod',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .get('/kubernetes/:id/metrics/pods/namespace/:namespace', ({ params }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.GetKubernetesMetricsForAllPodsParams,
    response: {
      200: 'V1beta1PodMetricsList',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary: 'Get a list of pods with their live metrics',
      description:
        'Get a list of pods with their live metrics for the specified namespace.\n**Access policy**: Authenticated user.',
      operationId: 'GetKubernetesMetricsForAllPods',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .get('/kubernetes/:id/namespaces', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.GetKubernetesNamespacesParams,
    query: KubernetesModel.GetKubernetesNamespacesQuery,
    response: {
      200: KubernetesModel.GetKubernetesNamespacesResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary: 'Get a list of namespaces',
      description:
        'Get a list of all namespaces within the given environment based on the user role and permissions. If the user is an admin, they can access all namespaces. If the user is not an admin, they can only access namespaces that they have access to.\n**Access policy**: Authenticated user.',
      operationId: 'GetKubernetesNamespaces',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .put('/kubernetes/:id/namespaces', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.UpdateKubernetesNamespaceDeprecatedParams,
    body: 'KubernetesK8sNamespaceDetails',
    response: {
      200: 'PortainerK8sNamespaceInfo',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary: 'Update a namespace',
      description:
        'Update a namespace within the given environment.\n**Access policy**: Authenticated user.',
      operationId: 'UpdateKubernetesNamespaceDeprecated',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .post('/kubernetes/:id/namespaces', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.CreateKubernetesNamespaceParams,
    body: 'KubernetesK8sNamespaceDetails',
    response: {
      200: 'KubernetesKubernetesCreateNamespaceResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      409: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary: 'Create a namespace',
      description:
        'Create a namespace within the given environment.\n**Access policy**: Authenticated user.',
      operationId: 'CreateKubernetesNamespace',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .delete('/kubernetes/:id/namespaces', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.DeleteKubernetesNamespaceParams,
    body: KubernetesModel.DeleteKubernetesNamespaceBody,
    response: { 200: t.Void(), 400: t.Void(), 403: t.Void(), 500: t.Void() },
    detail: {
      tags: ['kubernetes'],
      summary: 'Delete kubernetes namespaces',
      description:
        'Delete one or more kubernetes namespaces within the given environment.\n**Access policy**: Authenticated user.',
      operationId: 'DeleteKubernetesNamespace',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .get('/kubernetes/:id/namespaces/:namespace', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.GetKubernetesNamespaceParams,
    query: KubernetesModel.GetKubernetesNamespaceQuery,
    response: {
      200: 'PortainerK8sNamespaceInfo',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary: 'Get namespace details',
      description:
        'Get namespace details for the provided namespace within the given environment.\n**Access policy**: Authenticated user.',
      operationId: 'GetKubernetesNamespace',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .put('/kubernetes/:id/namespaces/:namespace', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.UpdateKubernetesNamespaceParams,
    body: 'KubernetesK8sNamespaceDetails',
    response: {
      200: 'PortainerK8sNamespaceInfo',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary: 'Update a namespace',
      description:
        'Update a namespace within the given environment.\n**Access policy**: Authenticated user.',
      operationId: 'UpdateKubernetesNamespace',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .post('/kubernetes/:id/namespaces/:namespace/configmaps', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.CreateKubernetesConfigMapParams,
    body: 'KubernetesK8sConfigMapWriteRequest',
    response: {
      200: 'KubernetesK8sConfigMap',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      409: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary: 'Create a ConfigMap',
      description:
        "Create a ConfigMap in the given namespace. The response carries the\ncreated ConfigMap's metadata only, not its data.\n**Access policy**: Authenticated user.",
      operationId: 'CreateKubernetesConfigMap',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .get('/kubernetes/:id/namespaces/:namespace/configmaps/:configmap', ({ params }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.GetKubernetesConfigMapParams,
    response: {
      200: 'KubernetesK8sConfigMap',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary: 'Get a ConfigMap',
      description:
        'Get a ConfigMap by name for a given namespace.\n**Access policy**: Authenticated user.',
      operationId: 'GetKubernetesConfigMap',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .put('/kubernetes/:id/namespaces/:namespace/configmaps/:configmap', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.UpdateKubernetesConfigMapParams,
    body: 'KubernetesK8sConfigMapWriteRequest',
    response: {
      200: 'KubernetesK8sConfigMap',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary: 'Update a ConfigMap',
      description:
        "Update a ConfigMap in the given namespace. A nil field leaves the live\nvalue untouched, so an empty map clears it, and binary data is preserved.\nThe response carries the updated ConfigMap's metadata only.\n**Access policy**: Authenticated user.",
      operationId: 'UpdateKubernetesConfigMap',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .delete('/kubernetes/:id/namespaces/:namespace/configmaps/:configmap', ({ params }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.DeleteKubernetesConfigMapParams,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary: 'Delete a ConfigMap',
      description:
        'Delete a ConfigMap in the given namespace.\n**Access policy**: Authenticated user.',
      operationId: 'DeleteKubernetesConfigMap',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .get('/kubernetes/:id/namespaces/:namespace/deployments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.getKubernetesDeploymentsForNamespaceParams,
    query: KubernetesModel.getKubernetesDeploymentsForNamespaceQuery,
    response: {
      200: 'KubernetesKubernetesDeploymentListResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary: 'Get Kubernetes deployments within a namespace',
      description:
        'Get the list of Kubernetes deployments in the given namespace.\n**Access policy**: Authenticated user.',
      operationId: 'getKubernetesDeploymentsForNamespace',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .post('/kubernetes/:id/namespaces/:namespace/deployments', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.CreateKubernetesDeploymentParams,
    body: 'KubernetesK8sDeploymentWriteRequest',
    response: {
      200: 'KubernetesKubernetesDeploymentResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      409: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary: 'Create a Kubernetes deployment',
      description:
        'Create a deployment in the given namespace. The namespace comes from the\nroute, and the payload models the fields the deployment forms drive.\n**Access policy**: Authenticated user.',
      operationId: 'CreateKubernetesDeployment',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .get('/kubernetes/:id/namespaces/:namespace/deployments/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.getKubernetesDeploymentParams,
    response: {
      200: 'KubernetesKubernetesDeploymentResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary: 'Get a Kubernetes deployment',
      description:
        'Get a Kubernetes deployment in the given namespace. The response is\ntrimmed of server-managed and heavy fields (managed fields,\nlast-applied-config annotation) while preserving the full pod template,\nspec and resourceVersion so an edit form can be reconstructed from the\nlive cluster and the workload subsequently updated.\n**Access policy**: Authenticated user.',
      operationId: 'getKubernetesDeployment',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .put('/kubernetes/:id/namespaces/:namespace/deployments/:name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.UpdateKubernetesDeploymentParams,
    body: 'KubernetesK8sDeploymentWriteRequest',
    response: {
      200: 'KubernetesKubernetesDeploymentResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary: 'Update a Kubernetes deployment',
      description:
        'Update a deployment in the given namespace. The payload is merged onto the\nlive deployment: fields it does not model, such as the update strategy or\nthe pod affinity rules, are preserved, and a field left out leaves the live\nvalue untouched. The selector is immutable and is ignored.\n**Access policy**: Authenticated user.',
      operationId: 'UpdateKubernetesDeployment',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .delete('/kubernetes/:id/namespaces/:namespace/deployments/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.DeleteKubernetesDeploymentParams,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary: 'Delete a Kubernetes deployment',
      description:
        'Delete a deployment in the given namespace. The replica sets and pods it\nowns are garbage collected by the cluster.\n**Access policy**: Authenticated user.',
      operationId: 'DeleteKubernetesDeployment',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .patch('/kubernetes/:id/namespaces/:namespace/deployments/:name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.PatchKubernetesDeploymentParams,
    body: 'KubernetesK8sDeploymentPatchRequest',
    response: {
      200: 'KubernetesKubernetesDeploymentResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary: 'Annotate a Kubernetes deployment',
      description:
        'Add or overwrite annotations on a deployment and on the pods it creates.\nAnnotations the payload does not name are kept. Changing a pod annotation\nrolls the workload, which is how a rollout restart is triggered.\n**Access policy**: Authenticated user.',
      operationId: 'PatchKubernetesDeployment',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .post(
    '/kubernetes/:id/namespaces/:namespace/deployments/:name/rollback',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: KubernetesModel.RollbackKubernetesDeploymentParams,
      body: 'KubernetesK8sDeploymentRollbackRequest',
      response: {
        200: 'KubernetesKubernetesDeploymentResponse',
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['kubernetes'],
        summary: 'Roll a Kubernetes deployment back',
        description:
          'Roll a deployment back to an earlier revision by replaying the pod template\nthe corresponding replica set recorded. A revision of 0, or an omitted one,\nselects the revision immediately before the current.\n**Access policy**: Authenticated user.',
        operationId: 'RollbackKubernetesDeployment',
        security: [{ ApiKeyAuth: [], jwt: [] }],
      },
    },
  )
  .put('/kubernetes/:id/namespaces/:namespace/deployments/:name/scale', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.ScaleKubernetesDeploymentParams,
    body: 'KubernetesK8sDeploymentScaleRequest',
    response: {
      200: 'KubernetesKubernetesDeploymentResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary: 'Scale a Kubernetes deployment',
      description:
        'Set the desired replica count of a deployment in the given namespace.\n**Access policy**: Authenticated user.',
      operationId: 'ScaleKubernetesDeployment',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .get('/kubernetes/:id/namespaces/:namespace/events', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.getKubernetesEventsForNamespaceParams,
    query: KubernetesModel.getKubernetesEventsForNamespaceQuery,
    response: {
      200: KubernetesModel.getKubernetesEventsForNamespaceResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary: 'Gets kubernetes events for namespace',
      description:
        'Get events by optional query param resourceId for a given namespace.\n**Access policy**: Authenticated user.',
      operationId: 'getKubernetesEventsForNamespace',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .get('/kubernetes/:id/namespaces/:namespace/ingresscontrollers', ({ params }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.GetKubernetesIngressControllersByNamespaceParams,
    response: {
      200: KubernetesModel.GetKubernetesIngressControllersByNamespaceResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary: 'Get a list ingress controllers by namespace',
      description:
        'Get a list of ingress controllers for the given environment in the provided namespace.\n**Access policy**: Authenticated user.',
      operationId: 'GetKubernetesIngressControllersByNamespace',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .put('/kubernetes/:id/namespaces/:namespace/ingresscontrollers', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.UpdateKubernetesIngressControllersByNamespaceParams,
    body: KubernetesModel.UpdateKubernetesIngressControllersByNamespaceBody,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary: 'Update (block/unblock) ingress controllers by namespace',
      description:
        'Update (block/unblock) ingress controllers by namespace for the provided environment.\n**Access policy**: Authenticated user.',
      operationId: 'UpdateKubernetesIngressControllersByNamespace',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .get('/kubernetes/:id/namespaces/:namespace/ingresses', ({ params }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.GetAllKubernetesIngressesParams,
    response: {
      200: KubernetesModel.GetAllKubernetesIngressesResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary: 'Get a list of Ingresses',
      description:
        'Get a list of Ingresses. If namespace is provided, it will return the list of Ingresses in that namespace.\n**Access policy**: Authenticated user.',
      operationId: 'GetAllKubernetesIngresses',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .put('/kubernetes/:id/namespaces/:namespace/ingresses', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.UpdateKubernetesIngressParams,
    body: 'KubernetesK8sIngressInfo',
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary: 'Update an Ingress',
      description:
        'Update an Ingress for the provided environment.\n**Access policy**: Authenticated user.',
      operationId: 'UpdateKubernetesIngress',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .post('/kubernetes/:id/namespaces/:namespace/ingresses', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.CreateKubernetesIngressParams,
    body: 'KubernetesK8sIngressInfo',
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary: 'Create an Ingress',
      description:
        'Create an Ingress for the provided environment.\n**Access policy**: Authenticated user.',
      operationId: 'CreateKubernetesIngress',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .get('/kubernetes/:id/namespaces/:namespace/ingresses/:ingress', ({ params }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.GetKubernetesIngressParams,
    response: {
      200: 'KubernetesK8sIngressInfo',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary: 'Get an Ingress by name',
      description:
        'Get an Ingress by name for the provided environment.\n**Access policy**: Authenticated user.',
      operationId: 'GetKubernetesIngress',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .get('/kubernetes/:id/namespaces/:namespace/persistent_volume_claims', ({ params }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.GetKubernetesPersistentVolumeClaimsInNamespaceParams,
    response: {
      200: KubernetesModel.GetKubernetesPersistentVolumeClaimsInNamespaceResponse200,
      400: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary: 'Get PersistentVolumeClaims in a namespace',
      description:
        'Get a list of PersistentVolumeClaims in the specified namespace.\n**Access policy**: Authenticated user.',
      operationId: 'GetKubernetesPersistentVolumeClaimsInNamespace',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .post(
    '/kubernetes/:id/namespaces/:namespace/persistent_volume_claims',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: KubernetesModel.CreateKubernetesPersistentVolumeClaimParams,
      body: 'KubernetesK8sPersistentVolumeClaimCreateRequest',
      response: {
        200: 'KubernetesK8sPersistentVolumeClaim',
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        409: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['kubernetes'],
        summary: 'Create a PersistentVolumeClaim',
        description:
          'Create a PersistentVolumeClaim in the given namespace. The access mode\ndefaults to ReadWriteOnce and an omitted storage class leaves the choice to\nthe cluster default.\n**Access policy**: Authenticated user.',
        operationId: 'CreateKubernetesPersistentVolumeClaim',
        security: [{ ApiKeyAuth: [], jwt: [] }],
      },
    },
  )
  .get('/kubernetes/:id/namespaces/:namespace/persistent_volume_claims/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.GetKubernetesPersistentVolumeClaimParams,
    response: {
      200: 'KubernetesK8sPersistentVolumeClaim',
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary: 'Get a specific PersistentVolumeClaim',
      description:
        'Get a PersistentVolumeClaim by name within a namespace.\n**Access policy**: Authenticated user.',
      operationId: 'GetKubernetesPersistentVolumeClaim',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .get('/kubernetes/:id/namespaces/:namespace/pods', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.getKubernetesPodsForNamespaceParams,
    query: KubernetesModel.getKubernetesPodsForNamespaceQuery,
    response: {
      200: 'KubernetesKubernetesPodListResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary: 'Get Kubernetes pods within a namespace',
      description:
        'Get the list of Kubernetes pods in the given namespace.\n**Access policy**: Authenticated user.',
      operationId: 'getKubernetesPodsForNamespace',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .delete('/kubernetes/:id/namespaces/:namespace/pods/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.DeleteKubernetesPodParams,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary: 'Delete a kubernetes pod',
      description:
        'Delete a single Kubernetes pod in the given namespace. The owning\ncontroller (Deployment, StatefulSet, DaemonSet, ...) is responsible\nfor recreating the pod. For naked pods the pod is removed permanently.\n**Access policy**: Authenticated user.',
      operationId: 'DeleteKubernetesPod',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .get('/kubernetes/:id/namespaces/:namespace/pods/:name/log', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.getKubernetesPodLogsParams,
    query: KubernetesModel.getKubernetesPodLogsQuery,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void(), 500: t.Void() },
    detail: {
      tags: ['kubernetes'],
      summary: 'Get logs for a Kubernetes pod',
      description:
        'Stream the logs for a pod in the given namespace as text/plain. When\nfollow is set the response stays open and emits new log lines until the\nclient disconnects. When the pod has more than one container, the\ncontainer query parameter is required.\n**Access policy**: Authenticated user.',
      operationId: 'getKubernetesPodLogs',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .post('/kubernetes/:id/namespaces/:namespace/pods/:name/restart', ({ params }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.RestartKubernetesPodParams,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary: 'Restart all containers in a Kubernetes pod',
      description:
        'Restart all containers in a single Kubernetes pod in place using\nthe Kubernetes 1.35 alpha pod-restart subresource. The pod itself\nis preserved. Requires the cluster to expose the corresponding\nsubresource (and the matching feature gate to be enabled).\n**Access policy**: Authenticated user.',
      operationId: 'RestartKubernetesPod',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .get('/kubernetes/:id/namespaces/:namespace/replicasets', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.getKubernetesReplicaSetsParams,
    query: KubernetesModel.getKubernetesReplicaSetsQuery,
    response: {
      200: 'KubernetesKubernetesReplicaSetListResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary: 'Get Kubernetes replica sets within a namespace',
      description:
        'Get the list of Kubernetes replica sets in the given namespace, optionally\nrestricted to those owned by a given deployment. This backs the deployment\nrevisions view. The response uses the Kubernetes list shape ({items: [...]}).\n**Access policy**: Authenticated user.',
      operationId: 'getKubernetesReplicaSets',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .get('/kubernetes/:id/namespaces/:namespace/resource_quotas', ({ params }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.getKubernetesResourceQuotasParams,
    response: {
      200: 'KubernetesKubernetesResourceQuotaListResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary: 'Get Kubernetes resource quotas within a namespace',
      description:
        'Get the list of Kubernetes resource quotas in the given namespace.\n**Access policy**: Authenticated user.',
      operationId: 'getKubernetesResourceQuotas',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .post('/kubernetes/:id/namespaces/:namespace/secrets', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.CreateKubernetesSecretParams,
    body: 'KubernetesK8sSecretWriteRequest',
    response: {
      200: 'KubernetesK8sSecret',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      409: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary: 'Create a Secret',
      description:
        "Create a Secret in the given namespace. Data values are sent as plain\nstrings and encoded server-side. The response carries the created\nSecret's metadata only, not its data.\n**Access policy**: Authenticated user.",
      operationId: 'CreateKubernetesSecret',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .get('/kubernetes/:id/namespaces/:namespace/secrets/:secret', ({ params }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.GetKubernetesSecretParams,
    response: {
      200: 'KubernetesK8sSecret',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary: 'Get a Secret',
      description:
        'Get a Secret by name for a given namespace.\n**Access policy**: Authenticated user.',
      operationId: 'GetKubernetesSecret',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .put('/kubernetes/:id/namespaces/:namespace/secrets/:secret', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.UpdateKubernetesSecretParams,
    body: 'KubernetesK8sSecretWriteRequest',
    response: {
      200: 'KubernetesK8sSecret',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary: 'Update a Secret',
      description:
        "Update a Secret in the given namespace. A nil field leaves the live value\nuntouched, so an empty map clears it, and the secret type cannot be\nchanged. The response carries the updated Secret's metadata only.\n**Access policy**: Authenticated user.",
      operationId: 'UpdateKubernetesSecret',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .delete('/kubernetes/:id/namespaces/:namespace/secrets/:secret', ({ params }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.DeleteKubernetesSecretParams,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary: 'Delete a Secret',
      description:
        'Delete a Secret in the given namespace.\n**Access policy**: Authenticated user.',
      operationId: 'DeleteKubernetesSecret',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .get('/kubernetes/:id/namespaces/:namespace/service_accounts/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.GetKubernetesServiceAccountParams,
    response: {
      200: 'KubernetesK8sServiceAccount',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary: 'Get a kubernetes service account',
      description:
        'Get a kubernetes service account in the given namespace.\n**Access policy**: Authenticated user.',
      operationId: 'GetKubernetesServiceAccount',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .put(
    '/kubernetes/:id/namespaces/:namespace/service_accounts/:name/image_pull_secrets',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: KubernetesModel.UpdateKubernetesServiceAccountImagePullSecretsParams,
      body: 'KubernetesK8sServiceAccountImagePullSecretsUpdatePayload',
      response: {
        204: t.Void(),
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['kubernetes'],
        summary: 'Update image pull secrets for a service account',
        description:
          'Replace the imagePullSecrets list on a service account with the provided list.\n**Access policy**: Authenticated user.',
        operationId: 'UpdateKubernetesServiceAccountImagePullSecrets',
        security: [{ ApiKeyAuth: [], jwt: [] }],
      },
    },
  )
  .get('/kubernetes/:id/namespaces/:namespace/services', ({ params }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.GetKubernetesServicesByNamespaceParams,
    response: {
      200: KubernetesModel.GetKubernetesServicesByNamespaceResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary: 'Get a list of services for a given namespace',
      description:
        'Get a list of services for a given namespace.\n**Access policy**: Authenticated user.',
      operationId: 'GetKubernetesServicesByNamespace',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .put('/kubernetes/:id/namespaces/:namespace/services', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.UpdateKubernetesServiceParams,
    body: 'KubernetesK8sServiceInfo',
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary: 'Update a service',
      description:
        'Update a service within a given namespace.\n**Access policy**: Authenticated user.',
      operationId: 'UpdateKubernetesService',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .post('/kubernetes/:id/namespaces/:namespace/services', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.CreateKubernetesServiceParams,
    body: 'KubernetesK8sServiceInfo',
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary: 'Create a service',
      description:
        'Create a service within a given namespace\n**Access policy**: Authenticated user.',
      operationId: 'CreateKubernetesService',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .put('/kubernetes/:id/namespaces/:namespace/system', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.KubernetesNamespacesToggleSystemParams,
    body: 'KubernetesNamespacesToggleSystemPayload',
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary: 'Toggle the system state for a namespace',
      description:
        'Toggle the system state for a namespace\n**Access policy**: Administrator or environment administrator.',
      operationId: 'KubernetesNamespacesToggleSystem',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .get('/kubernetes/:id/namespaces/:namespace/volumes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.GetKubernetesVolumesInNamespaceParams,
    query: KubernetesModel.GetKubernetesVolumesInNamespaceQuery,
    response: {
      200: KubernetesModel.GetKubernetesVolumesInNamespaceResponse200,
      400: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary: 'Get Kubernetes volumes within a namespace in the given Portainer environment',
      description:
        'Get a list of kubernetes volumes within the specified namespace in the given environment (Endpoint). The Endpoint ID must be a valid Portainer environment identifier.\n**Access policy**: Authenticated user.',
      operationId: 'GetKubernetesVolumesInNamespace',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .get('/kubernetes/:id/namespaces/count', ({ params }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.GetKubernetesNamespacesCountParams,
    response: {
      200: KubernetesModel.GetKubernetesNamespacesCountResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary:
        'Get the total number of kubernetes namespaces within the given Portainer environment.',
      description:
        "Get the total number of kubernetes namespaces within the given environment, including the system namespaces. The total count depends on the user's role and permissions.\n**Access policy**: Authenticated user.",
      operationId: 'GetKubernetesNamespacesCount',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .get('/kubernetes/:id/nodes', ({ params }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.GetKubernetesNodesParams,
    response: {
      200: KubernetesModel.GetKubernetesNodesResponse200,
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary: 'Get Kubernetes cluster nodes',
      description:
        'Returns the list of Kubernetes nodes for the selected environment.\n**Access policy**: Authenticated user.',
      operationId: 'GetKubernetesNodes',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .post('/kubernetes/:id/nodes/:name/drain', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.drainNodeParams,
    body: 'KubernetesDrainNodePayload',
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary: 'Drain a Kubernetes node',
      description:
        'Drain a Kubernetes node by safely evicting all pods from the node, preparing it for maintenance or removal\n**Access policy**: authenticated',
      operationId: 'drainNode',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .get('/kubernetes/:id/nodes_limits', ({ params }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.GetKubernetesNodesLimitsParams,
    response: {
      200: 'PortainerK8sNodesLimits',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary: 'Get CPU and memory limits of all nodes within k8s cluster',
      description:
        'Get CPU and memory limits of all nodes within k8s cluster.\n**Access policy**: Authenticated user.',
      operationId: 'GetKubernetesNodesLimits',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .get('/kubernetes/:id/persistent_volume_claims', ({ params }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.GetAllKubernetesPersistentVolumeClaimsParams,
    response: {
      200: KubernetesModel.GetAllKubernetesPersistentVolumeClaimsResponse200,
      400: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary: 'Get all PersistentVolumeClaims',
      description:
        'Get a list of all PersistentVolumeClaims within the given environment. Scoped by namespace for non-admin users.\n**Access policy**: Authenticated user.',
      operationId: 'GetAllKubernetesPersistentVolumeClaims',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .post('/kubernetes/:id/persistent_volume_claims/delete', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.DeleteKubernetesPersistentVolumeClaimsParams,
    body: KubernetesModel.DeleteKubernetesPersistentVolumeClaimsBody,
    response: { 204: t.Void(), 400: t.Void(), 403: t.Void(), 500: t.Void() },
    detail: {
      tags: ['kubernetes'],
      summary: 'Delete PersistentVolumeClaims',
      description:
        'Delete the provided list of PersistentVolumeClaims.\n**Access policy**: Authenticated user.',
      operationId: 'DeleteKubernetesPersistentVolumeClaims',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .put('/kubernetes/:id/persistent_volume_claims/resize', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.ResizeKubernetesPersistentVolumeClaimParams,
    body: 'KubernetesK8sPVCResizeRequest',
    response: { 204: t.Void(), 400: t.Void(), 403: t.Void(), 500: t.Void() },
    detail: {
      tags: ['kubernetes'],
      summary: 'Resize a PersistentVolumeClaim',
      description:
        'Resize a PVC to a new size. The StorageClass must support volume expansion.\n**Access policy**: Authenticated user.',
      operationId: 'ResizeKubernetesPersistentVolumeClaim',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .get('/kubernetes/:id/persistent_volumes', ({ params }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.GetAllKubernetesPersistentVolumesParams,
    response: {
      200: KubernetesModel.GetAllKubernetesPersistentVolumesResponse200,
      400: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary: 'Get all PersistentVolumes in the cluster',
      description:
        'Get a list of all PersistentVolumes in the given environment.\n**Access policy**: Authenticated user.',
      operationId: 'GetAllKubernetesPersistentVolumes',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .get('/kubernetes/:id/persistent_volumes/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.GetKubernetesPersistentVolumeParams,
    response: {
      200: 'KubernetesK8sPersistentVolume',
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary: 'Get a specific PersistentVolume',
      description:
        'Get a PersistentVolume by name in the given environment.\n**Access policy**: Authenticated user.',
      operationId: 'GetKubernetesPersistentVolume',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .post('/kubernetes/:id/persistent_volumes/delete', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.DeleteKubernetesPersistentVolumesParams,
    body: KubernetesModel.DeleteKubernetesPersistentVolumesBody,
    response: { 204: t.Void(), 400: t.Void(), 403: t.Void(), 500: t.Void() },
    detail: {
      tags: ['kubernetes'],
      summary: 'Delete PersistentVolumes',
      description:
        'Delete the provided list of PersistentVolumes.\n**Access policy**: Authenticated user.',
      operationId: 'DeleteKubernetesPersistentVolumes',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .put('/kubernetes/:id/persistent_volumes/reclaim_policy', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.UpdateKubernetesPersistentVolumeReclaimPolicyParams,
    body: 'KubernetesK8sPVReclaimPolicyRequest',
    response: { 204: t.Void(), 400: t.Void(), 403: t.Void(), 500: t.Void() },
    detail: {
      tags: ['kubernetes'],
      summary: 'Update reclaim policy of a PersistentVolume',
      description:
        'Update the reclaim policy of a PersistentVolume.\n**Access policy**: Authenticated user.',
      operationId: 'UpdateKubernetesPersistentVolumeReclaimPolicy',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .get('/kubernetes/:id/pods', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.getAllKubernetesPodsParams,
    query: KubernetesModel.getAllKubernetesPodsQuery,
    response: {
      200: 'KubernetesKubernetesPodListResponse',
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary: 'Get Kubernetes pods',
      description:
        'Get the list of Kubernetes pods across all namespaces the user can access.\n**Access policy**: Authenticated user.',
      operationId: 'getAllKubernetesPods',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .get('/kubernetes/:id/rbac_enabled', ({ params }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.GetKubernetesRBACStatusParams,
    response: {
      200: KubernetesModel.GetKubernetesRBACStatusResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary: 'Check if RBAC is enabled',
      description:
        'Check if RBAC is enabled in the specified Kubernetes cluster.\n**Access policy**: Authenticated user.',
      operationId: 'GetKubernetesRBACStatus',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .post('/kubernetes/:id/role_bindings/delete', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.DeleteRoleBindingsParams,
    body: 'KubernetesK8sRoleBindingDeleteRequests',
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary: 'Delete role bindings',
      description:
        'Delete the provided list of role bindings.\n**Access policy**: Authenticated user.',
      operationId: 'DeleteRoleBindings',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .get('/kubernetes/:id/rolebindings', ({ params }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.GetKubernetesRoleBindingsParams,
    response: {
      200: KubernetesModel.GetKubernetesRoleBindingsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary: 'Get a list of kubernetes role bindings',
      description:
        'Get a list of kubernetes role bindings that the user has access to.\n**Access policy**: Authenticated user.',
      operationId: 'GetKubernetesRoleBindings',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .get('/kubernetes/:id/roles', ({ params }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.GetKubernetesRolesParams,
    response: {
      200: KubernetesModel.GetKubernetesRolesResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary: 'Get a list of kubernetes roles',
      description:
        'Get a list of kubernetes roles that the user has access to.\n**Access policy**: Authenticated user.',
      operationId: 'GetKubernetesRoles',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .post('/kubernetes/:id/roles/delete', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.DeleteRolesParams,
    body: 'KubernetesK8sRoleDeleteRequests',
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary: 'Delete roles',
      description: 'Delete the provided list of roles.\n**Access policy**: Authenticated user.',
      operationId: 'DeleteRoles',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .get('/kubernetes/:id/secrets', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.GetKubernetesSecretsParams,
    query: KubernetesModel.GetKubernetesSecretsQuery,
    response: {
      200: KubernetesModel.GetKubernetesSecretsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary: 'Get a list of Secrets',
      description:
        'Get a list of Secrets for a given namespace. If isUsed is set to true, information about the applications that use the secrets is also returned.\n**Access policy**: Authenticated user.',
      operationId: 'GetKubernetesSecrets',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .get('/kubernetes/:id/secrets/count', ({ params }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.GetKubernetesSecretsCountParams,
    response: {
      200: KubernetesModel.GetKubernetesSecretsCountResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary: 'Get Secrets count',
      description:
        'Get the count of Secrets across all namespaces that the user has access to.\n**Access policy**: Authenticated user.',
      operationId: 'GetKubernetesSecretsCount',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .post('/kubernetes/:id/service_accounts/delete', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.DeleteServiceAccountsParams,
    body: 'KubernetesK8sServiceAccountDeleteRequests',
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary: 'Delete service accounts',
      description:
        'Delete the provided list of service accounts.\n**Access policy**: Authenticated user.',
      operationId: 'DeleteServiceAccounts',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .get('/kubernetes/:id/serviceaccounts', ({ params }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.GetKubernetesServiceAccountsParams,
    response: {
      200: KubernetesModel.GetKubernetesServiceAccountsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary: 'Get a list of kubernetes service accounts',
      description:
        'Get a list of kubernetes service accounts that the user has access to.\n**Access policy**: Authenticated user.',
      operationId: 'GetKubernetesServiceAccounts',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .get('/kubernetes/:id/services', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.GetKubernetesServicesParams,
    query: KubernetesModel.GetKubernetesServicesQuery,
    response: {
      200: KubernetesModel.GetKubernetesServicesResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary: 'Get a list of services',
      description:
        'Get a list of services that the user has access to.\n**Access policy**: Authenticated user.',
      operationId: 'GetKubernetesServices',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .get('/kubernetes/:id/services/count', ({ params }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.GetAllKubernetesServicesCountParams,
    response: {
      200: KubernetesModel.GetAllKubernetesServicesCountResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary: 'Get services count',
      description:
        'Get the count of services that the user has access to.\n**Access policy**: Authenticated user.',
      operationId: 'GetAllKubernetesServicesCount',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .post('/kubernetes/:id/services/delete', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.DeleteKubernetesServicesParams,
    body: 'KubernetesK8sServiceDeleteRequests',
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary: 'Delete services',
      description: 'Delete the provided list of services.\n**Access policy**: Authenticated user.',
      operationId: 'DeleteKubernetesServices',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .get('/kubernetes/:id/storage_classes', ({ params }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.GetAllKubernetesStorageClassesParams,
    response: {
      200: KubernetesModel.GetAllKubernetesStorageClassesResponse200,
      400: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary: 'Get all StorageClasses',
      description:
        'Get a list of all StorageClasses in the given environment.\n**Access policy**: Authenticated user.',
      operationId: 'GetAllKubernetesStorageClasses',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .get('/kubernetes/:id/storage_classes/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.GetKubernetesStorageClassParams,
    response: {
      200: 'KubernetesK8sStorageClass',
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary: 'Get a specific StorageClass',
      description:
        'Get a StorageClass by name in the given environment.\n**Access policy**: Authenticated user.',
      operationId: 'GetKubernetesStorageClass',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .put('/kubernetes/:id/storage_classes/:name/default', ({ params }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.SetDefaultKubernetesStorageClassParams,
    response: { 204: t.Void(), 400: t.Void(), 403: t.Void(), 500: t.Void() },
    detail: {
      tags: ['kubernetes'],
      summary: 'Set a StorageClass as default',
      description:
        'Set the specified StorageClass as the cluster default, removing default from any other.\n**Access policy**: Authenticated user.',
      operationId: 'SetDefaultKubernetesStorageClass',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .post('/kubernetes/:id/storage_classes/delete', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.DeleteKubernetesStorageClassesParams,
    body: KubernetesModel.DeleteKubernetesStorageClassesBody,
    response: { 204: t.Void(), 400: t.Void(), 403: t.Void(), 500: t.Void() },
    detail: {
      tags: ['kubernetes'],
      summary: 'Delete StorageClasses',
      description:
        'Delete the provided list of StorageClasses.\n**Access policy**: Authenticated user.',
      operationId: 'DeleteKubernetesStorageClasses',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .get('/kubernetes/:id/version', ({ params }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.GetKubernetesVersionParams,
    response: {
      200: 'KubernetesKubernetesVersionResponse',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary: 'Get the Kubernetes cluster version and Portainer-relevant capabilities',
      description:
        "Get the Kubernetes cluster version (major, minor, gitVersion, ...)\nas reported by the cluster's discovery API, augmented with capability\nflags Portainer uses to gate UI features (e.g. supportsPodRestart).\n**Access policy**: Authenticated user.",
      operationId: 'GetKubernetesVersion',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .get('/kubernetes/:id/volumes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.GetAllKubernetesVolumesParams,
    query: KubernetesModel.GetAllKubernetesVolumesQuery,
    response: {
      200: KubernetesModel.GetAllKubernetesVolumesResponse200,
      400: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary: 'Get Kubernetes volumes within the given Portainer environment',
      description:
        'Get a list of all kubernetes volumes within the given environment (Endpoint). The Endpoint ID must be a valid Portainer environment identifier.\n**Access policy**: Authenticated user.',
      operationId: 'GetAllKubernetesVolumes',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .get('/kubernetes/:id/volumes/:namespace/:volume', ({ params }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.GetKubernetesVolumeParams,
    response: { 200: 'KubernetesK8sVolumeInfo', 400: t.Void(), 500: t.Void() },
    detail: {
      tags: ['kubernetes'],
      summary: 'Get a Kubernetes volume within the given Portainer environment',
      description:
        'Get a Kubernetes volume within the given environment (Endpoint). The Endpoint ID must be a valid Portainer environment identifier.\n**Access policy**: Authenticated user.',
      operationId: 'GetKubernetesVolume',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .get('/kubernetes/:id/volumes/count', ({ params }) => { throw new Error('Not implemented') }, {
    params: KubernetesModel.getAllKubernetesVolumesCountParams,
    response: {
      200: KubernetesModel.getAllKubernetesVolumesCountResponse200,
      400: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary: 'Get the total number of kubernetes volumes within the given Portainer environment.',
      description:
        "Get the total number of kubernetes volumes within the given environment (Endpoint). The total count depends on the user's role and permissions. The Endpoint ID must be a valid Portainer environment identifier.\n**Access policy**: Authenticated user.",
      operationId: 'getAllKubernetesVolumesCount',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .get('/kubernetes/config', ({ query }) => { throw new Error('Not implemented') }, {
    query: KubernetesModel.GetKubernetesConfigQuery,
    response: {
      200: KubernetesModel.GetKubernetesConfigResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['kubernetes'],
      summary: 'Generate a kubeconfig file',
      description:
        'Generate a kubeconfig file that allows a client to communicate with the Kubernetes API server\n**Access policy**: Authenticated user.',
      operationId: 'GetKubernetesConfig',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
