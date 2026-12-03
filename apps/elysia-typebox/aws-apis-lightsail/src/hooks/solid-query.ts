import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getXAmzTargetLightsail20161128AllocateStaticIpKey() {
  return ['#X-Amz-Target=Lightsail_20161128.AllocateStaticIp'] as const
}

export function getXAmzTargetLightsail20161128AttachCertificateToDistributionKey() {
  return ['#X-Amz-Target=Lightsail_20161128.AttachCertificateToDistribution'] as const
}

export function getXAmzTargetLightsail20161128AttachDiskKey() {
  return ['#X-Amz-Target=Lightsail_20161128.AttachDisk'] as const
}

export function getXAmzTargetLightsail20161128AttachInstancesToLoadBalancerKey() {
  return ['#X-Amz-Target=Lightsail_20161128.AttachInstancesToLoadBalancer'] as const
}

export function getXAmzTargetLightsail20161128AttachLoadBalancerTlsCertificateKey() {
  return ['#X-Amz-Target=Lightsail_20161128.AttachLoadBalancerTlsCertificate'] as const
}

export function getXAmzTargetLightsail20161128AttachStaticIpKey() {
  return ['#X-Amz-Target=Lightsail_20161128.AttachStaticIp'] as const
}

export function getXAmzTargetLightsail20161128CloseInstancePublicPortsKey() {
  return ['#X-Amz-Target=Lightsail_20161128.CloseInstancePublicPorts'] as const
}

export function getXAmzTargetLightsail20161128CopySnapshotKey() {
  return ['#X-Amz-Target=Lightsail_20161128.CopySnapshot'] as const
}

export function getXAmzTargetLightsail20161128CreateBucketKey() {
  return ['#X-Amz-Target=Lightsail_20161128.CreateBucket'] as const
}

export function getXAmzTargetLightsail20161128CreateBucketAccessKeyKey() {
  return ['#X-Amz-Target=Lightsail_20161128.CreateBucketAccessKey'] as const
}

export function getXAmzTargetLightsail20161128CreateCertificateKey() {
  return ['#X-Amz-Target=Lightsail_20161128.CreateCertificate'] as const
}

export function getXAmzTargetLightsail20161128CreateCloudFormationStackKey() {
  return ['#X-Amz-Target=Lightsail_20161128.CreateCloudFormationStack'] as const
}

export function getXAmzTargetLightsail20161128CreateContactMethodKey() {
  return ['#X-Amz-Target=Lightsail_20161128.CreateContactMethod'] as const
}

export function getXAmzTargetLightsail20161128CreateContainerServiceKey() {
  return ['#X-Amz-Target=Lightsail_20161128.CreateContainerService'] as const
}

export function getXAmzTargetLightsail20161128CreateContainerServiceDeploymentKey() {
  return ['#X-Amz-Target=Lightsail_20161128.CreateContainerServiceDeployment'] as const
}

export function getXAmzTargetLightsail20161128CreateContainerServiceRegistryLoginKey() {
  return ['#X-Amz-Target=Lightsail_20161128.CreateContainerServiceRegistryLogin'] as const
}

export function getXAmzTargetLightsail20161128CreateDiskKey() {
  return ['#X-Amz-Target=Lightsail_20161128.CreateDisk'] as const
}

export function getXAmzTargetLightsail20161128CreateDiskFromSnapshotKey() {
  return ['#X-Amz-Target=Lightsail_20161128.CreateDiskFromSnapshot'] as const
}

export function getXAmzTargetLightsail20161128CreateDiskSnapshotKey() {
  return ['#X-Amz-Target=Lightsail_20161128.CreateDiskSnapshot'] as const
}

export function getXAmzTargetLightsail20161128CreateDistributionKey() {
  return ['#X-Amz-Target=Lightsail_20161128.CreateDistribution'] as const
}

export function getXAmzTargetLightsail20161128CreateDomainKey() {
  return ['#X-Amz-Target=Lightsail_20161128.CreateDomain'] as const
}

export function getXAmzTargetLightsail20161128CreateDomainEntryKey() {
  return ['#X-Amz-Target=Lightsail_20161128.CreateDomainEntry'] as const
}

export function getXAmzTargetLightsail20161128CreateGUISessionAccessDetailsKey() {
  return ['#X-Amz-Target=Lightsail_20161128.CreateGUISessionAccessDetails'] as const
}

export function getXAmzTargetLightsail20161128CreateInstanceSnapshotKey() {
  return ['#X-Amz-Target=Lightsail_20161128.CreateInstanceSnapshot'] as const
}

export function getXAmzTargetLightsail20161128CreateInstancesKey() {
  return ['#X-Amz-Target=Lightsail_20161128.CreateInstances'] as const
}

export function getXAmzTargetLightsail20161128CreateInstancesFromSnapshotKey() {
  return ['#X-Amz-Target=Lightsail_20161128.CreateInstancesFromSnapshot'] as const
}

export function getXAmzTargetLightsail20161128CreateKeyPairKey() {
  return ['#X-Amz-Target=Lightsail_20161128.CreateKeyPair'] as const
}

export function getXAmzTargetLightsail20161128CreateLoadBalancerKey() {
  return ['#X-Amz-Target=Lightsail_20161128.CreateLoadBalancer'] as const
}

export function getXAmzTargetLightsail20161128CreateLoadBalancerTlsCertificateKey() {
  return ['#X-Amz-Target=Lightsail_20161128.CreateLoadBalancerTlsCertificate'] as const
}

export function getXAmzTargetLightsail20161128CreateRelationalDatabaseKey() {
  return ['#X-Amz-Target=Lightsail_20161128.CreateRelationalDatabase'] as const
}

export function getXAmzTargetLightsail20161128CreateRelationalDatabaseFromSnapshotKey() {
  return ['#X-Amz-Target=Lightsail_20161128.CreateRelationalDatabaseFromSnapshot'] as const
}

export function getXAmzTargetLightsail20161128CreateRelationalDatabaseSnapshotKey() {
  return ['#X-Amz-Target=Lightsail_20161128.CreateRelationalDatabaseSnapshot'] as const
}

export function getXAmzTargetLightsail20161128DeleteAlarmKey() {
  return ['#X-Amz-Target=Lightsail_20161128.DeleteAlarm'] as const
}

export function getXAmzTargetLightsail20161128DeleteAutoSnapshotKey() {
  return ['#X-Amz-Target=Lightsail_20161128.DeleteAutoSnapshot'] as const
}

export function getXAmzTargetLightsail20161128DeleteBucketKey() {
  return ['#X-Amz-Target=Lightsail_20161128.DeleteBucket'] as const
}

export function getXAmzTargetLightsail20161128DeleteBucketAccessKeyKey() {
  return ['#X-Amz-Target=Lightsail_20161128.DeleteBucketAccessKey'] as const
}

export function getXAmzTargetLightsail20161128DeleteCertificateKey() {
  return ['#X-Amz-Target=Lightsail_20161128.DeleteCertificate'] as const
}

export function getXAmzTargetLightsail20161128DeleteContactMethodKey() {
  return ['#X-Amz-Target=Lightsail_20161128.DeleteContactMethod'] as const
}

export function getXAmzTargetLightsail20161128DeleteContainerImageKey() {
  return ['#X-Amz-Target=Lightsail_20161128.DeleteContainerImage'] as const
}

export function getXAmzTargetLightsail20161128DeleteContainerServiceKey() {
  return ['#X-Amz-Target=Lightsail_20161128.DeleteContainerService'] as const
}

export function getXAmzTargetLightsail20161128DeleteDiskKey() {
  return ['#X-Amz-Target=Lightsail_20161128.DeleteDisk'] as const
}

export function getXAmzTargetLightsail20161128DeleteDiskSnapshotKey() {
  return ['#X-Amz-Target=Lightsail_20161128.DeleteDiskSnapshot'] as const
}

export function getXAmzTargetLightsail20161128DeleteDistributionKey() {
  return ['#X-Amz-Target=Lightsail_20161128.DeleteDistribution'] as const
}

export function getXAmzTargetLightsail20161128DeleteDomainKey() {
  return ['#X-Amz-Target=Lightsail_20161128.DeleteDomain'] as const
}

export function getXAmzTargetLightsail20161128DeleteDomainEntryKey() {
  return ['#X-Amz-Target=Lightsail_20161128.DeleteDomainEntry'] as const
}

export function getXAmzTargetLightsail20161128DeleteInstanceKey() {
  return ['#X-Amz-Target=Lightsail_20161128.DeleteInstance'] as const
}

export function getXAmzTargetLightsail20161128DeleteInstanceSnapshotKey() {
  return ['#X-Amz-Target=Lightsail_20161128.DeleteInstanceSnapshot'] as const
}

export function getXAmzTargetLightsail20161128DeleteKeyPairKey() {
  return ['#X-Amz-Target=Lightsail_20161128.DeleteKeyPair'] as const
}

export function getXAmzTargetLightsail20161128DeleteKnownHostKeysKey() {
  return ['#X-Amz-Target=Lightsail_20161128.DeleteKnownHostKeys'] as const
}

export function getXAmzTargetLightsail20161128DeleteLoadBalancerKey() {
  return ['#X-Amz-Target=Lightsail_20161128.DeleteLoadBalancer'] as const
}

export function getXAmzTargetLightsail20161128DeleteLoadBalancerTlsCertificateKey() {
  return ['#X-Amz-Target=Lightsail_20161128.DeleteLoadBalancerTlsCertificate'] as const
}

export function getXAmzTargetLightsail20161128DeleteRelationalDatabaseKey() {
  return ['#X-Amz-Target=Lightsail_20161128.DeleteRelationalDatabase'] as const
}

export function getXAmzTargetLightsail20161128DeleteRelationalDatabaseSnapshotKey() {
  return ['#X-Amz-Target=Lightsail_20161128.DeleteRelationalDatabaseSnapshot'] as const
}

export function getXAmzTargetLightsail20161128DetachCertificateFromDistributionKey() {
  return ['#X-Amz-Target=Lightsail_20161128.DetachCertificateFromDistribution'] as const
}

export function getXAmzTargetLightsail20161128DetachDiskKey() {
  return ['#X-Amz-Target=Lightsail_20161128.DetachDisk'] as const
}

export function getXAmzTargetLightsail20161128DetachInstancesFromLoadBalancerKey() {
  return ['#X-Amz-Target=Lightsail_20161128.DetachInstancesFromLoadBalancer'] as const
}

export function getXAmzTargetLightsail20161128DetachStaticIpKey() {
  return ['#X-Amz-Target=Lightsail_20161128.DetachStaticIp'] as const
}

export function getXAmzTargetLightsail20161128DisableAddOnKey() {
  return ['#X-Amz-Target=Lightsail_20161128.DisableAddOn'] as const
}

export function getXAmzTargetLightsail20161128DownloadDefaultKeyPairKey() {
  return ['#X-Amz-Target=Lightsail_20161128.DownloadDefaultKeyPair'] as const
}

export function getXAmzTargetLightsail20161128EnableAddOnKey() {
  return ['#X-Amz-Target=Lightsail_20161128.EnableAddOn'] as const
}

export function getXAmzTargetLightsail20161128ExportSnapshotKey() {
  return ['#X-Amz-Target=Lightsail_20161128.ExportSnapshot'] as const
}

export function getXAmzTargetLightsail20161128GetActiveNamesKey() {
  return ['#X-Amz-Target=Lightsail_20161128.GetActiveNames'] as const
}

export function getXAmzTargetLightsail20161128GetAlarmsKey() {
  return ['#X-Amz-Target=Lightsail_20161128.GetAlarms'] as const
}

export function getXAmzTargetLightsail20161128GetAutoSnapshotsKey() {
  return ['#X-Amz-Target=Lightsail_20161128.GetAutoSnapshots'] as const
}

export function getXAmzTargetLightsail20161128GetBlueprintsKey() {
  return ['#X-Amz-Target=Lightsail_20161128.GetBlueprints'] as const
}

export function getXAmzTargetLightsail20161128GetBucketAccessKeysKey() {
  return ['#X-Amz-Target=Lightsail_20161128.GetBucketAccessKeys'] as const
}

export function getXAmzTargetLightsail20161128GetBucketBundlesKey() {
  return ['#X-Amz-Target=Lightsail_20161128.GetBucketBundles'] as const
}

export function getXAmzTargetLightsail20161128GetBucketMetricDataKey() {
  return ['#X-Amz-Target=Lightsail_20161128.GetBucketMetricData'] as const
}

export function getXAmzTargetLightsail20161128GetBucketsKey() {
  return ['#X-Amz-Target=Lightsail_20161128.GetBuckets'] as const
}

export function getXAmzTargetLightsail20161128GetBundlesKey() {
  return ['#X-Amz-Target=Lightsail_20161128.GetBundles'] as const
}

export function getXAmzTargetLightsail20161128GetCertificatesKey() {
  return ['#X-Amz-Target=Lightsail_20161128.GetCertificates'] as const
}

export function getXAmzTargetLightsail20161128GetCloudFormationStackRecordsKey() {
  return ['#X-Amz-Target=Lightsail_20161128.GetCloudFormationStackRecords'] as const
}

export function getXAmzTargetLightsail20161128GetContactMethodsKey() {
  return ['#X-Amz-Target=Lightsail_20161128.GetContactMethods'] as const
}

export function getXAmzTargetLightsail20161128GetContainerAPIMetadataKey() {
  return ['#X-Amz-Target=Lightsail_20161128.GetContainerAPIMetadata'] as const
}

export function getXAmzTargetLightsail20161128GetContainerImagesKey() {
  return ['#X-Amz-Target=Lightsail_20161128.GetContainerImages'] as const
}

export function getXAmzTargetLightsail20161128GetContainerLogKey() {
  return ['#X-Amz-Target=Lightsail_20161128.GetContainerLog'] as const
}

export function getXAmzTargetLightsail20161128GetContainerServiceDeploymentsKey() {
  return ['#X-Amz-Target=Lightsail_20161128.GetContainerServiceDeployments'] as const
}

export function getXAmzTargetLightsail20161128GetContainerServiceMetricDataKey() {
  return ['#X-Amz-Target=Lightsail_20161128.GetContainerServiceMetricData'] as const
}

export function getXAmzTargetLightsail20161128GetContainerServicePowersKey() {
  return ['#X-Amz-Target=Lightsail_20161128.GetContainerServicePowers'] as const
}

export function getXAmzTargetLightsail20161128GetContainerServicesKey() {
  return ['#X-Amz-Target=Lightsail_20161128.GetContainerServices'] as const
}

export function getXAmzTargetLightsail20161128GetCostEstimateKey() {
  return ['#X-Amz-Target=Lightsail_20161128.GetCostEstimate'] as const
}

export function getXAmzTargetLightsail20161128GetDiskKey() {
  return ['#X-Amz-Target=Lightsail_20161128.GetDisk'] as const
}

export function getXAmzTargetLightsail20161128GetDiskSnapshotKey() {
  return ['#X-Amz-Target=Lightsail_20161128.GetDiskSnapshot'] as const
}

export function getXAmzTargetLightsail20161128GetDiskSnapshotsKey() {
  return ['#X-Amz-Target=Lightsail_20161128.GetDiskSnapshots'] as const
}

export function getXAmzTargetLightsail20161128GetDisksKey() {
  return ['#X-Amz-Target=Lightsail_20161128.GetDisks'] as const
}

export function getXAmzTargetLightsail20161128GetDistributionBundlesKey() {
  return ['#X-Amz-Target=Lightsail_20161128.GetDistributionBundles'] as const
}

export function getXAmzTargetLightsail20161128GetDistributionLatestCacheResetKey() {
  return ['#X-Amz-Target=Lightsail_20161128.GetDistributionLatestCacheReset'] as const
}

export function getXAmzTargetLightsail20161128GetDistributionMetricDataKey() {
  return ['#X-Amz-Target=Lightsail_20161128.GetDistributionMetricData'] as const
}

export function getXAmzTargetLightsail20161128GetDistributionsKey() {
  return ['#X-Amz-Target=Lightsail_20161128.GetDistributions'] as const
}

export function getXAmzTargetLightsail20161128GetDomainKey() {
  return ['#X-Amz-Target=Lightsail_20161128.GetDomain'] as const
}

export function getXAmzTargetLightsail20161128GetDomainsKey() {
  return ['#X-Amz-Target=Lightsail_20161128.GetDomains'] as const
}

export function getXAmzTargetLightsail20161128GetExportSnapshotRecordsKey() {
  return ['#X-Amz-Target=Lightsail_20161128.GetExportSnapshotRecords'] as const
}

export function getXAmzTargetLightsail20161128GetInstanceKey() {
  return ['#X-Amz-Target=Lightsail_20161128.GetInstance'] as const
}

export function getXAmzTargetLightsail20161128GetInstanceAccessDetailsKey() {
  return ['#X-Amz-Target=Lightsail_20161128.GetInstanceAccessDetails'] as const
}

export function getXAmzTargetLightsail20161128GetInstanceMetricDataKey() {
  return ['#X-Amz-Target=Lightsail_20161128.GetInstanceMetricData'] as const
}

export function getXAmzTargetLightsail20161128GetInstancePortStatesKey() {
  return ['#X-Amz-Target=Lightsail_20161128.GetInstancePortStates'] as const
}

export function getXAmzTargetLightsail20161128GetInstanceSnapshotKey() {
  return ['#X-Amz-Target=Lightsail_20161128.GetInstanceSnapshot'] as const
}

export function getXAmzTargetLightsail20161128GetInstanceSnapshotsKey() {
  return ['#X-Amz-Target=Lightsail_20161128.GetInstanceSnapshots'] as const
}

export function getXAmzTargetLightsail20161128GetInstanceStateKey() {
  return ['#X-Amz-Target=Lightsail_20161128.GetInstanceState'] as const
}

export function getXAmzTargetLightsail20161128GetInstancesKey() {
  return ['#X-Amz-Target=Lightsail_20161128.GetInstances'] as const
}

export function getXAmzTargetLightsail20161128GetKeyPairKey() {
  return ['#X-Amz-Target=Lightsail_20161128.GetKeyPair'] as const
}

export function getXAmzTargetLightsail20161128GetKeyPairsKey() {
  return ['#X-Amz-Target=Lightsail_20161128.GetKeyPairs'] as const
}

export function getXAmzTargetLightsail20161128GetLoadBalancerKey() {
  return ['#X-Amz-Target=Lightsail_20161128.GetLoadBalancer'] as const
}

export function getXAmzTargetLightsail20161128GetLoadBalancerMetricDataKey() {
  return ['#X-Amz-Target=Lightsail_20161128.GetLoadBalancerMetricData'] as const
}

export function getXAmzTargetLightsail20161128GetLoadBalancerTlsCertificatesKey() {
  return ['#X-Amz-Target=Lightsail_20161128.GetLoadBalancerTlsCertificates'] as const
}

export function getXAmzTargetLightsail20161128GetLoadBalancerTlsPoliciesKey() {
  return ['#X-Amz-Target=Lightsail_20161128.GetLoadBalancerTlsPolicies'] as const
}

export function getXAmzTargetLightsail20161128GetLoadBalancersKey() {
  return ['#X-Amz-Target=Lightsail_20161128.GetLoadBalancers'] as const
}

export function getXAmzTargetLightsail20161128GetOperationKey() {
  return ['#X-Amz-Target=Lightsail_20161128.GetOperation'] as const
}

export function getXAmzTargetLightsail20161128GetOperationsKey() {
  return ['#X-Amz-Target=Lightsail_20161128.GetOperations'] as const
}

export function getXAmzTargetLightsail20161128GetOperationsForResourceKey() {
  return ['#X-Amz-Target=Lightsail_20161128.GetOperationsForResource'] as const
}

export function getXAmzTargetLightsail20161128GetRegionsKey() {
  return ['#X-Amz-Target=Lightsail_20161128.GetRegions'] as const
}

export function getXAmzTargetLightsail20161128GetRelationalDatabaseKey() {
  return ['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabase'] as const
}

export function getXAmzTargetLightsail20161128GetRelationalDatabaseBlueprintsKey() {
  return ['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseBlueprints'] as const
}

export function getXAmzTargetLightsail20161128GetRelationalDatabaseBundlesKey() {
  return ['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseBundles'] as const
}

export function getXAmzTargetLightsail20161128GetRelationalDatabaseEventsKey() {
  return ['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseEvents'] as const
}

export function getXAmzTargetLightsail20161128GetRelationalDatabaseLogEventsKey() {
  return ['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseLogEvents'] as const
}

export function getXAmzTargetLightsail20161128GetRelationalDatabaseLogStreamsKey() {
  return ['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseLogStreams'] as const
}

export function getXAmzTargetLightsail20161128GetRelationalDatabaseMasterUserPasswordKey() {
  return ['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseMasterUserPassword'] as const
}

export function getXAmzTargetLightsail20161128GetRelationalDatabaseMetricDataKey() {
  return ['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseMetricData'] as const
}

export function getXAmzTargetLightsail20161128GetRelationalDatabaseParametersKey() {
  return ['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseParameters'] as const
}

export function getXAmzTargetLightsail20161128GetRelationalDatabaseSnapshotKey() {
  return ['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseSnapshot'] as const
}

export function getXAmzTargetLightsail20161128GetRelationalDatabaseSnapshotsKey() {
  return ['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseSnapshots'] as const
}

export function getXAmzTargetLightsail20161128GetRelationalDatabasesKey() {
  return ['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabases'] as const
}

export function getXAmzTargetLightsail20161128GetStaticIpKey() {
  return ['#X-Amz-Target=Lightsail_20161128.GetStaticIp'] as const
}

export function getXAmzTargetLightsail20161128GetStaticIpsKey() {
  return ['#X-Amz-Target=Lightsail_20161128.GetStaticIps'] as const
}

export function getXAmzTargetLightsail20161128ImportKeyPairKey() {
  return ['#X-Amz-Target=Lightsail_20161128.ImportKeyPair'] as const
}

export function getXAmzTargetLightsail20161128IsVpcPeeredKey() {
  return ['#X-Amz-Target=Lightsail_20161128.IsVpcPeered'] as const
}

export function getXAmzTargetLightsail20161128OpenInstancePublicPortsKey() {
  return ['#X-Amz-Target=Lightsail_20161128.OpenInstancePublicPorts'] as const
}

export function getXAmzTargetLightsail20161128PeerVpcKey() {
  return ['#X-Amz-Target=Lightsail_20161128.PeerVpc'] as const
}

export function getXAmzTargetLightsail20161128PutAlarmKey() {
  return ['#X-Amz-Target=Lightsail_20161128.PutAlarm'] as const
}

export function getXAmzTargetLightsail20161128PutInstancePublicPortsKey() {
  return ['#X-Amz-Target=Lightsail_20161128.PutInstancePublicPorts'] as const
}

export function getXAmzTargetLightsail20161128RebootInstanceKey() {
  return ['#X-Amz-Target=Lightsail_20161128.RebootInstance'] as const
}

export function getXAmzTargetLightsail20161128RebootRelationalDatabaseKey() {
  return ['#X-Amz-Target=Lightsail_20161128.RebootRelationalDatabase'] as const
}

export function getXAmzTargetLightsail20161128RegisterContainerImageKey() {
  return ['#X-Amz-Target=Lightsail_20161128.RegisterContainerImage'] as const
}

export function getXAmzTargetLightsail20161128ReleaseStaticIpKey() {
  return ['#X-Amz-Target=Lightsail_20161128.ReleaseStaticIp'] as const
}

export function getXAmzTargetLightsail20161128ResetDistributionCacheKey() {
  return ['#X-Amz-Target=Lightsail_20161128.ResetDistributionCache'] as const
}

export function getXAmzTargetLightsail20161128SendContactMethodVerificationKey() {
  return ['#X-Amz-Target=Lightsail_20161128.SendContactMethodVerification'] as const
}

export function getXAmzTargetLightsail20161128SetIpAddressTypeKey() {
  return ['#X-Amz-Target=Lightsail_20161128.SetIpAddressType'] as const
}

export function getXAmzTargetLightsail20161128SetResourceAccessForBucketKey() {
  return ['#X-Amz-Target=Lightsail_20161128.SetResourceAccessForBucket'] as const
}

export function getXAmzTargetLightsail20161128StartGUISessionKey() {
  return ['#X-Amz-Target=Lightsail_20161128.StartGUISession'] as const
}

export function getXAmzTargetLightsail20161128StartInstanceKey() {
  return ['#X-Amz-Target=Lightsail_20161128.StartInstance'] as const
}

export function getXAmzTargetLightsail20161128StartRelationalDatabaseKey() {
  return ['#X-Amz-Target=Lightsail_20161128.StartRelationalDatabase'] as const
}

export function getXAmzTargetLightsail20161128StopGUISessionKey() {
  return ['#X-Amz-Target=Lightsail_20161128.StopGUISession'] as const
}

export function getXAmzTargetLightsail20161128StopInstanceKey() {
  return ['#X-Amz-Target=Lightsail_20161128.StopInstance'] as const
}

export function getXAmzTargetLightsail20161128StopRelationalDatabaseKey() {
  return ['#X-Amz-Target=Lightsail_20161128.StopRelationalDatabase'] as const
}

export function getXAmzTargetLightsail20161128TagResourceKey() {
  return ['#X-Amz-Target=Lightsail_20161128.TagResource'] as const
}

export function getXAmzTargetLightsail20161128TestAlarmKey() {
  return ['#X-Amz-Target=Lightsail_20161128.TestAlarm'] as const
}

export function getXAmzTargetLightsail20161128UnpeerVpcKey() {
  return ['#X-Amz-Target=Lightsail_20161128.UnpeerVpc'] as const
}

export function getXAmzTargetLightsail20161128UntagResourceKey() {
  return ['#X-Amz-Target=Lightsail_20161128.UntagResource'] as const
}

export function getXAmzTargetLightsail20161128UpdateBucketKey() {
  return ['#X-Amz-Target=Lightsail_20161128.UpdateBucket'] as const
}

export function getXAmzTargetLightsail20161128UpdateBucketBundleKey() {
  return ['#X-Amz-Target=Lightsail_20161128.UpdateBucketBundle'] as const
}

export function getXAmzTargetLightsail20161128UpdateContainerServiceKey() {
  return ['#X-Amz-Target=Lightsail_20161128.UpdateContainerService'] as const
}

export function getXAmzTargetLightsail20161128UpdateDistributionKey() {
  return ['#X-Amz-Target=Lightsail_20161128.UpdateDistribution'] as const
}

export function getXAmzTargetLightsail20161128UpdateDistributionBundleKey() {
  return ['#X-Amz-Target=Lightsail_20161128.UpdateDistributionBundle'] as const
}

export function getXAmzTargetLightsail20161128UpdateDomainEntryKey() {
  return ['#X-Amz-Target=Lightsail_20161128.UpdateDomainEntry'] as const
}

export function getXAmzTargetLightsail20161128UpdateInstanceMetadataOptionsKey() {
  return ['#X-Amz-Target=Lightsail_20161128.UpdateInstanceMetadataOptions'] as const
}

export function getXAmzTargetLightsail20161128UpdateLoadBalancerAttributeKey() {
  return ['#X-Amz-Target=Lightsail_20161128.UpdateLoadBalancerAttribute'] as const
}

export function getXAmzTargetLightsail20161128UpdateRelationalDatabaseKey() {
  return ['#X-Amz-Target=Lightsail_20161128.UpdateRelationalDatabase'] as const
}

export function getXAmzTargetLightsail20161128UpdateRelationalDatabaseParametersKey() {
  return ['#X-Amz-Target=Lightsail_20161128.UpdateRelationalDatabaseParameters'] as const
}

export function getPostXAmzTargetLightsail20161128AllocateStaticIpMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.AllocateStaticIp',
    '/#X-Amz-Target=Lightsail_20161128.AllocateStaticIp',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128AllocateStaticIpMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.AllocateStaticIp']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.AllocateStaticIp']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.AllocateStaticIp']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.AllocateStaticIp']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128AllocateStaticIpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.AllocateStaticIp'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128AllocateStaticIp<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.AllocateStaticIp']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.AllocateStaticIp']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.AllocateStaticIp']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.AllocateStaticIp']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128AllocateStaticIpMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128AttachCertificateToDistributionMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.AttachCertificateToDistribution',
    '/#X-Amz-Target=Lightsail_20161128.AttachCertificateToDistribution',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128AttachCertificateToDistributionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.AttachCertificateToDistribution']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Lightsail_20161128.AttachCertificateToDistribution']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.AttachCertificateToDistribution']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.AttachCertificateToDistribution']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128AttachCertificateToDistributionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.AttachCertificateToDistribution'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128AttachCertificateToDistribution<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.AttachCertificateToDistribution']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.AttachCertificateToDistribution']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.AttachCertificateToDistribution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.AttachCertificateToDistribution']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetLightsail20161128AttachCertificateToDistributionMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128AttachDiskMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.AttachDisk',
    '/#X-Amz-Target=Lightsail_20161128.AttachDisk',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128AttachDiskMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.AttachDisk']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.AttachDisk']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Lightsail_20161128.AttachDisk']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Lightsail_20161128.AttachDisk']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128AttachDiskMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Lightsail_20161128.AttachDisk'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128AttachDisk<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.AttachDisk']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.AttachDisk']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.AttachDisk']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.AttachDisk']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128AttachDiskMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128AttachInstancesToLoadBalancerMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.AttachInstancesToLoadBalancer',
    '/#X-Amz-Target=Lightsail_20161128.AttachInstancesToLoadBalancer',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128AttachInstancesToLoadBalancerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.AttachInstancesToLoadBalancer']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Lightsail_20161128.AttachInstancesToLoadBalancer']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.AttachInstancesToLoadBalancer']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.AttachInstancesToLoadBalancer']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128AttachInstancesToLoadBalancerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.AttachInstancesToLoadBalancer'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128AttachInstancesToLoadBalancer<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.AttachInstancesToLoadBalancer']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.AttachInstancesToLoadBalancer']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.AttachInstancesToLoadBalancer']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.AttachInstancesToLoadBalancer']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetLightsail20161128AttachInstancesToLoadBalancerMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128AttachLoadBalancerTlsCertificateMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.AttachLoadBalancerTlsCertificate',
    '/#X-Amz-Target=Lightsail_20161128.AttachLoadBalancerTlsCertificate',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128AttachLoadBalancerTlsCertificateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.AttachLoadBalancerTlsCertificate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Lightsail_20161128.AttachLoadBalancerTlsCertificate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.AttachLoadBalancerTlsCertificate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.AttachLoadBalancerTlsCertificate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128AttachLoadBalancerTlsCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.AttachLoadBalancerTlsCertificate'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128AttachLoadBalancerTlsCertificate<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.AttachLoadBalancerTlsCertificate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.AttachLoadBalancerTlsCertificate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.AttachLoadBalancerTlsCertificate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.AttachLoadBalancerTlsCertificate']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetLightsail20161128AttachLoadBalancerTlsCertificateMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128AttachStaticIpMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.AttachStaticIp',
    '/#X-Amz-Target=Lightsail_20161128.AttachStaticIp',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128AttachStaticIpMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.AttachStaticIp']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.AttachStaticIp']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.AttachStaticIp']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.AttachStaticIp']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128AttachStaticIpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Lightsail_20161128.AttachStaticIp'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128AttachStaticIp<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.AttachStaticIp']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.AttachStaticIp']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.AttachStaticIp']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.AttachStaticIp']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128AttachStaticIpMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128CloseInstancePublicPortsMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.CloseInstancePublicPorts',
    '/#X-Amz-Target=Lightsail_20161128.CloseInstancePublicPorts',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128CloseInstancePublicPortsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.CloseInstancePublicPorts']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Lightsail_20161128.CloseInstancePublicPorts']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.CloseInstancePublicPorts']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.CloseInstancePublicPorts']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128CloseInstancePublicPortsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.CloseInstancePublicPorts'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128CloseInstancePublicPorts<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.CloseInstancePublicPorts']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.CloseInstancePublicPorts']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.CloseInstancePublicPorts']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.CloseInstancePublicPorts']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetLightsail20161128CloseInstancePublicPortsMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128CopySnapshotMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.CopySnapshot',
    '/#X-Amz-Target=Lightsail_20161128.CopySnapshot',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128CopySnapshotMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.CopySnapshot']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.CopySnapshot']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Lightsail_20161128.CopySnapshot']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.CopySnapshot']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128CopySnapshotMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Lightsail_20161128.CopySnapshot'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128CopySnapshot<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.CopySnapshot']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.CopySnapshot']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.CopySnapshot']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.CopySnapshot']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128CopySnapshotMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128CreateBucketMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.CreateBucket',
    '/#X-Amz-Target=Lightsail_20161128.CreateBucket',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128CreateBucketMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.CreateBucket']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.CreateBucket']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Lightsail_20161128.CreateBucket']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateBucket']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128CreateBucketMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Lightsail_20161128.CreateBucket'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128CreateBucket<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.CreateBucket']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.CreateBucket']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateBucket']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateBucket']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128CreateBucketMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128CreateBucketAccessKeyMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.CreateBucketAccessKey',
    '/#X-Amz-Target=Lightsail_20161128.CreateBucketAccessKey',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128CreateBucketAccessKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.CreateBucketAccessKey']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateBucketAccessKey']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateBucketAccessKey']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateBucketAccessKey']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128CreateBucketAccessKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.CreateBucketAccessKey'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128CreateBucketAccessKey<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.CreateBucketAccessKey']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateBucketAccessKey']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateBucketAccessKey']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateBucketAccessKey']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128CreateBucketAccessKeyMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128CreateCertificateMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.CreateCertificate',
    '/#X-Amz-Target=Lightsail_20161128.CreateCertificate',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128CreateCertificateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.CreateCertificate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.CreateCertificate']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateCertificate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateCertificate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128CreateCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.CreateCertificate'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128CreateCertificate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.CreateCertificate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateCertificate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateCertificate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateCertificate']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128CreateCertificateMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128CreateCloudFormationStackMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.CreateCloudFormationStack',
    '/#X-Amz-Target=Lightsail_20161128.CreateCloudFormationStack',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128CreateCloudFormationStackMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateCloudFormationStack']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateCloudFormationStack']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateCloudFormationStack']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateCloudFormationStack']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128CreateCloudFormationStackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.CreateCloudFormationStack'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128CreateCloudFormationStack<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateCloudFormationStack']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateCloudFormationStack']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateCloudFormationStack']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateCloudFormationStack']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetLightsail20161128CreateCloudFormationStackMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128CreateContactMethodMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.CreateContactMethod',
    '/#X-Amz-Target=Lightsail_20161128.CreateContactMethod',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128CreateContactMethodMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.CreateContactMethod']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.CreateContactMethod']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateContactMethod']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateContactMethod']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128CreateContactMethodMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.CreateContactMethod'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128CreateContactMethod<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.CreateContactMethod']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateContactMethod']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateContactMethod']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateContactMethod']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128CreateContactMethodMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128CreateContainerServiceMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.CreateContainerService',
    '/#X-Amz-Target=Lightsail_20161128.CreateContainerService',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128CreateContainerServiceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.CreateContainerService']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateContainerService']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateContainerService']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateContainerService']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128CreateContainerServiceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.CreateContainerService'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128CreateContainerService<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.CreateContainerService']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateContainerService']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateContainerService']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateContainerService']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetLightsail20161128CreateContainerServiceMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128CreateContainerServiceDeploymentMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.CreateContainerServiceDeployment',
    '/#X-Amz-Target=Lightsail_20161128.CreateContainerServiceDeployment',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128CreateContainerServiceDeploymentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateContainerServiceDeployment']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateContainerServiceDeployment']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateContainerServiceDeployment']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateContainerServiceDeployment']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128CreateContainerServiceDeploymentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.CreateContainerServiceDeployment'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128CreateContainerServiceDeployment<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateContainerServiceDeployment']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateContainerServiceDeployment']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateContainerServiceDeployment']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateContainerServiceDeployment']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetLightsail20161128CreateContainerServiceDeploymentMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128CreateContainerServiceRegistryLoginMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.CreateContainerServiceRegistryLogin',
    '/#X-Amz-Target=Lightsail_20161128.CreateContainerServiceRegistryLogin',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128CreateContainerServiceRegistryLoginMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateContainerServiceRegistryLogin']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateContainerServiceRegistryLogin']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateContainerServiceRegistryLogin']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateContainerServiceRegistryLogin']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128CreateContainerServiceRegistryLoginMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.CreateContainerServiceRegistryLogin'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128CreateContainerServiceRegistryLogin<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateContainerServiceRegistryLogin']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateContainerServiceRegistryLogin']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateContainerServiceRegistryLogin']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateContainerServiceRegistryLogin']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetLightsail20161128CreateContainerServiceRegistryLoginMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128CreateDiskMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.CreateDisk',
    '/#X-Amz-Target=Lightsail_20161128.CreateDisk',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128CreateDiskMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.CreateDisk']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.CreateDisk']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Lightsail_20161128.CreateDisk']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Lightsail_20161128.CreateDisk']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128CreateDiskMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Lightsail_20161128.CreateDisk'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128CreateDisk<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.CreateDisk']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.CreateDisk']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateDisk']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateDisk']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128CreateDiskMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128CreateDiskFromSnapshotMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.CreateDiskFromSnapshot',
    '/#X-Amz-Target=Lightsail_20161128.CreateDiskFromSnapshot',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128CreateDiskFromSnapshotMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.CreateDiskFromSnapshot']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateDiskFromSnapshot']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateDiskFromSnapshot']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateDiskFromSnapshot']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128CreateDiskFromSnapshotMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.CreateDiskFromSnapshot'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128CreateDiskFromSnapshot<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.CreateDiskFromSnapshot']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateDiskFromSnapshot']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateDiskFromSnapshot']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateDiskFromSnapshot']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetLightsail20161128CreateDiskFromSnapshotMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128CreateDiskSnapshotMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.CreateDiskSnapshot',
    '/#X-Amz-Target=Lightsail_20161128.CreateDiskSnapshot',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128CreateDiskSnapshotMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.CreateDiskSnapshot']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.CreateDiskSnapshot']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateDiskSnapshot']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateDiskSnapshot']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128CreateDiskSnapshotMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.CreateDiskSnapshot'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128CreateDiskSnapshot<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.CreateDiskSnapshot']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateDiskSnapshot']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateDiskSnapshot']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateDiskSnapshot']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128CreateDiskSnapshotMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128CreateDistributionMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.CreateDistribution',
    '/#X-Amz-Target=Lightsail_20161128.CreateDistribution',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128CreateDistributionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.CreateDistribution']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.CreateDistribution']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateDistribution']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateDistribution']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128CreateDistributionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.CreateDistribution'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128CreateDistribution<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.CreateDistribution']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateDistribution']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateDistribution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateDistribution']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128CreateDistributionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128CreateDomainMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.CreateDomain',
    '/#X-Amz-Target=Lightsail_20161128.CreateDomain',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128CreateDomainMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.CreateDomain']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.CreateDomain']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Lightsail_20161128.CreateDomain']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateDomain']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128CreateDomainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Lightsail_20161128.CreateDomain'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128CreateDomain<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.CreateDomain']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.CreateDomain']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateDomain']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateDomain']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128CreateDomainMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128CreateDomainEntryMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.CreateDomainEntry',
    '/#X-Amz-Target=Lightsail_20161128.CreateDomainEntry',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128CreateDomainEntryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.CreateDomainEntry']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.CreateDomainEntry']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateDomainEntry']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateDomainEntry']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128CreateDomainEntryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.CreateDomainEntry'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128CreateDomainEntry<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.CreateDomainEntry']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateDomainEntry']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateDomainEntry']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateDomainEntry']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128CreateDomainEntryMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128CreateGUISessionAccessDetailsMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.CreateGUISessionAccessDetails',
    '/#X-Amz-Target=Lightsail_20161128.CreateGUISessionAccessDetails',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128CreateGUISessionAccessDetailsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateGUISessionAccessDetails']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateGUISessionAccessDetails']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateGUISessionAccessDetails']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateGUISessionAccessDetails']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128CreateGUISessionAccessDetailsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.CreateGUISessionAccessDetails'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128CreateGUISessionAccessDetails<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateGUISessionAccessDetails']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateGUISessionAccessDetails']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateGUISessionAccessDetails']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateGUISessionAccessDetails']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetLightsail20161128CreateGUISessionAccessDetailsMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128CreateInstanceSnapshotMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.CreateInstanceSnapshot',
    '/#X-Amz-Target=Lightsail_20161128.CreateInstanceSnapshot',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128CreateInstanceSnapshotMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.CreateInstanceSnapshot']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateInstanceSnapshot']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateInstanceSnapshot']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateInstanceSnapshot']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128CreateInstanceSnapshotMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.CreateInstanceSnapshot'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128CreateInstanceSnapshot<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.CreateInstanceSnapshot']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateInstanceSnapshot']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateInstanceSnapshot']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateInstanceSnapshot']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetLightsail20161128CreateInstanceSnapshotMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128CreateInstancesMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.CreateInstances',
    '/#X-Amz-Target=Lightsail_20161128.CreateInstances',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128CreateInstancesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.CreateInstances']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.CreateInstances']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateInstances']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateInstances']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128CreateInstancesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Lightsail_20161128.CreateInstances'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128CreateInstances<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.CreateInstances']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateInstances']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateInstances']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateInstances']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128CreateInstancesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128CreateInstancesFromSnapshotMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.CreateInstancesFromSnapshot',
    '/#X-Amz-Target=Lightsail_20161128.CreateInstancesFromSnapshot',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128CreateInstancesFromSnapshotMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateInstancesFromSnapshot']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateInstancesFromSnapshot']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateInstancesFromSnapshot']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateInstancesFromSnapshot']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128CreateInstancesFromSnapshotMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.CreateInstancesFromSnapshot'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128CreateInstancesFromSnapshot<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateInstancesFromSnapshot']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateInstancesFromSnapshot']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateInstancesFromSnapshot']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateInstancesFromSnapshot']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetLightsail20161128CreateInstancesFromSnapshotMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128CreateKeyPairMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.CreateKeyPair',
    '/#X-Amz-Target=Lightsail_20161128.CreateKeyPair',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128CreateKeyPairMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.CreateKeyPair']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.CreateKeyPair']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Lightsail_20161128.CreateKeyPair']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateKeyPair']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128CreateKeyPairMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Lightsail_20161128.CreateKeyPair'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128CreateKeyPair<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.CreateKeyPair']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.CreateKeyPair']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateKeyPair']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateKeyPair']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128CreateKeyPairMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128CreateLoadBalancerMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.CreateLoadBalancer',
    '/#X-Amz-Target=Lightsail_20161128.CreateLoadBalancer',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128CreateLoadBalancerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.CreateLoadBalancer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.CreateLoadBalancer']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateLoadBalancer']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateLoadBalancer']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128CreateLoadBalancerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.CreateLoadBalancer'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128CreateLoadBalancer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.CreateLoadBalancer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateLoadBalancer']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateLoadBalancer']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateLoadBalancer']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128CreateLoadBalancerMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128CreateLoadBalancerTlsCertificateMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.CreateLoadBalancerTlsCertificate',
    '/#X-Amz-Target=Lightsail_20161128.CreateLoadBalancerTlsCertificate',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128CreateLoadBalancerTlsCertificateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateLoadBalancerTlsCertificate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateLoadBalancerTlsCertificate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateLoadBalancerTlsCertificate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateLoadBalancerTlsCertificate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128CreateLoadBalancerTlsCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.CreateLoadBalancerTlsCertificate'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128CreateLoadBalancerTlsCertificate<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateLoadBalancerTlsCertificate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateLoadBalancerTlsCertificate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateLoadBalancerTlsCertificate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateLoadBalancerTlsCertificate']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetLightsail20161128CreateLoadBalancerTlsCertificateMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128CreateRelationalDatabaseMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.CreateRelationalDatabase',
    '/#X-Amz-Target=Lightsail_20161128.CreateRelationalDatabase',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128CreateRelationalDatabaseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateRelationalDatabase']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateRelationalDatabase']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateRelationalDatabase']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateRelationalDatabase']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128CreateRelationalDatabaseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.CreateRelationalDatabase'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128CreateRelationalDatabase<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateRelationalDatabase']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateRelationalDatabase']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateRelationalDatabase']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateRelationalDatabase']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetLightsail20161128CreateRelationalDatabaseMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128CreateRelationalDatabaseFromSnapshotMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.CreateRelationalDatabaseFromSnapshot',
    '/#X-Amz-Target=Lightsail_20161128.CreateRelationalDatabaseFromSnapshot',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128CreateRelationalDatabaseFromSnapshotMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateRelationalDatabaseFromSnapshot']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateRelationalDatabaseFromSnapshot']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateRelationalDatabaseFromSnapshot']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateRelationalDatabaseFromSnapshot']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetLightsail20161128CreateRelationalDatabaseFromSnapshotMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.CreateRelationalDatabaseFromSnapshot'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128CreateRelationalDatabaseFromSnapshot<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateRelationalDatabaseFromSnapshot']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateRelationalDatabaseFromSnapshot']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateRelationalDatabaseFromSnapshot']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateRelationalDatabaseFromSnapshot']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetLightsail20161128CreateRelationalDatabaseFromSnapshotMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128CreateRelationalDatabaseSnapshotMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.CreateRelationalDatabaseSnapshot',
    '/#X-Amz-Target=Lightsail_20161128.CreateRelationalDatabaseSnapshot',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128CreateRelationalDatabaseSnapshotMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateRelationalDatabaseSnapshot']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateRelationalDatabaseSnapshot']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateRelationalDatabaseSnapshot']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateRelationalDatabaseSnapshot']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128CreateRelationalDatabaseSnapshotMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.CreateRelationalDatabaseSnapshot'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128CreateRelationalDatabaseSnapshot<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateRelationalDatabaseSnapshot']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateRelationalDatabaseSnapshot']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateRelationalDatabaseSnapshot']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.CreateRelationalDatabaseSnapshot']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetLightsail20161128CreateRelationalDatabaseSnapshotMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128DeleteAlarmMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.DeleteAlarm',
    '/#X-Amz-Target=Lightsail_20161128.DeleteAlarm',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128DeleteAlarmMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteAlarm']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteAlarm']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteAlarm']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteAlarm']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128DeleteAlarmMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Lightsail_20161128.DeleteAlarm'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128DeleteAlarm<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteAlarm']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteAlarm']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteAlarm']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteAlarm']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128DeleteAlarmMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128DeleteAutoSnapshotMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.DeleteAutoSnapshot',
    '/#X-Amz-Target=Lightsail_20161128.DeleteAutoSnapshot',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128DeleteAutoSnapshotMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteAutoSnapshot']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteAutoSnapshot']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteAutoSnapshot']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteAutoSnapshot']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128DeleteAutoSnapshotMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.DeleteAutoSnapshot'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128DeleteAutoSnapshot<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteAutoSnapshot']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteAutoSnapshot']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteAutoSnapshot']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteAutoSnapshot']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128DeleteAutoSnapshotMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128DeleteBucketMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.DeleteBucket',
    '/#X-Amz-Target=Lightsail_20161128.DeleteBucket',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128DeleteBucketMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteBucket']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteBucket']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteBucket']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteBucket']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128DeleteBucketMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Lightsail_20161128.DeleteBucket'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128DeleteBucket<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteBucket']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteBucket']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteBucket']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteBucket']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128DeleteBucketMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128DeleteBucketAccessKeyMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.DeleteBucketAccessKey',
    '/#X-Amz-Target=Lightsail_20161128.DeleteBucketAccessKey',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128DeleteBucketAccessKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteBucketAccessKey']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteBucketAccessKey']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteBucketAccessKey']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteBucketAccessKey']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128DeleteBucketAccessKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.DeleteBucketAccessKey'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128DeleteBucketAccessKey<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteBucketAccessKey']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteBucketAccessKey']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteBucketAccessKey']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteBucketAccessKey']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128DeleteBucketAccessKeyMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128DeleteCertificateMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.DeleteCertificate',
    '/#X-Amz-Target=Lightsail_20161128.DeleteCertificate',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128DeleteCertificateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteCertificate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteCertificate']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteCertificate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteCertificate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128DeleteCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.DeleteCertificate'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128DeleteCertificate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteCertificate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteCertificate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteCertificate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteCertificate']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128DeleteCertificateMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128DeleteContactMethodMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.DeleteContactMethod',
    '/#X-Amz-Target=Lightsail_20161128.DeleteContactMethod',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128DeleteContactMethodMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteContactMethod']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteContactMethod']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteContactMethod']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteContactMethod']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128DeleteContactMethodMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.DeleteContactMethod'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128DeleteContactMethod<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteContactMethod']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteContactMethod']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteContactMethod']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteContactMethod']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128DeleteContactMethodMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128DeleteContainerImageMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.DeleteContainerImage',
    '/#X-Amz-Target=Lightsail_20161128.DeleteContainerImage',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128DeleteContainerImageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteContainerImage']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteContainerImage']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteContainerImage']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteContainerImage']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128DeleteContainerImageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.DeleteContainerImage'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128DeleteContainerImage<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteContainerImage']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteContainerImage']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteContainerImage']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteContainerImage']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128DeleteContainerImageMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128DeleteContainerServiceMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.DeleteContainerService',
    '/#X-Amz-Target=Lightsail_20161128.DeleteContainerService',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128DeleteContainerServiceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteContainerService']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteContainerService']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteContainerService']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteContainerService']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128DeleteContainerServiceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.DeleteContainerService'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128DeleteContainerService<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteContainerService']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteContainerService']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteContainerService']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteContainerService']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetLightsail20161128DeleteContainerServiceMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128DeleteDiskMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.DeleteDisk',
    '/#X-Amz-Target=Lightsail_20161128.DeleteDisk',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128DeleteDiskMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteDisk']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteDisk']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteDisk']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteDisk']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128DeleteDiskMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Lightsail_20161128.DeleteDisk'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128DeleteDisk<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteDisk']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteDisk']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteDisk']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteDisk']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128DeleteDiskMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128DeleteDiskSnapshotMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.DeleteDiskSnapshot',
    '/#X-Amz-Target=Lightsail_20161128.DeleteDiskSnapshot',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128DeleteDiskSnapshotMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteDiskSnapshot']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteDiskSnapshot']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteDiskSnapshot']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteDiskSnapshot']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128DeleteDiskSnapshotMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.DeleteDiskSnapshot'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128DeleteDiskSnapshot<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteDiskSnapshot']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteDiskSnapshot']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteDiskSnapshot']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteDiskSnapshot']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128DeleteDiskSnapshotMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128DeleteDistributionMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.DeleteDistribution',
    '/#X-Amz-Target=Lightsail_20161128.DeleteDistribution',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128DeleteDistributionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteDistribution']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteDistribution']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteDistribution']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteDistribution']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128DeleteDistributionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.DeleteDistribution'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128DeleteDistribution<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteDistribution']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteDistribution']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteDistribution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteDistribution']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128DeleteDistributionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128DeleteDomainMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.DeleteDomain',
    '/#X-Amz-Target=Lightsail_20161128.DeleteDomain',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128DeleteDomainMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteDomain']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteDomain']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteDomain']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteDomain']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128DeleteDomainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Lightsail_20161128.DeleteDomain'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128DeleteDomain<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteDomain']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteDomain']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteDomain']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteDomain']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128DeleteDomainMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128DeleteDomainEntryMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.DeleteDomainEntry',
    '/#X-Amz-Target=Lightsail_20161128.DeleteDomainEntry',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128DeleteDomainEntryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteDomainEntry']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteDomainEntry']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteDomainEntry']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteDomainEntry']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128DeleteDomainEntryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.DeleteDomainEntry'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128DeleteDomainEntry<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteDomainEntry']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteDomainEntry']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteDomainEntry']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteDomainEntry']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128DeleteDomainEntryMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128DeleteInstanceMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.DeleteInstance',
    '/#X-Amz-Target=Lightsail_20161128.DeleteInstance',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128DeleteInstanceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteInstance']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteInstance']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteInstance']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteInstance']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128DeleteInstanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Lightsail_20161128.DeleteInstance'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128DeleteInstance<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteInstance']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteInstance']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteInstance']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteInstance']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128DeleteInstanceMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128DeleteInstanceSnapshotMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.DeleteInstanceSnapshot',
    '/#X-Amz-Target=Lightsail_20161128.DeleteInstanceSnapshot',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128DeleteInstanceSnapshotMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteInstanceSnapshot']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteInstanceSnapshot']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteInstanceSnapshot']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteInstanceSnapshot']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128DeleteInstanceSnapshotMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.DeleteInstanceSnapshot'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128DeleteInstanceSnapshot<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteInstanceSnapshot']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteInstanceSnapshot']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteInstanceSnapshot']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteInstanceSnapshot']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetLightsail20161128DeleteInstanceSnapshotMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128DeleteKeyPairMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.DeleteKeyPair',
    '/#X-Amz-Target=Lightsail_20161128.DeleteKeyPair',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128DeleteKeyPairMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteKeyPair']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteKeyPair']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteKeyPair']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteKeyPair']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128DeleteKeyPairMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Lightsail_20161128.DeleteKeyPair'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128DeleteKeyPair<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteKeyPair']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteKeyPair']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteKeyPair']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteKeyPair']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128DeleteKeyPairMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128DeleteKnownHostKeysMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.DeleteKnownHostKeys',
    '/#X-Amz-Target=Lightsail_20161128.DeleteKnownHostKeys',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128DeleteKnownHostKeysMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteKnownHostKeys']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteKnownHostKeys']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteKnownHostKeys']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteKnownHostKeys']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128DeleteKnownHostKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.DeleteKnownHostKeys'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128DeleteKnownHostKeys<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteKnownHostKeys']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteKnownHostKeys']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteKnownHostKeys']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteKnownHostKeys']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128DeleteKnownHostKeysMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128DeleteLoadBalancerMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.DeleteLoadBalancer',
    '/#X-Amz-Target=Lightsail_20161128.DeleteLoadBalancer',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128DeleteLoadBalancerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteLoadBalancer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteLoadBalancer']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteLoadBalancer']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteLoadBalancer']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128DeleteLoadBalancerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.DeleteLoadBalancer'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128DeleteLoadBalancer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteLoadBalancer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteLoadBalancer']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteLoadBalancer']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteLoadBalancer']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128DeleteLoadBalancerMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128DeleteLoadBalancerTlsCertificateMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.DeleteLoadBalancerTlsCertificate',
    '/#X-Amz-Target=Lightsail_20161128.DeleteLoadBalancerTlsCertificate',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128DeleteLoadBalancerTlsCertificateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteLoadBalancerTlsCertificate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteLoadBalancerTlsCertificate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteLoadBalancerTlsCertificate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteLoadBalancerTlsCertificate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128DeleteLoadBalancerTlsCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.DeleteLoadBalancerTlsCertificate'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128DeleteLoadBalancerTlsCertificate<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteLoadBalancerTlsCertificate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteLoadBalancerTlsCertificate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteLoadBalancerTlsCertificate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteLoadBalancerTlsCertificate']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetLightsail20161128DeleteLoadBalancerTlsCertificateMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128DeleteRelationalDatabaseMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.DeleteRelationalDatabase',
    '/#X-Amz-Target=Lightsail_20161128.DeleteRelationalDatabase',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128DeleteRelationalDatabaseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteRelationalDatabase']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteRelationalDatabase']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteRelationalDatabase']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteRelationalDatabase']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128DeleteRelationalDatabaseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.DeleteRelationalDatabase'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128DeleteRelationalDatabase<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteRelationalDatabase']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteRelationalDatabase']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteRelationalDatabase']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteRelationalDatabase']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetLightsail20161128DeleteRelationalDatabaseMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128DeleteRelationalDatabaseSnapshotMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.DeleteRelationalDatabaseSnapshot',
    '/#X-Amz-Target=Lightsail_20161128.DeleteRelationalDatabaseSnapshot',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128DeleteRelationalDatabaseSnapshotMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteRelationalDatabaseSnapshot']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteRelationalDatabaseSnapshot']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteRelationalDatabaseSnapshot']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteRelationalDatabaseSnapshot']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128DeleteRelationalDatabaseSnapshotMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.DeleteRelationalDatabaseSnapshot'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128DeleteRelationalDatabaseSnapshot<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteRelationalDatabaseSnapshot']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteRelationalDatabaseSnapshot']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteRelationalDatabaseSnapshot']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.DeleteRelationalDatabaseSnapshot']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetLightsail20161128DeleteRelationalDatabaseSnapshotMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128DetachCertificateFromDistributionMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.DetachCertificateFromDistribution',
    '/#X-Amz-Target=Lightsail_20161128.DetachCertificateFromDistribution',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128DetachCertificateFromDistributionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.DetachCertificateFromDistribution']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Lightsail_20161128.DetachCertificateFromDistribution']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.DetachCertificateFromDistribution']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.DetachCertificateFromDistribution']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128DetachCertificateFromDistributionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.DetachCertificateFromDistribution'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128DetachCertificateFromDistribution<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.DetachCertificateFromDistribution']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.DetachCertificateFromDistribution']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.DetachCertificateFromDistribution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.DetachCertificateFromDistribution']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetLightsail20161128DetachCertificateFromDistributionMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128DetachDiskMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.DetachDisk',
    '/#X-Amz-Target=Lightsail_20161128.DetachDisk',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128DetachDiskMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.DetachDisk']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.DetachDisk']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Lightsail_20161128.DetachDisk']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Lightsail_20161128.DetachDisk']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128DetachDiskMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Lightsail_20161128.DetachDisk'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128DetachDisk<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.DetachDisk']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.DetachDisk']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.DetachDisk']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.DetachDisk']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128DetachDiskMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128DetachInstancesFromLoadBalancerMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.DetachInstancesFromLoadBalancer',
    '/#X-Amz-Target=Lightsail_20161128.DetachInstancesFromLoadBalancer',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128DetachInstancesFromLoadBalancerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.DetachInstancesFromLoadBalancer']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Lightsail_20161128.DetachInstancesFromLoadBalancer']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.DetachInstancesFromLoadBalancer']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.DetachInstancesFromLoadBalancer']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128DetachInstancesFromLoadBalancerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.DetachInstancesFromLoadBalancer'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128DetachInstancesFromLoadBalancer<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.DetachInstancesFromLoadBalancer']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.DetachInstancesFromLoadBalancer']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.DetachInstancesFromLoadBalancer']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.DetachInstancesFromLoadBalancer']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetLightsail20161128DetachInstancesFromLoadBalancerMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128DetachStaticIpMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.DetachStaticIp',
    '/#X-Amz-Target=Lightsail_20161128.DetachStaticIp',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128DetachStaticIpMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.DetachStaticIp']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.DetachStaticIp']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.DetachStaticIp']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.DetachStaticIp']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128DetachStaticIpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Lightsail_20161128.DetachStaticIp'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128DetachStaticIp<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.DetachStaticIp']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.DetachStaticIp']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.DetachStaticIp']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.DetachStaticIp']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128DetachStaticIpMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128DisableAddOnMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.DisableAddOn',
    '/#X-Amz-Target=Lightsail_20161128.DisableAddOn',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128DisableAddOnMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.DisableAddOn']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.DisableAddOn']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Lightsail_20161128.DisableAddOn']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.DisableAddOn']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128DisableAddOnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Lightsail_20161128.DisableAddOn'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128DisableAddOn<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.DisableAddOn']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.DisableAddOn']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.DisableAddOn']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.DisableAddOn']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128DisableAddOnMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128DownloadDefaultKeyPairMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.DownloadDefaultKeyPair',
    '/#X-Amz-Target=Lightsail_20161128.DownloadDefaultKeyPair',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128DownloadDefaultKeyPairMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.DownloadDefaultKeyPair']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Lightsail_20161128.DownloadDefaultKeyPair']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.DownloadDefaultKeyPair']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.DownloadDefaultKeyPair']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128DownloadDefaultKeyPairMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.DownloadDefaultKeyPair'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128DownloadDefaultKeyPair<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.DownloadDefaultKeyPair']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.DownloadDefaultKeyPair']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.DownloadDefaultKeyPair']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.DownloadDefaultKeyPair']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetLightsail20161128DownloadDefaultKeyPairMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128EnableAddOnMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.EnableAddOn',
    '/#X-Amz-Target=Lightsail_20161128.EnableAddOn',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128EnableAddOnMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.EnableAddOn']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.EnableAddOn']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Lightsail_20161128.EnableAddOn']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.EnableAddOn']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128EnableAddOnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Lightsail_20161128.EnableAddOn'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128EnableAddOn<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.EnableAddOn']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.EnableAddOn']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.EnableAddOn']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.EnableAddOn']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128EnableAddOnMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128ExportSnapshotMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.ExportSnapshot',
    '/#X-Amz-Target=Lightsail_20161128.ExportSnapshot',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128ExportSnapshotMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.ExportSnapshot']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.ExportSnapshot']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.ExportSnapshot']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.ExportSnapshot']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128ExportSnapshotMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Lightsail_20161128.ExportSnapshot'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128ExportSnapshot<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.ExportSnapshot']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.ExportSnapshot']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.ExportSnapshot']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.ExportSnapshot']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128ExportSnapshotMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128GetActiveNamesMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.GetActiveNames',
    '/#X-Amz-Target=Lightsail_20161128.GetActiveNames',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128GetActiveNamesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetActiveNames']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetActiveNames']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetActiveNames']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetActiveNames']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128GetActiveNamesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Lightsail_20161128.GetActiveNames'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128GetActiveNames<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetActiveNames']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetActiveNames']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetActiveNames']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetActiveNames']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128GetActiveNamesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128GetAlarmsMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.GetAlarms',
    '/#X-Amz-Target=Lightsail_20161128.GetAlarms',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128GetAlarmsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetAlarms']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetAlarms']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetAlarms']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetAlarms']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128GetAlarmsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Lightsail_20161128.GetAlarms'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128GetAlarms<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetAlarms']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetAlarms']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetAlarms']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetAlarms']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128GetAlarmsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128GetAutoSnapshotsMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.GetAutoSnapshots',
    '/#X-Amz-Target=Lightsail_20161128.GetAutoSnapshots',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128GetAutoSnapshotsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetAutoSnapshots']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetAutoSnapshots']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetAutoSnapshots']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetAutoSnapshots']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128GetAutoSnapshotsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.GetAutoSnapshots'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128GetAutoSnapshots<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetAutoSnapshots']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.GetAutoSnapshots']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetAutoSnapshots']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetAutoSnapshots']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128GetAutoSnapshotsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128GetBlueprintsMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.GetBlueprints',
    '/#X-Amz-Target=Lightsail_20161128.GetBlueprints',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128GetBlueprintsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetBlueprints']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetBlueprints']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetBlueprints']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetBlueprints']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128GetBlueprintsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Lightsail_20161128.GetBlueprints'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128GetBlueprints<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetBlueprints']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetBlueprints']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetBlueprints']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetBlueprints']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128GetBlueprintsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128GetBucketAccessKeysMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.GetBucketAccessKeys',
    '/#X-Amz-Target=Lightsail_20161128.GetBucketAccessKeys',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128GetBucketAccessKeysMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetBucketAccessKeys']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetBucketAccessKeys']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetBucketAccessKeys']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetBucketAccessKeys']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128GetBucketAccessKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.GetBucketAccessKeys'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128GetBucketAccessKeys<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetBucketAccessKeys']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.GetBucketAccessKeys']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetBucketAccessKeys']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetBucketAccessKeys']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128GetBucketAccessKeysMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128GetBucketBundlesMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.GetBucketBundles',
    '/#X-Amz-Target=Lightsail_20161128.GetBucketBundles',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128GetBucketBundlesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetBucketBundles']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetBucketBundles']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetBucketBundles']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetBucketBundles']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128GetBucketBundlesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.GetBucketBundles'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128GetBucketBundles<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetBucketBundles']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.GetBucketBundles']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetBucketBundles']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetBucketBundles']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128GetBucketBundlesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128GetBucketMetricDataMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.GetBucketMetricData',
    '/#X-Amz-Target=Lightsail_20161128.GetBucketMetricData',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128GetBucketMetricDataMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetBucketMetricData']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetBucketMetricData']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetBucketMetricData']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetBucketMetricData']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128GetBucketMetricDataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.GetBucketMetricData'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128GetBucketMetricData<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetBucketMetricData']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.GetBucketMetricData']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetBucketMetricData']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetBucketMetricData']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128GetBucketMetricDataMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128GetBucketsMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.GetBuckets',
    '/#X-Amz-Target=Lightsail_20161128.GetBuckets',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128GetBucketsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetBuckets']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetBuckets']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetBuckets']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetBuckets']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128GetBucketsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Lightsail_20161128.GetBuckets'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128GetBuckets<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetBuckets']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetBuckets']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetBuckets']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetBuckets']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128GetBucketsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128GetBundlesMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.GetBundles',
    '/#X-Amz-Target=Lightsail_20161128.GetBundles',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128GetBundlesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetBundles']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetBundles']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetBundles']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetBundles']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128GetBundlesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Lightsail_20161128.GetBundles'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128GetBundles<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetBundles']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetBundles']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetBundles']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetBundles']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128GetBundlesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128GetCertificatesMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.GetCertificates',
    '/#X-Amz-Target=Lightsail_20161128.GetCertificates',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128GetCertificatesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetCertificates']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetCertificates']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetCertificates']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetCertificates']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128GetCertificatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Lightsail_20161128.GetCertificates'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128GetCertificates<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetCertificates']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.GetCertificates']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetCertificates']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetCertificates']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128GetCertificatesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128GetCloudFormationStackRecordsMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.GetCloudFormationStackRecords',
    '/#X-Amz-Target=Lightsail_20161128.GetCloudFormationStackRecords',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128GetCloudFormationStackRecordsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetCloudFormationStackRecords']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Lightsail_20161128.GetCloudFormationStackRecords']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetCloudFormationStackRecords']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetCloudFormationStackRecords']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128GetCloudFormationStackRecordsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.GetCloudFormationStackRecords'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128GetCloudFormationStackRecords<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetCloudFormationStackRecords']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.GetCloudFormationStackRecords']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetCloudFormationStackRecords']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetCloudFormationStackRecords']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetLightsail20161128GetCloudFormationStackRecordsMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128GetContactMethodsMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.GetContactMethods',
    '/#X-Amz-Target=Lightsail_20161128.GetContactMethods',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128GetContactMethodsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetContactMethods']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetContactMethods']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetContactMethods']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetContactMethods']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128GetContactMethodsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.GetContactMethods'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128GetContactMethods<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetContactMethods']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.GetContactMethods']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetContactMethods']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetContactMethods']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128GetContactMethodsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128GetContainerAPIMetadataMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.GetContainerAPIMetadata',
    '/#X-Amz-Target=Lightsail_20161128.GetContainerAPIMetadata',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128GetContainerAPIMetadataMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetContainerAPIMetadata']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Lightsail_20161128.GetContainerAPIMetadata']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetContainerAPIMetadata']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetContainerAPIMetadata']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128GetContainerAPIMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.GetContainerAPIMetadata'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128GetContainerAPIMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetContainerAPIMetadata']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.GetContainerAPIMetadata']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetContainerAPIMetadata']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetContainerAPIMetadata']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetLightsail20161128GetContainerAPIMetadataMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128GetContainerImagesMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.GetContainerImages',
    '/#X-Amz-Target=Lightsail_20161128.GetContainerImages',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128GetContainerImagesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetContainerImages']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetContainerImages']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetContainerImages']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetContainerImages']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128GetContainerImagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.GetContainerImages'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128GetContainerImages<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetContainerImages']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.GetContainerImages']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetContainerImages']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetContainerImages']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128GetContainerImagesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128GetContainerLogMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.GetContainerLog',
    '/#X-Amz-Target=Lightsail_20161128.GetContainerLog',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128GetContainerLogMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetContainerLog']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetContainerLog']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetContainerLog']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetContainerLog']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128GetContainerLogMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Lightsail_20161128.GetContainerLog'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128GetContainerLog<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetContainerLog']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.GetContainerLog']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetContainerLog']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetContainerLog']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128GetContainerLogMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128GetContainerServiceDeploymentsMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.GetContainerServiceDeployments',
    '/#X-Amz-Target=Lightsail_20161128.GetContainerServiceDeployments',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128GetContainerServiceDeploymentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetContainerServiceDeployments']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Lightsail_20161128.GetContainerServiceDeployments']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetContainerServiceDeployments']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetContainerServiceDeployments']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128GetContainerServiceDeploymentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.GetContainerServiceDeployments'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128GetContainerServiceDeployments<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetContainerServiceDeployments']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.GetContainerServiceDeployments']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetContainerServiceDeployments']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetContainerServiceDeployments']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetLightsail20161128GetContainerServiceDeploymentsMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128GetContainerServiceMetricDataMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.GetContainerServiceMetricData',
    '/#X-Amz-Target=Lightsail_20161128.GetContainerServiceMetricData',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128GetContainerServiceMetricDataMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetContainerServiceMetricData']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Lightsail_20161128.GetContainerServiceMetricData']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetContainerServiceMetricData']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetContainerServiceMetricData']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128GetContainerServiceMetricDataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.GetContainerServiceMetricData'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128GetContainerServiceMetricData<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetContainerServiceMetricData']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.GetContainerServiceMetricData']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetContainerServiceMetricData']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetContainerServiceMetricData']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetLightsail20161128GetContainerServiceMetricDataMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128GetContainerServicePowersMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.GetContainerServicePowers',
    '/#X-Amz-Target=Lightsail_20161128.GetContainerServicePowers',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128GetContainerServicePowersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetContainerServicePowers']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Lightsail_20161128.GetContainerServicePowers']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetContainerServicePowers']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetContainerServicePowers']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128GetContainerServicePowersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.GetContainerServicePowers'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128GetContainerServicePowers<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetContainerServicePowers']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.GetContainerServicePowers']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetContainerServicePowers']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetContainerServicePowers']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetLightsail20161128GetContainerServicePowersMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128GetContainerServicesMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.GetContainerServices',
    '/#X-Amz-Target=Lightsail_20161128.GetContainerServices',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128GetContainerServicesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetContainerServices']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetContainerServices']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetContainerServices']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetContainerServices']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128GetContainerServicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.GetContainerServices'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128GetContainerServices<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetContainerServices']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.GetContainerServices']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetContainerServices']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetContainerServices']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128GetContainerServicesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128GetCostEstimateMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.GetCostEstimate',
    '/#X-Amz-Target=Lightsail_20161128.GetCostEstimate',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128GetCostEstimateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetCostEstimate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetCostEstimate']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetCostEstimate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetCostEstimate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128GetCostEstimateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Lightsail_20161128.GetCostEstimate'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128GetCostEstimate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetCostEstimate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.GetCostEstimate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetCostEstimate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetCostEstimate']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128GetCostEstimateMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128GetDiskMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.GetDisk',
    '/#X-Amz-Target=Lightsail_20161128.GetDisk',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128GetDiskMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetDisk']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetDisk']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetDisk']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetDisk']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128GetDiskMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Lightsail_20161128.GetDisk'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128GetDisk<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetDisk']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetDisk']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetDisk']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetDisk']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128GetDiskMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128GetDiskSnapshotMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.GetDiskSnapshot',
    '/#X-Amz-Target=Lightsail_20161128.GetDiskSnapshot',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128GetDiskSnapshotMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetDiskSnapshot']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetDiskSnapshot']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetDiskSnapshot']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetDiskSnapshot']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128GetDiskSnapshotMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Lightsail_20161128.GetDiskSnapshot'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128GetDiskSnapshot<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetDiskSnapshot']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.GetDiskSnapshot']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetDiskSnapshot']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetDiskSnapshot']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128GetDiskSnapshotMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128GetDiskSnapshotsMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.GetDiskSnapshots',
    '/#X-Amz-Target=Lightsail_20161128.GetDiskSnapshots',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128GetDiskSnapshotsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetDiskSnapshots']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetDiskSnapshots']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetDiskSnapshots']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetDiskSnapshots']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128GetDiskSnapshotsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.GetDiskSnapshots'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128GetDiskSnapshots<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetDiskSnapshots']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.GetDiskSnapshots']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetDiskSnapshots']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetDiskSnapshots']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128GetDiskSnapshotsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128GetDisksMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.GetDisks',
    '/#X-Amz-Target=Lightsail_20161128.GetDisks',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128GetDisksMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetDisks']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetDisks']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetDisks']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetDisks']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128GetDisksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Lightsail_20161128.GetDisks'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128GetDisks<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetDisks']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetDisks']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetDisks']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetDisks']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128GetDisksMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128GetDistributionBundlesMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.GetDistributionBundles',
    '/#X-Amz-Target=Lightsail_20161128.GetDistributionBundles',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128GetDistributionBundlesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetDistributionBundles']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Lightsail_20161128.GetDistributionBundles']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetDistributionBundles']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetDistributionBundles']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128GetDistributionBundlesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.GetDistributionBundles'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128GetDistributionBundles<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetDistributionBundles']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.GetDistributionBundles']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetDistributionBundles']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetDistributionBundles']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetLightsail20161128GetDistributionBundlesMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128GetDistributionLatestCacheResetMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.GetDistributionLatestCacheReset',
    '/#X-Amz-Target=Lightsail_20161128.GetDistributionLatestCacheReset',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128GetDistributionLatestCacheResetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetDistributionLatestCacheReset']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Lightsail_20161128.GetDistributionLatestCacheReset']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetDistributionLatestCacheReset']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetDistributionLatestCacheReset']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128GetDistributionLatestCacheResetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.GetDistributionLatestCacheReset'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128GetDistributionLatestCacheReset<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetDistributionLatestCacheReset']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.GetDistributionLatestCacheReset']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetDistributionLatestCacheReset']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetDistributionLatestCacheReset']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetLightsail20161128GetDistributionLatestCacheResetMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128GetDistributionMetricDataMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.GetDistributionMetricData',
    '/#X-Amz-Target=Lightsail_20161128.GetDistributionMetricData',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128GetDistributionMetricDataMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetDistributionMetricData']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Lightsail_20161128.GetDistributionMetricData']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetDistributionMetricData']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetDistributionMetricData']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128GetDistributionMetricDataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.GetDistributionMetricData'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128GetDistributionMetricData<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetDistributionMetricData']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.GetDistributionMetricData']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetDistributionMetricData']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetDistributionMetricData']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetLightsail20161128GetDistributionMetricDataMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128GetDistributionsMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.GetDistributions',
    '/#X-Amz-Target=Lightsail_20161128.GetDistributions',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128GetDistributionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetDistributions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetDistributions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetDistributions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetDistributions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128GetDistributionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.GetDistributions'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128GetDistributions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetDistributions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.GetDistributions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetDistributions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetDistributions']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128GetDistributionsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128GetDomainMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.GetDomain',
    '/#X-Amz-Target=Lightsail_20161128.GetDomain',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128GetDomainMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetDomain']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetDomain']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetDomain']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetDomain']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128GetDomainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Lightsail_20161128.GetDomain'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128GetDomain<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetDomain']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetDomain']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetDomain']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetDomain']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128GetDomainMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128GetDomainsMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.GetDomains',
    '/#X-Amz-Target=Lightsail_20161128.GetDomains',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128GetDomainsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetDomains']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetDomains']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetDomains']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetDomains']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128GetDomainsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Lightsail_20161128.GetDomains'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128GetDomains<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetDomains']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetDomains']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetDomains']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetDomains']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128GetDomainsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128GetExportSnapshotRecordsMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.GetExportSnapshotRecords',
    '/#X-Amz-Target=Lightsail_20161128.GetExportSnapshotRecords',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128GetExportSnapshotRecordsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetExportSnapshotRecords']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Lightsail_20161128.GetExportSnapshotRecords']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetExportSnapshotRecords']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetExportSnapshotRecords']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128GetExportSnapshotRecordsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.GetExportSnapshotRecords'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128GetExportSnapshotRecords<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetExportSnapshotRecords']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.GetExportSnapshotRecords']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetExportSnapshotRecords']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetExportSnapshotRecords']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetLightsail20161128GetExportSnapshotRecordsMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128GetInstanceMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.GetInstance',
    '/#X-Amz-Target=Lightsail_20161128.GetInstance',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128GetInstanceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetInstance']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetInstance']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetInstance']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetInstance']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128GetInstanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Lightsail_20161128.GetInstance'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128GetInstance<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetInstance']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetInstance']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetInstance']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetInstance']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128GetInstanceMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128GetInstanceAccessDetailsMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.GetInstanceAccessDetails',
    '/#X-Amz-Target=Lightsail_20161128.GetInstanceAccessDetails',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128GetInstanceAccessDetailsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetInstanceAccessDetails']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Lightsail_20161128.GetInstanceAccessDetails']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetInstanceAccessDetails']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetInstanceAccessDetails']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128GetInstanceAccessDetailsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.GetInstanceAccessDetails'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128GetInstanceAccessDetails<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetInstanceAccessDetails']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.GetInstanceAccessDetails']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetInstanceAccessDetails']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetInstanceAccessDetails']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetLightsail20161128GetInstanceAccessDetailsMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128GetInstanceMetricDataMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.GetInstanceMetricData',
    '/#X-Amz-Target=Lightsail_20161128.GetInstanceMetricData',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128GetInstanceMetricDataMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetInstanceMetricData']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Lightsail_20161128.GetInstanceMetricData']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetInstanceMetricData']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetInstanceMetricData']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128GetInstanceMetricDataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.GetInstanceMetricData'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128GetInstanceMetricData<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetInstanceMetricData']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.GetInstanceMetricData']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetInstanceMetricData']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetInstanceMetricData']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128GetInstanceMetricDataMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128GetInstancePortStatesMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.GetInstancePortStates',
    '/#X-Amz-Target=Lightsail_20161128.GetInstancePortStates',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128GetInstancePortStatesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetInstancePortStates']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Lightsail_20161128.GetInstancePortStates']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetInstancePortStates']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetInstancePortStates']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128GetInstancePortStatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.GetInstancePortStates'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128GetInstancePortStates<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetInstancePortStates']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.GetInstancePortStates']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetInstancePortStates']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetInstancePortStates']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128GetInstancePortStatesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128GetInstanceSnapshotMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.GetInstanceSnapshot',
    '/#X-Amz-Target=Lightsail_20161128.GetInstanceSnapshot',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128GetInstanceSnapshotMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetInstanceSnapshot']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetInstanceSnapshot']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetInstanceSnapshot']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetInstanceSnapshot']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128GetInstanceSnapshotMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.GetInstanceSnapshot'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128GetInstanceSnapshot<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetInstanceSnapshot']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.GetInstanceSnapshot']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetInstanceSnapshot']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetInstanceSnapshot']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128GetInstanceSnapshotMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128GetInstanceSnapshotsMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.GetInstanceSnapshots',
    '/#X-Amz-Target=Lightsail_20161128.GetInstanceSnapshots',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128GetInstanceSnapshotsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetInstanceSnapshots']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetInstanceSnapshots']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetInstanceSnapshots']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetInstanceSnapshots']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128GetInstanceSnapshotsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.GetInstanceSnapshots'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128GetInstanceSnapshots<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetInstanceSnapshots']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.GetInstanceSnapshots']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetInstanceSnapshots']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetInstanceSnapshots']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128GetInstanceSnapshotsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128GetInstanceStateMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.GetInstanceState',
    '/#X-Amz-Target=Lightsail_20161128.GetInstanceState',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128GetInstanceStateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetInstanceState']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetInstanceState']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetInstanceState']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetInstanceState']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128GetInstanceStateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.GetInstanceState'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128GetInstanceState<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetInstanceState']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.GetInstanceState']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetInstanceState']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetInstanceState']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128GetInstanceStateMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128GetInstancesMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.GetInstances',
    '/#X-Amz-Target=Lightsail_20161128.GetInstances',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128GetInstancesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetInstances']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetInstances']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetInstances']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetInstances']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128GetInstancesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Lightsail_20161128.GetInstances'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128GetInstances<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetInstances']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetInstances']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetInstances']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetInstances']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128GetInstancesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128GetKeyPairMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.GetKeyPair',
    '/#X-Amz-Target=Lightsail_20161128.GetKeyPair',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128GetKeyPairMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetKeyPair']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetKeyPair']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetKeyPair']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetKeyPair']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128GetKeyPairMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Lightsail_20161128.GetKeyPair'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128GetKeyPair<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetKeyPair']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetKeyPair']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetKeyPair']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetKeyPair']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128GetKeyPairMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128GetKeyPairsMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.GetKeyPairs',
    '/#X-Amz-Target=Lightsail_20161128.GetKeyPairs',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128GetKeyPairsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetKeyPairs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetKeyPairs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetKeyPairs']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetKeyPairs']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128GetKeyPairsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Lightsail_20161128.GetKeyPairs'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128GetKeyPairs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetKeyPairs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetKeyPairs']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetKeyPairs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetKeyPairs']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128GetKeyPairsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128GetLoadBalancerMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.GetLoadBalancer',
    '/#X-Amz-Target=Lightsail_20161128.GetLoadBalancer',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128GetLoadBalancerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetLoadBalancer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetLoadBalancer']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetLoadBalancer']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetLoadBalancer']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128GetLoadBalancerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Lightsail_20161128.GetLoadBalancer'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128GetLoadBalancer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetLoadBalancer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.GetLoadBalancer']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetLoadBalancer']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetLoadBalancer']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128GetLoadBalancerMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128GetLoadBalancerMetricDataMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.GetLoadBalancerMetricData',
    '/#X-Amz-Target=Lightsail_20161128.GetLoadBalancerMetricData',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128GetLoadBalancerMetricDataMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetLoadBalancerMetricData']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Lightsail_20161128.GetLoadBalancerMetricData']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetLoadBalancerMetricData']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetLoadBalancerMetricData']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128GetLoadBalancerMetricDataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.GetLoadBalancerMetricData'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128GetLoadBalancerMetricData<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetLoadBalancerMetricData']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.GetLoadBalancerMetricData']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetLoadBalancerMetricData']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetLoadBalancerMetricData']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetLightsail20161128GetLoadBalancerMetricDataMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128GetLoadBalancerTlsCertificatesMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.GetLoadBalancerTlsCertificates',
    '/#X-Amz-Target=Lightsail_20161128.GetLoadBalancerTlsCertificates',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128GetLoadBalancerTlsCertificatesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetLoadBalancerTlsCertificates']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Lightsail_20161128.GetLoadBalancerTlsCertificates']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetLoadBalancerTlsCertificates']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetLoadBalancerTlsCertificates']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128GetLoadBalancerTlsCertificatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.GetLoadBalancerTlsCertificates'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128GetLoadBalancerTlsCertificates<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetLoadBalancerTlsCertificates']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.GetLoadBalancerTlsCertificates']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetLoadBalancerTlsCertificates']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetLoadBalancerTlsCertificates']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetLightsail20161128GetLoadBalancerTlsCertificatesMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128GetLoadBalancerTlsPoliciesMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.GetLoadBalancerTlsPolicies',
    '/#X-Amz-Target=Lightsail_20161128.GetLoadBalancerTlsPolicies',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128GetLoadBalancerTlsPoliciesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetLoadBalancerTlsPolicies']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Lightsail_20161128.GetLoadBalancerTlsPolicies']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetLoadBalancerTlsPolicies']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetLoadBalancerTlsPolicies']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128GetLoadBalancerTlsPoliciesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.GetLoadBalancerTlsPolicies'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128GetLoadBalancerTlsPolicies<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetLoadBalancerTlsPolicies']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.GetLoadBalancerTlsPolicies']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetLoadBalancerTlsPolicies']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetLoadBalancerTlsPolicies']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetLightsail20161128GetLoadBalancerTlsPoliciesMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128GetLoadBalancersMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.GetLoadBalancers',
    '/#X-Amz-Target=Lightsail_20161128.GetLoadBalancers',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128GetLoadBalancersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetLoadBalancers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetLoadBalancers']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetLoadBalancers']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetLoadBalancers']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128GetLoadBalancersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.GetLoadBalancers'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128GetLoadBalancers<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetLoadBalancers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.GetLoadBalancers']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetLoadBalancers']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetLoadBalancers']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128GetLoadBalancersMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128GetOperationMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.GetOperation',
    '/#X-Amz-Target=Lightsail_20161128.GetOperation',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128GetOperationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetOperation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetOperation']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetOperation']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetOperation']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128GetOperationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Lightsail_20161128.GetOperation'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128GetOperation<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetOperation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetOperation']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetOperation']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetOperation']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128GetOperationMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128GetOperationsMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.GetOperations',
    '/#X-Amz-Target=Lightsail_20161128.GetOperations',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128GetOperationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetOperations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetOperations']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetOperations']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetOperations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128GetOperationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Lightsail_20161128.GetOperations'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128GetOperations<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetOperations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetOperations']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetOperations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetOperations']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128GetOperationsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128GetOperationsForResourceMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.GetOperationsForResource',
    '/#X-Amz-Target=Lightsail_20161128.GetOperationsForResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128GetOperationsForResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetOperationsForResource']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Lightsail_20161128.GetOperationsForResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetOperationsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetOperationsForResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128GetOperationsForResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.GetOperationsForResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128GetOperationsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetOperationsForResource']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.GetOperationsForResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetOperationsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetOperationsForResource']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetLightsail20161128GetOperationsForResourceMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128GetRegionsMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.GetRegions',
    '/#X-Amz-Target=Lightsail_20161128.GetRegions',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128GetRegionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetRegions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetRegions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetRegions']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetRegions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128GetRegionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Lightsail_20161128.GetRegions'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128GetRegions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetRegions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetRegions']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRegions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRegions']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128GetRegionsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128GetRelationalDatabaseMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.GetRelationalDatabase',
    '/#X-Amz-Target=Lightsail_20161128.GetRelationalDatabase',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128GetRelationalDatabaseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabase']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabase']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabase']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabase']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128GetRelationalDatabaseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.GetRelationalDatabase'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128GetRelationalDatabase<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabase']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabase']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabase']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabase']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128GetRelationalDatabaseMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128GetRelationalDatabaseBlueprintsMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseBlueprints',
    '/#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseBlueprints',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128GetRelationalDatabaseBlueprintsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseBlueprints']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseBlueprints']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseBlueprints']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseBlueprints']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128GetRelationalDatabaseBlueprintsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseBlueprints'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128GetRelationalDatabaseBlueprints<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseBlueprints']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseBlueprints']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseBlueprints']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseBlueprints']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetLightsail20161128GetRelationalDatabaseBlueprintsMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128GetRelationalDatabaseBundlesMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseBundles',
    '/#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseBundles',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128GetRelationalDatabaseBundlesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseBundles']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseBundles']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseBundles']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseBundles']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128GetRelationalDatabaseBundlesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseBundles'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128GetRelationalDatabaseBundles<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseBundles']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseBundles']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseBundles']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseBundles']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetLightsail20161128GetRelationalDatabaseBundlesMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128GetRelationalDatabaseEventsMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseEvents',
    '/#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseEvents',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128GetRelationalDatabaseEventsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseEvents']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseEvents']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseEvents']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseEvents']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128GetRelationalDatabaseEventsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseEvents'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128GetRelationalDatabaseEvents<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseEvents']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseEvents']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseEvents']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseEvents']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetLightsail20161128GetRelationalDatabaseEventsMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128GetRelationalDatabaseLogEventsMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseLogEvents',
    '/#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseLogEvents',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128GetRelationalDatabaseLogEventsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseLogEvents']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseLogEvents']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseLogEvents']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseLogEvents']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128GetRelationalDatabaseLogEventsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseLogEvents'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128GetRelationalDatabaseLogEvents<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseLogEvents']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseLogEvents']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseLogEvents']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseLogEvents']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetLightsail20161128GetRelationalDatabaseLogEventsMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128GetRelationalDatabaseLogStreamsMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseLogStreams',
    '/#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseLogStreams',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128GetRelationalDatabaseLogStreamsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseLogStreams']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseLogStreams']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseLogStreams']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseLogStreams']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128GetRelationalDatabaseLogStreamsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseLogStreams'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128GetRelationalDatabaseLogStreams<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseLogStreams']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseLogStreams']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseLogStreams']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseLogStreams']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetLightsail20161128GetRelationalDatabaseLogStreamsMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128GetRelationalDatabaseMasterUserPasswordMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseMasterUserPassword',
    '/#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseMasterUserPassword',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128GetRelationalDatabaseMasterUserPasswordMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseMasterUserPassword']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseMasterUserPassword']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseMasterUserPassword']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseMasterUserPassword']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetLightsail20161128GetRelationalDatabaseMasterUserPasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseMasterUserPassword'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128GetRelationalDatabaseMasterUserPassword<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseMasterUserPassword']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseMasterUserPassword']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseMasterUserPassword']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseMasterUserPassword']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetLightsail20161128GetRelationalDatabaseMasterUserPasswordMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128GetRelationalDatabaseMetricDataMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseMetricData',
    '/#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseMetricData',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128GetRelationalDatabaseMetricDataMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseMetricData']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseMetricData']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseMetricData']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseMetricData']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128GetRelationalDatabaseMetricDataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseMetricData'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128GetRelationalDatabaseMetricData<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseMetricData']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseMetricData']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseMetricData']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseMetricData']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetLightsail20161128GetRelationalDatabaseMetricDataMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128GetRelationalDatabaseParametersMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseParameters',
    '/#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseParameters',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128GetRelationalDatabaseParametersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseParameters']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseParameters']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseParameters']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseParameters']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128GetRelationalDatabaseParametersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseParameters'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128GetRelationalDatabaseParameters<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseParameters']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseParameters']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseParameters']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseParameters']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetLightsail20161128GetRelationalDatabaseParametersMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128GetRelationalDatabaseSnapshotMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseSnapshot',
    '/#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseSnapshot',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128GetRelationalDatabaseSnapshotMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseSnapshot']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseSnapshot']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseSnapshot']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseSnapshot']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128GetRelationalDatabaseSnapshotMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseSnapshot'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128GetRelationalDatabaseSnapshot<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseSnapshot']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseSnapshot']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseSnapshot']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseSnapshot']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetLightsail20161128GetRelationalDatabaseSnapshotMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128GetRelationalDatabaseSnapshotsMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseSnapshots',
    '/#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseSnapshots',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128GetRelationalDatabaseSnapshotsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseSnapshots']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseSnapshots']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseSnapshots']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseSnapshots']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128GetRelationalDatabaseSnapshotsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseSnapshots'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128GetRelationalDatabaseSnapshots<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseSnapshots']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseSnapshots']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseSnapshots']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseSnapshots']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetLightsail20161128GetRelationalDatabaseSnapshotsMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128GetRelationalDatabasesMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.GetRelationalDatabases',
    '/#X-Amz-Target=Lightsail_20161128.GetRelationalDatabases',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128GetRelationalDatabasesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabases']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabases']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabases']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabases']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128GetRelationalDatabasesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.GetRelationalDatabases'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128GetRelationalDatabases<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabases']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabases']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabases']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetRelationalDatabases']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetLightsail20161128GetRelationalDatabasesMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128GetStaticIpMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.GetStaticIp',
    '/#X-Amz-Target=Lightsail_20161128.GetStaticIp',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128GetStaticIpMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetStaticIp']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetStaticIp']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetStaticIp']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetStaticIp']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128GetStaticIpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Lightsail_20161128.GetStaticIp'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128GetStaticIp<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetStaticIp']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetStaticIp']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetStaticIp']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetStaticIp']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128GetStaticIpMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128GetStaticIpsMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.GetStaticIps',
    '/#X-Amz-Target=Lightsail_20161128.GetStaticIps',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128GetStaticIpsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetStaticIps']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetStaticIps']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetStaticIps']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.GetStaticIps']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128GetStaticIpsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Lightsail_20161128.GetStaticIps'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128GetStaticIps<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetStaticIps']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.GetStaticIps']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetStaticIps']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.GetStaticIps']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128GetStaticIpsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128ImportKeyPairMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.ImportKeyPair',
    '/#X-Amz-Target=Lightsail_20161128.ImportKeyPair',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128ImportKeyPairMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.ImportKeyPair']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.ImportKeyPair']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Lightsail_20161128.ImportKeyPair']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.ImportKeyPair']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128ImportKeyPairMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Lightsail_20161128.ImportKeyPair'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128ImportKeyPair<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.ImportKeyPair']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.ImportKeyPair']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.ImportKeyPair']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.ImportKeyPair']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128ImportKeyPairMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128IsVpcPeeredMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.IsVpcPeered',
    '/#X-Amz-Target=Lightsail_20161128.IsVpcPeered',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128IsVpcPeeredMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.IsVpcPeered']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.IsVpcPeered']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Lightsail_20161128.IsVpcPeered']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.IsVpcPeered']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128IsVpcPeeredMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Lightsail_20161128.IsVpcPeered'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128IsVpcPeered<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.IsVpcPeered']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.IsVpcPeered']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.IsVpcPeered']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.IsVpcPeered']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128IsVpcPeeredMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128OpenInstancePublicPortsMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.OpenInstancePublicPorts',
    '/#X-Amz-Target=Lightsail_20161128.OpenInstancePublicPorts',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128OpenInstancePublicPortsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.OpenInstancePublicPorts']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Lightsail_20161128.OpenInstancePublicPorts']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.OpenInstancePublicPorts']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.OpenInstancePublicPorts']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128OpenInstancePublicPortsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.OpenInstancePublicPorts'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128OpenInstancePublicPorts<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.OpenInstancePublicPorts']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.OpenInstancePublicPorts']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.OpenInstancePublicPorts']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.OpenInstancePublicPorts']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetLightsail20161128OpenInstancePublicPortsMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128PeerVpcMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.PeerVpc',
    '/#X-Amz-Target=Lightsail_20161128.PeerVpc',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128PeerVpcMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.PeerVpc']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.PeerVpc']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Lightsail_20161128.PeerVpc']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Lightsail_20161128.PeerVpc']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128PeerVpcMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Lightsail_20161128.PeerVpc'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128PeerVpc<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.PeerVpc']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.PeerVpc']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=Lightsail_20161128.PeerVpc']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.PeerVpc']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128PeerVpcMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128PutAlarmMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.PutAlarm',
    '/#X-Amz-Target=Lightsail_20161128.PutAlarm',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128PutAlarmMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.PutAlarm']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.PutAlarm']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Lightsail_20161128.PutAlarm']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Lightsail_20161128.PutAlarm']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128PutAlarmMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Lightsail_20161128.PutAlarm'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128PutAlarm<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.PutAlarm']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.PutAlarm']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.PutAlarm']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.PutAlarm']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128PutAlarmMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128PutInstancePublicPortsMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.PutInstancePublicPorts',
    '/#X-Amz-Target=Lightsail_20161128.PutInstancePublicPorts',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128PutInstancePublicPortsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.PutInstancePublicPorts']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Lightsail_20161128.PutInstancePublicPorts']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.PutInstancePublicPorts']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.PutInstancePublicPorts']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128PutInstancePublicPortsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.PutInstancePublicPorts'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128PutInstancePublicPorts<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.PutInstancePublicPorts']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.PutInstancePublicPorts']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.PutInstancePublicPorts']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.PutInstancePublicPorts']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetLightsail20161128PutInstancePublicPortsMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128RebootInstanceMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.RebootInstance',
    '/#X-Amz-Target=Lightsail_20161128.RebootInstance',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128RebootInstanceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.RebootInstance']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.RebootInstance']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.RebootInstance']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.RebootInstance']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128RebootInstanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Lightsail_20161128.RebootInstance'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128RebootInstance<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.RebootInstance']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.RebootInstance']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.RebootInstance']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.RebootInstance']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128RebootInstanceMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128RebootRelationalDatabaseMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.RebootRelationalDatabase',
    '/#X-Amz-Target=Lightsail_20161128.RebootRelationalDatabase',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128RebootRelationalDatabaseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.RebootRelationalDatabase']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Lightsail_20161128.RebootRelationalDatabase']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.RebootRelationalDatabase']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.RebootRelationalDatabase']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128RebootRelationalDatabaseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.RebootRelationalDatabase'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128RebootRelationalDatabase<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.RebootRelationalDatabase']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.RebootRelationalDatabase']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.RebootRelationalDatabase']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.RebootRelationalDatabase']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetLightsail20161128RebootRelationalDatabaseMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128RegisterContainerImageMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.RegisterContainerImage',
    '/#X-Amz-Target=Lightsail_20161128.RegisterContainerImage',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128RegisterContainerImageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.RegisterContainerImage']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Lightsail_20161128.RegisterContainerImage']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.RegisterContainerImage']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.RegisterContainerImage']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128RegisterContainerImageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.RegisterContainerImage'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128RegisterContainerImage<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.RegisterContainerImage']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.RegisterContainerImage']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.RegisterContainerImage']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.RegisterContainerImage']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetLightsail20161128RegisterContainerImageMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128ReleaseStaticIpMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.ReleaseStaticIp',
    '/#X-Amz-Target=Lightsail_20161128.ReleaseStaticIp',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128ReleaseStaticIpMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.ReleaseStaticIp']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.ReleaseStaticIp']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.ReleaseStaticIp']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.ReleaseStaticIp']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128ReleaseStaticIpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Lightsail_20161128.ReleaseStaticIp'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128ReleaseStaticIp<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.ReleaseStaticIp']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.ReleaseStaticIp']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.ReleaseStaticIp']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.ReleaseStaticIp']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128ReleaseStaticIpMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128ResetDistributionCacheMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.ResetDistributionCache',
    '/#X-Amz-Target=Lightsail_20161128.ResetDistributionCache',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128ResetDistributionCacheMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.ResetDistributionCache']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Lightsail_20161128.ResetDistributionCache']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.ResetDistributionCache']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.ResetDistributionCache']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128ResetDistributionCacheMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.ResetDistributionCache'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128ResetDistributionCache<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.ResetDistributionCache']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.ResetDistributionCache']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.ResetDistributionCache']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.ResetDistributionCache']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetLightsail20161128ResetDistributionCacheMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128SendContactMethodVerificationMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.SendContactMethodVerification',
    '/#X-Amz-Target=Lightsail_20161128.SendContactMethodVerification',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128SendContactMethodVerificationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.SendContactMethodVerification']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Lightsail_20161128.SendContactMethodVerification']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.SendContactMethodVerification']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.SendContactMethodVerification']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128SendContactMethodVerificationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.SendContactMethodVerification'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128SendContactMethodVerification<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.SendContactMethodVerification']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.SendContactMethodVerification']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.SendContactMethodVerification']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.SendContactMethodVerification']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetLightsail20161128SendContactMethodVerificationMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128SetIpAddressTypeMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.SetIpAddressType',
    '/#X-Amz-Target=Lightsail_20161128.SetIpAddressType',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128SetIpAddressTypeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.SetIpAddressType']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.SetIpAddressType']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.SetIpAddressType']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.SetIpAddressType']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128SetIpAddressTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.SetIpAddressType'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128SetIpAddressType<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.SetIpAddressType']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.SetIpAddressType']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.SetIpAddressType']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.SetIpAddressType']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128SetIpAddressTypeMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128SetResourceAccessForBucketMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.SetResourceAccessForBucket',
    '/#X-Amz-Target=Lightsail_20161128.SetResourceAccessForBucket',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128SetResourceAccessForBucketMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.SetResourceAccessForBucket']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Lightsail_20161128.SetResourceAccessForBucket']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.SetResourceAccessForBucket']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.SetResourceAccessForBucket']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128SetResourceAccessForBucketMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.SetResourceAccessForBucket'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128SetResourceAccessForBucket<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.SetResourceAccessForBucket']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.SetResourceAccessForBucket']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.SetResourceAccessForBucket']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.SetResourceAccessForBucket']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetLightsail20161128SetResourceAccessForBucketMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128StartGUISessionMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.StartGUISession',
    '/#X-Amz-Target=Lightsail_20161128.StartGUISession',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128StartGUISessionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.StartGUISession']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.StartGUISession']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.StartGUISession']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.StartGUISession']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128StartGUISessionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Lightsail_20161128.StartGUISession'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128StartGUISession<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.StartGUISession']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.StartGUISession']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.StartGUISession']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.StartGUISession']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128StartGUISessionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128StartInstanceMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.StartInstance',
    '/#X-Amz-Target=Lightsail_20161128.StartInstance',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128StartInstanceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.StartInstance']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.StartInstance']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Lightsail_20161128.StartInstance']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.StartInstance']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128StartInstanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Lightsail_20161128.StartInstance'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128StartInstance<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.StartInstance']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.StartInstance']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.StartInstance']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.StartInstance']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128StartInstanceMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128StartRelationalDatabaseMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.StartRelationalDatabase',
    '/#X-Amz-Target=Lightsail_20161128.StartRelationalDatabase',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128StartRelationalDatabaseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.StartRelationalDatabase']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Lightsail_20161128.StartRelationalDatabase']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.StartRelationalDatabase']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.StartRelationalDatabase']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128StartRelationalDatabaseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.StartRelationalDatabase'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128StartRelationalDatabase<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.StartRelationalDatabase']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.StartRelationalDatabase']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.StartRelationalDatabase']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.StartRelationalDatabase']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetLightsail20161128StartRelationalDatabaseMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128StopGUISessionMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.StopGUISession',
    '/#X-Amz-Target=Lightsail_20161128.StopGUISession',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128StopGUISessionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.StopGUISession']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.StopGUISession']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.StopGUISession']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.StopGUISession']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128StopGUISessionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Lightsail_20161128.StopGUISession'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128StopGUISession<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.StopGUISession']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.StopGUISession']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.StopGUISession']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.StopGUISession']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128StopGUISessionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128StopInstanceMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.StopInstance',
    '/#X-Amz-Target=Lightsail_20161128.StopInstance',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128StopInstanceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.StopInstance']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.StopInstance']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Lightsail_20161128.StopInstance']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.StopInstance']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128StopInstanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Lightsail_20161128.StopInstance'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128StopInstance<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.StopInstance']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.StopInstance']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.StopInstance']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.StopInstance']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128StopInstanceMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128StopRelationalDatabaseMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.StopRelationalDatabase',
    '/#X-Amz-Target=Lightsail_20161128.StopRelationalDatabase',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128StopRelationalDatabaseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.StopRelationalDatabase']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Lightsail_20161128.StopRelationalDatabase']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.StopRelationalDatabase']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.StopRelationalDatabase']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128StopRelationalDatabaseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.StopRelationalDatabase'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128StopRelationalDatabase<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.StopRelationalDatabase']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.StopRelationalDatabase']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.StopRelationalDatabase']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.StopRelationalDatabase']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetLightsail20161128StopRelationalDatabaseMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128TagResourceMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.TagResource',
    '/#X-Amz-Target=Lightsail_20161128.TagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128TagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.TagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.TagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Lightsail_20161128.TagResource']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.TagResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128TagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Lightsail_20161128.TagResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128TagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.TagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.TagResource']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.TagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.TagResource']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128TagResourceMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128TestAlarmMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.TestAlarm',
    '/#X-Amz-Target=Lightsail_20161128.TestAlarm',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128TestAlarmMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.TestAlarm']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.TestAlarm']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Lightsail_20161128.TestAlarm']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Lightsail_20161128.TestAlarm']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128TestAlarmMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Lightsail_20161128.TestAlarm'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128TestAlarm<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.TestAlarm']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.TestAlarm']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.TestAlarm']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.TestAlarm']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128TestAlarmMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128UnpeerVpcMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.UnpeerVpc',
    '/#X-Amz-Target=Lightsail_20161128.UnpeerVpc',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128UnpeerVpcMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.UnpeerVpc']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.UnpeerVpc']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Lightsail_20161128.UnpeerVpc']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Lightsail_20161128.UnpeerVpc']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128UnpeerVpcMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Lightsail_20161128.UnpeerVpc'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128UnpeerVpc<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.UnpeerVpc']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.UnpeerVpc']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.UnpeerVpc']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.UnpeerVpc']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128UnpeerVpcMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128UntagResourceMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.UntagResource',
    '/#X-Amz-Target=Lightsail_20161128.UntagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128UntagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.UntagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.UntagResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Lightsail_20161128.UntagResource']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.UntagResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128UntagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Lightsail_20161128.UntagResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128UntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.UntagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.UntagResource']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.UntagResource']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128UntagResourceMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128UpdateBucketMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.UpdateBucket',
    '/#X-Amz-Target=Lightsail_20161128.UpdateBucket',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128UpdateBucketMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.UpdateBucket']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.UpdateBucket']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Lightsail_20161128.UpdateBucket']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.UpdateBucket']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128UpdateBucketMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Lightsail_20161128.UpdateBucket'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128UpdateBucket<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.UpdateBucket']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.UpdateBucket']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.UpdateBucket']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.UpdateBucket']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128UpdateBucketMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128UpdateBucketBundleMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.UpdateBucketBundle',
    '/#X-Amz-Target=Lightsail_20161128.UpdateBucketBundle',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128UpdateBucketBundleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.UpdateBucketBundle']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.UpdateBucketBundle']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.UpdateBucketBundle']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.UpdateBucketBundle']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128UpdateBucketBundleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.UpdateBucketBundle'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128UpdateBucketBundle<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.UpdateBucketBundle']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.UpdateBucketBundle']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.UpdateBucketBundle']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.UpdateBucketBundle']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128UpdateBucketBundleMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128UpdateContainerServiceMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.UpdateContainerService',
    '/#X-Amz-Target=Lightsail_20161128.UpdateContainerService',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128UpdateContainerServiceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.UpdateContainerService']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Lightsail_20161128.UpdateContainerService']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.UpdateContainerService']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.UpdateContainerService']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128UpdateContainerServiceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.UpdateContainerService'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128UpdateContainerService<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.UpdateContainerService']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.UpdateContainerService']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.UpdateContainerService']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.UpdateContainerService']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetLightsail20161128UpdateContainerServiceMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128UpdateDistributionMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.UpdateDistribution',
    '/#X-Amz-Target=Lightsail_20161128.UpdateDistribution',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128UpdateDistributionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.UpdateDistribution']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.UpdateDistribution']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.UpdateDistribution']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.UpdateDistribution']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128UpdateDistributionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.UpdateDistribution'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128UpdateDistribution<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.UpdateDistribution']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.UpdateDistribution']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.UpdateDistribution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.UpdateDistribution']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128UpdateDistributionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128UpdateDistributionBundleMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.UpdateDistributionBundle',
    '/#X-Amz-Target=Lightsail_20161128.UpdateDistributionBundle',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128UpdateDistributionBundleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.UpdateDistributionBundle']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Lightsail_20161128.UpdateDistributionBundle']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.UpdateDistributionBundle']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.UpdateDistributionBundle']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128UpdateDistributionBundleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.UpdateDistributionBundle'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128UpdateDistributionBundle<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.UpdateDistributionBundle']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.UpdateDistributionBundle']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.UpdateDistributionBundle']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.UpdateDistributionBundle']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetLightsail20161128UpdateDistributionBundleMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128UpdateDomainEntryMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.UpdateDomainEntry',
    '/#X-Amz-Target=Lightsail_20161128.UpdateDomainEntry',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128UpdateDomainEntryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.UpdateDomainEntry']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.UpdateDomainEntry']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.UpdateDomainEntry']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.UpdateDomainEntry']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128UpdateDomainEntryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.UpdateDomainEntry'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128UpdateDomainEntry<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Lightsail_20161128.UpdateDomainEntry']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.UpdateDomainEntry']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.UpdateDomainEntry']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.UpdateDomainEntry']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetLightsail20161128UpdateDomainEntryMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128UpdateInstanceMetadataOptionsMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.UpdateInstanceMetadataOptions',
    '/#X-Amz-Target=Lightsail_20161128.UpdateInstanceMetadataOptions',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128UpdateInstanceMetadataOptionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.UpdateInstanceMetadataOptions']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Lightsail_20161128.UpdateInstanceMetadataOptions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.UpdateInstanceMetadataOptions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.UpdateInstanceMetadataOptions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128UpdateInstanceMetadataOptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.UpdateInstanceMetadataOptions'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128UpdateInstanceMetadataOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.UpdateInstanceMetadataOptions']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.UpdateInstanceMetadataOptions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.UpdateInstanceMetadataOptions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.UpdateInstanceMetadataOptions']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetLightsail20161128UpdateInstanceMetadataOptionsMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128UpdateLoadBalancerAttributeMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.UpdateLoadBalancerAttribute',
    '/#X-Amz-Target=Lightsail_20161128.UpdateLoadBalancerAttribute',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128UpdateLoadBalancerAttributeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.UpdateLoadBalancerAttribute']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Lightsail_20161128.UpdateLoadBalancerAttribute']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.UpdateLoadBalancerAttribute']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.UpdateLoadBalancerAttribute']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128UpdateLoadBalancerAttributeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.UpdateLoadBalancerAttribute'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128UpdateLoadBalancerAttribute<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.UpdateLoadBalancerAttribute']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.UpdateLoadBalancerAttribute']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.UpdateLoadBalancerAttribute']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.UpdateLoadBalancerAttribute']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetLightsail20161128UpdateLoadBalancerAttributeMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128UpdateRelationalDatabaseMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.UpdateRelationalDatabase',
    '/#X-Amz-Target=Lightsail_20161128.UpdateRelationalDatabase',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128UpdateRelationalDatabaseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.UpdateRelationalDatabase']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Lightsail_20161128.UpdateRelationalDatabase']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.UpdateRelationalDatabase']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.UpdateRelationalDatabase']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128UpdateRelationalDatabaseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.UpdateRelationalDatabase'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128UpdateRelationalDatabase<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.UpdateRelationalDatabase']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.UpdateRelationalDatabase']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.UpdateRelationalDatabase']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.UpdateRelationalDatabase']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetLightsail20161128UpdateRelationalDatabaseMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLightsail20161128UpdateRelationalDatabaseParametersMutationKey() {
  return [
    '#X-Amz-Target=Lightsail_20161128.UpdateRelationalDatabaseParameters',
    '/#X-Amz-Target=Lightsail_20161128.UpdateRelationalDatabaseParameters',
    'POST',
  ] as const
}

export function getPostXAmzTargetLightsail20161128UpdateRelationalDatabaseParametersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.UpdateRelationalDatabaseParameters']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Lightsail_20161128.UpdateRelationalDatabaseParameters']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.UpdateRelationalDatabaseParameters']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.UpdateRelationalDatabaseParameters']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLightsail20161128UpdateRelationalDatabaseParametersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Lightsail_20161128.UpdateRelationalDatabaseParameters'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLightsail20161128UpdateRelationalDatabaseParameters<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Lightsail_20161128.UpdateRelationalDatabaseParameters']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Lightsail_20161128.UpdateRelationalDatabaseParameters']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.UpdateRelationalDatabaseParameters']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Lightsail_20161128.UpdateRelationalDatabaseParameters']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetLightsail20161128UpdateRelationalDatabaseParametersMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
