import { Elysia, t } from 'elysia'
import {
  IoK8sApiAppsV1ControllerRevisionSchema,
  IoK8sApiAppsV1ControllerRevisionListSchema,
  IoK8sApiAppsV1DaemonSetSchema,
  IoK8sApiAppsV1DaemonSetConditionSchema,
  IoK8sApiAppsV1DaemonSetListSchema,
  IoK8sApiAppsV1DaemonSetSpecSchema,
  IoK8sApiAppsV1DaemonSetStatusSchema,
  IoK8sApiAppsV1DaemonSetUpdateStrategySchema,
  IoK8sApiAppsV1DeploymentSchema,
  IoK8sApiAppsV1DeploymentConditionSchema,
  IoK8sApiAppsV1DeploymentListSchema,
  IoK8sApiAppsV1DeploymentSchedulingConfigurationSchema,
  IoK8sApiAppsV1DeploymentSpecSchema,
  IoK8sApiAppsV1DeploymentStatusSchema,
  IoK8sApiAppsV1DeploymentStrategySchema,
  IoK8sApiAppsV1ReplicaSetSchema,
  IoK8sApiAppsV1ReplicaSetConditionSchema,
  IoK8sApiAppsV1ReplicaSetListSchema,
  IoK8sApiAppsV1ReplicaSetSpecSchema,
  IoK8sApiAppsV1ReplicaSetStatusSchema,
  IoK8sApiAppsV1RollingUpdateDaemonSetSchema,
  IoK8sApiAppsV1RollingUpdateDeploymentSchema,
  IoK8sApiAppsV1RollingUpdateStatefulSetStrategySchema,
  IoK8sApiAppsV1StatefulSetSchema,
  IoK8sApiAppsV1StatefulSetConditionSchema,
  IoK8sApiAppsV1StatefulSetListSchema,
  IoK8sApiAppsV1StatefulSetOrdinalsSchema,
  IoK8sApiAppsV1StatefulSetPersistentVolumeClaimRetentionPolicySchema,
  IoK8sApiAppsV1StatefulSetSpecSchema,
  IoK8sApiAppsV1StatefulSetStatusSchema,
  IoK8sApiAppsV1StatefulSetUpdateStrategySchema,
  IoK8sApiAutoscalingV1ScaleSchema,
  IoK8sApiAutoscalingV1ScaleSpecSchema,
  IoK8sApiAutoscalingV1ScaleStatusSchema,
  IoK8sApiCoreV1AWSElasticBlockStoreVolumeSourceSchema,
  IoK8sApiCoreV1AffinitySchema,
  IoK8sApiCoreV1AppArmorProfileSchema,
  IoK8sApiCoreV1AzureDiskVolumeSourceSchema,
  IoK8sApiCoreV1AzureFileVolumeSourceSchema,
  IoK8sApiCoreV1CSIVolumeSourceSchema,
  IoK8sApiCoreV1CapabilitiesSchema,
  IoK8sApiCoreV1CephFSVolumeSourceSchema,
  IoK8sApiCoreV1CgroupOptionsSchema,
  IoK8sApiCoreV1CinderVolumeSourceSchema,
  IoK8sApiCoreV1ClusterTrustBundleProjectionSchema,
  IoK8sApiCoreV1ConfigMapEnvSourceSchema,
  IoK8sApiCoreV1ConfigMapKeySelectorSchema,
  IoK8sApiCoreV1ConfigMapProjectionSchema,
  IoK8sApiCoreV1ConfigMapVolumeSourceSchema,
  IoK8sApiCoreV1ContainerSchema,
  IoK8sApiCoreV1ContainerPortSchema,
  IoK8sApiCoreV1ContainerResizePolicySchema,
  IoK8sApiCoreV1ContainerRestartRuleSchema,
  IoK8sApiCoreV1ContainerRestartRuleOnExitCodesSchema,
  IoK8sApiCoreV1DownwardAPIProjectionSchema,
  IoK8sApiCoreV1DownwardAPIVolumeFileSchema,
  IoK8sApiCoreV1DownwardAPIVolumeSourceSchema,
  IoK8sApiCoreV1EmptyDirVolumeSourceSchema,
  IoK8sApiCoreV1EnvFromSourceSchema,
  IoK8sApiCoreV1EnvVarSchema,
  IoK8sApiCoreV1EnvVarSourceSchema,
  IoK8sApiCoreV1EphemeralContainerSchema,
  IoK8sApiCoreV1EphemeralVolumeSourceSchema,
  IoK8sApiCoreV1EvictionResponderSchema,
  IoK8sApiCoreV1ExecActionSchema,
  IoK8sApiCoreV1FCVolumeSourceSchema,
  IoK8sApiCoreV1FileKeySelectorSchema,
  IoK8sApiCoreV1FlexVolumeSourceSchema,
  IoK8sApiCoreV1FlockerVolumeSourceSchema,
  IoK8sApiCoreV1GCEPersistentDiskVolumeSourceSchema,
  IoK8sApiCoreV1GRPCActionSchema,
  IoK8sApiCoreV1GitRepoVolumeSourceSchema,
  IoK8sApiCoreV1GlusterfsVolumeSourceSchema,
  IoK8sApiCoreV1HTTPGetActionSchema,
  IoK8sApiCoreV1HTTPHeaderSchema,
  IoK8sApiCoreV1HostAliasSchema,
  IoK8sApiCoreV1HostPathVolumeSourceSchema,
  IoK8sApiCoreV1ISCSIVolumeSourceSchema,
  IoK8sApiCoreV1ImageVolumeSourceSchema,
  IoK8sApiCoreV1KeyToPathSchema,
  IoK8sApiCoreV1LifecycleSchema,
  IoK8sApiCoreV1LifecycleHandlerSchema,
  IoK8sApiCoreV1LocalObjectReferenceSchema,
  IoK8sApiCoreV1ModifyVolumeStatusSchema,
  IoK8sApiCoreV1NFSVolumeSourceSchema,
  IoK8sApiCoreV1NodeAffinitySchema,
  IoK8sApiCoreV1NodeSelectorSchema,
  IoK8sApiCoreV1NodeSelectorRequirementSchema,
  IoK8sApiCoreV1NodeSelectorTermSchema,
  IoK8sApiCoreV1ObjectFieldSelectorSchema,
  IoK8sApiCoreV1PersistentVolumeClaimSchema,
  IoK8sApiCoreV1PersistentVolumeClaimConditionSchema,
  IoK8sApiCoreV1PersistentVolumeClaimSpecSchema,
  IoK8sApiCoreV1PersistentVolumeClaimStatusSchema,
  IoK8sApiCoreV1PersistentVolumeClaimTemplateSchema,
  IoK8sApiCoreV1PersistentVolumeClaimVolumeSourceSchema,
  IoK8sApiCoreV1PhotonPersistentDiskVolumeSourceSchema,
  IoK8sApiCoreV1PodAffinitySchema,
  IoK8sApiCoreV1PodAffinityTermSchema,
  IoK8sApiCoreV1PodAntiAffinitySchema,
  IoK8sApiCoreV1PodCertificateProjectionSchema,
  IoK8sApiCoreV1PodDNSConfigSchema,
  IoK8sApiCoreV1PodDNSConfigOptionSchema,
  IoK8sApiCoreV1PodOSSchema,
  IoK8sApiCoreV1PodReadinessGateSchema,
  IoK8sApiCoreV1PodResourceClaimSchema,
  IoK8sApiCoreV1PodSchedulingGateSchema,
  IoK8sApiCoreV1PodSchedulingGroupSchema,
  IoK8sApiCoreV1PodSecurityContextSchema,
  IoK8sApiCoreV1PodSpecSchema,
  IoK8sApiCoreV1PodTemplateSpecSchema,
  IoK8sApiCoreV1PortworxVolumeSourceSchema,
  IoK8sApiCoreV1PreferredSchedulingTermSchema,
  IoK8sApiCoreV1ProbeSchema,
  IoK8sApiCoreV1ProjectedVolumeSourceSchema,
  IoK8sApiCoreV1QuobyteVolumeSourceSchema,
  IoK8sApiCoreV1RBDVolumeSourceSchema,
  IoK8sApiCoreV1ResourceClaimSchema,
  IoK8sApiCoreV1ResourceFieldSelectorSchema,
  IoK8sApiCoreV1ResourceRequirementsSchema,
  IoK8sApiCoreV1SELinuxOptionsSchema,
  IoK8sApiCoreV1ScaleIOVolumeSourceSchema,
  IoK8sApiCoreV1SeccompProfileSchema,
  IoK8sApiCoreV1SecretEnvSourceSchema,
  IoK8sApiCoreV1SecretKeySelectorSchema,
  IoK8sApiCoreV1SecretProjectionSchema,
  IoK8sApiCoreV1SecretVolumeSourceSchema,
  IoK8sApiCoreV1SecurityContextSchema,
  IoK8sApiCoreV1SecurityProfileOCISchema,
  IoK8sApiCoreV1SecurityProfileOCIBaseSchema,
  IoK8sApiCoreV1ServiceAccountTokenProjectionSchema,
  IoK8sApiCoreV1SleepActionSchema,
  IoK8sApiCoreV1StorageOSVolumeSourceSchema,
  IoK8sApiCoreV1SysctlSchema,
  IoK8sApiCoreV1TCPSocketActionSchema,
  IoK8sApiCoreV1TolerationSchema,
  IoK8sApiCoreV1TopologySpreadConstraintSchema,
  IoK8sApiCoreV1TypedLocalObjectReferenceSchema,
  IoK8sApiCoreV1TypedObjectReferenceSchema,
  IoK8sApiCoreV1VolumeSchema,
  IoK8sApiCoreV1VolumeDeviceSchema,
  IoK8sApiCoreV1VolumeHealthConditionSchema,
  IoK8sApiCoreV1VolumeHealthStatusSchema,
  IoK8sApiCoreV1VolumeMountSchema,
  IoK8sApiCoreV1VolumeProjectionSchema,
  IoK8sApiCoreV1VolumeResourceRequirementsSchema,
  IoK8sApiCoreV1VsphereVirtualDiskVolumeSourceSchema,
  IoK8sApiCoreV1WeightedPodAffinityTermSchema,
  IoK8sApiCoreV1WindowsSecurityContextOptionsSchema,
  IoK8sApiSchedulingV1WorkloadPodGroupAllDisruptionModeSchema,
  IoK8sApiSchedulingV1WorkloadPodGroupBasicSchedulingPolicySchema,
  IoK8sApiSchedulingV1WorkloadPodGroupDisruptionModeSchema,
  IoK8sApiSchedulingV1WorkloadPodGroupGangSchedulingPolicySchema,
  IoK8sApiSchedulingV1WorkloadPodGroupResourceClaimSchema,
  IoK8sApiSchedulingV1WorkloadPodGroupSchedulingConstraintsSchema,
  IoK8sApiSchedulingV1WorkloadPodGroupSchedulingPolicySchema,
  IoK8sApiSchedulingV1WorkloadPodGroupSingleDisruptionModeSchema,
  IoK8sApiSchedulingV1WorkloadTopologyConstraintSchema,
  IoK8sApimachineryPkgApiResourceQuantitySchema,
  IoK8sApimachineryPkgApisMetaV1APIResourceSchema,
  IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
  IoK8sApimachineryPkgApisMetaV1FieldsV1Schema,
  IoK8sApimachineryPkgApisMetaV1LabelSelectorSchema,
  IoK8sApimachineryPkgApisMetaV1LabelSelectorRequirementSchema,
  IoK8sApimachineryPkgApisMetaV1ListMetaSchema,
  IoK8sApimachineryPkgApisMetaV1ManagedFieldsEntrySchema,
  IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema,
  IoK8sApimachineryPkgApisMetaV1OwnerReferenceSchema,
  IoK8sApimachineryPkgApisMetaV1ShardInfoSchema,
  IoK8sApimachineryPkgApisMetaV1StatusSchema,
  IoK8sApimachineryPkgApisMetaV1StatusCauseSchema,
  IoK8sApimachineryPkgApisMetaV1StatusDetailsSchema,
  IoK8sApimachineryPkgApisMetaV1TimeSchema,
  IoK8sApimachineryPkgApisMetaV1WatchEventSchema,
  IoK8sApimachineryPkgRuntimeRawExtensionSchema,
  IoK8sApimachineryPkgUtilIntstrIntOrStringSchema,
} from '../../components/schemas'
import { ApisModel } from './model'

export const apis = new Elysia()
  .model({
    IoK8sApiAppsV1ControllerRevision: IoK8sApiAppsV1ControllerRevisionSchema,
    IoK8sApiAppsV1ControllerRevisionList: IoK8sApiAppsV1ControllerRevisionListSchema,
    IoK8sApiAppsV1DaemonSet: IoK8sApiAppsV1DaemonSetSchema,
    IoK8sApiAppsV1DaemonSetCondition: IoK8sApiAppsV1DaemonSetConditionSchema,
    IoK8sApiAppsV1DaemonSetList: IoK8sApiAppsV1DaemonSetListSchema,
    IoK8sApiAppsV1DaemonSetSpec: IoK8sApiAppsV1DaemonSetSpecSchema,
    IoK8sApiAppsV1DaemonSetStatus: IoK8sApiAppsV1DaemonSetStatusSchema,
    IoK8sApiAppsV1DaemonSetUpdateStrategy: IoK8sApiAppsV1DaemonSetUpdateStrategySchema,
    IoK8sApiAppsV1Deployment: IoK8sApiAppsV1DeploymentSchema,
    IoK8sApiAppsV1DeploymentCondition: IoK8sApiAppsV1DeploymentConditionSchema,
    IoK8sApiAppsV1DeploymentList: IoK8sApiAppsV1DeploymentListSchema,
    IoK8sApiAppsV1DeploymentSchedulingConfiguration:
      IoK8sApiAppsV1DeploymentSchedulingConfigurationSchema,
    IoK8sApiAppsV1DeploymentSpec: IoK8sApiAppsV1DeploymentSpecSchema,
    IoK8sApiAppsV1DeploymentStatus: IoK8sApiAppsV1DeploymentStatusSchema,
    IoK8sApiAppsV1DeploymentStrategy: IoK8sApiAppsV1DeploymentStrategySchema,
    IoK8sApiAppsV1ReplicaSet: IoK8sApiAppsV1ReplicaSetSchema,
    IoK8sApiAppsV1ReplicaSetCondition: IoK8sApiAppsV1ReplicaSetConditionSchema,
    IoK8sApiAppsV1ReplicaSetList: IoK8sApiAppsV1ReplicaSetListSchema,
    IoK8sApiAppsV1ReplicaSetSpec: IoK8sApiAppsV1ReplicaSetSpecSchema,
    IoK8sApiAppsV1ReplicaSetStatus: IoK8sApiAppsV1ReplicaSetStatusSchema,
    IoK8sApiAppsV1RollingUpdateDaemonSet: IoK8sApiAppsV1RollingUpdateDaemonSetSchema,
    IoK8sApiAppsV1RollingUpdateDeployment: IoK8sApiAppsV1RollingUpdateDeploymentSchema,
    IoK8sApiAppsV1RollingUpdateStatefulSetStrategy:
      IoK8sApiAppsV1RollingUpdateStatefulSetStrategySchema,
    IoK8sApiAppsV1StatefulSet: IoK8sApiAppsV1StatefulSetSchema,
    IoK8sApiAppsV1StatefulSetCondition: IoK8sApiAppsV1StatefulSetConditionSchema,
    IoK8sApiAppsV1StatefulSetList: IoK8sApiAppsV1StatefulSetListSchema,
    IoK8sApiAppsV1StatefulSetOrdinals: IoK8sApiAppsV1StatefulSetOrdinalsSchema,
    IoK8sApiAppsV1StatefulSetPersistentVolumeClaimRetentionPolicy:
      IoK8sApiAppsV1StatefulSetPersistentVolumeClaimRetentionPolicySchema,
    IoK8sApiAppsV1StatefulSetSpec: IoK8sApiAppsV1StatefulSetSpecSchema,
    IoK8sApiAppsV1StatefulSetStatus: IoK8sApiAppsV1StatefulSetStatusSchema,
    IoK8sApiAppsV1StatefulSetUpdateStrategy: IoK8sApiAppsV1StatefulSetUpdateStrategySchema,
    IoK8sApiAutoscalingV1Scale: IoK8sApiAutoscalingV1ScaleSchema,
    IoK8sApiAutoscalingV1ScaleSpec: IoK8sApiAutoscalingV1ScaleSpecSchema,
    IoK8sApiAutoscalingV1ScaleStatus: IoK8sApiAutoscalingV1ScaleStatusSchema,
    IoK8sApiCoreV1AWSElasticBlockStoreVolumeSource:
      IoK8sApiCoreV1AWSElasticBlockStoreVolumeSourceSchema,
    IoK8sApiCoreV1Affinity: IoK8sApiCoreV1AffinitySchema,
    IoK8sApiCoreV1AppArmorProfile: IoK8sApiCoreV1AppArmorProfileSchema,
    IoK8sApiCoreV1AzureDiskVolumeSource: IoK8sApiCoreV1AzureDiskVolumeSourceSchema,
    IoK8sApiCoreV1AzureFileVolumeSource: IoK8sApiCoreV1AzureFileVolumeSourceSchema,
    IoK8sApiCoreV1CSIVolumeSource: IoK8sApiCoreV1CSIVolumeSourceSchema,
    IoK8sApiCoreV1Capabilities: IoK8sApiCoreV1CapabilitiesSchema,
    IoK8sApiCoreV1CephFSVolumeSource: IoK8sApiCoreV1CephFSVolumeSourceSchema,
    IoK8sApiCoreV1CgroupOptions: IoK8sApiCoreV1CgroupOptionsSchema,
    IoK8sApiCoreV1CinderVolumeSource: IoK8sApiCoreV1CinderVolumeSourceSchema,
    IoK8sApiCoreV1ClusterTrustBundleProjection: IoK8sApiCoreV1ClusterTrustBundleProjectionSchema,
    IoK8sApiCoreV1ConfigMapEnvSource: IoK8sApiCoreV1ConfigMapEnvSourceSchema,
    IoK8sApiCoreV1ConfigMapKeySelector: IoK8sApiCoreV1ConfigMapKeySelectorSchema,
    IoK8sApiCoreV1ConfigMapProjection: IoK8sApiCoreV1ConfigMapProjectionSchema,
    IoK8sApiCoreV1ConfigMapVolumeSource: IoK8sApiCoreV1ConfigMapVolumeSourceSchema,
    IoK8sApiCoreV1Container: IoK8sApiCoreV1ContainerSchema,
    IoK8sApiCoreV1ContainerPort: IoK8sApiCoreV1ContainerPortSchema,
    IoK8sApiCoreV1ContainerResizePolicy: IoK8sApiCoreV1ContainerResizePolicySchema,
    IoK8sApiCoreV1ContainerRestartRule: IoK8sApiCoreV1ContainerRestartRuleSchema,
    IoK8sApiCoreV1ContainerRestartRuleOnExitCodes:
      IoK8sApiCoreV1ContainerRestartRuleOnExitCodesSchema,
    IoK8sApiCoreV1DownwardAPIProjection: IoK8sApiCoreV1DownwardAPIProjectionSchema,
    IoK8sApiCoreV1DownwardAPIVolumeFile: IoK8sApiCoreV1DownwardAPIVolumeFileSchema,
    IoK8sApiCoreV1DownwardAPIVolumeSource: IoK8sApiCoreV1DownwardAPIVolumeSourceSchema,
    IoK8sApiCoreV1EmptyDirVolumeSource: IoK8sApiCoreV1EmptyDirVolumeSourceSchema,
    IoK8sApiCoreV1EnvFromSource: IoK8sApiCoreV1EnvFromSourceSchema,
    IoK8sApiCoreV1EnvVar: IoK8sApiCoreV1EnvVarSchema,
    IoK8sApiCoreV1EnvVarSource: IoK8sApiCoreV1EnvVarSourceSchema,
    IoK8sApiCoreV1EphemeralContainer: IoK8sApiCoreV1EphemeralContainerSchema,
    IoK8sApiCoreV1EphemeralVolumeSource: IoK8sApiCoreV1EphemeralVolumeSourceSchema,
    IoK8sApiCoreV1EvictionResponder: IoK8sApiCoreV1EvictionResponderSchema,
    IoK8sApiCoreV1ExecAction: IoK8sApiCoreV1ExecActionSchema,
    IoK8sApiCoreV1FCVolumeSource: IoK8sApiCoreV1FCVolumeSourceSchema,
    IoK8sApiCoreV1FileKeySelector: IoK8sApiCoreV1FileKeySelectorSchema,
    IoK8sApiCoreV1FlexVolumeSource: IoK8sApiCoreV1FlexVolumeSourceSchema,
    IoK8sApiCoreV1FlockerVolumeSource: IoK8sApiCoreV1FlockerVolumeSourceSchema,
    IoK8sApiCoreV1GCEPersistentDiskVolumeSource: IoK8sApiCoreV1GCEPersistentDiskVolumeSourceSchema,
    IoK8sApiCoreV1GRPCAction: IoK8sApiCoreV1GRPCActionSchema,
    IoK8sApiCoreV1GitRepoVolumeSource: IoK8sApiCoreV1GitRepoVolumeSourceSchema,
    IoK8sApiCoreV1GlusterfsVolumeSource: IoK8sApiCoreV1GlusterfsVolumeSourceSchema,
    IoK8sApiCoreV1HTTPGetAction: IoK8sApiCoreV1HTTPGetActionSchema,
    IoK8sApiCoreV1HTTPHeader: IoK8sApiCoreV1HTTPHeaderSchema,
    IoK8sApiCoreV1HostAlias: IoK8sApiCoreV1HostAliasSchema,
    IoK8sApiCoreV1HostPathVolumeSource: IoK8sApiCoreV1HostPathVolumeSourceSchema,
    IoK8sApiCoreV1ISCSIVolumeSource: IoK8sApiCoreV1ISCSIVolumeSourceSchema,
    IoK8sApiCoreV1ImageVolumeSource: IoK8sApiCoreV1ImageVolumeSourceSchema,
    IoK8sApiCoreV1KeyToPath: IoK8sApiCoreV1KeyToPathSchema,
    IoK8sApiCoreV1Lifecycle: IoK8sApiCoreV1LifecycleSchema,
    IoK8sApiCoreV1LifecycleHandler: IoK8sApiCoreV1LifecycleHandlerSchema,
    IoK8sApiCoreV1LocalObjectReference: IoK8sApiCoreV1LocalObjectReferenceSchema,
    IoK8sApiCoreV1ModifyVolumeStatus: IoK8sApiCoreV1ModifyVolumeStatusSchema,
    IoK8sApiCoreV1NFSVolumeSource: IoK8sApiCoreV1NFSVolumeSourceSchema,
    IoK8sApiCoreV1NodeAffinity: IoK8sApiCoreV1NodeAffinitySchema,
    IoK8sApiCoreV1NodeSelector: IoK8sApiCoreV1NodeSelectorSchema,
    IoK8sApiCoreV1NodeSelectorRequirement: IoK8sApiCoreV1NodeSelectorRequirementSchema,
    IoK8sApiCoreV1NodeSelectorTerm: IoK8sApiCoreV1NodeSelectorTermSchema,
    IoK8sApiCoreV1ObjectFieldSelector: IoK8sApiCoreV1ObjectFieldSelectorSchema,
    IoK8sApiCoreV1PersistentVolumeClaim: IoK8sApiCoreV1PersistentVolumeClaimSchema,
    IoK8sApiCoreV1PersistentVolumeClaimCondition:
      IoK8sApiCoreV1PersistentVolumeClaimConditionSchema,
    IoK8sApiCoreV1PersistentVolumeClaimSpec: IoK8sApiCoreV1PersistentVolumeClaimSpecSchema,
    IoK8sApiCoreV1PersistentVolumeClaimStatus: IoK8sApiCoreV1PersistentVolumeClaimStatusSchema,
    IoK8sApiCoreV1PersistentVolumeClaimTemplate: IoK8sApiCoreV1PersistentVolumeClaimTemplateSchema,
    IoK8sApiCoreV1PersistentVolumeClaimVolumeSource:
      IoK8sApiCoreV1PersistentVolumeClaimVolumeSourceSchema,
    IoK8sApiCoreV1PhotonPersistentDiskVolumeSource:
      IoK8sApiCoreV1PhotonPersistentDiskVolumeSourceSchema,
    IoK8sApiCoreV1PodAffinity: IoK8sApiCoreV1PodAffinitySchema,
    IoK8sApiCoreV1PodAffinityTerm: IoK8sApiCoreV1PodAffinityTermSchema,
    IoK8sApiCoreV1PodAntiAffinity: IoK8sApiCoreV1PodAntiAffinitySchema,
    IoK8sApiCoreV1PodCertificateProjection: IoK8sApiCoreV1PodCertificateProjectionSchema,
    IoK8sApiCoreV1PodDNSConfig: IoK8sApiCoreV1PodDNSConfigSchema,
    IoK8sApiCoreV1PodDNSConfigOption: IoK8sApiCoreV1PodDNSConfigOptionSchema,
    IoK8sApiCoreV1PodOS: IoK8sApiCoreV1PodOSSchema,
    IoK8sApiCoreV1PodReadinessGate: IoK8sApiCoreV1PodReadinessGateSchema,
    IoK8sApiCoreV1PodResourceClaim: IoK8sApiCoreV1PodResourceClaimSchema,
    IoK8sApiCoreV1PodSchedulingGate: IoK8sApiCoreV1PodSchedulingGateSchema,
    IoK8sApiCoreV1PodSchedulingGroup: IoK8sApiCoreV1PodSchedulingGroupSchema,
    IoK8sApiCoreV1PodSecurityContext: IoK8sApiCoreV1PodSecurityContextSchema,
    IoK8sApiCoreV1PodSpec: IoK8sApiCoreV1PodSpecSchema,
    IoK8sApiCoreV1PodTemplateSpec: IoK8sApiCoreV1PodTemplateSpecSchema,
    IoK8sApiCoreV1PortworxVolumeSource: IoK8sApiCoreV1PortworxVolumeSourceSchema,
    IoK8sApiCoreV1PreferredSchedulingTerm: IoK8sApiCoreV1PreferredSchedulingTermSchema,
    IoK8sApiCoreV1Probe: IoK8sApiCoreV1ProbeSchema,
    IoK8sApiCoreV1ProjectedVolumeSource: IoK8sApiCoreV1ProjectedVolumeSourceSchema,
    IoK8sApiCoreV1QuobyteVolumeSource: IoK8sApiCoreV1QuobyteVolumeSourceSchema,
    IoK8sApiCoreV1RBDVolumeSource: IoK8sApiCoreV1RBDVolumeSourceSchema,
    IoK8sApiCoreV1ResourceClaim: IoK8sApiCoreV1ResourceClaimSchema,
    IoK8sApiCoreV1ResourceFieldSelector: IoK8sApiCoreV1ResourceFieldSelectorSchema,
    IoK8sApiCoreV1ResourceRequirements: IoK8sApiCoreV1ResourceRequirementsSchema,
    IoK8sApiCoreV1SELinuxOptions: IoK8sApiCoreV1SELinuxOptionsSchema,
    IoK8sApiCoreV1ScaleIOVolumeSource: IoK8sApiCoreV1ScaleIOVolumeSourceSchema,
    IoK8sApiCoreV1SeccompProfile: IoK8sApiCoreV1SeccompProfileSchema,
    IoK8sApiCoreV1SecretEnvSource: IoK8sApiCoreV1SecretEnvSourceSchema,
    IoK8sApiCoreV1SecretKeySelector: IoK8sApiCoreV1SecretKeySelectorSchema,
    IoK8sApiCoreV1SecretProjection: IoK8sApiCoreV1SecretProjectionSchema,
    IoK8sApiCoreV1SecretVolumeSource: IoK8sApiCoreV1SecretVolumeSourceSchema,
    IoK8sApiCoreV1SecurityContext: IoK8sApiCoreV1SecurityContextSchema,
    IoK8sApiCoreV1SecurityProfileOCI: IoK8sApiCoreV1SecurityProfileOCISchema,
    IoK8sApiCoreV1SecurityProfileOCIBase: IoK8sApiCoreV1SecurityProfileOCIBaseSchema,
    IoK8sApiCoreV1ServiceAccountTokenProjection: IoK8sApiCoreV1ServiceAccountTokenProjectionSchema,
    IoK8sApiCoreV1SleepAction: IoK8sApiCoreV1SleepActionSchema,
    IoK8sApiCoreV1StorageOSVolumeSource: IoK8sApiCoreV1StorageOSVolumeSourceSchema,
    IoK8sApiCoreV1Sysctl: IoK8sApiCoreV1SysctlSchema,
    IoK8sApiCoreV1TCPSocketAction: IoK8sApiCoreV1TCPSocketActionSchema,
    IoK8sApiCoreV1Toleration: IoK8sApiCoreV1TolerationSchema,
    IoK8sApiCoreV1TopologySpreadConstraint: IoK8sApiCoreV1TopologySpreadConstraintSchema,
    IoK8sApiCoreV1TypedLocalObjectReference: IoK8sApiCoreV1TypedLocalObjectReferenceSchema,
    IoK8sApiCoreV1TypedObjectReference: IoK8sApiCoreV1TypedObjectReferenceSchema,
    IoK8sApiCoreV1Volume: IoK8sApiCoreV1VolumeSchema,
    IoK8sApiCoreV1VolumeDevice: IoK8sApiCoreV1VolumeDeviceSchema,
    IoK8sApiCoreV1VolumeHealthCondition: IoK8sApiCoreV1VolumeHealthConditionSchema,
    IoK8sApiCoreV1VolumeHealthStatus: IoK8sApiCoreV1VolumeHealthStatusSchema,
    IoK8sApiCoreV1VolumeMount: IoK8sApiCoreV1VolumeMountSchema,
    IoK8sApiCoreV1VolumeProjection: IoK8sApiCoreV1VolumeProjectionSchema,
    IoK8sApiCoreV1VolumeResourceRequirements: IoK8sApiCoreV1VolumeResourceRequirementsSchema,
    IoK8sApiCoreV1VsphereVirtualDiskVolumeSource:
      IoK8sApiCoreV1VsphereVirtualDiskVolumeSourceSchema,
    IoK8sApiCoreV1WeightedPodAffinityTerm: IoK8sApiCoreV1WeightedPodAffinityTermSchema,
    IoK8sApiCoreV1WindowsSecurityContextOptions: IoK8sApiCoreV1WindowsSecurityContextOptionsSchema,
    IoK8sApiSchedulingV1WorkloadPodGroupAllDisruptionMode:
      IoK8sApiSchedulingV1WorkloadPodGroupAllDisruptionModeSchema,
    IoK8sApiSchedulingV1WorkloadPodGroupBasicSchedulingPolicy:
      IoK8sApiSchedulingV1WorkloadPodGroupBasicSchedulingPolicySchema,
    IoK8sApiSchedulingV1WorkloadPodGroupDisruptionMode:
      IoK8sApiSchedulingV1WorkloadPodGroupDisruptionModeSchema,
    IoK8sApiSchedulingV1WorkloadPodGroupGangSchedulingPolicy:
      IoK8sApiSchedulingV1WorkloadPodGroupGangSchedulingPolicySchema,
    IoK8sApiSchedulingV1WorkloadPodGroupResourceClaim:
      IoK8sApiSchedulingV1WorkloadPodGroupResourceClaimSchema,
    IoK8sApiSchedulingV1WorkloadPodGroupSchedulingConstraints:
      IoK8sApiSchedulingV1WorkloadPodGroupSchedulingConstraintsSchema,
    IoK8sApiSchedulingV1WorkloadPodGroupSchedulingPolicy:
      IoK8sApiSchedulingV1WorkloadPodGroupSchedulingPolicySchema,
    IoK8sApiSchedulingV1WorkloadPodGroupSingleDisruptionMode:
      IoK8sApiSchedulingV1WorkloadPodGroupSingleDisruptionModeSchema,
    IoK8sApiSchedulingV1WorkloadTopologyConstraint:
      IoK8sApiSchedulingV1WorkloadTopologyConstraintSchema,
    IoK8sApimachineryPkgApiResourceQuantity: IoK8sApimachineryPkgApiResourceQuantitySchema,
    IoK8sApimachineryPkgApisMetaV1APIResource: IoK8sApimachineryPkgApisMetaV1APIResourceSchema,
    IoK8sApimachineryPkgApisMetaV1APIResourceList:
      IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
    IoK8sApimachineryPkgApisMetaV1FieldsV1: IoK8sApimachineryPkgApisMetaV1FieldsV1Schema,
    IoK8sApimachineryPkgApisMetaV1LabelSelector: IoK8sApimachineryPkgApisMetaV1LabelSelectorSchema,
    IoK8sApimachineryPkgApisMetaV1LabelSelectorRequirement:
      IoK8sApimachineryPkgApisMetaV1LabelSelectorRequirementSchema,
    IoK8sApimachineryPkgApisMetaV1ListMeta: IoK8sApimachineryPkgApisMetaV1ListMetaSchema,
    IoK8sApimachineryPkgApisMetaV1ManagedFieldsEntry:
      IoK8sApimachineryPkgApisMetaV1ManagedFieldsEntrySchema,
    IoK8sApimachineryPkgApisMetaV1ObjectMeta: IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema,
    IoK8sApimachineryPkgApisMetaV1OwnerReference:
      IoK8sApimachineryPkgApisMetaV1OwnerReferenceSchema,
    IoK8sApimachineryPkgApisMetaV1ShardInfo: IoK8sApimachineryPkgApisMetaV1ShardInfoSchema,
    IoK8sApimachineryPkgApisMetaV1Status: IoK8sApimachineryPkgApisMetaV1StatusSchema,
    IoK8sApimachineryPkgApisMetaV1StatusCause: IoK8sApimachineryPkgApisMetaV1StatusCauseSchema,
    IoK8sApimachineryPkgApisMetaV1StatusDetails: IoK8sApimachineryPkgApisMetaV1StatusDetailsSchema,
    IoK8sApimachineryPkgApisMetaV1Time: IoK8sApimachineryPkgApisMetaV1TimeSchema,
    IoK8sApimachineryPkgApisMetaV1WatchEvent: IoK8sApimachineryPkgApisMetaV1WatchEventSchema,
    IoK8sApimachineryPkgRuntimeRawExtension: IoK8sApimachineryPkgRuntimeRawExtensionSchema,
    IoK8sApimachineryPkgUtilIntstrIntOrString: IoK8sApimachineryPkgUtilIntstrIntOrStringSchema,
  })
  .get('/apis/apps/v1', () => { throw new Error('Not implemented') }, {
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1APIResourceList', 401: t.Void() },
    detail: {
      tags: ['apps_v1'],
      description: 'get available resources',
      operationId: 'getAppsV1APIResources',
    },
  })
  .get('/apis/apps/v1/controllerrevisions', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.listAppsV1ControllerRevisionForAllNamespacesQuery,
    response: { 200: 'IoK8sApiAppsV1ControllerRevisionList', 401: t.Void() },
    detail: {
      tags: ['apps_v1'],
      description: 'list or watch objects of kind ControllerRevision',
      operationId: 'listAppsV1ControllerRevisionForAllNamespaces',
    },
  })
  .get('/apis/apps/v1/daemonsets', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.listAppsV1DaemonSetForAllNamespacesQuery,
    response: { 200: 'IoK8sApiAppsV1DaemonSetList', 401: t.Void() },
    detail: {
      tags: ['apps_v1'],
      description: 'list or watch objects of kind DaemonSet',
      operationId: 'listAppsV1DaemonSetForAllNamespaces',
    },
  })
  .get('/apis/apps/v1/deployments', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.listAppsV1DeploymentForAllNamespacesQuery,
    response: { 200: 'IoK8sApiAppsV1DeploymentList', 401: t.Void() },
    detail: {
      tags: ['apps_v1'],
      description: 'list or watch objects of kind Deployment',
      operationId: 'listAppsV1DeploymentForAllNamespaces',
    },
  })
  .get('/apis/apps/v1/namespaces/:namespace/controllerrevisions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.listAppsV1NamespacedControllerRevisionParams,
    query: ApisModel.listAppsV1NamespacedControllerRevisionQuery,
    response: { 200: 'IoK8sApiAppsV1ControllerRevisionList', 401: t.Void() },
    detail: {
      tags: ['apps_v1'],
      description: 'list or watch objects of kind ControllerRevision',
      operationId: 'listAppsV1NamespacedControllerRevision',
    },
  })
  .post('/apis/apps/v1/namespaces/:namespace/controllerrevisions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.createAppsV1NamespacedControllerRevisionParams,
    query: ApisModel.createAppsV1NamespacedControllerRevisionQuery,
    response: {
      200: 'IoK8sApiAppsV1ControllerRevision',
      201: 'IoK8sApiAppsV1ControllerRevision',
      202: 'IoK8sApiAppsV1ControllerRevision',
      401: t.Void(),
    },
    detail: {
      tags: ['apps_v1'],
      description: 'create a ControllerRevision',
      operationId: 'createAppsV1NamespacedControllerRevision',
    },
  })
  .delete('/apis/apps/v1/namespaces/:namespace/controllerrevisions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.deleteAppsV1CollectionNamespacedControllerRevisionParams,
    query: ApisModel.deleteAppsV1CollectionNamespacedControllerRevisionQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1Status', 401: t.Void() },
    detail: {
      tags: ['apps_v1'],
      description: 'delete collection of ControllerRevision',
      operationId: 'deleteAppsV1CollectionNamespacedControllerRevision',
    },
  })
  .get('/apis/apps/v1/namespaces/:namespace/controllerrevisions/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.readAppsV1NamespacedControllerRevisionParams,
    query: ApisModel.readAppsV1NamespacedControllerRevisionQuery,
    response: { 200: 'IoK8sApiAppsV1ControllerRevision', 401: t.Void() },
    detail: {
      tags: ['apps_v1'],
      description: 'read the specified ControllerRevision',
      operationId: 'readAppsV1NamespacedControllerRevision',
    },
  })
  .put('/apis/apps/v1/namespaces/:namespace/controllerrevisions/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.replaceAppsV1NamespacedControllerRevisionParams,
    query: ApisModel.replaceAppsV1NamespacedControllerRevisionQuery,
    response: {
      200: 'IoK8sApiAppsV1ControllerRevision',
      201: 'IoK8sApiAppsV1ControllerRevision',
      401: t.Void(),
    },
    detail: {
      tags: ['apps_v1'],
      description: 'replace the specified ControllerRevision',
      operationId: 'replaceAppsV1NamespacedControllerRevision',
    },
  })
  .delete(
    '/apis/apps/v1/namespaces/:namespace/controllerrevisions/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.deleteAppsV1NamespacedControllerRevisionParams,
      query: ApisModel.deleteAppsV1NamespacedControllerRevisionQuery,
      response: {
        200: 'IoK8sApimachineryPkgApisMetaV1Status',
        202: 'IoK8sApimachineryPkgApisMetaV1Status',
        401: t.Void(),
      },
      detail: {
        tags: ['apps_v1'],
        description: 'delete a ControllerRevision',
        operationId: 'deleteAppsV1NamespacedControllerRevision',
      },
    },
  )
  .patch(
    '/apis/apps/v1/namespaces/:namespace/controllerrevisions/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.patchAppsV1NamespacedControllerRevisionParams,
      query: ApisModel.patchAppsV1NamespacedControllerRevisionQuery,
      response: {
        200: 'IoK8sApiAppsV1ControllerRevision',
        201: 'IoK8sApiAppsV1ControllerRevision',
        401: t.Void(),
      },
      detail: {
        tags: ['apps_v1'],
        description: 'partially update the specified ControllerRevision',
        operationId: 'patchAppsV1NamespacedControllerRevision',
      },
    },
  )
  .get('/apis/apps/v1/namespaces/:namespace/daemonsets', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.listAppsV1NamespacedDaemonSetParams,
    query: ApisModel.listAppsV1NamespacedDaemonSetQuery,
    response: { 200: 'IoK8sApiAppsV1DaemonSetList', 401: t.Void() },
    detail: {
      tags: ['apps_v1'],
      description: 'list or watch objects of kind DaemonSet',
      operationId: 'listAppsV1NamespacedDaemonSet',
    },
  })
  .post('/apis/apps/v1/namespaces/:namespace/daemonsets', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.createAppsV1NamespacedDaemonSetParams,
    query: ApisModel.createAppsV1NamespacedDaemonSetQuery,
    response: {
      200: 'IoK8sApiAppsV1DaemonSet',
      201: 'IoK8sApiAppsV1DaemonSet',
      202: 'IoK8sApiAppsV1DaemonSet',
      401: t.Void(),
    },
    detail: {
      tags: ['apps_v1'],
      description: 'create a DaemonSet',
      operationId: 'createAppsV1NamespacedDaemonSet',
    },
  })
  .delete('/apis/apps/v1/namespaces/:namespace/daemonsets', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.deleteAppsV1CollectionNamespacedDaemonSetParams,
    query: ApisModel.deleteAppsV1CollectionNamespacedDaemonSetQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1Status', 401: t.Void() },
    detail: {
      tags: ['apps_v1'],
      description: 'delete collection of DaemonSet',
      operationId: 'deleteAppsV1CollectionNamespacedDaemonSet',
    },
  })
  .get('/apis/apps/v1/namespaces/:namespace/daemonsets/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.readAppsV1NamespacedDaemonSetParams,
    query: ApisModel.readAppsV1NamespacedDaemonSetQuery,
    response: { 200: 'IoK8sApiAppsV1DaemonSet', 401: t.Void() },
    detail: {
      tags: ['apps_v1'],
      description: 'read the specified DaemonSet',
      operationId: 'readAppsV1NamespacedDaemonSet',
    },
  })
  .put('/apis/apps/v1/namespaces/:namespace/daemonsets/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.replaceAppsV1NamespacedDaemonSetParams,
    query: ApisModel.replaceAppsV1NamespacedDaemonSetQuery,
    response: { 200: 'IoK8sApiAppsV1DaemonSet', 201: 'IoK8sApiAppsV1DaemonSet', 401: t.Void() },
    detail: {
      tags: ['apps_v1'],
      description: 'replace the specified DaemonSet',
      operationId: 'replaceAppsV1NamespacedDaemonSet',
    },
  })
  .delete('/apis/apps/v1/namespaces/:namespace/daemonsets/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.deleteAppsV1NamespacedDaemonSetParams,
    query: ApisModel.deleteAppsV1NamespacedDaemonSetQuery,
    response: {
      200: 'IoK8sApimachineryPkgApisMetaV1Status',
      202: 'IoK8sApimachineryPkgApisMetaV1Status',
      401: t.Void(),
    },
    detail: {
      tags: ['apps_v1'],
      description: 'delete a DaemonSet',
      operationId: 'deleteAppsV1NamespacedDaemonSet',
    },
  })
  .patch('/apis/apps/v1/namespaces/:namespace/daemonsets/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.patchAppsV1NamespacedDaemonSetParams,
    query: ApisModel.patchAppsV1NamespacedDaemonSetQuery,
    response: { 200: 'IoK8sApiAppsV1DaemonSet', 201: 'IoK8sApiAppsV1DaemonSet', 401: t.Void() },
    detail: {
      tags: ['apps_v1'],
      description: 'partially update the specified DaemonSet',
      operationId: 'patchAppsV1NamespacedDaemonSet',
    },
  })
  .get('/apis/apps/v1/namespaces/:namespace/daemonsets/:name/status', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.readAppsV1NamespacedDaemonSetStatusParams,
    query: ApisModel.readAppsV1NamespacedDaemonSetStatusQuery,
    response: { 200: 'IoK8sApiAppsV1DaemonSet', 401: t.Void() },
    detail: {
      tags: ['apps_v1'],
      description: 'read status of the specified DaemonSet',
      operationId: 'readAppsV1NamespacedDaemonSetStatus',
    },
  })
  .put('/apis/apps/v1/namespaces/:namespace/daemonsets/:name/status', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.replaceAppsV1NamespacedDaemonSetStatusParams,
    query: ApisModel.replaceAppsV1NamespacedDaemonSetStatusQuery,
    response: { 200: 'IoK8sApiAppsV1DaemonSet', 201: 'IoK8sApiAppsV1DaemonSet', 401: t.Void() },
    detail: {
      tags: ['apps_v1'],
      description: 'replace status of the specified DaemonSet',
      operationId: 'replaceAppsV1NamespacedDaemonSetStatus',
    },
  })
  .patch('/apis/apps/v1/namespaces/:namespace/daemonsets/:name/status', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.patchAppsV1NamespacedDaemonSetStatusParams,
    query: ApisModel.patchAppsV1NamespacedDaemonSetStatusQuery,
    response: { 200: 'IoK8sApiAppsV1DaemonSet', 201: 'IoK8sApiAppsV1DaemonSet', 401: t.Void() },
    detail: {
      tags: ['apps_v1'],
      description: 'partially update status of the specified DaemonSet',
      operationId: 'patchAppsV1NamespacedDaemonSetStatus',
    },
  })
  .get('/apis/apps/v1/namespaces/:namespace/deployments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.listAppsV1NamespacedDeploymentParams,
    query: ApisModel.listAppsV1NamespacedDeploymentQuery,
    response: { 200: 'IoK8sApiAppsV1DeploymentList', 401: t.Void() },
    detail: {
      tags: ['apps_v1'],
      description: 'list or watch objects of kind Deployment',
      operationId: 'listAppsV1NamespacedDeployment',
    },
  })
  .post('/apis/apps/v1/namespaces/:namespace/deployments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.createAppsV1NamespacedDeploymentParams,
    query: ApisModel.createAppsV1NamespacedDeploymentQuery,
    response: {
      200: 'IoK8sApiAppsV1Deployment',
      201: 'IoK8sApiAppsV1Deployment',
      202: 'IoK8sApiAppsV1Deployment',
      401: t.Void(),
    },
    detail: {
      tags: ['apps_v1'],
      description: 'create a Deployment',
      operationId: 'createAppsV1NamespacedDeployment',
    },
  })
  .delete('/apis/apps/v1/namespaces/:namespace/deployments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.deleteAppsV1CollectionNamespacedDeploymentParams,
    query: ApisModel.deleteAppsV1CollectionNamespacedDeploymentQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1Status', 401: t.Void() },
    detail: {
      tags: ['apps_v1'],
      description: 'delete collection of Deployment',
      operationId: 'deleteAppsV1CollectionNamespacedDeployment',
    },
  })
  .get('/apis/apps/v1/namespaces/:namespace/deployments/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.readAppsV1NamespacedDeploymentParams,
    query: ApisModel.readAppsV1NamespacedDeploymentQuery,
    response: { 200: 'IoK8sApiAppsV1Deployment', 401: t.Void() },
    detail: {
      tags: ['apps_v1'],
      description: 'read the specified Deployment',
      operationId: 'readAppsV1NamespacedDeployment',
    },
  })
  .put('/apis/apps/v1/namespaces/:namespace/deployments/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.replaceAppsV1NamespacedDeploymentParams,
    query: ApisModel.replaceAppsV1NamespacedDeploymentQuery,
    response: { 200: 'IoK8sApiAppsV1Deployment', 201: 'IoK8sApiAppsV1Deployment', 401: t.Void() },
    detail: {
      tags: ['apps_v1'],
      description: 'replace the specified Deployment',
      operationId: 'replaceAppsV1NamespacedDeployment',
    },
  })
  .delete('/apis/apps/v1/namespaces/:namespace/deployments/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.deleteAppsV1NamespacedDeploymentParams,
    query: ApisModel.deleteAppsV1NamespacedDeploymentQuery,
    response: {
      200: 'IoK8sApimachineryPkgApisMetaV1Status',
      202: 'IoK8sApimachineryPkgApisMetaV1Status',
      401: t.Void(),
    },
    detail: {
      tags: ['apps_v1'],
      description: 'delete a Deployment',
      operationId: 'deleteAppsV1NamespacedDeployment',
    },
  })
  .patch('/apis/apps/v1/namespaces/:namespace/deployments/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.patchAppsV1NamespacedDeploymentParams,
    query: ApisModel.patchAppsV1NamespacedDeploymentQuery,
    response: { 200: 'IoK8sApiAppsV1Deployment', 201: 'IoK8sApiAppsV1Deployment', 401: t.Void() },
    detail: {
      tags: ['apps_v1'],
      description: 'partially update the specified Deployment',
      operationId: 'patchAppsV1NamespacedDeployment',
    },
  })
  .get('/apis/apps/v1/namespaces/:namespace/deployments/:name/scale', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.readAppsV1NamespacedDeploymentScaleParams,
    query: ApisModel.readAppsV1NamespacedDeploymentScaleQuery,
    response: { 200: 'IoK8sApiAutoscalingV1Scale', 401: t.Void() },
    detail: {
      tags: ['apps_v1'],
      description: 'read scale of the specified Deployment',
      operationId: 'readAppsV1NamespacedDeploymentScale',
    },
  })
  .put('/apis/apps/v1/namespaces/:namespace/deployments/:name/scale', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.replaceAppsV1NamespacedDeploymentScaleParams,
    query: ApisModel.replaceAppsV1NamespacedDeploymentScaleQuery,
    response: {
      200: 'IoK8sApiAutoscalingV1Scale',
      201: 'IoK8sApiAutoscalingV1Scale',
      401: t.Void(),
    },
    detail: {
      tags: ['apps_v1'],
      description: 'replace scale of the specified Deployment',
      operationId: 'replaceAppsV1NamespacedDeploymentScale',
    },
  })
  .patch('/apis/apps/v1/namespaces/:namespace/deployments/:name/scale', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.patchAppsV1NamespacedDeploymentScaleParams,
    query: ApisModel.patchAppsV1NamespacedDeploymentScaleQuery,
    response: {
      200: 'IoK8sApiAutoscalingV1Scale',
      201: 'IoK8sApiAutoscalingV1Scale',
      401: t.Void(),
    },
    detail: {
      tags: ['apps_v1'],
      description: 'partially update scale of the specified Deployment',
      operationId: 'patchAppsV1NamespacedDeploymentScale',
    },
  })
  .get('/apis/apps/v1/namespaces/:namespace/deployments/:name/status', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.readAppsV1NamespacedDeploymentStatusParams,
    query: ApisModel.readAppsV1NamespacedDeploymentStatusQuery,
    response: { 200: 'IoK8sApiAppsV1Deployment', 401: t.Void() },
    detail: {
      tags: ['apps_v1'],
      description: 'read status of the specified Deployment',
      operationId: 'readAppsV1NamespacedDeploymentStatus',
    },
  })
  .put('/apis/apps/v1/namespaces/:namespace/deployments/:name/status', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.replaceAppsV1NamespacedDeploymentStatusParams,
    query: ApisModel.replaceAppsV1NamespacedDeploymentStatusQuery,
    response: { 200: 'IoK8sApiAppsV1Deployment', 201: 'IoK8sApiAppsV1Deployment', 401: t.Void() },
    detail: {
      tags: ['apps_v1'],
      description: 'replace status of the specified Deployment',
      operationId: 'replaceAppsV1NamespacedDeploymentStatus',
    },
  })
  .patch(
    '/apis/apps/v1/namespaces/:namespace/deployments/:name/status',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.patchAppsV1NamespacedDeploymentStatusParams,
      query: ApisModel.patchAppsV1NamespacedDeploymentStatusQuery,
      response: { 200: 'IoK8sApiAppsV1Deployment', 201: 'IoK8sApiAppsV1Deployment', 401: t.Void() },
      detail: {
        tags: ['apps_v1'],
        description: 'partially update status of the specified Deployment',
        operationId: 'patchAppsV1NamespacedDeploymentStatus',
      },
    },
  )
  .get('/apis/apps/v1/namespaces/:namespace/replicasets', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.listAppsV1NamespacedReplicaSetParams,
    query: ApisModel.listAppsV1NamespacedReplicaSetQuery,
    response: { 200: 'IoK8sApiAppsV1ReplicaSetList', 401: t.Void() },
    detail: {
      tags: ['apps_v1'],
      description: 'list or watch objects of kind ReplicaSet',
      operationId: 'listAppsV1NamespacedReplicaSet',
    },
  })
  .post('/apis/apps/v1/namespaces/:namespace/replicasets', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.createAppsV1NamespacedReplicaSetParams,
    query: ApisModel.createAppsV1NamespacedReplicaSetQuery,
    response: {
      200: 'IoK8sApiAppsV1ReplicaSet',
      201: 'IoK8sApiAppsV1ReplicaSet',
      202: 'IoK8sApiAppsV1ReplicaSet',
      401: t.Void(),
    },
    detail: {
      tags: ['apps_v1'],
      description: 'create a ReplicaSet',
      operationId: 'createAppsV1NamespacedReplicaSet',
    },
  })
  .delete('/apis/apps/v1/namespaces/:namespace/replicasets', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.deleteAppsV1CollectionNamespacedReplicaSetParams,
    query: ApisModel.deleteAppsV1CollectionNamespacedReplicaSetQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1Status', 401: t.Void() },
    detail: {
      tags: ['apps_v1'],
      description: 'delete collection of ReplicaSet',
      operationId: 'deleteAppsV1CollectionNamespacedReplicaSet',
    },
  })
  .get('/apis/apps/v1/namespaces/:namespace/replicasets/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.readAppsV1NamespacedReplicaSetParams,
    query: ApisModel.readAppsV1NamespacedReplicaSetQuery,
    response: { 200: 'IoK8sApiAppsV1ReplicaSet', 401: t.Void() },
    detail: {
      tags: ['apps_v1'],
      description: 'read the specified ReplicaSet',
      operationId: 'readAppsV1NamespacedReplicaSet',
    },
  })
  .put('/apis/apps/v1/namespaces/:namespace/replicasets/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.replaceAppsV1NamespacedReplicaSetParams,
    query: ApisModel.replaceAppsV1NamespacedReplicaSetQuery,
    response: { 200: 'IoK8sApiAppsV1ReplicaSet', 201: 'IoK8sApiAppsV1ReplicaSet', 401: t.Void() },
    detail: {
      tags: ['apps_v1'],
      description: 'replace the specified ReplicaSet',
      operationId: 'replaceAppsV1NamespacedReplicaSet',
    },
  })
  .delete('/apis/apps/v1/namespaces/:namespace/replicasets/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.deleteAppsV1NamespacedReplicaSetParams,
    query: ApisModel.deleteAppsV1NamespacedReplicaSetQuery,
    response: {
      200: 'IoK8sApimachineryPkgApisMetaV1Status',
      202: 'IoK8sApimachineryPkgApisMetaV1Status',
      401: t.Void(),
    },
    detail: {
      tags: ['apps_v1'],
      description: 'delete a ReplicaSet',
      operationId: 'deleteAppsV1NamespacedReplicaSet',
    },
  })
  .patch('/apis/apps/v1/namespaces/:namespace/replicasets/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.patchAppsV1NamespacedReplicaSetParams,
    query: ApisModel.patchAppsV1NamespacedReplicaSetQuery,
    response: { 200: 'IoK8sApiAppsV1ReplicaSet', 201: 'IoK8sApiAppsV1ReplicaSet', 401: t.Void() },
    detail: {
      tags: ['apps_v1'],
      description: 'partially update the specified ReplicaSet',
      operationId: 'patchAppsV1NamespacedReplicaSet',
    },
  })
  .get('/apis/apps/v1/namespaces/:namespace/replicasets/:name/scale', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.readAppsV1NamespacedReplicaSetScaleParams,
    query: ApisModel.readAppsV1NamespacedReplicaSetScaleQuery,
    response: { 200: 'IoK8sApiAutoscalingV1Scale', 401: t.Void() },
    detail: {
      tags: ['apps_v1'],
      description: 'read scale of the specified ReplicaSet',
      operationId: 'readAppsV1NamespacedReplicaSetScale',
    },
  })
  .put('/apis/apps/v1/namespaces/:namespace/replicasets/:name/scale', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.replaceAppsV1NamespacedReplicaSetScaleParams,
    query: ApisModel.replaceAppsV1NamespacedReplicaSetScaleQuery,
    response: {
      200: 'IoK8sApiAutoscalingV1Scale',
      201: 'IoK8sApiAutoscalingV1Scale',
      401: t.Void(),
    },
    detail: {
      tags: ['apps_v1'],
      description: 'replace scale of the specified ReplicaSet',
      operationId: 'replaceAppsV1NamespacedReplicaSetScale',
    },
  })
  .patch('/apis/apps/v1/namespaces/:namespace/replicasets/:name/scale', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.patchAppsV1NamespacedReplicaSetScaleParams,
    query: ApisModel.patchAppsV1NamespacedReplicaSetScaleQuery,
    response: {
      200: 'IoK8sApiAutoscalingV1Scale',
      201: 'IoK8sApiAutoscalingV1Scale',
      401: t.Void(),
    },
    detail: {
      tags: ['apps_v1'],
      description: 'partially update scale of the specified ReplicaSet',
      operationId: 'patchAppsV1NamespacedReplicaSetScale',
    },
  })
  .get('/apis/apps/v1/namespaces/:namespace/replicasets/:name/status', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.readAppsV1NamespacedReplicaSetStatusParams,
    query: ApisModel.readAppsV1NamespacedReplicaSetStatusQuery,
    response: { 200: 'IoK8sApiAppsV1ReplicaSet', 401: t.Void() },
    detail: {
      tags: ['apps_v1'],
      description: 'read status of the specified ReplicaSet',
      operationId: 'readAppsV1NamespacedReplicaSetStatus',
    },
  })
  .put('/apis/apps/v1/namespaces/:namespace/replicasets/:name/status', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.replaceAppsV1NamespacedReplicaSetStatusParams,
    query: ApisModel.replaceAppsV1NamespacedReplicaSetStatusQuery,
    response: { 200: 'IoK8sApiAppsV1ReplicaSet', 201: 'IoK8sApiAppsV1ReplicaSet', 401: t.Void() },
    detail: {
      tags: ['apps_v1'],
      description: 'replace status of the specified ReplicaSet',
      operationId: 'replaceAppsV1NamespacedReplicaSetStatus',
    },
  })
  .patch(
    '/apis/apps/v1/namespaces/:namespace/replicasets/:name/status',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.patchAppsV1NamespacedReplicaSetStatusParams,
      query: ApisModel.patchAppsV1NamespacedReplicaSetStatusQuery,
      response: { 200: 'IoK8sApiAppsV1ReplicaSet', 201: 'IoK8sApiAppsV1ReplicaSet', 401: t.Void() },
      detail: {
        tags: ['apps_v1'],
        description: 'partially update status of the specified ReplicaSet',
        operationId: 'patchAppsV1NamespacedReplicaSetStatus',
      },
    },
  )
  .get('/apis/apps/v1/namespaces/:namespace/statefulsets', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.listAppsV1NamespacedStatefulSetParams,
    query: ApisModel.listAppsV1NamespacedStatefulSetQuery,
    response: { 200: 'IoK8sApiAppsV1StatefulSetList', 401: t.Void() },
    detail: {
      tags: ['apps_v1'],
      description: 'list or watch objects of kind StatefulSet',
      operationId: 'listAppsV1NamespacedStatefulSet',
    },
  })
  .post('/apis/apps/v1/namespaces/:namespace/statefulsets', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.createAppsV1NamespacedStatefulSetParams,
    query: ApisModel.createAppsV1NamespacedStatefulSetQuery,
    response: {
      200: 'IoK8sApiAppsV1StatefulSet',
      201: 'IoK8sApiAppsV1StatefulSet',
      202: 'IoK8sApiAppsV1StatefulSet',
      401: t.Void(),
    },
    detail: {
      tags: ['apps_v1'],
      description: 'create a StatefulSet',
      operationId: 'createAppsV1NamespacedStatefulSet',
    },
  })
  .delete('/apis/apps/v1/namespaces/:namespace/statefulsets', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.deleteAppsV1CollectionNamespacedStatefulSetParams,
    query: ApisModel.deleteAppsV1CollectionNamespacedStatefulSetQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1Status', 401: t.Void() },
    detail: {
      tags: ['apps_v1'],
      description: 'delete collection of StatefulSet',
      operationId: 'deleteAppsV1CollectionNamespacedStatefulSet',
    },
  })
  .get('/apis/apps/v1/namespaces/:namespace/statefulsets/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.readAppsV1NamespacedStatefulSetParams,
    query: ApisModel.readAppsV1NamespacedStatefulSetQuery,
    response: { 200: 'IoK8sApiAppsV1StatefulSet', 401: t.Void() },
    detail: {
      tags: ['apps_v1'],
      description: 'read the specified StatefulSet',
      operationId: 'readAppsV1NamespacedStatefulSet',
    },
  })
  .put('/apis/apps/v1/namespaces/:namespace/statefulsets/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.replaceAppsV1NamespacedStatefulSetParams,
    query: ApisModel.replaceAppsV1NamespacedStatefulSetQuery,
    response: { 200: 'IoK8sApiAppsV1StatefulSet', 201: 'IoK8sApiAppsV1StatefulSet', 401: t.Void() },
    detail: {
      tags: ['apps_v1'],
      description: 'replace the specified StatefulSet',
      operationId: 'replaceAppsV1NamespacedStatefulSet',
    },
  })
  .delete('/apis/apps/v1/namespaces/:namespace/statefulsets/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.deleteAppsV1NamespacedStatefulSetParams,
    query: ApisModel.deleteAppsV1NamespacedStatefulSetQuery,
    response: {
      200: 'IoK8sApimachineryPkgApisMetaV1Status',
      202: 'IoK8sApimachineryPkgApisMetaV1Status',
      401: t.Void(),
    },
    detail: {
      tags: ['apps_v1'],
      description: 'delete a StatefulSet',
      operationId: 'deleteAppsV1NamespacedStatefulSet',
    },
  })
  .patch('/apis/apps/v1/namespaces/:namespace/statefulsets/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.patchAppsV1NamespacedStatefulSetParams,
    query: ApisModel.patchAppsV1NamespacedStatefulSetQuery,
    response: { 200: 'IoK8sApiAppsV1StatefulSet', 201: 'IoK8sApiAppsV1StatefulSet', 401: t.Void() },
    detail: {
      tags: ['apps_v1'],
      description: 'partially update the specified StatefulSet',
      operationId: 'patchAppsV1NamespacedStatefulSet',
    },
  })
  .get('/apis/apps/v1/namespaces/:namespace/statefulsets/:name/scale', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.readAppsV1NamespacedStatefulSetScaleParams,
    query: ApisModel.readAppsV1NamespacedStatefulSetScaleQuery,
    response: { 200: 'IoK8sApiAutoscalingV1Scale', 401: t.Void() },
    detail: {
      tags: ['apps_v1'],
      description: 'read scale of the specified StatefulSet',
      operationId: 'readAppsV1NamespacedStatefulSetScale',
    },
  })
  .put('/apis/apps/v1/namespaces/:namespace/statefulsets/:name/scale', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.replaceAppsV1NamespacedStatefulSetScaleParams,
    query: ApisModel.replaceAppsV1NamespacedStatefulSetScaleQuery,
    response: {
      200: 'IoK8sApiAutoscalingV1Scale',
      201: 'IoK8sApiAutoscalingV1Scale',
      401: t.Void(),
    },
    detail: {
      tags: ['apps_v1'],
      description: 'replace scale of the specified StatefulSet',
      operationId: 'replaceAppsV1NamespacedStatefulSetScale',
    },
  })
  .patch(
    '/apis/apps/v1/namespaces/:namespace/statefulsets/:name/scale',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.patchAppsV1NamespacedStatefulSetScaleParams,
      query: ApisModel.patchAppsV1NamespacedStatefulSetScaleQuery,
      response: {
        200: 'IoK8sApiAutoscalingV1Scale',
        201: 'IoK8sApiAutoscalingV1Scale',
        401: t.Void(),
      },
      detail: {
        tags: ['apps_v1'],
        description: 'partially update scale of the specified StatefulSet',
        operationId: 'patchAppsV1NamespacedStatefulSetScale',
      },
    },
  )
  .get('/apis/apps/v1/namespaces/:namespace/statefulsets/:name/status', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.readAppsV1NamespacedStatefulSetStatusParams,
    query: ApisModel.readAppsV1NamespacedStatefulSetStatusQuery,
    response: { 200: 'IoK8sApiAppsV1StatefulSet', 401: t.Void() },
    detail: {
      tags: ['apps_v1'],
      description: 'read status of the specified StatefulSet',
      operationId: 'readAppsV1NamespacedStatefulSetStatus',
    },
  })
  .put('/apis/apps/v1/namespaces/:namespace/statefulsets/:name/status', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.replaceAppsV1NamespacedStatefulSetStatusParams,
    query: ApisModel.replaceAppsV1NamespacedStatefulSetStatusQuery,
    response: { 200: 'IoK8sApiAppsV1StatefulSet', 201: 'IoK8sApiAppsV1StatefulSet', 401: t.Void() },
    detail: {
      tags: ['apps_v1'],
      description: 'replace status of the specified StatefulSet',
      operationId: 'replaceAppsV1NamespacedStatefulSetStatus',
    },
  })
  .patch(
    '/apis/apps/v1/namespaces/:namespace/statefulsets/:name/status',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.patchAppsV1NamespacedStatefulSetStatusParams,
      query: ApisModel.patchAppsV1NamespacedStatefulSetStatusQuery,
      response: {
        200: 'IoK8sApiAppsV1StatefulSet',
        201: 'IoK8sApiAppsV1StatefulSet',
        401: t.Void(),
      },
      detail: {
        tags: ['apps_v1'],
        description: 'partially update status of the specified StatefulSet',
        operationId: 'patchAppsV1NamespacedStatefulSetStatus',
      },
    },
  )
  .get('/apis/apps/v1/replicasets', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.listAppsV1ReplicaSetForAllNamespacesQuery,
    response: { 200: 'IoK8sApiAppsV1ReplicaSetList', 401: t.Void() },
    detail: {
      tags: ['apps_v1'],
      description: 'list or watch objects of kind ReplicaSet',
      operationId: 'listAppsV1ReplicaSetForAllNamespaces',
    },
  })
  .get('/apis/apps/v1/statefulsets', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.listAppsV1StatefulSetForAllNamespacesQuery,
    response: { 200: 'IoK8sApiAppsV1StatefulSetList', 401: t.Void() },
    detail: {
      tags: ['apps_v1'],
      description: 'list or watch objects of kind StatefulSet',
      operationId: 'listAppsV1StatefulSetForAllNamespaces',
    },
  })
  .get('/apis/apps/v1/watch/controllerrevisions', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.watchAppsV1ControllerRevisionListForAllNamespacesQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['apps_v1'],
      description:
        "watch individual changes to a list of ControllerRevision. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchAppsV1ControllerRevisionListForAllNamespaces',
    },
  })
  .get('/apis/apps/v1/watch/daemonsets', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.watchAppsV1DaemonSetListForAllNamespacesQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['apps_v1'],
      description:
        "watch individual changes to a list of DaemonSet. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchAppsV1DaemonSetListForAllNamespaces',
    },
  })
  .get('/apis/apps/v1/watch/deployments', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.watchAppsV1DeploymentListForAllNamespacesQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['apps_v1'],
      description:
        "watch individual changes to a list of Deployment. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchAppsV1DeploymentListForAllNamespaces',
    },
  })
  .get('/apis/apps/v1/watch/namespaces/:namespace/controllerrevisions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.watchAppsV1NamespacedControllerRevisionListParams,
    query: ApisModel.watchAppsV1NamespacedControllerRevisionListQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['apps_v1'],
      description:
        "watch individual changes to a list of ControllerRevision. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchAppsV1NamespacedControllerRevisionList',
    },
  })
  .get(
    '/apis/apps/v1/watch/namespaces/:namespace/controllerrevisions/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.watchAppsV1NamespacedControllerRevisionParams,
      query: ApisModel.watchAppsV1NamespacedControllerRevisionQuery,
      response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
      detail: {
        tags: ['apps_v1'],
        description:
          "watch changes to an object of kind ControllerRevision. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
        operationId: 'watchAppsV1NamespacedControllerRevision',
      },
    },
  )
  .get('/apis/apps/v1/watch/namespaces/:namespace/daemonsets', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.watchAppsV1NamespacedDaemonSetListParams,
    query: ApisModel.watchAppsV1NamespacedDaemonSetListQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['apps_v1'],
      description:
        "watch individual changes to a list of DaemonSet. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchAppsV1NamespacedDaemonSetList',
    },
  })
  .get('/apis/apps/v1/watch/namespaces/:namespace/daemonsets/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.watchAppsV1NamespacedDaemonSetParams,
    query: ApisModel.watchAppsV1NamespacedDaemonSetQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['apps_v1'],
      description:
        "watch changes to an object of kind DaemonSet. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
      operationId: 'watchAppsV1NamespacedDaemonSet',
    },
  })
  .get('/apis/apps/v1/watch/namespaces/:namespace/deployments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.watchAppsV1NamespacedDeploymentListParams,
    query: ApisModel.watchAppsV1NamespacedDeploymentListQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['apps_v1'],
      description:
        "watch individual changes to a list of Deployment. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchAppsV1NamespacedDeploymentList',
    },
  })
  .get('/apis/apps/v1/watch/namespaces/:namespace/deployments/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.watchAppsV1NamespacedDeploymentParams,
    query: ApisModel.watchAppsV1NamespacedDeploymentQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['apps_v1'],
      description:
        "watch changes to an object of kind Deployment. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
      operationId: 'watchAppsV1NamespacedDeployment',
    },
  })
  .get('/apis/apps/v1/watch/namespaces/:namespace/replicasets', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.watchAppsV1NamespacedReplicaSetListParams,
    query: ApisModel.watchAppsV1NamespacedReplicaSetListQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['apps_v1'],
      description:
        "watch individual changes to a list of ReplicaSet. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchAppsV1NamespacedReplicaSetList',
    },
  })
  .get('/apis/apps/v1/watch/namespaces/:namespace/replicasets/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.watchAppsV1NamespacedReplicaSetParams,
    query: ApisModel.watchAppsV1NamespacedReplicaSetQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['apps_v1'],
      description:
        "watch changes to an object of kind ReplicaSet. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
      operationId: 'watchAppsV1NamespacedReplicaSet',
    },
  })
  .get('/apis/apps/v1/watch/namespaces/:namespace/statefulsets', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.watchAppsV1NamespacedStatefulSetListParams,
    query: ApisModel.watchAppsV1NamespacedStatefulSetListQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['apps_v1'],
      description:
        "watch individual changes to a list of StatefulSet. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchAppsV1NamespacedStatefulSetList',
    },
  })
  .get('/apis/apps/v1/watch/namespaces/:namespace/statefulsets/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.watchAppsV1NamespacedStatefulSetParams,
    query: ApisModel.watchAppsV1NamespacedStatefulSetQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['apps_v1'],
      description:
        "watch changes to an object of kind StatefulSet. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
      operationId: 'watchAppsV1NamespacedStatefulSet',
    },
  })
  .get('/apis/apps/v1/watch/replicasets', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.watchAppsV1ReplicaSetListForAllNamespacesQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['apps_v1'],
      description:
        "watch individual changes to a list of ReplicaSet. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchAppsV1ReplicaSetListForAllNamespaces',
    },
  })
  .get('/apis/apps/v1/watch/statefulsets', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.watchAppsV1StatefulSetListForAllNamespacesQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['apps_v1'],
      description:
        "watch individual changes to a list of StatefulSet. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchAppsV1StatefulSetListForAllNamespaces',
    },
  })
